# Builds the two single-file tools (for Claude links) and the installable iPhone web app.
# usage: python3 build.py <src dir> <out dir>      (app goes to <out>/app/)
import sys,os,json,hashlib,shutil
src=sys.argv[1]; out=sys.argv[2]
head=open(os.path.join(src,'head.html'),encoding='utf-8').read()
parts=[open(os.path.join(src,f),encoding='utf-8').read() for f in ('data.js','engine.js','ui.js')]
FONTS='''<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap" rel="stylesheet">'''
APPFONT='<style>:root{--ff:-apple-system,BlinkMacSystemFont,system-ui,"Segoe UI",Roboto,sans-serif;--ffu:"Noto Nastaliq Urdu",-apple-system,system-ui,sans-serif}</style>'
SPEC={'cow':dict(title='Crossbred cow purchase tool',file='Crossbred_Cow_Purchase_Tool.html',dir='cow',short='Buy Cow',name='Cow purchase check',bg='#0f5c4d'),
      'buf':dict(title='Buffalo purchase tool',file='Buffalo_Purchase_Tool.html',dir='buffalo',short='Buy Buffalo',name='Buffalo purchase check',bg='#24323e')}
def page(sp,app):
    c=SPEC[sp]
    pwa=''
    if app:
        pwa=f'''<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" type="image/png" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="{c['short']}">
<meta name="theme-color" content="#0f5c4d" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#12302a" media="(prefers-color-scheme: dark)">
'''
    h=head.replace('__TITLE__',c['title']).replace('__FONTS__','' if app else FONTS).replace('__PWAHEAD__',pwa)
    if app: h=h.replace('</head>',APPFONT+'\n</head>',1)
    return h+'<script>\n{\nconst SP="%s",APP=%s;\n'%(sp,'true' if app else 'false')+'\n'.join(parts)+'\n}\n</script>\n</body>\n</html>\n'
for sp,c in SPEC.items():
    html=page(sp,False)
    open(os.path.join(out,c['file']),'w',encoding='utf-8').write(html)
    print(c['file'],len(html.encode('utf-8')))
# ---- installable web app ----
icons=os.path.join(src,'icons')
appdir=os.path.join(out,'app'); os.makedirs(appdir,exist_ok=True)
for sp,c in SPEC.items():
    d=os.path.join(appdir,c['dir']); os.makedirs(d,exist_ok=True)
    html=page(sp,True)
    open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(html)
    for n in (180,192,512):
        shutil.copyfile(os.path.join(icons,f'{sp}-{n}.png'),os.path.join(d,f'icon-{n}.png'))
    man={"id":"./","name":c['name'],"short_name":c['short'],"start_url":"./","scope":"./","display":"standalone",
         "background_color":"#eef3f0","theme_color":"#0f5c4d","lang":"en",
         "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]}
    mtxt=json.dumps(man,indent=1)
    open(os.path.join(d,'manifest.webmanifest'),'w').write(mtxt)
    ver=hashlib.sha1((html+mtxt).encode()).hexdigest()[:10]
    sw=f'''// Offline support: keeps the app on the phone so it opens without signal.
const PRE="{sp}-",V=PRE+"{ver}";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:"reload"}})))).then(()=>self.skipWaiting()))}});
self.addEventListener("activate",e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))}});
self.addEventListener("fetch",e=>{{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==="navigate"){{e.respondWith(caches.open(V).then(c=>c.match("./index.html")).then(m=>m||fetch(r)));return}}
 e.respondWith(caches.match(r,{{ignoreSearch:true}}).then(m=>m||fetch(r)));
}});
'''
    open(os.path.join(d,'sw.js'),'w').write(sw)
    print('app/'+c['dir'],len(html.encode('utf-8')),ver)
shutil.copyfile(os.path.join(src,'landing.html'),os.path.join(appdir,'index.html'))
shutil.copyfile(os.path.join(icons,'cow-180.png'),os.path.join(appdir,'cow.png'))
shutil.copyfile(os.path.join(icons,'buf-180.png'),os.path.join(appdir,'buffalo.png'))
open(os.path.join(appdir,'.nojekyll'),'w').write('')
print('app/index.html')
