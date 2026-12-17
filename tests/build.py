from pathlib import Path
import json, subprocess, sys, tempfile
root=Path(__file__).resolve().parents[1]
s=root
catalog=json.loads((s/'assets/directions.json').read_text(encoding='utf8'))
samples=list((s/'assets/samples').glob('*.json'))
assert len(samples)>=10 and {t['id'] for t in catalog}=={'rush','form','trail','diorama','memory','reel','breeze','bloom','cinema','vault'}
sequences=set()
for theme in {t['id'] for t in catalog}-{'cinema'}:
 story=json.loads((s/f'assets/samples/{theme}-story.json').read_text(encoding='utf8'))
 assert story['example'] and story['theme']==theme
 assert len(story['pages'])==7
 assert story['pages'][3]['type']=='achievement'
 assert 'baseline' in story['pages'][1] and all('notes' in p for p in story['pages'] if 'items' in p)
 sequences.add(tuple(p['type'] for p in story['pages']))
assert len(sequences)==9
with tempfile.TemporaryDirectory() as tmp:
 out=Path(tmp)
 for sample in samples:
  spec=json.loads(sample.read_text(encoding='utf8'))
  assert spec['theme'] in {t['id'] for t in catalog}
  def run(*args):
   subprocess.run([sys.executable,str(s/'scripts/build.py'),str(sample),*args],stdout=subprocess.PIPE,check=True)
  run('--theme','all','-o',str(out/(sample.stem+'.html')))
  for row in catalog:
   assert (out/(sample.stem+'-'+row['id']+'.html')).stat().st_size>10000
  if sample.stem=='company':
   run('--guide','--picks','form,trail,cinema','-o',str(out/'demo.html'))
   guide=(out/'demo.html').read_text(encoding='utf8')
   assert 'yearEngine' in guide and '__SAMPLES__' not in guide
   for html in (guide,(out/(sample.stem+'-rush.html')).read_text(encoding='utf8')):
    assert html.count('data:font/woff2;base64,')==(5 if html==guide else 2)
    assert 'Barlow Project Authors' in html and 'SIL OPEN FONT LICENSE' in html
   assert 'Lora Project Authors' in guide and '__PACKS__' not in guide
   for key in ['bloom','reel','cinema','breeze','vault','memory','form','trail','diorama']:
    html=(out/(sample.stem+'-'+key+'.html')).read_text(encoding='utf8')
    assert sum(html.count('data:image/'+kind+';base64,') for kind in ('webp','svg+xml'))==(11 if key=='cinema' else 2 if key in ('form','trail','diorama') else 4)
    assert html.count('data:font/woff2;base64,')==2 and '__PLATES__' not in html
 print(len(samples)*len(catalog),'reports built')
 sys.path.insert(0,str(s/'scripts'))
 from build import validate
 club=json.loads((s/'assets/samples/cinema-club.json').read_text(encoding='utf8'))
 validate(club,out)
 for seconds in (2,2.2,3.7,15,20):
  validate(dict(club,introSeconds=seconds),out)
 for seconds in (True,1.9,2.01,20.1,'3',None):
  try:validate(dict(club,introSeconds=seconds),out)
  except ValueError:continue
  raise AssertionError(seconds)
 assert club['pages'][0]['share'] is False
 assert club['pages'][2]['share'] is True
 page=club['pages'][-1]
 def report(**changes):
  return dict(club,pages=[dict(page,**changes)])
 validate(report(value=0,months=[0]+[None]*11),out)
 validate(dict(club,pages=club['pages'][:1],poster=False,ending=''),out)
 for invalid in (report(value=99),report(months=[0]*11),report(months=[None]*12,value=0),
                 report(months=[-1,28]+[0]*10),report(months=[True]+[0]*11,value=1),
                 dict(club,poster=0),dict(club,pages=[dict(club['pages'][0],value=0)])):
  try:validate(invalid,out)
  except ValueError:continue
  raise AssertionError(invalid)
 summit=json.loads((s/'assets/samples/summit.json').read_text(encoding='utf8'))
 validate(summit,out)
 for bad in [dict(summit,pagePosters=0),dict(summit,pages=[dict(p,summary=True) for p in summit['pages']]),
             report(type='people',items=[['名字']]),report(type='map',items=[['地点','说明']]*6),
             report(type='metrics',items=[['指标',False,'次']]),report(type='achievement',summary='no')]:
  try:validate(bad,out)
  except ValueError:continue
  raise AssertionError(bad)
 print('story, calendar, chapter and ending checks passed')
