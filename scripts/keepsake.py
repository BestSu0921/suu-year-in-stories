"""Build a standalone, silent 3D story from explicitly dated records."""
import argparse
from datetime import date
import json
from pathlib import Path
from build import ASSETS, check, save_html, word


def prepare(raw, public=False):
    check(isinstance(raw, dict), '需要 JSON 对象')
    kind, year = raw.get('kind'), raw.get('year')
    check(kind in ('reading', 'travel', 'listening'), 'kind 请选择 reading / travel / listening')
    check(type(year) is int and 1000 <= year <= 9999, 'year 需要四位年份')
    check(type(raw.get('example')) is bool, '明确 example 是 true 或 false')
    rows = raw.get('records')
    check(isinstance(rows, list), 'records 需要数组')
    seen, events = set(), []
    for row in rows:
        check(isinstance(row, dict) and type(row.get('share', False)) is bool, '记录或 share 格式错误')
        if public and row.get('share') is not True:
            continue
        day, label = row.get('date'), row.get('label')
        word(day, 10, 'date')
        parsed = date.fromisoformat(day)
        check(parsed.year == year and day == parsed.isoformat(), '日期必须属于本年且为 YYYY-MM-DD')
        word(label, 16, 'label')
        key = day, label.strip()
        check(key not in seen, '同日同名记录重复')
        seen.add(key)
        events.append(dict(date=day, label=key[1], share=row.get('share', False)))
    check(not public or events, '没有可公开的记录')
    events.sort(key=lambda e: e['date'])
    return dict(kind=kind, year=year, example=raw['example'], public=public, records=events)


def render(data):
    folder = ASSETS / 'keepsake'
    html = (folder / 'index.html').read_text(encoding='utf8')
    js = '\n'.join((folder / name).read_text(encoding='utf8') for name in ('art.js', 'mesh.js', 'story.js'))
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return html.replace('__PROGRAM__', js).replace('__INPUT__', payload)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('input', type=Path)
    cli.add_argument('-o', '--output', type=Path, required=True)
    cli.add_argument('--public', action='store_true')
    cli.add_argument('--max-kib', type=int)
    args = cli.parse_args()
    try:
        check(args.output.suffix.lower() == '.html', '输出为 .html')
        data = prepare(json.loads(args.input.read_text(encoding='utf-8-sig')), args.public)
        save_html(args.output, render(data), args.max_kib)
    except (ValueError, OSError) as exc:
        cli.error(str(exc))


if __name__ == '__main__':
    main()
