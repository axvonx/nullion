# ask.py: every shuffled row to a fresh reader (lean claude -p, no tools, the picture inline); prints how near each order came
import base64,json,subprocess,re,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
D='/Users/axvon/nullion/.lavish/achievements/3d/out/';S=json.load(open(D+'shuffles.json'))
Q="These are seven badges from the achievements menu of a computer game, labelled A to G. Each belongs to a different rarity. Put them in order from the most common to the rarest, judging only by the picture. Reply with the seven letters in order, most common first, separated by spaces, then one short sentence on what told you."
def ask(k):
    m={'type':'user','message':{'role':'user','content':[{'type':'image','source':{'type':'base64','media_type':'image/png','data':base64.b64encode(open(D+f'r-{k}.png','rb').read()).decode()}},{'type':'text','text':Q}]}}
    r=subprocess.run(['claude','-p','--model','sonnet','--tools','','--setting-sources','','--no-session-persistence','--disable-slash-commands','--system-prompt','You look at pictures and answer briefly.','--input-format','stream-json','--output-format','stream-json','--verbose'],input=json.dumps(m)+'\n',capture_output=True,text=True,cwd=tempfile.gettempdir(),timeout=300)
    res=[json.loads(l) for l in r.stdout.splitlines() if l.startswith('{')]; t=[x for x in res if x.get('type')=='result']
    if not t or t[0].get('is_error'): return k,None,(r.stdout+r.stderr)[-400:]
    t=t[0]['result']; ls=re.findall(r'\b([A-G])\b',t)[:7]; return k,ls if len(set(ls))==7 else None,t
with ThreadPoolExecutor(4) as ex: R=list(ex.map(ask,[k for k in S if not sys.argv[1:] or k[0] in sys.argv[1]]))
json.dump(R,open(D+'readers.json','w'),indent=1)
for k,ls,t in R:
    if not ls: print(k,'NO ANSWER',t); continue
    o=[S[k]['ABCDEFG'.index(l)] for l in ls]; inv=sum(o[i]>o[j] for i in range(7) for j in range(i+1,7)); print(k,o,'pairs wrong',inv,'|',' '.join(t.split())[14:190])
