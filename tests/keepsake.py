"""Offline acceptance of generated stories, including unsupported WebGL."""
import json
import os
import sys
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
skill=root
sys.path.insert(0,str(skill/'scripts'))
from keepsake import prepare, render

def load(kind):
    return json.loads((skill/'assets/records'/f'{kind}.json').read_text(encoding='utf8'))

with sync_playwright() as api, tempfile.TemporaryDirectory() as folder:
    browser=api.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader'])
    for w,h,flat in [(390,844,False),(320,568,True),(1440,900,False)]:
        page=browser.new_page(viewport=dict(width=w,height=h),offline=True,reduced_motion='reduce' if flat else 'no-preference')
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda req:errors.append(req.url) if req.url.startswith('http') else None)
        if flat:
            page.add_init_script("""const original=HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl'?null:original.call(this,kind,...rest)}""")
        def open_story(raw,public=False):
            path=Path(folder)/'story.html'
            path.write_text(render(prepare(raw,public)),encoding='utf8')
            page.goto(path.as_uri())
            assert not errors,errors
            assert page.evaluate("document.body.scrollWidth<=innerWidth && document.body.scrollHeight<=innerHeight")
            assert page.locator('#view').get_attribute('data-renderer')==('flat' if flat else 'webgl')
        for kind in ('travel','listening','reading'):
            open_story(load(kind))
            assert page.locator('nav button').count()==12
            assert page.evaluate("document.querySelector('#view').toDataURL().length>10000")
            page.click('#next')
            assert page.evaluate("onMonth() && strip.toDataURL().length>10000")
            page.click('#prev')
            assert not errors,errors
        assert '10 条记录' in page.inner_text('#summary') and '9 个日子' in page.inner_text('#summary')
        page.click('#hint')
        page.wait_for_function('Math.cos(angle)<0 && !turn')
        if not flat:
            box=page.locator('#stage').bounding_box()
            x,y=box['x']+box['width']/2,box['y']+box['height']/2
            before=page.evaluate('angle')
            page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+82,y);page.mouse.up()
            assert abs(page.evaluate('angle')-before-1)<.05
        page.click('nav button:nth-child(4)')
        assert '1 天' in page.inner_text('h1') and '折过角' in page.inner_text('#summary')
        page.click('#hint')
        assert '河的另一边' in page.inner_text('#summary')
        page.click('#play');page.wait_for_timeout(240);page.click('#play')
        t=page.evaluate('elapsed');page.wait_for_timeout(150)
        assert page.evaluate('elapsed')==t and t>2900
        page.click('nav button:nth-child(12)');page.click('#next')
        page.click('#next')
        page.wait_for_function('document.querySelector("dialog img").naturalWidth===1080')
        assert page.evaluate('document.querySelector("dialog img").naturalHeight')==1620
        assert page.evaluate('poster(cfg).toDataURL()===poster({...cfg,records:rows.filter(e=>e.share)}).toDataURL()')
        with page.expect_download() as dl:
            page.click('dialog a')
        assert dl.value.path().read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
        page.keyboard.press('Escape');page.click('#prev')
        assert page.evaluate('at')==0
        if not flat:
            page.evaluate("document.querySelector('#view').getContext('webgl').getExtension('WEBGL_lose_context').loseContext()")
            page.wait_for_selector('#view[data-renderer=flat]')
            page.click('#hint')
            assert page.evaluate('Math.cos(angle)<0')
        r=load('reading')
        open_story(r,True)
        assert '折过角' not in page.content() and '9 条记录' in page.inner_text('#summary')
        open_story(dict(r,records=[]))
        assert page.locator('nav button:enabled').count()==0
        page.click('#next')
        assert page.inner_text('#next')=='回到封面'
        open_story(dict(r,records=[dict(r['records'][0],share=False)]))
        page.click('#play')
        page.wait_for_function('at===last && !autoplay',timeout=15000)
        assert page.inner_text('#next')=='回到封面'
        assert not errors,errors
        print(w,h,'flat' if flat else 'WebGL','passed')
        page.close()
    browser.close()
