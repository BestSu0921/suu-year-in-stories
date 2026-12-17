"""Run in an extracted archive to exercise the actual prebuilt pages."""
from pathlib import Path
import os
import re
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
skill=root
if root!=skill:
    root=root/'output/releases/2.4.0/suu-year-in-stories'
for doc in root.rglob('*.md'):
    for link in re.findall(r'\]\(([^)]+)\)',doc.read_text(encoding='utf8')):
        if '://' not in link:
            assert (doc.parent/link.split('#')[0]).exists(),(doc,link)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader'])
    page=b.new_page(offline=True,viewport={'width':390,'height':844},reduced_motion='reduce')
    page.set_default_timeout(7000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
    page.goto((root/'examples/index.html').as_uri())
    links=page.locator('article a').evaluate_all('els=>els.map(x=>x.href)')
    assert len(links)==6
    for url in links:
        page.goto(url)
        assert page.evaluate("document.body.scrollWidth <= innerWidth")
        if url.endswith(('studio.html','company.html')):
            page.wait_for_function('!!document.querySelector("#preview").contentWindow.storyUI')
            page.click('#more')
            page.click('#autoPick')
            with page.expect_download() as dl:
                page.click('#export')
            data=dl.value.path().read_text(encoding='utf8')
            assert '__STORY_JSON__' not in data and 'yearEngine' in data
        elif url.endswith('cinema.html'):
            page.wait_for_function("typeof story !== 'undefined' && story.length>10")
            assert page.evaluate("""async()=>{const urls=document.querySelector('main').dataset.plates.split(' ');
                await Promise.all(urls.map(src=>{const i=new Image();i.src=src;return i.decode()}));return urls.length}""")==11
        else:
            page.click('#next')
            assert page.evaluate("onMonth()")
        assert not errors,errors
        print(url.rsplit('/',1)[-1], 'OK')
    b.close()
