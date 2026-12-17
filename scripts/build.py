#!/usr/bin/env python3
"""Compile a local annual story specification into an offline H5."""
import argparse, base64, json, math, re
from pathlib import Path

ASSETS = Path(__file__).resolve().parents[1] / 'assets'
CATALOG = json.loads((ASSETS/'directions.json').read_text(encoding='utf8'))
THEMES = tuple(row['id'] for row in CATALOG)
TYPES = ('metric','bars','timeline','collection','photo','moment','months','achievement','people','map','metrics')

def check(test, msg):
    if not test:
        raise ValueError(msg)

def word(s, limit, name, allow_empty=False):
    check(isinstance(s,str) and len(s)<=limit and (allow_empty or s.strip()), f'{name} 需要 {0 if allow_empty else 1}–{limit} 个字符')

def num(v,name):
    check(type(v) in (float,int) and math.isfinite(v) and abs(v)<10**12 and round(v,3)==v, f'{name} 需要绝对值小于 10¹²、最多 3 位小数的数字')

def photo(item, base):
    if not item.get('photo'):
        return
    path=item['photo']
    check(isinstance(path,str),'照片应为文件路径或图片 data URL')
    if re.fullmatch(r'data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*',path):
        return
    f=(base/path).resolve()
    check(f.is_relative_to(base.resolve()), '请把图片放在输入文件所在目录或其子目录内')
    check(f.suffix.lower() in ['.jpg','.jpeg','.png','.webp'] and f.is_file(), '需要本地 JPG、PNG 或 WebP 图片')
    b=f.read_bytes()
    ext='jpeg' if b.startswith(b'\xff\xd8') else 'png' if b.startswith(b'\x89PNG\r\n') else 'webp' if b[:4]==b'RIFF' and b[8:12]==b'WEBP' else None
    check(ext,'无法识别图片')
    item['photo']='data:image/'+ext+';base64,'+base64.b64encode(b).decode('ascii')

def validate(d,base,custom=False):
    check(isinstance(d,dict),'输入应为 JSON 对象')
    check(custom or d.get('theme') in THEMES,'theme 请选择 '+', '.join(THEMES))
    if 'introSeconds' in d:
        seconds=d['introSeconds']
        check(type(seconds) in (int,float) and 2<=seconds<=20 and round(seconds,1)==seconds,'introSeconds 需要 2–20 秒，最多一位小数')
    check(isinstance(d.get('example'),bool),'请明确 example 是 true 还是 false')
    for flag in ('poster','pagePosters'):
        check(isinstance(d.get(flag,True),bool),flag+' 只能为布尔值')
    if d.get('poster') is False:d.setdefault('ending','')
    for k,length in [('year',9),('period',32),('brand',14),('intro',25),('ending',26)]:
        word(d.get(k),length,k,k=='ending' and d.get('poster') is False)
    check(isinstance(d.get('title'),list) and len(d['title'])==2,'title 需要两段短标题')
    for a in d['title']:word(a,6,'title')
    check(isinstance(d.get('pages'),list) and 1<=len(d['pages'])<=12,'需要 1–12 个内容页')
    if 'brandColor' in d:check(isinstance(d['brandColor'],str) and re.fullmatch('#[0-9a-fA-F]{6}',d['brandColor']),'brandColor 需要 # 与六位十六进制颜色')
    if d.get('logo'):
        logo=dict(photo=d['logo'])
        photo(logo,base)
        d['logo']=logo['photo']
    if 'editions' in d:
        check(isinstance(d['editions'],list) and 1<=len(d['editions'])<=6,'读者版本需 1–6 组')
        ids=[p.get('storyId') for p in d['pages'] if isinstance(p,dict)]
        check(len(ids)==len(d['pages']) and all(isinstance(x,str) and x for x in ids) and len(set(ids))==len(ids),'每章需要唯一 storyId')
        for v in d['editions']:
            check(isinstance(v,dict) and isinstance(v.get('order'),list) and all(isinstance(x,str) for x in v['order']) and sorted(v['order'])==sorted(ids),'order 须覆盖全部章节且不重复')
            for key,limit in [('name',10),('intro',25),('ending',26)]:word(v.get(key),limit,key)
            check(isinstance(v.get('title'),list) and len(v['title'])==2,'读者版本标题要分两段')
            for part in v['title']:word(part,6,'标题')
        check(d['editions'][0]['order']==ids and all(d['editions'][0][k]==d[k] for k in ('title','intro','ending')),'第一版的标题、引言、结语和顺序应和主稿一致')
    photo(d,base)
    count=0
    hero_count=0
    for i,p in enumerate(d['pages'],1):
        key=f'第 {i} 页'
        check(isinstance(p,dict) and p.get('type') in TYPES, key+' type 请选择 '+', '.join(TYPES))
        moment=p['type']=='moment'
        for k,length in [('label',10),('heading',12 if moment else 24),('text',36)]:
            word(p.get(k),length,key+' '+k)
        check(len(p['text'].splitlines())<=2 and ('\n' not in p['text'] or max(map(len,p['text'].splitlines()))<=19),key+' 正文手动分行时每行最多 19 字，最多两行')
        if moment:
            check(not any(k in p for k in ('value','unit','items','notes','baseline','partsOfTotal')),key+' 瞬间页只需短名、标题和正文，可附照片')
            p.setdefault('share',False)
        else:
            word(p.get('unit'),6,key+' unit',True)
            num(p.get('value'),key+' value')
        check(isinstance(p.get('share',True),bool),key+' share 只能为布尔值')
        check(isinstance(p.get('summary',True),bool),key+' summary 只能为布尔值')
        count+=int(p.get('share',True) and p.get('summary',True))
        check(isinstance(p.get('hero',False),bool),key+' hero 只能为布尔值')
        if p.get('hero'):
            hero_count+=1
            check(hero_count==1 and p.get('share',True) and p.get('summary',True),key+' 总海报主角只能指定一个已选的公开章节')
        photo(p,base)
        typ=p['type']
        if 'baseline' in p:
            num(p['baseline'],key+' 原值')
            check(typ=='metric' and min(p['baseline'],p['value'])>=0,key+' 原值对比仅支持非负指标')
        if 'partsOfTotal' in p:check(typ=='bars' and isinstance(p['partsOfTotal'],bool),key+' partsOfTotal 仅用于条形图')
        if typ=='months':
            values=p.get('months')
            check(isinstance(values,list) and len(values)==12 and all(v is None or type(v) is int and v>=0 for v in values),key+' months 需按一月至十二月提供 12 个非负整数或 null')
            known=[v for v in values if v is not None]
            check(known and sum(known)==p['value'],key+' 需要至少一个已知月份，合计须与 value 相同')
            check(not any(k in p for k in ('items','notes','photo')),key+' 月历页使用 months，不附明细或照片')
            continue
        if typ in ('metric','photo','moment','achievement'):
            check(not any(k in p for k in ('items','notes','months')),key+' 此版式不使用明细或月份')
            continue
        values=p.get('items')
        limit={'bars':5,'people':4,'metrics':4,'map':5}.get(typ,6)
        check(isinstance(values,list) and 1<=len(values)<=limit,key+' 明细数量有误')
        if "notes" in p:
            check(isinstance(p["notes"],list) and len(p["notes"])==len(values),key+" notes 需要与明细一一对应")
            for note in p["notes"]:word(note,30,key+" 点击文案")
        for item in values:
            if typ=='collection':
                word(item,9,key+' 标签')
            elif typ in ('people','map','metrics'):
                numeric=typ=='metrics'
                check(isinstance(item,list) and len(item)==(3 if numeric else 2),key+' 明细列数不对')
                word(item[0],8,key+' 明细名')
                if numeric:
                    num(item[1],key+' 指标值')
                    word(item[2],6,key+' 指标单位',True)
                else:
                    word(item[1],12,key+' 说明')
            else:
                check(isinstance(item,list) and len(item)==2,key+' 明细需为二元数组')
                word(item[0],10 if typ=='bars' else 6,key+' 明细名')
                if typ=='bars':
                    num(item[1],key+' 条形值')
                    check(item[1]>=0,key+' 负数请改用独立指标页或设计双向图')
                else:
                    word(item[1],18,key+' 事件')
        if p.get('partsOfTotal'):check(abs(sum(v[1] for v in values)-p['value'])<.00001,key+' 分项合计与总数不一致')
    check(d.get('poster') is False or count<=6,'总海报最多展示 6 项，其余页面设 summary 为 false')

def public_story(d):
    """Only explicitly opted-in chapters. Drop notes, photos, logos and extra metadata."""
    result={k:d[k] for k in ('theme','year','period','example','brand','brandColor','title','intro',
                              'ending','poster','pagePosters','introSeconds') if k in d}
    common=('type','label','heading','text','summary','hero','share')
    result['pages']=[]
    for p in d['pages']:
        if p.get('share') is not True:
            continue
        allowed=common+('value','unit','baseline','partsOfTotal','items')
        if p.get('type')=='months':
            allowed+=('months',)
        result['pages'].append({k:p[k] for k in allowed if k in p})
    check(result['pages'],'没有明确设置 share:true 的公开章节')
    return result

def save_html(target, content, budget=None):
    data=content.encode('utf8')
    if budget is not None:
        check(budget>0 and len(data)<=budget*1024,f'成品 {len(data)} 字节，超出 {budget} KiB 预算')
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(data)
    print(target.resolve(),len(data),'bytes')

def resources(themes):
    # The studio shares resources across previews. A standalone report keeps one set.
    path=ASSETS/'fonts'
    def uri(file,mime):
        return 'data:'+mime+';base64,'+base64.b64encode(file.read_bytes()).decode('ascii')
    def font(name,family,weight,file):
        notice=(path/f'{name}-OFL.txt').read_text(encoding='utf8')
        src=uri(path/file,'font/woff2')
        return f'/* {notice} */\n@font-face{{font-family:"{family}";font-weight:{weight};font-display:swap;src:url({src}) format("woff2")}}'
    css,art,faces={},{},{}
    for theme in themes:
        key=('brush' if theme=='breeze' else 'serif' if theme in
             ('bloom','cinema') else 'sans')
        number='lora' if key!='sans' else 'barlow-condensed'
        faces[theme]=[key,number]
        if key not in css:
            css[key]=font('year-'+key,'Year-'+key,{'serif':600,'brush':400,'sans':700}[key],'year-'+key+'.woff2')
        if number not in css:
            weight=500 if number=='lora' else 700
            css[number]=font(number,'Lora' if number=='lora' else 'Barlow Condensed',weight,f'{number}-latin-{weight}-normal.woff2')
        if theme in ('bloom','breeze','reel','cinema','vault','memory','trail','form','diorama'):
            parts=('', '-1') if theme in ('form','trail','diorama') else ('','-1','-2','-3')
            if theme=='cinema':parts+=('-night','-dawn','-cabin','-station','-sea','-coast','-platform')
            def illustration(s):
                file=ASSETS/'art'/(theme+s+'.webp')
                if file.is_file():
                    return uri(file,'image/webp')
                from landscapes import scene
                return 'data:image/svg+xml;base64,'+base64.b64encode(scene(theme,s).encode()).decode()
            art[theme]=' '.join(illustration(s) for s in parts)
    return dict(css=css,art=art,faces=faces)

def dress(shell,theme):
    if '/*__OFFLINE_FONTS__*/' not in shell:
        return shell
    pack=resources([theme])
    return (shell.replace('/*__OFFLINE_FONTS__*/','\n'.join(pack['css'].values()))
            .replace('__TYPEFACE__',pack['faces'][theme][0])
            .replace('__PLATES__',pack['art'].get(theme,'')))

def render(d, shell, engine):
    check(shell.count('__STORY_ENGINE__')==1 and shell.count('__STORY_JSON__')==1,'外壳应包含两个模板插槽')
    d={k:v for k,v in d.items() if k not in ('editions','currentView')}
    data=json.dumps(d,ensure_ascii=False,separators=(',',':'),allow_nan=False).replace('<','\\u003c')
    return dress(shell,d.get('theme','bloom')).replace('__STORY_ENGINE__',engine).replace('__STORY_JSON__',data)

def studio(samples, shell, engine, options=None):
    def safe(value):
        return json.dumps(value,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    tpl=(ASSETS/'studio.html').read_text(encoding='utf8')
    slots={'__PACKS__':safe(resources(THEMES)),'__RENDERER__':engine,'__SHELL__':safe(shell),'__SAMPLES__':safe(samples),
           '__CATALOG__':safe(CATALOG),'__OPTIONS__':safe(options or {})}
    return re.sub('|'.join(slots),lambda m:slots[m[0]],tpl)

def main():
    a=argparse.ArgumentParser(description=__doc__)
    a.add_argument('data',type=Path)
    a.add_argument('-o','--output',type=Path,required=True)
    a.add_argument('--theme',choices=(*THEMES,'all'))
    a.add_argument('--public',action='store_true',help='Keep only explicitly shared chapters, without photos, notes or custom fields')
    a.add_argument('--max-kib',type=int,help='Refuse oversized outputs before writing')
    a.add_argument('--guide',action='store_true',help='Create a local three-direction comparison and editable H5 exporter')
    a.add_argument('--picks',help='Three different theme IDs, comma separated, in the requested order for --guide')
    a.add_argument('--topic',default='',help='Optional scenario for --guide')
    a.add_argument('--mood',choices=['帮我定','简洁','温暖','动感','电影','好玩','科技'],default='帮我定')
    a.add_argument('--engine',type=Path,help='Use a custom renderer implementing yearEngine(root,cfg)')
    a.add_argument('--shell',type=Path,default=ASSETS/'shell.html')
    args=a.parse_args()
    try:
        d=json.loads(args.data.read_text(encoding='utf-8-sig'))
        check(isinstance(d,dict),'输入应为 JSON 对象')
        if args.public:
            check(not args.guide and not args.engine and args.shell==ASSETS/'shell.html','公开版仅支持内置独立页')
            check(isinstance(d.get('pages'),list) and all(isinstance(p,dict) for p in d['pages']),'pages 需要章节列表')
            d=public_story(d)
        engine=(args.engine or ASSETS/'engine.js').read_text(encoding='utf8')
        shell=args.shell.read_text(encoding='utf8')
        check(args.output.suffix.lower()=='.html','输出文件名应以 .html 结尾')
        picks=[k.strip() for k in args.picks.split(',')] if args.picks else []
        if picks:
            check(args.guide and len(picks)==len(set(picks))==3 and set(picks)<=set(THEMES),'--picks 只和 --guide 一起使用，填写三个不同的内置模板代码')
        if args.guide:
            check(not args.engine and args.shell==ASSETS/'shell.html' and not args.theme,'--guide 使用内置样式自动推荐，请勿和 --theme、--engine、--shell 一起使用')
            d.setdefault('theme','bloom')
            validate(d,args.data.parent)
            target=args.output
            result=studio([d],shell,engine,dict(custom=True,topic=args.topic,mood=args.mood,picks=picks))
            save_html(target,result,args.max_kib)
            return
        for theme in THEMES if args.theme=='all' else [args.theme]:
            if theme:d['theme']=theme
            validate(d,args.data.parent,bool(args.engine))
            target=args.output
            if args.theme=='all':target=target.with_name(target.stem+'-'+theme+'.html')
            save_html(target,render(d,shell,engine),args.max_kib)
    except (ValueError,OSError,OverflowError) as exc:a.error(str(exc))
if __name__=='__main__':
    main()
