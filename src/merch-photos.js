/* Shelf-by-shelf stock from the store-23073 shelf photos (see research/SHELF-PHOTO-MAP.md).
   rows: bottom -> top, products listed left -> right; brand names as printed on packs (text labels only). tags: share of sale/clearance tags seen. */
(function(M){function P(n,s,w,h,d,c,k){return [n,s,w,h,d,c,k]}var C=M.C;
function rows(label,list,tags,src,photoFill){var m=M.L[label];if(!m)throw new Error('photo map: no label '+label);m.rows=list.map(function(r,i){var k='ph_'+label.replace(/\W+/g,'_')+'_'+i;C[k]=r;return k});m.photo=src;if(tags)m.tags=tags;if(photoFill)m.photoFill=photoFill}
function rowSet(prefix,list){return list.map(function(r,i){var k='ph_'+prefix+'_'+i;C[k]=r;return k})}
var B='box',Y='cyl';
rows('Skin care',[
 [P('Jergens Original','cyl',.26,.75,.22,'#f5e6c8'),P('Jergens Ultra Healing','cyl',.26,.75,.22,'#ffd54f'),P('Nivea Lotion','cyl',.26,.75,.22,'#0d47a1'),P('Jergens Original','cyl',.26,.75,.22,'#f5e6c8')],
 [P('Thayers Toner','cyl',.2,.55,.2,'#eceff1'),P('Micellar Water','cyl',.22,.6,.2,'#4fc3f7'),P('Facial Serum','box',.2,.4,.15,'#ff8a65')],
 [P("Pond's Cream",'cyl',.25,.2,.25,'#e53935'),P('Gold Bond','box',.18,.5,.12,'#f9a825'),P('Jergens','cyl',.24,.6,.2,'#fafafa')],
 [P('Cetaphil Cleanser','cyl',.24,.65,.2,'#fafafa'),P('Cetaphil Lotion','cyl',.24,.6,.2,'#e3f2fd'),P('Vitamin E Oil','cyl',.18,.55,.18,'#fbc02d'),P('Hawaiian Tropic','cyl',.22,.6,.2,'#ffcc80')],
 [P('Olay Regenerist','box',.2,.55,.12,'#7e57c2'),P('Olay Daily Facials','box',.2,.55,.12,'#fafafa'),P('Olay','box',.25,.35,.15,'#e1bee7')],
 [P('Neutrogena Clear Pore','box',.2,.55,.12,'#e0e0e0'),P('Neutrogena Acne Wash','cyl',.2,.6,.18,'#ff9800'),P('Neutrogena On-the-Spot','box',.3,.25,.15,'#ef5350'),P('Bioré Strips','box',.25,.35,.1,'#29b6f6'),P('Mighty Patch','box',.25,.3,.1,'#eceff1'),P('St. Ives Scrub','box',.2,.5,.12,'#ffb74d'),P('Stridex Pads','cyl',.25,.2,.25,'#e53935')]],
 {sale:.12},'p006, p007, p020, p021');
rows('Textured hair',[
 [P('Eco Style Gel','cyl',.3,.35,.3,'#2e7d32'),P("Let's Jam",'cyl',.28,.2,.28,'#212121'),P('Stylin Gel','cyl',.28,.2,.28,'#e91e63')],
 [P('Mousse','cyl',.22,.6,.22,'#bdbdbd'),P('Lottabody','cyl',.2,.55,.18,'#ab47bc'),P('Hair Food Jar','cyl',.25,.2,.25,'#ff7043')],
 [P('Leave-In Conditioner','cyl',.2,.5,.18,'#aed581'),P("Murray's Pomade",'cyl',.22,.15,.22,'#ff7043'),P('Hair Lotion','cyl',.22,.55,.2,'#4fc3f7')],
 [P('ORS Olive Oil','cyl',.28,.75,.25,'#7cb342'),P('Relaxer Kit','box',.35,.5,.15,'#8bc34a'),P('Edge Control','cyl',.22,.15,.22,'#ffe0b2'),P('Hair Oil','cyl',.2,.55,.18,'#e65100')],
 [P('SheaMoisture','cyl',.26,.65,.22,'#f5d6b8'),P('Cantu','cyl',.24,.6,.2,'#f48fb1'),P('Curl Activator','cyl',.22,.6,.2,'#e0e0e0')],
 [P('Dark and Lovely Kit','box',.4,.55,.2,'#6d4c41'),P('Africas Best Kit','box',.4,.55,.2,'#4caf50'),P('Hair Oil','cyl',.2,.55,.18,'#fdd835')]],
 null,'p008, p022');
rows('Hair care/Hair color',[
 [P('Suave Shampoo','cyl',.26,.75,.22,'#ab47bc'),P('Suave Conditioner','cyl',.26,.75,.22,'#7cb342'),P('Suave Kids','cyl',.26,.7,.22,'#ff7043')],
 [P('Old Spice 2in1','cyl',.27,.8,.22,'#c62828'),P('Suave Men','cyl',.26,.75,.22,'#263238'),P('Shampoo','cyl',.26,.7,.22,'#ec407a')],
 [P('Herbal Essences','cyl',.26,.75,.22,'#fafafa'),P('Pantene','cyl',.26,.75,.22,'#37474f'),P('Aussie','cyl',.26,.75,.22,'#7b1fa2')],
 [P('Head & Shoulders Men','cyl',.26,.78,.22,'#fafafa'),P('Selsun Blue','cyl',.24,.7,.2,'#1565c0'),P('TRESemmé','cyl',.24,.75,.2,'#212121')],
 [P('Head & Shoulders','cyl',.3,.85,.25,'#f5f5f5'),P('Head & Shoulders 2in1','cyl',.26,.78,.22,'#e3f2fd')],
 [P('TRESemmé Hairspray','cyl',.2,.75,.2,'#212121'),P('Hair Color Kit','box',.4,.55,.18,'#d81b60'),P('Aussie','cyl',.24,.7,.2,'#7b1fa2')]],
 {sale:.1},'p009, p023');
rows('Soap-shower/Handsoap',[
 [P('Dial Bar Soap','box',.5,.3,.3,'#ffd54f'),P('Dove Bar Soap','box',.5,.3,.3,'#e3f2fd'),P('Irish Spring Bars','box',.5,.3,.3,'#2e7d32')],
 [P('Softsoap Refill','cyl',.35,.85,.28,'#7e57c2'),P('Dial Refill','cyl',.35,.85,.28,'#ffb300')],
 [P('Dove Body Wash','cyl',.3,.85,.25,'#e3f2fd'),P('Olay Body Wash','cyl',.3,.85,.25,'#f8bbd0'),P('Olay Ultra Moisture','cyl',.3,.85,.25,'#fafafa')],
 [P('Softsoap Pump','cyl',.22,.6,.2,'#4fc3f7'),P('Softsoap Pump','cyl',.22,.6,.2,'#f06292'),P('Dial Hand Soap','cyl',.22,.6,.2,'#ffd54f')],
 [P('Old Spice Body Wash','cyl',.26,.8,.22,'#c62828'),P('Irish Spring Body Wash','cyl',.26,.8,.22,'#2e7d32'),P('Dove Men+Care','cyl',.26,.8,.22,'#263238')],
 [P('Suave Body Wash','cyl',.26,.8,.22,'#7e57c2'),P('Hand Sanitizer','cyl',.2,.55,.2,'#b3e5fc')]],
 {sale:.08},'p005, p010, p019, p025');
rows('Dental',[
 [P('Listerine','cyl',.3,.85,.25,'#2e7d32'),P('Crest Scope','cyl',.3,.85,.25,'#43a047')],
 [P('Colgate Mouthwash','cyl',.28,.8,.24,'#1e88e5'),P('Listerine','cyl',.28,.8,.24,'#00897b')],
 [P('Crest','box',.55,.16,.15,'#1565c0'),P('Crest Cavity','box',.55,.16,.15,'#e53935')],
 [P('Colgate','box',.55,.16,.15,'#d32f2f'),P('Colgate Total','box',.55,.16,.15,'#00838f')],
 [P('Crest 3D White','box',.55,.16,.15,'#1a237e'),P('Colgate Optic White','box',.55,.16,.15,'#c62828')],
 [P('Oral-B Toothbrush','box',.3,.6,.06,'#0d47a1'),P('Colgate Toothbrush','box',.3,.6,.06,'#e53935')]],
 null,'p011, p024');
rows('Feminine hygiene',[
 [P('Always Maxi','box',.6,.55,.3,'#7b1fa2'),P('Always Ultra Thin','box',.55,.5,.3,'#8e24aa')],
 [P('Kotex','box',.5,.45,.28,'#e91e63'),P('Always Infinity','box',.5,.45,.28,'#4a148c')],
 [P('Tampax Pearl','box',.45,.4,.25,'#1565c0'),P('Tampax Pocket','box',.4,.35,.22,'#00acc1')],
 [P('Tampax Pearl','box',.45,.4,.25,'#1e88e5'),P('Playtex Sport','box',.4,.35,.22,'#00897b')],
 [P('Carefree Liners','box',.45,.35,.25,'#f48fb1'),P('Always Dailies','box',.45,.35,.25,'#29b6f6')],
 [P('U by Kotex','box',.45,.4,.25,'#ec407a'),P("Summer's Eve",'cyl',.2,.55,.18,'#ce93d8')]],
 null,'p014, p015, p016, p017, p029-p032');
rows('Diapers/Box diapers/Training',[
 // Bottom-to-top: full four-foot blocks of bulk cartons, size runs,
 // training pants, then lighter newborn and small-size packs.
 [P('Pampers Cruisers Size 4-5','box',.94,.72,.48,'#1686bb','babyDiaper'),P('Huggies Little Movers Size 4','box',.94,.72,.48,'#2586ad','babyDiaper'),P('Gentle Steps Jumbo Diapers Size 4','box',.92,.72,.48,'#65b8d0','babyDiaper'),P('Luvs Ultra Leakguards Size 4','box',.92,.70,.46,'#4b58a1','babyDiaper')],
 [P('Pampers Baby-Dry Size 3','diaperPack',.88,.64,.44,'#157db0','babyDiaper'),P('Huggies Snug and Dry Size 3','diaperPack',.88,.64,.44,'#2586ad','babyDiaper'),P('Gentle Steps Diapers Size 3','diaperPack',.88,.64,.44,'#65b8d0','babyDiaper'),P('Pampers Cruisers Size 3','diaperPack',.88,.64,.44,'#1686bb','babyDiaper')],
 [P('Pampers Easy Ups 3T-4T','diaperPack',.84,.62,.42,'#1686bb','babyDiaper'),P('Pull-Ups Training Pants 3T-4T','diaperPack',.84,.62,.42,'#8b57a5','babyDiaper'),P('GoodNites Bedtime Underwear S-M','diaperPack',.84,.62,.42,'#3d5795','babyDiaper'),P('Gentle Steps Training Pants 3T-4T','diaperPack',.84,.62,.42,'#3995aa','babyDiaper')],
 [P('Huggies Little Snugglers Newborn','box',.82,.60,.42,'#45a1bb','babyDiaper'),P('Pampers Swaddlers Newborn','box',.82,.60,.42,'#46a5bd','babyDiaper'),P('Huggies Little Snugglers Size 1','box',.84,.62,.42,'#45a1bb','babyDiaper'),P('Pampers Swaddlers Size 1','box',.84,.62,.42,'#46a5bd','babyDiaper')],
 [P('Pampers Baby-Dry Size 2','diaperPack',.86,.62,.42,'#157db0','babyDiaper'),P('Huggies Snug and Dry Size 2','diaperPack',.86,.62,.42,'#2586ad','babyDiaper'),P('Gentle Steps Diapers Size 2','diaperPack',.86,.62,.42,'#65b8d0','babyDiaper'),P('Pampers Swaddlers Size 2','diaperPack',.86,.62,.42,'#46a5bd','babyDiaper')],
 [P('Pampers Swaddlers Newborn','box',.78,.58,.40,'#46a5bd','babyDiaper'),P('Huggies Little Snugglers Newborn','box',.78,.58,.40,'#45a1bb','babyDiaper'),P('Gentle Steps Newborn Diapers','box',.78,.58,.40,'#65b8d0','babyDiaper'),P('Pampers Swaddlers Size 1','box',.80,.58,.40,'#46a5bd','babyDiaper')]],
 null,'p013, p027, p028, p042, p043, p046',[1,1,1,1,1,1]);
// The plan combines two departments in one 4-ft bay. Keep them as distinct
// left/right runs: baby food toward Infant HBC, wipes toward the diaper set.
// This prevents diaper-package textures from leaking into the baby-food run.
M.L['Wipes/Baby food'].zones=[
 {name:'Baby food',ratio:.5,rows:rowSet('baby_food_zone',[
  [P('Gerber 2nd Foods Fruit Puree','cyl',.18,.22,.18,'#ffb74d'),P('Gerber Baby Food Pouch','box',.24,.34,.1,'#8bc34a'),P('Gerber Oatmeal Cereal','box',.28,.32,.12,'#f4d58d')],
  [P('Gerber Pear Baby Food','cyl',.18,.22,.18,'#ffd180'),P('Gerber Banana Baby Food','cyl',.18,.22,.18,'#ffca28'),P('Plum Organics Fruit Pouch','box',.24,.34,.1,'#8bc34a')],
  [P('Gerber Puffs Banana','cyl',.2,.3,.2,'#fbc02d'),P('Gerber Puffs Strawberry','cyl',.2,.3,.2,'#ec407a'),P('Baby Food Pouches','box',.24,.34,.1,'#aed581')],
  [P('Gerber Oatmeal Cereal','box',.28,.32,.12,'#f4d58d'),P('Gerber Rice Cereal','box',.28,.32,.12,'#fff3cd'),P('Baby Food Pouches','box',.24,.34,.1,'#aed581')],
  [P('Gerber 2nd Foods Fruit Puree','cyl',.18,.22,.18,'#ffb74d'),P('Gerber 2nd Foods Vegetables','cyl',.18,.22,.18,'#8bc34a'),P('Plum Organics Fruit Pouch','box',.24,.34,.1,'#8bc34a')],
  [P('Gerber Graduates Snacks','box',.34,.38,.18,'#fbc02d'),P('Gerber Oatmeal Cereal','box',.3,.34,.14,'#f4d58d')]
 ])},
 {name:'Baby wipes',ratio:.5,rows:rowSet('baby_wipes_zone',[
  [P('Pampers Wipes Multipack','box',.76,.4,.4,'#009e9b'),P('Huggies Natural Care Wipes Multipack','box',.78,.4,.4,'#8ebc4b')],
  [P('Pampers Sensitive Wipes','box',.68,.27,.32,'#00a99d'),P('Huggies Simply Clean Wipes','box',.68,.27,.32,'#e95d52'),P('Gentle Steps Wipes','box',.68,.27,.32,'#64b838')],
  [P('Pampers Complete Clean Wipes','box',.7,.28,.33,'#009e9b'),P('Huggies Natural Care Wipes','box',.7,.29,.33,'#8ebc4b'),P('Gentle Steps Wipes','box',.7,.28,.33,'#64b838')],
  [P('Pampers Sensitive Wipes 72ct','box',.72,.29,.34,'#00a99d'),P('Huggies Natural Care Wipes 56ct','box',.72,.29,.34,'#8ebc4b'),P('Gentle Steps Fragrance Free Wipes 72ct','box',.72,.29,.34,'#64b838')],
  [P('Huggies Natural Care Wipes Multipack','box',.78,.36,.38,'#8ebc4b'),P('Pampers Baby Wipes Multipack','box',.78,.36,.38,'#009e9b')],
  [P('Huggies Simply Clean Wipes Multipack','box',.78,.36,.38,'#e95d52'),P('Pampers Complete Clean Wipes','box',.7,.28,.33,'#009e9b'),P('Gentle Steps Wipes','box',.7,.28,.33,'#64b838')]
 ])}
];
rows('Infants HBC',[
 [P('NUK Sippy Cup','box',.35,.5,.12,'#e53935'),P('NUK Bottles','box',.35,.5,.12,'#ffb74d')],
 [P('Baby Bottles','box',.35,.5,.15,'#81d4fa'),P('Formula Pitcher','cyl',.3,.5,.3,'#b3e5fc')],
 [P('Baby Wash','cyl',.22,.6,.2,'#4dd0e1'),P('Baby Lotion','cyl',.22,.6,.2,'#f8bbd0')],
 [P('Baby Snacks','box',.35,.4,.2,'#ffcc80'),P('Teethers','box',.3,.4,.08,'#ce93d8')],
 [P('Baby Food Jars','cyl',.2,.25,.2,'#ffb74d')],[P('Bibs','box',.35,.45,.08,'#90caf9')]],
 null,'p048');
rows('Bath tissue',[
 [P('Charmin Ultra Strong 12','box',1.1,1.05,.9,'#c62828'),P('Depot Choice Bath Tissue 8 Roll','box',.8,.82,.8,'#fafafa')],
 [P('Scott 1000','box',1.0,.8,.65,'#1e88e5'),P('Angel Soft','box',1.0,.8,.65,'#00897b')],
 [P('Cottonelle','box',1.0,.8,.65,'#3949ab'),P('Charmin Essentials','box',1.0,.8,.65,'#fbc02d')],
 [P('Charmin Ultra Soft Mega','box',1.0,.8,.65,'#1565c0'),P('Angel Soft 4','box',.8,.5,.45,'#26a69a')],
 [P('Scott 4','box',.8,.5,.45,'#ff9800'),P('Charmin Ultra Strong','box',.8,.5,.45,'#e53935')]],
 null,'p033, p034, p035, p037, p038');
rows('Facial tissue',[
 [P('Puffs Plus Lotion','box',.8,.35,.42,'#2e7d32'),P('Puffs Ultra Soft','box',.4,.45,.42,'#7b1fa2')],
 [P('Kleenex','box',.8,.35,.42,'#1565c0'),P('Puffs Ultra Soft','box',.4,.45,.42,'#8e24aa')]],
 null,'p033');
rows('Cookware',[
 // Estimated assortment for the 16-ft cookware wall. Bottom shelves carry
 // heavier nested sets and pots; bakeware sits at mid-height; small tools use
 // narrow hang-card packs higher up. Product faces are section-specific art.
 [P('10-Piece Nonstick Cookware Set','box',1.18,.72,.62,'#32383a','cookware'),P('5-Piece Stainless Steel Cookware Set','box',1.05,.68,.58,'#9ba5a7','cookware'),P('8-Qt Stainless Steel Stockpot with Lid','box',.82,.72,.62,'#8b9699','cookware'),P('12-Inch Deep Saute Pan','box',.82,.36,.65,'#252a2c','cookware')],
 [P('10-Inch Nonstick Fry Pan','box',.82,.34,.58,'#252a2c','cookware'),P('12-Inch Nonstick Fry Pan','box',.92,.36,.64,'#303536','cookware'),P('2-Qt Saucepan with Lid','box',.72,.48,.58,'#6e7b7e','cookware'),P('3-Qt Covered Saucepan','box',.82,.52,.62,'#8b9699','cookware')],
 [P('Rimmed Cookie Sheet','box',1.02,.18,.72,'#aeb7b8','cookware'),P('12-Cup Muffin Pan','box',.82,.2,.62,'#343a3c','cookware'),P('10-Inch Springform Pan','box',.9,.2,.68,'#aeb7b8','cookware'),P('8.5-Inch Loaf Pan','box',.78,.24,.60,'#555d60','cookware'),P('Roasting Pan with Rack','box',1.04,.3,.72,'#888f91','cookware')],
 [P('5-Qt Dutch Oven with Lid','box',.82,.6,.68,'#34393b','cookware'),P('Stainless Steel Mixing Bowl Set','box',.78,.48,.62,'#9da6a8','cookware'),P('Stainless Steel Colander','box',.64,.42,.54,'#aab2b3','cookware'),P('Food Storage Container Set','box',.76,.48,.54,'#b8d0ca','cookware')],
 [P('Turner and Spoon Utensil Set','box',.34,.62,.08,'#3972a0','cookware'),P('Balloon Whisk','box',.27,.62,.07,'#aab2b3','cookware'),P('Stainless Steel Tongs','box',.28,.62,.07,'#707a7d','cookware'),P('Ladle and Slotted Spoon Set','box',.34,.64,.08,'#a85f37','cookware'),P('Silicone Spatula Set','box',.34,.62,.08,'#d45142','cookware')],
 [P('Box Grater','box',.32,.58,.12,'#9ca6a8','cookware'),P('Manual Can Opener','box',.32,.52,.1,'#454d50','cookware'),P('Vegetable Peeler','box',.24,.52,.08,'#6b9a55','cookware'),P('Measuring Cup Set','box',.38,.48,.12,'#6790a2','cookware'),P('Kitchen Knife Set','box',.52,.62,.14,'#333a3d','cookware'),P('Flexible Cutting Mats 3-Pack','box',.48,.54,.08,'#6b9c8b','cookware')]],
 null,'p036, p041');
rows('Large plastics/Trash cans',[
 // A bulky-home-storage assortment, built by shelf tier rather than a single
 // repeating tote/cooler mix: refuse cans low, lidded totes and organizers in
 // the middle, then baskets and coolers above. Sizes/colors make facings read
 // as distinct merchandise even at a distance.
 [P('Sterilite 50 Qt Storage Tote Gray','box',1.55,.84,1.03,'#8d9291'),P('Sterilite 50 Qt Storage Tote Blue','box',1.55,.84,1.03,'#283f87'),P('Tall Kitchen Trash Can Black','cyl',.88,1.45,.88,'#292929'),P('Step Trash Can 13 Gal','cyl',.82,1.28,.82,'#363a3c')],
 [P('Sterilite 66 Qt Latching Tote Gray','box',1.42,.82,.98,'#9a9b96'),P('Clear Latching Storage Tote 66 Qt','box',1.45,.78,.98,'#b8d0cb'),P('Sterilite 40 Qt Tote Blue','box',1.28,.72,.9,'#304b91')],
 [P('Clear Storage Tote 32 Qt','box',1.26,.64,.86,'#c5dedb'),P('Sterilite Gasket Box 27 Qt','box',1.18,.58,.82,'#aeb6b2'),P('Stackable Shoe Box Clear','box',.84,.42,.65,'#c7dbd8'),P('Underbed Storage Box Clear','box',1.55,.42,.98,'#b7d1ce')],
 [P('Plastic Laundry Basket Gray','box',1.18,.72,.82,'#9a9e9b'),P('Plastic Laundry Basket Teal','box',1.18,.72,.82,'#4b9f9a'),P('Tall Laundry Hamper Gray','box',.92,1.08,.78,'#777e7c'),P('Flex Laundry Basket Blue','box',1.08,.68,.78,'#2c5d9a')],
 [P('Hard Cooler 48 Qt Blue','box',1.36,.78,.96,'#2764a2'),P('Hard Cooler 28 Qt Red','box',1.12,.68,.84,'#b44339'),P('Personal Cooler 16 Qt Gray','box',.9,.58,.72,'#777f82'),P('Insulated Cooler 24 Can','box',.92,.68,.72,'#487b91')],
 [P('Large Storage Tote 100 Qt Gray','box',1.62,.86,1.12,'#8f9491'),P('Large Storage Tote 100 Qt Blue','box',1.62,.86,1.12,'#304884'),P('Commercial Trash Can 32 Gal','cyl',1.02,1.4,1.02,'#292929'),P('Hard Cooler 48 Qt Blue','box',1.36,.78,.96,'#2764a2')]],
 null,'p039, p040');
rows('Nutritional',[
 [P('Ensure','box',.55,.55,.4,'#1a237e'),P('Ensure Max Protein','box',.55,.55,.4,'#3949ab')],
 [P('Equate Vitamins','cyl',.22,.42,.22,'#fbc02d'),P('Vitamin D3','cyl',.22,.42,.22,'#fbc02d')],
 [P('Equate Multivitamin','cyl',.25,.45,.25,'#fafafa'),P('Fish Oil','cyl',.25,.45,.25,'#ffb300')],
 [P('Equate Vitamin C','cyl',.22,.42,.22,'#212121'),P('Melatonin','cyl',.22,.42,.22,'#7e57c2')],
 [P('Equate Vitamins','cyl',.22,.42,.22,'#fbc02d'),P('Biotin','cyl',.22,.42,.22,'#43a047')],
 [P('Gummy Vitamins','cyl',.3,.45,.3,'#ce93d8'),P('Gummy Vitamins','cyl',.3,.45,.3,'#a5d6a7')]],
 {clear:.35},'p018, p044');
// pegged / hanging sections: replace the product set (no shelf rows)
C.hairacc=[P('$1 Scrunchies','box',.35,.5,.06,'#f48fb1'),P('$1 Claw Clips','box',.35,.5,.06,'#795548'),P('$1 Hair Ties','box',.35,.5,.06,'#212121'),P('Wide Tooth Comb','box',.3,.55,.06,'#90caf9'),P('Satin Bonnet','box',.4,.5,.08,'#ab47bc')];M.L['Hair accessories'].photo='p047';M.L['Hair accessories'].black=1;
C.cosmetics=[P('L.A. Colors Polish','box',.3,.5,.05,'#d81b60'),P('Makeup Sponges','box',.3,.5,.08,'#ef9a9a'),P('False Lashes','box',.3,.5,.05,'#212121'),P('Nail Files','box',.3,.5,.05,'#f06292'),P('Lip Gloss','box',.3,.5,.05,'#ad1457'),P('Polish Remover','box',.3,.5,.08,'#ce93d8')];M.L['Cosmetics'].photo='p049, p050';M.L['Cosmetics'].black=1;
C.giftwrap=[P('Happy Birthday Gift Bag','box',.6,.7,.2,'#e53935'),P('Baby Gift Bag','box',.6,.7,.2,'#e1f5fe'),P('Bundle of Joy Bag','box',.6,.7,.2,'#f8bbd0'),P('Kraft Gift Bag','box',.45,.55,.2,'#a1887f'),P('Gift Wrap Roll','cyl',.25,2.5,.25,'#ff5252'),P('Gift Bows','box',.4,.3,.3,'#ffd740')];
C.toys=C.toys.concat([P('LEGO Minifigures','box',.35,.45,.1,'#1565c0')]);
})(MERCH);
