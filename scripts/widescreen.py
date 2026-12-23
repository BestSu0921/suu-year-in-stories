"""Build data-driven, offline PC widescreen annual summaries (4 themes + gallery).

Uses Python 3 standard library only and shares validation/saving helpers with build.py.
"""
import argparse
import html as html_lib
import json
import re
from pathlib import Path
from build import ASSETS, check, save_html, word

ROOT = ASSETS / 'widescreen'
THEMES = ('luminous', 'kinetic', 'editorial', 'cinema')
KINDS = ('cover', 'hero-metric', 'comparison', 'timeline', 'matrix', 'closing')
TONES = ('warm', 'cool', 'vivid', 'paper', 'night')

# Internal production/verification jargon that should not leak onto audience-facing screens.
META_TERMS = (
    '口径', '防重复汇总', '分母说明', '示意动画', '底座示意',
    '按原稿', '内部核对', '见原稿', 'TODO', 'TBD',
)

THEME_META = {
    'cinema': {
        'badge': '一镜到底电影版 · 连续镜头转场',
        'name': '电影运镜版',
        'desc': '全视口双画布羽化铺满（适配 21:9/32:9 超宽屏），章间连续镜头转场，内嵌柔和钢琴和弦与动作音效、连播倍速与 1920×1080 纪念海报导出。',
        'accent': '#E85D2A',
    },
    'luminous': {
        'badge': '浮光电影运镜 · 琉璃光场',
        'name': '浮光记忆版',
        'desc': '等比 cover 铺满星光流场与琉璃年章片头，随章节平滑切换情绪光色，顶底导航锚定居中安全宽，支持 1.0x–2.0x 自动影院连播与海报导出。',
        'accent': '#D49E45',
    },
    'kinetic': {
        'badge': '破风动感 · 节奏大字',
        'name': '破风动感版',
        'desc': '全屏能量线圈与加宽速度线画布、斜切巨字排版、顶部多段计时条与防闪眼柔光斜带切幕，支持轻节拍音效与倍速连播。',
        'accent': '#C8FF2E',
    },
    'editorial': {
        'badge': '沉浸官网长卷 · 暗纸交替',
        'name': '官网长卷版',
        'desc': '自由滚屏沉浸叙事、暗黑与暖纸呼吸交替、鼠标追踪微光边框，顶栏与左侧章节轨在超宽屏下对齐主内容列，适合深度细读。',
        'accent': '#2AB5A8',
    },
}


def _text(val, limit, name):
    word(val, limit, name)
    return val.strip()


def _scan_meta(text, where):
    if not isinstance(text, str):
        return
    for term in META_TERMS:
        if term in text:
            raise ValueError(
                f'{where} 含内部制作词「{term}」；面向无上下文读者请改为自然事实陈述（或传 --allow-draft 放行草稿）'
            )


def _clean_item(raw_item, idx, where, allow_draft):
    check(isinstance(raw_item, dict), f'{where}.items[{idx}] 必须是对象')
    out = {}
    for key in ('label', 'title', 'value', 'unit', 'display', 'date', 'tag', 'desc', 'note', 'delta'):
        if key not in raw_item or raw_item[key] is None:
            continue
        val = raw_item[key]
        if key == 'value' and isinstance(val, (int, float)) and not isinstance(val, bool):
            out[key] = val
        else:
            check(isinstance(val, str), f'{where}.items[{idx}].{key} 类型错误')
            s = val.strip()
            check(len(s) <= 220, f'{where}.items[{idx}].{key} 过长')
            if not allow_draft:
                _scan_meta(s, f'{where}.items[{idx}].{key}')
            out[key] = s
    if 'highlight' in raw_item:
        check(type(raw_item['highlight']) is bool, f'{where}.items[{idx}].highlight 必须是布尔值')
        out['highlight'] = raw_item['highlight']
    check(out, f'{where}.items[{idx}] 不能为空')
    return out


def prepare(raw, public=False, allow_draft=False):
    check(isinstance(raw, dict), '输入必须是 JSON 对象')
    check(type(raw.get('example')) is bool, '必须显式标明 example 为 true 或 false')
    year = raw.get('year')
    if type(year) is int:
        year = str(year)
    check(isinstance(year, str) and re.fullmatch(r'\d{4}', year), 'year 必须是四位年份')

    brand = _text(raw.get('brand'), 40, 'brand')
    title = _text(raw.get('title'), 80, 'title')
    subtitle = _text(raw.get('subtitle'), 100, 'subtitle') if raw.get('subtitle') else ''
    period = _text(raw.get('period', f'{year}.01 — {year}.12'), 40, 'period')
    ending = raw.get('ending', '')
    check(isinstance(ending, str) and len(ending.strip()) <= 160, 'ending 格式或长度无效')
    ending = ending.strip()

    theme = raw.get('theme', 'luminous')
    check(theme in THEMES, f'theme 须为 {", ".join(THEMES)} 之一')

    accent = raw.get('accent', '#E85D2A')
    check(isinstance(accent, str) and re.fullmatch(r'#[0-9a-fA-F]{6}', accent), 'accent 须为 #RRGGBB 十六进制色值')

    if not allow_draft:
        for field_name, val in (('brand', brand), ('title', title), ('subtitle', subtitle), ('ending', ending)):
            _scan_meta(val, field_name)

    raw_chapters = raw.get('chapters')
    check(isinstance(raw_chapters, list) and 3 <= len(raw_chapters) <= 24, 'chapters 需包含 3 至 24 个章节')

    seen_ids = set()
    chapters = []
    for i, ch in enumerate(raw_chapters):
        where = f'chapters[{i}]'
        check(isinstance(ch, dict), f'{where} 必须是对象')
        share = ch.get('share', True)
        check(type(share) is bool, f'{where}.share 必须是布尔值')
        if public and share is not True:
            continue

        cid = ch.get('id')
        check(isinstance(cid, str) and re.fullmatch(r'[a-zA-Z0-9_-]{1,32}', cid), f'{where}.id 格式无效')
        check(cid not in seen_ids, f'重复的章节 id: {cid}')
        seen_ids.add(cid)

        kind = ch.get('kind')
        check(kind in KINDS, f'{where}.kind 须为 {", ".join(KINDS)} 之一')

        short_title = _text(ch.get('shortTitle'), 16, f'{where}.shortTitle')
        eyebrow = ch.get('eyebrow', f'{i + 1:02d}')
        check(isinstance(eyebrow, str) and len(eyebrow.strip()) <= 60, f'{where}.eyebrow 无效')
        eyebrow = eyebrow.strip()

        ctitle = _text(ch.get('title'), 80, f'{where}.title')
        lead = ch.get('lead', '')
        check(isinstance(lead, str) and len(lead.strip()) <= 220, f'{where}.lead 无效')
        lead = lead.strip()

        footnote = ch.get('footnote', '')
        check(isinstance(footnote, str) and len(footnote.strip()) <= 160, f'{where}.footnote 无效')
        footnote = footnote.strip()

        tone = ch.get('tone', 'night')
        check(tone in TONES, f'{where}.tone 须为 {", ".join(TONES)} 之一')

        if not allow_draft:
            for fn, fv in (('shortTitle', short_title), ('eyebrow', eyebrow), ('title', ctitle), ('lead', lead), ('footnote', footnote)):
                _scan_meta(fv, f'{where}.{fn}')

        hero = None
        if 'hero' in ch and ch['hero'] is not None:
            h = ch['hero']
            check(isinstance(h, dict), f'{where}.hero 必须是对象')
            hero = {}
            for k in ('value', 'unit', 'delta', 'label'):
                if k in h and h[k] is not None:
                    v = str(h[k]).strip() if isinstance(h[k], (int, float)) and not isinstance(h[k], bool) else h[k]
                    check(isinstance(v, str) and len(v.strip()) <= 100, f'{where}.hero.{k} 无效')
                    v = v.strip()
                    if not allow_draft:
                        _scan_meta(v, f'{where}.hero.{k}')
                    hero[k] = v

        raw_items = ch.get('items', [])
        check(isinstance(raw_items, list) and len(raw_items) <= 12, f'{where}.items 须为不超过 12 项的数组')
        items = [_clean_item(it, j, where, allow_draft) for j, it in enumerate(raw_items)]

        raw_details = ch.get('details', [])
        check(isinstance(raw_details, list) and len(raw_details) <= 20, f'{where}.details 须为字符串数组')
        details = []
        for j, line in enumerate(raw_details):
            check(isinstance(line, str) and 1 <= len(line.strip()) <= 400, f'{where}.details[{j}] 无效')
            s = line.strip()
            if not allow_draft:
                _scan_meta(s, f'{where}.details[{j}]')
            details.append(s)

        chapters.append({
            'id': cid,
            'kind': kind,
            'shortTitle': short_title,
            'eyebrow': eyebrow,
            'title': ctitle,
            'lead': lead,
            'hero': hero,
            'items': items,
            'footnote': footnote,
            'details': details,
            'tone': tone,
            'share': share,
        })

    check(len(chapters) >= 1, '过滤后没有可展示的章节（请检查 --public 与 share 字段）')

    raw_stats = raw.get('posterStats', [])
    check(isinstance(raw_stats, list) and len(raw_stats) <= 6, 'posterStats 须为不超过 6 项的数组')
    poster_stats = []
    for j, st in enumerate(raw_stats):
        check(isinstance(st, dict), f'posterStats[{j}] 必须是对象')
        sv = _text(str(st.get('value', '')).strip(), 24, f'posterStats[{j}].value')
        sl = _text(str(st.get('label', '')).strip(), 24, f'posterStats[{j}].label')
        if not allow_draft:
            _scan_meta(sv, f'posterStats[{j}].value')
            _scan_meta(sl, f'posterStats[{j}].label')
        poster_stats.append({'value': sv, 'label': sl})

    return {
        'example': raw['example'],
        'public': public,
        'year': year,
        'brand': brand,
        'title': title,
        'subtitle': subtitle,
        'period': period,
        'theme': theme,
        'accent': accent,
        'ending': ending,
        'posterStats': poster_stats,
        'chapters': chapters,
    }


def _safe_json(obj):
    return (
        json.dumps(obj, ensure_ascii=False, separators=(',', ':'), allow_nan=False)
        .replace('<', r'\u003c')
        .replace('>', r'\u003e')
        .replace('&', r'\u0026')
        .replace('\u2028', r'\u2028')
        .replace('\u2029', r'\u2029')
    )


def render(data, theme=None):
    picked = theme or data['theme']
    check(picked in THEMES, f'未知 PC 宽屏模板: {picked}')
    tpl = (ROOT / f'{picked}.html').read_text(encoding='utf8')
    page_title = f"{data['title']} · {data['brand']} {data['year']}"
    payload = _safe_json({**data, 'theme': picked})
    out = tpl.replace('__TITLE__', html_lib.escape(page_title, quote=True))
    out = out.replace('__DATA__', payload)
    return out


def render_gallery(data, edition_files):
    tpl = (ROOT / 'gallery.html').read_text(encoding='utf8')
    cards = []
    for key in ('cinema', 'luminous', 'kinetic', 'editorial'):
        if key not in edition_files:
            continue
        meta = THEME_META[key]
        cards.append({
            'id': key,
            'href': edition_files[key],
            'badge': meta['badge'],
            'name': meta['name'],
            'desc': meta['desc'],
            'accent': meta['accent'],
        })
    gallery_data = {
        'brand': data['brand'],
        'year': data['year'],
        'title': data['title'],
        'subtitle': data['subtitle'],
        'period': data['period'],
        'example': data['example'],
        'chapterCount': len(data['chapters']),
        'posterStats': data['posterStats'],
        'cards': cards,
    }
    page_title = f"{data['title']} · PC 宽屏展厅"
    return (
        tpl.replace('__TITLE__', html_lib.escape(page_title, quote=True))
        .replace('__DATA__', _safe_json(gallery_data))
    )


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('input', type=Path, help='JSON input file (e.g. assets/widescreen/company-pc.json)')
    cli.add_argument('--theme', choices=[*THEMES, 'all'], help='Override theme or build all 4 PC themes + gallery')
    cli.add_argument('-o', '--output', type=Path, required=True, help='Output .html path')
    cli.add_argument('--public', action='store_true', help='Only keep share:true chapters')
    cli.add_argument('--allow-draft', action='store_true', help='Allow internal meta terms in draft builds')
    cli.add_argument('--max-kib', type=int, help='Fail if any generated HTML exceeds this KiB limit')
    args = cli.parse_args()
    try:
        check(args.output.suffix.lower() == '.html', '输出文件名需要以 .html 结尾')
        raw = json.loads(args.input.read_text(encoding='utf-8-sig'))
        data = prepare(raw, public=args.public, allow_draft=args.allow_draft)
        if args.theme == 'all':
            stem = args.output.stem
            parent = args.output.parent
            links = {}
            for key in THEMES:
                target = parent / f'{stem}-{key}.html'
                save_html(target, render(data, key), args.max_kib)
                links[key] = target.name
            save_html(args.output, render_gallery(data, links), args.max_kib)
        else:
            save_html(args.output, render(data, args.theme), args.max_kib)
    except (ValueError, OSError, json.JSONDecodeError) as exc:
        cli.error(str(exc))


if __name__ == '__main__':
    main()
