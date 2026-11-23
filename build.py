# Builds index.html (store 23073 plan-accurate walkthrough) and index.prev.html (old stocking prototype). Each is a single self-contained index.html (works from file://): inlines three.js r128 (UMD/global),
# the shared store data model (copied from ../cashier-next/src/store-model.js) and the game's SKU catalog.
import argparse,re,sys,os,shutil
from pathlib import Path
here=os.path.dirname(os.path.abspath(__file__));os.chdir(here)
parser=argparse.ArgumentParser(description='Build the standalone Store 23073 walkthrough.')
parser.add_argument('--prev',action='store_true',help='also rebuild the frozen stocking prototype')
parser.add_argument('--offline-dir',type=Path,help='write a standalone package with local model, material, brand, and bay assets into a new or empty directory')
args=parser.parse_args()
src2d='../cashier-next/src'
# refresh copied model + catalog from the 2D build (read-only use of the 2D files)
if os.path.exists(src2d+'/store-model.js'): shutil.copy(src2d+'/store-model.js','src/store-model.js')
if os.path.exists(src2d+'/game.html'):
    g=open(src2d+'/game.html',encoding='utf8').read()
    m=re.search(r'const RAW=\[[\s\S]*?\]\];',g)
    if not m: sys.exit('catalog not found')
    open('src/catalog.js','w',encoding='utf8').write('/* generated from the 2D build catalog */\nvar RAW_CATALOG='+m.group(0)[len('const RAW='):]+'\n'+
'''function hash32(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
var CATALOG=RAW_CATALOG.map(function(r,i){var p=r[4].split('|'),fl=p[0],hol=p[1];var it={id:i,name:r[0],price:r[2],cat:r[3],tax:fl.indexOf('t')>=0,ebt:fl.indexOf('e')>=0,hol:hol||null};
 var pm=fl.match(/p(\\d{4})/);if(pm)it.plu=pm[1];var am=fl.match(/a(\\d\\d)/);if(am)it.age=+am[1];var hs=String(hash32(r[0]));while(hs.length<10)hs='7'+hs;it.bc=it.plu?null:('0'+hs.slice(0,10)+(i%10));return it});
''')
three_path='vendor/three.min.js'
if os.path.exists(three_path):three=open(three_path,encoding='utf8').read()
else:
    from dev_server import BASELINE,embedded_three
    three=embedded_three(BASELINE.read_text(encoding='utf8'))
parts=[open('src/'+f,encoding='utf8').read() for f in ('store-model.js','catalog.js','main.js')]
shell=open('src/shell.html',encoding='utf8').read()
addons=[open('src/'+f,encoding='utf8').read() for f in ('GLTFLoader.js','Reflector.js')]
js='<script>\n'+three+'\n</script>\n'+''.join('<script>\n'+p.replace('</script','<\\/script')+'\n</script>\n' for p in addons+parts)
out=shell.replace('<!--SCRIPTS-->',js)
# old stocking prototype (placeholder scaffold) kept as the fallback build
# index.prev.html is frozen (kept as is); rebuild it only with: python3 build.py --prev
if args.prev:
    open('index.prev.html','w',encoding='utf8').write(out);print('index.prev.html',len(out)//1024,'KB')
# Store 23073 has a single editable source: world/store-23073/world.base.json plus its reviewed edits.
import json,subprocess
try:subprocess.run(['node','tools/world_compile.js'],check=True)
except FileNotFoundError:sys.exit('node is required to compile world/store-23073/*.json (tools/world_compile.js)')
import base64
if os.path.exists('src/plan-underlay.jpg'):
    ub=base64.b64encode(open('src/plan-underlay.jpg','rb').read()).decode()
    # Rectified crop of plan photo 01 (sales floor + staff rooms only), feet bounds.
    under='var PLAN_UNDERLAY={x0:-25,x1:109.5,y0:-8,y1:71,src:"data:image/jpeg;base64,'+ub+'"};\n'
else:
    from dev_server import BASELINE,underlay_from
    under=underlay_from(BASELINE.read_text(encoding='utf8'))+'\n'
sim=open('src/sim.html',encoding='utf8').read()  # copy of ../cashier-next/index.html (not modified); bridge injected below
k=sim.rfind('</body>');sim=sim[:k]+'<script>\n'+open('src/sim-bridge.js',encoding='utf8').read()+'\n</script>\n'+sim[k:]
simjs='var SIM_HTML='+json.dumps(sim).replace('</','<\\/')+';\n'
s3d=open('src/store3d.js',encoding='utf8').read().replace('/*@CHECKOUT@*/',open('src/bay-imagery.js',encoding='utf8').read()+open('src/checkout3d.js',encoding='utf8').read()+open('src/rooms3d.js',encoding='utf8').read()+open('src/exterior3d.js',encoding='utf8').read()+open('src/mobile3d.js',encoding='utf8').read()+open('src/doors3d.js',encoding='utf8').read()+open('src/perf3d.js',encoding='utf8').read()+open('src/settings3d.js',encoding='utf8').read()+open('src/audio3d.js',encoding='utf8').read()+open('src/freight3d.js',encoding='utf8').read())
parts3=[under,simjs]+[open('src/'+f,encoding='utf8').read() for f in ('brand.js','layout-23073.js','world-23073.js','merch.js','merch-photos.js','merch-estimated.js','freezer-wall.js','sku.js','freight-model.js')]+[s3d]
js3='<script>\n'+three+'\n</script>\n'+''.join('<script>\n'+p.replace('</script','<\\/script')+'\n</script>\n' for p in addons+parts3)
out3=open('src/shell3d.html',encoding='utf8').read().replace('<!--SCRIPTS-->',js3)
for brand_asset,brand_mime in (('loose_change_depot_static_lockup.png','image/png'),('lockup_original_crop.png','image/png'),('monogram_from_original_gif.png','image/png'),('loose_change_depot_brand_intro.gif','image/gif'),('icon_16.png','image/png'),('icon_32.png','image/png'),('icon_48.png','image/png'),('icon_180.png','image/png'),('icon_192.png','image/png'),('icon_512.png','image/png')):
    asset_path='/assets/brand/'+brand_asset
    asset_data=base64.b64encode(open('src/assets/brand/'+brand_asset,'rb').read()).decode('ascii')
    if asset_path not in out3:sys.exit('brand asset reference missing from build: '+brand_asset)
    out3=out3.replace(asset_path,'data:'+brand_mime+';base64,'+asset_data)
for app_asset,brand_mime in (('icon-lc-v3-16.png','image/png'),('icon-lc-v3-32.png','image/png'),('icon-lc-v3-48.png','image/png'),('apple-touch-icon-lc-v3.png','image/png'),('icon-lc-v3-192.png','image/png'),('icon-lc-v3-512.png','image/png')):
    asset_path='/app/icons/'+app_asset
    asset_data=base64.b64encode(open('src/app/icons/'+app_asset,'rb').read()).decode('ascii')
    out3=out3.replace(asset_path,'data:'+brand_mime+';base64,'+asset_data)
open('index.html','w',encoding='utf8').write(out3)
print('index.html',len(out3)//1024,'KB')
if args.offline_dir:
    offline=args.offline_dir.expanduser().resolve()
    if offline.exists() and any(offline.iterdir()):sys.exit('Refusing to overwrite non-empty offline build directory: '+str(offline))
    offline.mkdir(parents=True,exist_ok=True)
    (offline/'assets').mkdir(exist_ok=True)
    shutil.copytree(os.path.join(here,'src','assets'),offline/'assets',dirs_exist_ok=True)
    shutil.copytree(os.path.join(here,'src','models'),offline/'assets'/'models',dirs_exist_ok=True)
    for name in ('babycare-package-atlas.jpg','bread-package-atlas.png'):
        shutil.copyfile(os.path.join(here,'src',name),offline/'assets'/name)
    shutil.copytree(os.path.join(here,'src','app','icons'),offline/'app'/'icons',dirs_exist_ok=True)
    (offline/'register').mkdir(exist_ok=True)
    offline_sim=re.sub(r'(?<!\.)/assets/','../assets/',sim)
    (offline/'register'/'index.html').write_text(offline_sim,encoding='utf8')
    offline_html=re.sub(r'(?<!\.)/assets/','./assets/',out3)
    offline_html=re.sub(r'(?<!\.)/app/icons/','./app/icons/',offline_html)
    (offline/'index.html').write_text(offline_html,encoding='utf8')
    (offline/'README.md').write_text('# Loose Change Depot standalone offline build\n\nThis package includes the local model, PBR material, brand, and bay image assets. To run without an internet connection, serve this directory locally with `python3 -m http.server 8000` and open `http://127.0.0.1:8000/`. Optional GLB models remain lazy-loaded by the simulator.\n',encoding='utf8')
    print('offline package',offline,'files',sum(1 for p in offline.rglob('*') if p.is_file()),'bytes',sum(p.stat().st_size for p in offline.rglob('*') if p.is_file()))
