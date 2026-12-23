"""Verify PC widescreen builder, privacy/copy gates, JS syntax, and ultrawide layout."""
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

root=Path(__file__).resolve().parents[1]
skill=root
if not skill.exists():
    skill=root

sys.path.insert(0, str(skill / 'scripts'))
from widescreen import THEMES, prepare, render  # noqa: E402

SAMPLE = skill / 'assets/widescreen/company-pc.json'
LEAK_RE = re.compile(r'file:///|[a-z]:/(?:users|sqs)|-----begin [a-z ]*private key', re.I)


def check_js_syntax(html_path):
    text = html_path.read_text(encoding='utf8')
    scripts = re.findall(r'<script(?![^>]*type="text/plain")[^>]*>([\s\S]*?)</script>', text)
    assert scripts, f'No <script> in {html_path}'
    with tempfile.TemporaryDirectory() as td:
        for idx, code in enumerate(scripts):
            js = Path(td) / f'chk_{idx}.js'
            js.write_text(code, encoding='utf8')
            p = subprocess.run(['node', '--check', str(js)], capture_output=True, text=True)
            assert p.returncode == 0, f'{html_path.name} script#{idx} syntax error: {p.stderr}'


def check_clean_html(html_path):
    txt = html_path.read_text(encoding='utf8')
    assert '__DATA__' not in txt and '__TITLE__' not in txt, f'Placeholder leaked in {html_path}'
    assert not re.search(r'(?:src|href)=["\']https?://', txt, re.I), f'External asset URL in {html_path}'
    assert not LEAK_RE.search(txt), f'Local path or secret leaked in {html_path}'


def run_cli(src, out, *args, ok=True):
    before = out.read_bytes() if out.exists() else None
    p = subprocess.run(
        [sys.executable, '-B', str(skill / 'scripts/widescreen.py'), str(src), '-o', str(out), *args],
        capture_output=True,
    )
    assert (p.returncode == 0) == ok, (args, p.stderr.decode('utf8', 'replace'))
    if not ok:
        assert not out.exists() or out.read_bytes() == before
        assert b'Traceback' not in p.stderr


raw_sample = json.loads(SAMPLE.read_text(encoding='utf8'))
assert raw_sample['example'] is True and len(raw_sample['chapters']) == 10

with tempfile.TemporaryDirectory() as work:
    tmp = Path(work)
    gallery = tmp / 'recap.html'
    run_cli(SAMPLE, gallery, '--theme', 'all')
    produced = [gallery] + [tmp / f'recap-{t}.html' for t in THEMES]
    for f in produced:
        assert f.exists() and f.stat().st_size > 4000, f
        check_clean_html(f)
        check_js_syntax(f)

    # Privacy --public filtering (chapter index 8 'review' has share:false)
    pub_out = tmp / 'public.html'
    run_cli(SAMPLE, pub_out, '--theme', 'editorial', '--public')
    pub_txt = pub_out.read_text(encoding='utf8')
    assert '老模块双栈维护成本高' not in pub_txt and '把复杂留给系统' in pub_txt

    # Copy pure-statement gate
    dirty = json.loads(json.dumps(raw_sample))
    dirty['chapters'][0]['lead'] = '按统一口径防重复汇总后的数据。'
    dirty_src = tmp / 'dirty.json'
    dirty_src.write_text(json.dumps(dirty, ensure_ascii=False), encoding='utf8')
    run_cli(dirty_src, tmp / 'dirty.html', '--theme', 'luminous', ok=False)
    run_cli(dirty_src, tmp / 'dirty.html', '--theme', 'luminous', '--allow-draft', ok=True)

    # XSS escaping & size limit
    xss = json.loads(json.dumps(raw_sample))
    xss['chapters'][0]['title'] = '测试</script><b>标题</b>'
    xss_html = render(prepare(xss), 'luminous')
    assert '</script><b>' not in xss_html and r'\u003c/script\u003e' in xss_html
    run_cli(SAMPLE, tmp / 'tiny.html', '--theme', 'kinetic', '--max-kib', '1', ok=False)

    # All private chapters fail under --public
    all_priv = json.loads(json.dumps(raw_sample))
    for ch in all_priv['chapters']:
        ch['share'] = False
    priv_src = tmp / 'priv.json'
    priv_src.write_text(json.dumps(all_priv, ensure_ascii=False), encoding='utf8')
    run_cli(priv_src, tmp / 'priv.html', '--theme', 'cinema', '--public', ok=False)

    print('Widescreen build, syntax, privacy, copy-gate, XSS and budget checks passed')

    # Optional headless browser verification at 1920x1080 and 2560x1080 (21:9 ultrawide)
    try:
        from playwright.sync_api import sync_playwright
    except Exception:
        print('SKIP_BROWSER: playwright not installed')
        sys.exit(0)

    try:
        with sync_playwright() as api:
            launch_opts = {'args': ['--enable-unsafe-swiftshader']}
            if os.getenv('CHROMIUM'):
                launch_opts['executable_path'] = os.getenv('CHROMIUM')
            browser = api.chromium.launch(**launch_opts)
            for vw, vh in ((1920, 1080), (2560, 1080)):
                page = browser.new_page(viewport={'width': vw, 'height': vh}, offline=True, reduced_motion='reduce')
                errors = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('request', lambda req: errors.append(req.url) if req.url.startswith('http') else None)

                for name in ('recap.html', *(f'recap-{t}.html' for t in THEMES)):
                    page.goto((tmp / name).as_uri())
                    page.wait_for_timeout(120)
                    overflow = page.evaluate('document.documentElement.scrollWidth > window.innerWidth')
                    assert not overflow, f'Horizontal overflow on {name} at {vw}x{vh}'

                    if name in ('recap-luminous.html', 'recap-kinetic.html'):
                        canvas_w = page.evaluate('document.querySelector("canvas").getBoundingClientRect().width')
                        assert canvas_w >= vw - 2, f'Canvas not full width on {name} at {vw}x{vh}: {canvas_w}'
                    if name == 'recap-cinema.html' and vw == 2560:
                        bleed_hidden = page.evaluate('document.querySelector("#bleed").hidden')
                        assert not bleed_hidden, 'Cinema #bleed should be active on 2560x1080'

                    if name != 'recap.html':
                        # Verify header/footer visible controls stay strictly inside viewport
                        clipped = page.evaluate("""() => {
                            const bad = [];
                            for (const sel of ['header button', 'footer button']) {
                                for (const b of document.querySelectorAll(sel)) {
                                    if (b.hidden || getComputedStyle(b).display === 'none') continue;
                                    const r = b.getBoundingClientRect();
                                    if (r.width === 0 || r.height === 0) continue;
                                    if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1) {
                                        bad.push([b.id || b.textContent.trim(), r.left, r.right, r.top, r.bottom]);
                                    }
                                }
                            }
                            return bad;
                        }""")
                        assert not clipped, f'Clipped HUD controls on {name} at {vw}x{vh}: {clipped}'

                    if name in ('recap-luminous.html', 'recap-kinetic.html', 'recap-cinema.html'):
                        before_spd = page.locator('#speed').text_content()
                        page.click('#speed')
                        assert page.locator('#speed').text_content() != before_spd, f'Speed button failed on {name}'
                        page.click('#next')
                        page.click('#read')
                        page.wait_for_timeout(60)
                        page.keyboard.press('Escape')

                    assert not errors, f'Errors on {name} at {vw}x{vh}: {errors}'
                page.close()
            browser.close()
        print('Browser 1920x1080 & 2560x1080 ultrawide checks passed')
    except Exception as exc:
        if 'Executable doesn\'t exist' in str(exc) or 'browserType.launch' in str(exc):
            print('SKIP_BROWSER:', exc)
        else:
            raise
