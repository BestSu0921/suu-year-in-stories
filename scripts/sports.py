"""Build the two 2026 training editions. No network or build tools required."""
from pathlib import Path
import argparse
import base64
import json
import re
from build import ASSETS, check, save_html, word

ROOT = ASSETS/'sports'


def read(path):
    return path.read_text(encoding='utf8')


def compact(o):
    return json.dumps(o,ensure_ascii=False,separators=(',',':'),allow_nan=False).replace('<',r'\u003c')


def validate(kind, rows):
    check(isinstance(rows,dict) and rows, '需要至少一份档案')
    def integer(v,low=0,high=9999):
        return type(v) is int and low<=v<=high
    for key,r in rows.items():
        check(re.fullmatch('[a-z][a-z0-9_-]{0,25}',key) and isinstance(r,dict),'档案键或类型错误')
        check(integer(r.get('lessons')),'课次需要整数')
        if not r['lessons']:
            check(kind=='film','3D 版至少一节课')
            if 'firstLesson' in r:
                check(isinstance(r['firstLesson'],list) and len(r['firstLesson'])==3,'首次记录需三项')
                for field in r['firstLesson']:word(field,20,'首次记录')
                word(r.get('name'),8,'称呼')
            continue
        word(r.get('name'),8,'称呼')
        dates=r.get('dates')
        check(isinstance(dates,list) and all(integer(d,0,358) for d in dates)
              and 0<len(dates)==len(set(dates))<=r['lessons'],'训练日须按 2026 年 1 月 1 日起的偏移去重，范围 0–358，不能超过课次')
        coaches=r.get('coaches')
        check(isinstance(coaches,list) and len(coaches)<=3,'教练最多三位')
        if kind=='crystal':
            check(r.get('id')==key and r.get('hair') in ('bun','crop','pony'),'id 或发型无效')
            check(r.get('days')==len(dates) and integer(r.get('span'),len(dates),365),'训练日或区间不匹配')
            check(coaches and all(integer(c,1,r['lessons']) for c in coaches),'3D 版需要 1–3 位教练的陪练次数')
            loc=r.get('locations')
            check(isinstance(loc,list) and 1<=len(loc)<=2,'3D 版需 1–2 个城市')
            for item in loc:
                check(isinstance(item,list) and len(item)==2 and integer(item[1],1),'地点需为城市和场馆数')
                word(item[0],8,'城市')
            for field in ('groups','races'):
                check(integer(r.get(field)),field+' 需要非负整数')
            check(not r['groups'] or (isinstance(r.get('first'),list) and len(r['first'])==2),'团课需首次日期')
        else:
            check(integer(r.get('online'),1,365),'在线天数需在 1–365')
            for item in coaches:
                check(isinstance(item,list) and len(item) in (2,3) and integer(item[1],1,r['lessons']),'教练资料错误')
                word(item[0],8,'教练')
            check(isinstance(r.get('venues'),list) and len(r['venues'])<=3,'场馆最多三处')
            for item in r['venues']:
                check(isinstance(item,list) and len(item)==3 and item[2] in (6,18,19),'场馆图编号为 6、18 或 19')
                word(item[0],8,'城市')
                word(item[1],10,'场馆')
            check(isinstance(r.get('tests'),list) and all(isinstance(t,list) and len(t)==4 and
                  all(type(x) in (float,int) and 0<=x<=1000 for x in t) for t in r['tests']),'体测项需要四个数字')


def build_sport(kind, rows):
    validate(kind,rows)
    folder=ROOT/kind
    def uri(file,mime):
        return 'data:'+mime+';base64,'+base64.b64encode(file.read_bytes()).decode()
    def js(name):
        return read(folder/(name+'.js'))
    template=read(folder/'template.html')
    slots={'@@editor@@':read(ROOT/'editor.html').replace('@@theme@@',kind).replace('@@profiles@@',compact(rows))}
    if kind=='crystal':
        licenses=[folder/'three.LICENSE.txt',folder/'font.LICENSE.txt']
        slots['SCENE_CODE']=js('scene.bundle').replace('</script',r'<\/script')
    else:
        fonts=ASSETS/'fonts'
        licenses=[]
        for tag,filename,license_id in [('brush','year-brush','year-brush'),('digits','barlow-condensed-latin-700-normal','barlow-condensed'),('serif','year-serif','year-serif')]:
            slots['@@'+tag+'@@']=uri(fonts/(filename+'.woff2'),'font/woff2')
            licenses.append(fonts/(license_id+'-OFL.txt'))
        poses=json.loads(read(folder/'poses.json'))
        images={p['Name']:uri(folder/(p['Name']+'.webp'),'image/webp') for p in poses}
        loops=[]
        for i,name in enumerate(['spring','summer','autumn','winter']):
            images['plate'+str(i)]=uri(folder/'loops'/(name+'.webp'),'image/webp')
            loops.append(uri(folder/'loops'/(name+'.mp4'),'video/mp4'))
        slots['@@sources@@']=compact(images)
        files='data painting glass illustrations human part1 part2 weather calendar controls ../effects effects engine'
        slots['@@code@@']='const poses='+compact(poses)+',loops='+compact(loops)+',events='+read(folder/'events.json')+';\n'+'\n'.join(js(k) for k in files.split())
    notice='\n'.join(read(path) for path in licenses).replace('--','—')
    template=template.replace('</head>','<!--\n'+notice+'\n-->\n</head>')
    return re.sub('|'.join(map(re.escape,slots)),lambda m:slots[m[0]],template)


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--theme',choices=['crystal','film'],required=True)
    cli.add_argument('--data',type=Path,help='JSON keyed by profile ID')
    cli.add_argument('--member',help='Only embed this profile')
    cli.add_argument('--max-kib',type=int)
    cli.add_argument('-o','--output',type=Path,required=True)
    args=cli.parse_args()
    try:
        check(args.output.suffix.lower()=='.html','输出文件名需要以 .html 结尾')
        rows=json.loads((args.data or ROOT/(args.theme+'.json')).read_text(encoding='utf-8-sig'))
        check(isinstance(rows,dict),'请用档案 ID 作为键')
        if args.data:
            check(args.member or len(rows)==1,'自定义输入有多份档案，请用 --member 只打包一份')
        if args.member:
            check(args.member in rows,'找不到指定档案')
            rows={args.member:rows[args.member]}
        save_html(args.output,build_sport(args.theme,rows),args.max_kib)
    except (ValueError,OSError) as exc:
        cli.error(str(exc))


if __name__=='__main__':
    main()
