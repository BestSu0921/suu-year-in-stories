from pathlib import Path
from playwright.sync_api import sync_playwright
import os,tempfile
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw,tempfile.TemporaryDirectory() as tmp:
 import subprocess,sys
 s=root
 guide=Path(tmp)/'guide.html'
 subprocess.run([sys.executable,str(s/'scripts/build.py'),str(s/'assets/samples/company.json'),'--guide','-o',str(guide)],check=True)
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 for w,h in [(390,844),(1440,900)]:
  page=b.new_page(viewport=dict(width=w,height=h),offline=True)
  page.set_default_timeout(3500)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(guide.as_uri())
  page.click('#more')
  page.click('#autoPick')
  with page.expect_download() as download:
   page.click('#export')
  out=Path(tmp)/'report.html'
  download.value.save_as(out)
  page.goto(out.as_uri())
  page.wait_for_timeout(550)
  assert page.locator('canvas').count() and not errors,errors
  print(w,h,'ok',out.stat().st_size)
  page.close()
 page=b.new_page(viewport=dict(width=390,height=844),offline=True,reduced_motion='reduce')
 page.on('pageerror',lambda e:errors.append(str(e)))
 subprocess.run([sys.executable,str(s/'scripts/build.py'),str(s/'assets/samples/cinema-club.json'),'-o',str(out)],check=True)
 page.goto(out.as_uri())
 page.evaluate('story.go(4)')
 assert page.locator('.ys-details button').count()==12
 page.mouse.click(317,438)
 assert '8 月 · 6 场' in page.locator('p.ys-sr').inner_text()
 page.mouse.click(317,532)
 assert '暂无数据' in page.locator('p.ys-sr').inner_text()
 page.mouse.click(72,344)
 assert '1 月 · 0 场' in page.locator('p.ys-sr').inner_text()
 assert not errors,errors
 b.close()
