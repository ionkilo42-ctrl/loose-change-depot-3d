# Merchandise audit for the store 23073 walkthrough.
# Dumps every stocked segment (walls, gondola faces, islands, endcaps, front wall, cooler doors) to MERCH-AUDIT.md and asserts:
#  - every plan label is in src/merch.js (no UNMAPPED, no console errors) and maps to the expected category
#  - every segment/endcap/door is stocked, and its products stay inside the segment's own extent, inside the shelf depth and under the fixture height
#  - segment lengths add up to the fixture length
#  - every product's label face points at the aisle (front-normal . aisle normal > 0.9) and is upright
#  - no food on non-food fixtures (G1-G13, walls, their endcaps); food only on islands, G14, coolers, food endcaps
#  - back wall / left wall stock is rendered and not culled when standing in front of it
# Then refreshes the merchandising screenshots in screens/.
import asyncio, json, sys
from playwright.async_api import async_playwright
URL='file:///workspace/cashier-3d/index.html'; SC='/workspace/cashier-3d/screens/'; OUT='/workspace/cashier-3d/MERCH-AUDIT.md'
# independent expectations (plan label -> category), written from the plan photos, not from merch.js
EXPECT={'Meat snacks/Popcorn':'meat snacks/popcorn','Nuts':'nuts','Expanded snacks':'expanded snacks','Juice-drink mix':'juice/drink mix','Chips':'chips','Value chips':'chips',
 'Frito Lay (D)':'chips','Frito Lay (A-C)':'chips','Cat food':'cat food','Wet cat food':'cat food','Dog food/Wet dog food':'dog food','Rawhide/Treats':'dog treats','Pet care/Pet toys':'pet supplies','Pet acc/Pet goods':'pet supplies',
 'Laundry detergent':'laundry','Bleach':'laundry','Fabric enhancers':'laundry','Air care':'air care','Cleaning products':'cleaning','Dish detergents':'cleaning','Soda':'soda','Water':'water',
 'Cookware':'cookware','Bath tissue':'bath tissue','Facial tissue':'facial tissue','Paper towels':'paper towels','Diapers/Box diapers/Training':'diapers','Picnic/Disposable cups':'disposable tableware',
 'Large plastics/Trash cans':'large plastics','Infants HBC':'infant HBC','Wipes/Baby food':'baby wipes + baby food','Cereal':'cereal','Coffee/Tea':'coffee/tea','Candy':'candy','Pegged candy':'candy','Bagged candy':'candy',
 'Crackers':'crackers','Cookies':'cookies','Condiments':'condiments','Vegetables':'canned vegetables','Dry soup/Soup':'soup','Prepared food/Canned meat':'canned meat','Pasta':'pasta',
 'Core toys':'toys','Greeting cards':'greeting cards','Party goods/Party balloons':'party','Cough-cold':'cough-cold','Medicines/Medicine accessories':'medicine','Dental':'dental','Cosmetics':'cosmetics','Shave':'shave',
 'Drink cooler':'cold drinks','Dairy':'dairy','Deli':'deli','Frozen food':'frozen food','Ice cream':'ice cream','EC CAT':'cat food','EC PET':'dog food','EC LAUNDRY':'laundry','EC HOUSE OF CLEAN':'cleaning'}
FOOD_FIXTURES={'I1','I2','I3','I4','I5','I6','G14'}  # plus coolers
SHOTS=[('20-I1-S-meat-snacks-popcorn.png','STORE3D.teleport(50.2,19.4,-0.62,-0.05)'),('21-I1-S-straight.png','STORE3D.teleport(54.5,20.3,0,-0.1)'),
 ('22-G7-W.png','STORE3D.teleport(44.9,52,-Math.PI/2+0.35,-0.08)'),('23-G7-E.png','STORE3D.teleport(51.6,52,Math.PI/2-0.35,-0.08)'),
 ('24-G12-W-air-care.png','STORE3D.teleport(79.6,56.5,-Math.PI/2+0.3,-0.08)'),('25-G12-E.png','STORE3D.teleport(86.7,52,Math.PI/2-0.35,-0.08)'),
 ('26-pet-aisle-G10E-G11W.png','STORE3D.teleport(71.75,30.5,-0.05,-0.05)'),('27-cat-food-G10E.png','STORE3D.teleport(71.9,44,Math.PI/2-0.3,-0.08)'),
 ('28-laundry-G11E.png','STORE3D.teleport(80,38,Math.PI/2-0.3,-0.08)'),('29-soda-G14W.png','STORE3D.teleport(93.4,40,-Math.PI/2+0.3,-0.08)'),
 ('30-back-wall-cookware.png','STORE3D.teleport(36.5,63.2,0.25,-0.1)'),('31-back-wall-tissue.png','STORE3D.teleport(66,63.2,-0.3,-0.1)'),
 ('32-back-right-endcaps.png','STORE3D.teleport(85.4,64.6,Math.PI-0.35,-0.05)'),('33-coolers-right.png','STORE3D.teleport(100.5,22,-1.2,-0.05)'),
 ('34-coolers-front.png','STORE3D.teleport(84,7,Math.PI-0.15,-0.1)'),('35-island-I4-N.png','STORE3D.teleport(85,28.4,Math.PI+0.3,-0.08)'),
 ('36-left-wall.png','STORE3D.teleport(4.2,30,Math.PI/2-0.35,-0.05)'),('37-front-wall.png','STORE3D.teleport(20,4.5,Math.PI+0.3,-0.1)')]
async def main():
  errs=[];res={}
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1280,'height':760})
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
    await pg.goto(URL);await pg.wait_for_function('window.STORE3D&&(!STORE3D.ready||STORE3D.ready())',timeout=180000)
    A=await pg.evaluate('STORE3D.audit()');unm=await pg.evaluate('STORE3D.unmapped()')
    runs=await pg.evaluate('STORE3D.runs.map(r=>({o:r.owner+" "+r.face,len:r.len,end:r.segs.length?r.segs[r.segs.length-1].a1:0,start:r.segs.length?r.segs[0].a0:0,printed:r.segs.reduce((t,s)=>t+(s.printed||0),0),scaled:r.scaled}))')
    # back wall / left wall not culled when standing in front of them
    cull={}
    for name,x,y,yaw in (('back wall',36.5,62.5,0),('left wall',4,35,1.57),('back wall right',95,62.5,0)):
      await pg.evaluate(f'STORE3D.teleport({x},{y},{yaw},0)');await pg.wait_for_timeout(300)
      cull[name]=await pg.evaluate(f'STORE3D.visibleStockNear({x},{y+ (5 if name.startswith("back") else 0)},12)')
    await pg.click('#go');await pg.evaluate("document.exitPointerLock&&document.exitPointerLock()");await pg.evaluate('STORE3D.setLow(false)')
    for fn,js in SHOTS:
      await pg.evaluate(js);await pg.wait_for_timeout(2200);await pg.screenshot(path=SC+fn)
    await b.close()
  fails=[]
  if errs: fails.append('console errors: '+'; '.join(errs[:5]))
  if unm: fails.append('UNMAPPED labels: '+'; '.join(unm))
  for r in A:
    tag=f"{r['fixture']} {r['face']} #{r['idx']} {r['label']}"
    if r['n']<=0: fails.append('EMPTY '+tag)
    else:
      if r['s0']<r['a0']-0.02 or r['s1']>r['a1']+0.02: fails.append(f"OUTSIDE SEGMENT {tag}: stock {r['s0']:.2f}-{r['s1']:.2f} vs seg {r['a0']:.2f}-{r['a1']:.2f}")
      if r['front']>0.05: fails.append(f"STICKS OUT {tag} by {r['front']:.2f} ft")
      if r['back']<-r['dep']-0.05: fails.append(f"THROUGH BACK {tag}")
      if r['top']>r['h']+0.02: fails.append(f"ABOVE FIXTURE {tag} top {r['top']:.2f} > {r['h']:.2f}")
      if r['bottom']<-0.01: fails.append(f"BELOW FLOOR {tag}")
      if r['minDot']<0.9: fails.append(f"LABEL NOT FACING AISLE {tag} dot {r['minDot']:.2f}")
      if r['upDot']<0.99: fails.append(f"LABEL NOT UPRIGHT {tag}")
    exp=EXPECT.get(r['label'])
    if exp and r['cat']!=exp: fails.append(f"CATEGORY {tag}: {r['cat']} (want {exp})")
    fx=r['fixture']
    if r['food'] and not (fx in FOOD_FIXTURES or r.get('cooler')) and r['label']!='Wipes/Baby food': fails.append('FOOD ON NON-FOOD FIXTURE '+tag)
    if fx in('I1','I2','I3','I4','I5','I6') and not r['food']: fails.append('NON-FOOD ON FOOD ISLAND '+tag)
  for r in runs:
    if abs(r['end']-r['len'])>0.01 or abs(r['start'])>0.01: fails.append(f"SEGMENTS DON'T ADD UP {r['o']}: {r['start']}..{r['end']} vs {r['len']}")
  for k,v in cull.items():
    if v<=0: fails.append('STOCK CULLED/EMPTY in front of '+k)
  # markdown table
  L=['# Merchandise audit - store 23073 (generated by tests/audit_merch.py)','',
     'Coordinates in feet (x left->right from the stockroom partition face, y front->back). a0-a1 = position along the fixture run (gondola W/E: front->back; islands N/S: west->east; back wall: left->right; left wall: front->back; endcaps: left->right as faced). Stock = extent actually covered by rendered product. dot = min(label normal . aisle normal) over every product (1 = straight at the aisle).','',
     f"Segments/endcaps/doors audited: **{len(A)}**  |  failures: **{len(fails)}**  |  stock visible in front of walls: {cull}",'']
  if fails: L+=['## FAILURES','']+['- '+f for f in fails]+['']
  L+=['| Fixture | Face | # | Plan label | Category | Food | Mode | a0-a1 (ft) | x,y start -> end | Stock extent | Items | dot | Products rendered | Note |','|---|---|---|---|---|---|---|---|---|---|---|---|---|---|']
  for r in A:
    L.append(f"| {r['fixture']} | {r['face']} | {r['idx']} | {r['label']} | {r['cat']} | {'Y' if r['food'] else ''} | {r['mode']} | {r['a0']:.2f}-{r['a1']:.2f} ({r['a1']-r['a0']:.2f}) | {r['x0']:.2f},{r['y0']:.2f} -> {r['x1']:.2f},{r['y1']:.2f} | {(r.get('s0') or 0):.2f}-{(r.get('s1') or 0):.2f} | {r['n']} | {r['minDot']:.2f} | {r['products']} | {r.get('note','')} |")
  L+=['','## Fixture run totals','','| Run | Fixture length | Segments cover | Printed sum | Scaled |','|---|---|---|---|---|']
  for r in runs: L.append(f"| {r['o']} | {r['len']:.2f} | {r['start']:.2f}-{r['end']:.2f} | {r['printed']} | {'yes *' if r['scaled'] else ''} |")
  L+=open('/workspace/cashier-3d/tests/merch-photo-notes.md').read().splitlines()
  FW=json.load(open('/workspace/cashier-3d/tests/freezer-expected.json'))
  L+=['','## Right-wall freezer doors (from 16 photos, see /workspace/dg-research/FREEZER-WALL-INVENTORY.md)','','Door 1 = back-most. Stocked from src/freezer-wall.js; checked by tests/freezer_wall.py.','','| Door | Photo | Plan | Photographed as | Groups |','|---|---|---|---|---|']
  L+=['| %d | %s | %s %s | %s | %s |'%(d['door'],d['photo'],d['plan_group'],d['plan_letter'],d['kind'],', '.join(d['groups'])) for d in FW]
  L+=['','Front-wall Drink cooler / Dairy and the 5 Deli doors on the right wall are unchanged (generic plan stock).']
  import os
  if os.path.exists('/workspace/cashier-3d/tests/sku-table.json'):
    S=json.load(open('/workspace/cashier-3d/tests/sku-table.json'))
    L+=['','## SKU / shelf-tag data (src/sku.js)','',
     'Every stocked product has a SKU record shaped like the real brand labels (store 23073): **shelf tag** = name lines, size, price, unit price, 12-digit tag code (UPC-A, 4-4-4), slot (section letter-shelf from bottom), facings, MM/YY date; **case label** = store 23073, pack, DC SKU (4-4), item number (7-5), POG line (5-digit id + module name), sort letter, case date, BSR_CGO, rotate flag, label colour.',
     '','- **Verified (real numbers, from sticker photos 01-06):** 3 items. Placed at their photographed slots in the 3D store and sold by the register at the same price.',
     '- **Estimated (%d items):** price = category estimate rounded to discount price points; UPC = placeholder in the GS1 in-store prefix 4 with a valid check digit (NOT a real product UPC); SKU / item / POG numbers = deterministic placeholders; slot and facings = where the 3D store actually puts the item. Shelf tags print "EST"; HUD says "estimated / placeholder".'%(sum(1 for s in S if s['status']!='verified')),
     '- The cashier sim gets the same table (postMessage); customer items are drawn from it, so a scanned item has the same name, price and SKU as its shelf tag.','',
     '### Verified items','','| Item | Price | Unit | Tag code (UPC) | DC SKU | Item # | POG | Slot (tag) | Slot in 3D | Pack | Source |','|---|---|---|---|---|---|---|---|---|---|---|']
    for s in S:
      if s['status']=='verified': L.append('| %s | %s | %s | %s | %s | %s | %s | %s %s | %s %s (%s) | %s | %s |'%(s['name'],s['price'],s['unit'],s['tagCode'],s['sku'],s['item'],s['pog'],s['slot'],s['fac'],s['placed']['slot'],s['placed']['fac'],s['placed']['label'],s['pack'],s['src']))
    import re as _re
    est=_re.findall(r"ren\('(\w+)'",open('/workspace/cashier-3d/src/merch-estimated.js').read())
    L+=['','### Estimated brand sets (no store photos yet)','','src/merch-estimated.js renames the generic products in these sets to brands a small-box discount store typically carries (national brands + Depot Choice). They are NOT verified for store 23073; prices and codes are placeholders: '+', '.join(est)+'.',
        '','Photo-based sets: see dg-research/SHELF-PHOTO-MAP.md (src/merch-photos.js). Freezer door 11 items are priced $1 from the photo\'s green $1 strips.']
    L+=['','Febreze tag says TR (meaning unknown); the 3D store shows 2 facings there.','','### What Jonathan could send to improve this',
     '- Close-up photos of shelf tags (one per facing) for any aisle: each gives a real name, price, UPC and slot. A straight-on photo of a whole 4 ft section of tags is the most useful.',
     '- Case labels from the backroom (gives DC SKU, pack, POG id and module name per item).',
     '- An HHT/DGme screen or POG printout of any module (item list with section/shelf/facings) would let a whole section be loaded at once.',
     '- Prices on the freezer and cooler tags (most are readable in the door photos but need close-ups to tie each tag to its product).','',
     '### All items (name | price ¢ | SKU | tag code | slot | status)','']
    for s in sorted(S,key=lambda s:(s['status']!='verified',s['cat'],s['name'])): L.append('- %s | %s | %s | %s | %s %s | %s (%s)'%(s['name'],s['price'],s['sku'],s['tagCode'],s['slot'],s['fac'],s['status'],s['cat']))
  open(OUT,'w').write('\n'.join(L)+'\n')
  json.dump({'segments':len(A),'fails':fails,'cull':cull,'errors':errs},open('/workspace/cashier-3d/tests/audit-result.json','w'),indent=1)
  print('segments',len(A),'fails',len(fails));[print(' ',f) for f in fails[:40]];print('cull',cull)
  sys.exit(1 if fails else 0)
asyncio.run(main())
