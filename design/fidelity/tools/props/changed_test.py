"""python3 tools/props/changed_test.py (from the fidelity folder): does changed.mjs tell what an edit touches? See README.md. Needs no browser."""
import json,pathlib,shutil,subprocess,tempfile
F=pathlib.Path('.').resolve(); T=pathlib.Path(tempfile.mkdtemp()); (T/'tools/props').mkdir(parents=True); (T/'props3t').mkdir(); shutil.copy(F/'tools/props/changed.mjs',T/'tools/props/changed.mjs')
def run(l,edit=None,page=None,props=None):
    src=(F/f'props3t/{l}.play.js').read_text(); P=(F/f'layer-{l}.html').read_text(); new=src
    if edit: a,b=edit; assert src.count(a)==1,(l,src.count(a),a); new=src.replace(a,b)
    assert P.count(src)==1; P=P.replace(src,new)
    pr=F/f'props3t/{l}.js'
    if pr.exists():
        t=pr.read_text(); u=t+props if props else t; P=P.replace(t,u); (T/f'props3t/{l}.js').write_text(u)
    if page: assert P.count(page[0])>=1; P=P.replace(page[0],page[1],1)
    (T/f'props3t/{l}.play.js').write_text(new); (T/f'layer-{l}.html').write_text(P)
    r=subprocess.run(['node',str(T/'tools/props/changed.mjs'),l],capture_output=True,text=True); assert r.returncode==0,r.stderr[-600:]; return json.loads(r.stdout)
def what(l,**k):
    a,b=run(l),run(l,**k); return ('ALL' if a['all']!=b['all'] else ''),sorted(q for q in {*a['k'],*b['k']} if a['k'].get(q)!=b['k'].get(q)),sorted(q for q in a['spot'] if a['spot'][q]!=b['spot'].get(q))
R='ring-2'; ok=True
def t(name,want,l=R,**k):
    global ok; g=what(l,**k); good=want(g); ok&=good; print('ok  ' if good else 'FAIL',name,'->',(g[0],g[1][:6],g[2]))
t('a size',lambda g:g==('',['elephant-ring-2'],[]),edit=("'elephant-ring-2': 1.4","'elephant-ring-2': 1.5"))
t('a new size',lambda g:g==('',['magpie-ring-2'],[]),edit=("'elephant-ring-2': 1.4","'magpie-ring-2': 1.1, 'elephant-ring-2': 1.4"))
t('a place',lambda g:not g[0] and g[2]==['l1'] and g[1]==['lost-time-ring-2'],edit=('at: [-5.64, 0.66, 7.83]','at: [-5.5, 0.66, 7.83]')) # and the walker
t('a colour',lambda g:g==('',[],[]),edit=("ramp: ['#0c0c0c'","ramp: ['#0d0c0c'"))
t('a comment',lambda g:g==('',[],[]),edit=('// five greys','// 5 greys'))
t("a helper of the turtle's way",lambda g:g==('',['lost-time-ring-2'],[]),edit=('REACH = 0.14','REACH = 0.15'))
t('a helper of helpers (st)',lambda g:not g[0] and set(g[1])=={'lost-time-ring-2','b6-r2-padlock-ring-2'},edit=('return k * k * (3 - 2 * k)','return k * k * (3 - 2.1 * k)'))
t("the padlock's act",lambda g:g==('',['b6-r2-padlock-ring-2'],[]),edit=('Math.sin(k * 80)','Math.sin(k * 70)'))
t('the floor',lambda g:g[0]=='ALL',edit=('floor: 0,','floor: 0.1,'))
t("a prop's file",lambda g:g==('',[],[]),props='\n// x')
t('shared code',lambda g:g[0]=='ALL',page=('P3C.layer = (layer, d) => {','P3C.layer = (layer, d) => { 1;'))
t('a lane',lambda g:g==('',['lost-time-ring-2'],[]),edit=("z: 5.85, start: 0.2","z: 5.9, start: 0.2"))
src=(F/'props3t/firmware.play.js').read_text(); i=src.index('dress:'); print('   dress:',src[i:i+60].replace('\n',' '))
t('the scenery a layer adds',lambda g:g[0]=='ALL',l='firmware',edit=(src[i:i+400],src[i:i+400].replace('=> {','=> { 1;',1)))
shutil.rmtree(T); print('all good' if ok else 'SOMETHING IS WRONG'); raise SystemExit(not ok)
