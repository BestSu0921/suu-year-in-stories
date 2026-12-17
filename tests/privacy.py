"""Privacy invariants for archives and local builds. No browser required."""
from pathlib import Path
import json
import subprocess
import sys
import tempfile

root=Path(__file__).resolve().parents[1]
skill=root
sys.path.insert(0,str(skill/'scripts'))
from keepsake import prepare, render

def sample(name):
    return json.loads((skill/'assets'/name).read_text(encoding='utf8'))

with tempfile.TemporaryDirectory() as work:
    tmp=Path(work)
    src=tmp/'in.json'
    dest=tmp/'report.html'
    def run(raw,script,*args,ok=True):
        src.write_text(json.dumps(raw),encoding='utf8')
        before=dest.read_bytes() if dest.exists() else None
        p=subprocess.run([sys.executable,'-B',str(skill/'scripts'/script),str(src),'-o',str(dest),*args],capture_output=True)
        assert (p.returncode==0)==ok,(args,p.stderr)
        if not ok:
            assert not dest.exists() or dest.read_bytes()==before
            assert b'Traceback' not in p.stderr
            return
        return dest.read_text(encoding='utf8')
    d=sample('samples/cinema-club.json')
    d['pages'][1]['text']='PRIVATE-UNSET'
    d['pages'][2]['memo']='PRIVATE-NESTED'
    d['pages'][3]['text']='PRIVATE-FALSE'
    d.update(extra='PRIVATE-TOP',photo='missing.jpg')
    safe=run(d,'build.py','--public')
    assert 'PRIVATE-' not in safe and 'missing.jpg' not in safe and '下周见' in safe
    assert 'PRIVATE-' not in run(d,'build.py','--public','--theme','cinema')
    for args in [('--public','--guide'),('--public','--max-kib','1')]:
        run(d,'build.py',*args,ok=False)
    d['pages'][2]['share']=False
    run(d,'build.py','--public',ok=False)
    d['photo']='../outside.png'
    run(d,'build.py',ok=False)
    r=sample('records/reading.json')
    rows=r['records']
    assert len(rows)==10 and len(set(e['date'] for e in rows))==9
    assert len(prepare(r,True)['records'])==9
    safe=run(r,'keepsake.py','--public','--max-kib','96')
    assert '折过角的那一页' not in safe and '河的另一边' in safe
    assert '折过角的那一页' in run(r,'keepsake.py')
    run(r,'keepsake.py','--max-kib','1',ok=False)
    for records in ([],[dict(rows[0],share=False)],[{'date':'2026-01-01','label':'私密'}]):
        run(dict(r,records=records),'keepsake.py','--public',ok=False)
    for invalid in [dict(r,year=True),dict(r,kind='bad'),dict(r,records=rows*2),
                    dict(r,records=[dict(rows[0],date='2026-02-29')]),
                    dict(r,records=[dict(rows[0],share=1)]),dict(r,records=[dict(rows[0],date='2025-01-01')])]:
        run(invalid,'keepsake.py',ok=False)
    assert prepare(dict(r,records=[]))['records']==[]
    leap=dict(r,year=2024,records=[dict(rows[0],date='2024-02-29',label='</script><b>')])
    assert '</script><b>' not in render(prepare(leap))
    assert len(prepare(leap)['records'])==1
print('Public subsets, invalid records, leap day, escaped input, file and size limits passed')
