"""Exercise both editable, offline training templates from a release snapshot."""
import os
import sys
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
skill=root
if root!=skill:
    root=root/'output/releases/2.4.0/suu-year-in-stories'
sys.path.insert(0,str(root/'scripts'))
from sports import validate,build_sport
samples=root/'examples'
for kind in ('film','crystal'):
    rows=json.loads((root/f'assets/sports/{kind}.json').read_text(encoding='utf8'))
    assert len(rows)==(6 if kind=='film' else 8)
    assert build_sport(kind,rows)==(samples/(kind+'.html')).read_text(encoding='utf8')
    one=next(iter(rows.values()))
    try:
        validate(kind,{'invalid':dict(one,dates=[1,1])})
    except ValueError:
        pass
    else:
        raise AssertionError('Repeated visit accepted')

with sync_playwright() as api,TemporaryDirectory() as tmp:
    browser=api.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':390,'height':844},offline=True,reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda req:errors.append(req.url) if req.url.startswith('http') else None)
    page.set_default_timeout(30000)
    page.goto((samples/'studio.html').as_uri())
    assert page.locator('#sports a').count()==4
    for kind,key in [('film','full'),('crystal','man')]:
        page.goto((samples/(kind+'.html')).as_uri()+'?edit=1')
        page.select_option('#variant',key)
        page.fill('#nickname','阿树')
        page.fill('#lessons','166')
        with page.expect_download() as dl:
            page.locator('form button').click()
        file=Path(tmp)/(kind+'.html')
        dl.value.save_as(file)
        page.goto(file.as_uri())
        assert page.evaluate("Object.keys(records).length===1 && Object.values(records)[0].name==='阿树' && Object.values(records)[0].lessons===166")
        if kind=='crystal':
            page.wait_for_selector('body.ready')
            assert '阿树' in page.inner_text('#welcome')
        else:
            page.wait_for_function('window.ready')
        assert not errors,errors
        print('Edited single profile',kind)
    for member in ('full','home','minimal','short','returning','new'):
        page.goto((samples/'film.html').as_uri()+'?render=1&scale=1&member='+member)
        page.wait_for_function('window.ready')
        route,seconds=page.evaluate('[movie.route,movie.lengthSeconds]')
        if member=='full':assert seconds==68 and route==list(range(10))
        if member in ('returning','new'):assert route==[0,1]
        page.evaluate("""async()=>{for(const t of movie.beats){
          await movie.renderAt(t+.16); await movie.renderAt(t+2.3)
        } await movie.renderAt(movie.lengthSeconds-.1)}""")
        assert not errors, errors
        print('Film',member,route,seconds)
    page.goto((samples/'film.html').as_uri())
    page.wait_for_function('window.ready')
    def tap(key):
        page.locator('[data-action="'+key+'"]').evaluate('b=>b.click()')
    tap('chapters')
    assert page.locator('#cuts button').count()==10
    assert '00:40' in page.inner_text('[data-chapter="7"]')
    page.click('[data-chapter="7"]')
    tap('i1')
    assert '门头' in page.text_content('#desc')
    tap('chapters');page.keyboard.press('Escape')
    assert not page.locator('#chapters').is_visible()
    tap('chapters');page.click('[data-chapter="0"]')
    tap('auto');tap('auto')
    page.wait_for_selector('[aria-label="开启连播"]')
    for _ in range(9):tap('next')
    tap('month3');tap('dismiss');tap('share')
    page.wait_for_function("document.querySelector('#share img').naturalWidth===1080")
    page.click('#close');tap('replay')
    assert not errors,errors
    print('Film playback, calendar, poster and replay passed')
    for member in ('man','qi'):
        page.goto((samples/'crystal.html').as_uri()+'?member='+member)
        page.wait_for_selector('body.ready')
        page.click('#enter')
        page.wait_for_selector('body[data-mode=rest]')
        steps=[]
        for n in range(8):
            part=page.get_attribute('body','data-part')
            steps.append(int(part))
            if part=='7':break
            if part=='0':
                page.click('#bankTap');page.wait_for_selector('#stash')
                assert page.locator('#coins span:not(.pending)').count()==1
                page.click('#shut')
            page.click('#advance')
            page.wait_for_function('prev=>document.body.dataset.part!==prev',arg=part)
        assert steps[-1]==7 and len(set(steps))==len(steps)
        if member=='man':assert steps==list(range(8))
        page.wait_for_selector('body[data-mode=end]')
        page.click('#walkMonths');page.wait_for_selector('#monthRail')
        page.locator('#monthSlider').evaluate("el=>{el.value=4;el.dispatchEvent(new Event('input'))}")
        page.wait_for_function("document.querySelector('h1').textContent.startsWith('4 月')")
        page.click('#closeMonth');page.click('#posterBtn')
        page.wait_for_function("document.querySelector('#print').naturalWidth===1080")
        if member=='man':
            for i in (1,2,3,4):
                page.click('[data-save="'+str(i)+'"]')
                page.evaluate("async()=>await document.querySelector('#print').decode()")
                assert page.evaluate("document.querySelector('#print').naturalWidth===1080")
        page.click('#exitPrint')
        assert not errors,errors
        print('Crystal',member,steps,'passed')
    browser.close()
