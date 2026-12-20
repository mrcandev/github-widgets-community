from pathlib import Path
import json,base64,zipfile
public=Path('public')
def enc(p):
 return 'data:image/svg+xml;base64,'+base64.b64encode(p.read_bytes()).decode()
def rows(p):
 return dict((a[0],a[1:]) for a in [x.split('|') for x in Path(p).read_text().splitlines()])
data=dict(credit=Path('licenses/devicon.txt').read_text(),labels=rows('labels.txt'),ui=rows('public/ui.txt'),flags={p.stem:enc(p) for p in Path('public/flags').glob('*.svg')},sample=json.loads(Path('preview.json').read_text()),apiBase='',icons={k:enc(Path('logos/'+v+'.svg')) for k,v in json.loads(Path('icons.json').read_text()).items()})
def js():
 return 'const SITE='+json.dumps(data,ensure_ascii=False).replace('<','\\u003c')+';'
(public/'site-data.js').write_text(js())
with zipfile.ZipFile(public/'actions-kit.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
 for p in ['generator.js','labels.txt','cards.js','icons.json','github.js','calendar.js','licenses/devicon.txt',*Path('logos').glob('*.svg')]:
  z.write(p)
 z.write('LICENSE')
 z.write('NOTICE')
 z.write('licenses/flags.txt')
 z.write('cards.yml.example','.github/workflows/cards.yml')
 for doc in ['guide.html','guide-en.html','guide.css']:
  content=(public/doc).read_text().replace('href="./?lang=', 'href="https://widgets.mrcan.dev/?lang=').replace('href="actions-kit.zip"','href="https://widgets.mrcan.dev/actions-kit.zip"')
  z.writestr('public/'+doc,content)
