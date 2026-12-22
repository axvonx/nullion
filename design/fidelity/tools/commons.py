# Search Wikimedia Commons and download candidates with their licences, for a reference board.
#   python3 -I tools/commons.py "<search>" <out-dir> <prefix> [n=8]
# Writes <out-dir>/<prefix>-<k>.jpg (up to 960 px wide) and appends to <out-dir>/candidates.json:
# file, title, author, licence, url. Keeps only licences we may store: public domain, CC0, CC BY, CC BY-SA.
# Look at every file before using it; delete the ones you don't use.
import json, pathlib, re, sys, time, urllib.parse, urllib.request
UA = {'User-Agent': 'nullion-art-refs/0.2 (reference boards for a game prototype)'}
q, out, prefix = sys.argv[1], pathlib.Path(sys.argv[2]), sys.argv[3]
n = int(sys.argv[4]) if len(sys.argv) > 4 else 8
out.mkdir(parents=True, exist_ok=True)
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == 3: raise
            time.sleep(5 * (k + 1))
u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': 'filetype:bitmap ' + q, 'gsrnamespace': 6, 'gsrlimit': n * 2, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 960})
res = json.loads(get(u))
if 'error' in res: raise SystemExit(f"Commons refused the search ({res['error'].get('code')}: {res['error'].get('info')}); wait and retry")
pages = sorted(res.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))
if not pages: raise SystemExit(f'Commons found nothing for {q!r} (or is throttling: try again later or another source)')
ok = re.compile(r'public domain|^pd|cc0|cc[ -]by(?![ -]?nc)(?![ -]?nd)', re.I)
cj = out / 'candidates.json'
cands = json.loads(cj.read_text()) if cj.exists() else []
got = 0
for p in pages:
    if got >= n: break
    ii = p['imageinfo'][0]; md = ii.get('extmetadata', {})
    lic = md.get('LicenseShortName', {}).get('value', '')
    if not ok.search(lic): continue
    fn = f'{prefix}-{got}.jpg'
    (out / fn).write_bytes(get(ii['thumburl']))
    author = re.sub('<[^>]+>', '', md.get('Artist', {}).get('value', '?')).strip()[:100]
    cands.append({'file': fn, 'title': p['title'].removeprefix('File:'), 'author': author, 'licence': lic, 'url': ii['descriptionurl'], 'query': q})
    got += 1
cj.write_text(json.dumps(cands, indent=1))
print(f'{prefix}: {got} kept of {len(pages)} found for {q!r}')
if not got: raise SystemExit(f'none of the {len(pages)} results had a licence we may store')
