/* Store 23073 merchandise map: EXACT plan label -> product category + product list.
   Every shelf segment, endcap and cooler door looks its label up here. Unknown labels are NOT guessed:
   they log console.error('MERCH UNMAPPED: ...') and render a grey "UNMAPPED" placeholder (the smoke/audit tests fail on it).
   Product: [name, shape, w, h, d, colour, optional style]  shapes include box, paperpack, cyl, can, bottle, jug, tub, pouch, multipack.
   mode: 'shelf' (shelves) | 'peg' (pegboard + hooks) | 'mop' (hanging long handles) | 'rack' (card rack, flat cards)
   Names are generic / store-brand only (no real SKUs, no stickers). */
var MERCH=(function(){
function P(n,s,w,h,d,c,style){var p=[n,s,w,h,d,c];if(style)p[6]=style;return p}
var C={ // reusable product sets
 skin:[P('Daily Moisture Lotion','cyl',0.25,0.65,0.22,'#f3e5ab'),P('Face Wash','cyl',0.2,0.55,0.18,'#80cbc4'),P('Body Lotion','cyl',0.25,0.7,0.22,'#ffe0b2'),P('Sunscreen SPF 30','cyl',0.2,0.55,0.18,'#ffb74d')],
 texhair:[P('Curl Cream','cyl',0.3,0.35,0.3,'#6d4c41'),P('Coconut Hair Oil','cyl',0.22,0.55,0.2,'#a1887f'),P('Edge Control','cyl',0.25,0.2,0.25,'#4e342e'),P('Leave-In Conditioner','cyl',0.25,0.65,0.22,'#d7ccc8')],
 hair:[P('Depot Choice Shampoo','cyl',0.27,0.72,0.22,'#26a69a'),P('Conditioner','cyl',0.27,0.72,0.22,'#ec407a'),P('Hair Color Kit','box',0.45,0.6,0.18,'#8e24aa'),P('Styling Gel','cyl',0.25,0.5,0.22,'#42a5f5')],
 hairapp:[P('Hair Dryer','box',0.6,0.75,0.3,'#37474f'),P('Flat Iron','box',0.4,0.8,0.2,'#ad1457'),P('Travel Size Shampoo','cyl',0.15,0.35,0.15,'#26a69a')],
 hairacc:[P('Hair Ties 50ct','box',0.35,0.5,0.06,'#212121'),P('Hair Clips','box',0.35,0.5,0.06,'#d81b60'),P('Comb & Brush','box',0.35,0.6,0.06,'#5d4037'),P('Bobby Pins','box',0.3,0.45,0.06,'#000000')],
 meds:[P('Pain Reliever 100ct','box',0.3,0.42,0.18,'#1565c0'),P('Allergy Relief','box',0.3,0.42,0.18,'#7b1fa2'),P('Antacid','box',0.3,0.45,0.18,'#00897b'),P('Pill Organizer','box',0.35,0.3,0.12,'#90a4ae')],
 cough:[P('Cold & Flu Daytime','box',0.3,0.45,0.18,'#ef6c00'),P('Cough Syrup','cyl',0.2,0.5,0.2,'#c62828'),P('Cough Drops','box',0.3,0.35,0.15,'#2e7d32'),P('Nighttime Cold Relief','box',0.3,0.45,0.18,'#283593')],
 firstaid:[P('Bandages 60ct','box',0.35,0.45,0.15,'#c62828'),P('Rubbing Alcohol','cyl',0.25,0.65,0.22,'#1e88e5'),P('Hydrogen Peroxide','cyl',0.25,0.65,0.22,'#4e342e'),P('First Aid Antibiotic','box',0.3,0.35,0.12,'#00897b')],
 nutri:[P('Multivitamin','cyl',0.25,0.42,0.25,'#f9a825'),P('Vitamin C','cyl',0.22,0.4,0.22,'#ff6f00'),P('Nutrition Shake 6pk','box',0.55,0.55,0.4,'#6d4c41'),P('Protein Powder','cyl',0.4,0.6,0.4,'#37474f')],
 foot:[P('Foot Powder','cyl',0.2,0.45,0.2,'#1e88e5'),P('Insoles','box',0.35,0.6,0.08,'#43a047'),P('Corn Pads','box',0.3,0.4,0.08,'#ffb300')],
 incont:[P('Adult Briefs','box',0.85,0.85,0.5,'#5c6bc0'),P('Bladder Pads','box',0.6,0.6,0.35,'#7986cb'),P('Underpads','box',0.7,0.7,0.4,'#9fa8da')],
 fem:[P('Pads 36ct','box',0.55,0.55,0.3,'#ec407a'),P('Tampons 36ct','box',0.45,0.4,0.25,'#ab47bc'),P('Liners 100ct','box',0.45,0.35,0.25,'#f48fb1')],
 ladies:[P('Ladies Leggings','box',0.5,0.6,0.08,'#212121'),P('Ladies Socks 6pk','box',0.45,0.6,0.08,'#f48fb1'),P('Ladies Panties 5pk','box',0.45,0.6,0.08,'#ce93d8')],
 under:[P('Crew Socks 6pk','box',0.5,0.6,0.1,'#37474f'),P('Boxer Briefs 3pk','box',0.5,0.6,0.1,'#1a237e'),P('Undershirts 3pk','box',0.55,0.65,0.15,'#eceff1'),P('Kids Socks','box',0.4,0.5,0.08,'#4fc3f7')],
 mens:[P('Mens Tees 3pk','box',0.55,0.65,0.15,'#90a4ae'),P('Mens Wallet','box',0.3,0.4,0.06,'#4e342e'),P('Work Gloves','box',0.35,0.55,0.06,'#ffb300')],
 closet:[P('Hangers 10pk','box',0.6,0.5,0.1,'#eceff1'),P('Shoe Rack','box',0.8,0.5,0.25,'#607d8b'),P('Over-Door Hooks','box',0.35,0.5,0.06,'#9e9e9e')],
 laundryacc:[P('Clothespins','box',0.35,0.5,0.06,'#8d6e63'),P('Lint Roller','box',0.3,0.55,0.08,'#e53935'),P('Mesh Laundry Bag','box',0.35,0.55,0.06,'#90a4ae'),P('Ironing Pad','box',0.35,0.6,0.06,'#78909c')],
 laundryplas:[P('Laundry Basket','box',1.4,0.9,1.0,'#42a5f5'),P('Hamper','box',1.0,1.4,1.0,'#78909c')],
 headph:[P('Earbuds','box',0.3,0.5,0.06,'#212121'),P('Headphones','box',0.4,0.55,0.08,'#1565c0'),P('Prepaid Phone','box',0.35,0.55,0.08,'#424242')],
 seasonal:[P('Holiday Ornaments','box',0.6,0.5,0.4,'#c62828'),P('Holiday Lights','box',0.55,0.4,0.35,'#2e7d32'),P('Gift Bags','box',0.6,0.7,0.2,'#ad1457'),P('Fall Decor','box',0.7,0.6,0.4,'#e65100'),P('Holiday Throw','box',0.8,0.5,0.6,'#6a1b9a')],
 clearance:[P('Clearance Decor','box',0.6,0.6,0.4,'#e53935'),P('Clearance Kitchen','box',0.6,0.5,0.4,'#ffb300'),P('Clearance Toy','box',0.6,0.5,0.4,'#1e88e5')],
 candles:[P('Jar Candle','cyl',0.35,0.45,0.35,'#ffcc80'),P('Tealights 24ct','box',0.45,0.25,0.3,'#fff3e0'),P('3-Wick Candle','cyl',0.45,0.35,0.45,'#ce93d8')],
 framed:[P('Framed Wall Art','box',1.2,1.5,0.1,'#795548'),P('Canvas Print','box',1.0,1.2,0.1,'#26a69a')],
 frames:[P('Picture Frame 5x7','box',0.5,0.65,0.1,'#212121'),P('Picture Frame 8x10','box',0.7,0.85,0.1,'#8d6e63'),P('Collage Frame','box',0.9,0.7,0.1,'#eceff1')],
 trend:[P('Wall Sign','box',1.0,0.8,0.1,'#a1887f'),P('Decor Vase','cyl',0.4,0.7,0.4,'#80cbc4'),P('Faux Plant','cyl',0.45,0.9,0.45,'#43a047')],
 clocks:[P('Wall Clock','box',0.9,0.9,0.15,'#37474f'),P('Alarm Clock','box',0.4,0.4,0.25,'#eceff1')],
 lamps:[P('Table Lamp','box',0.7,1.3,0.7,'#d7ccc8'),P('Desk Lamp','box',0.55,1.0,0.45,'#212121'),P('Lamp Shade','box',0.6,0.5,0.6,'#fff8e1')],
 window:[P('Curtain Panel','box',0.6,0.9,0.12,'#90caf9'),P('Blackout Curtain','box',0.6,0.9,0.12,'#455a64'),P('Curtain Rod','box',0.35,1.0,0.1,'#9e9e9e')],
 flowers:[P('Faux Flower Bunch','cyl',0.35,1.0,0.35,'#f06292'),P('Floral Stem','cyl',0.2,1.2,0.2,'#ba68c8'),P('Flower Pot','cyl',0.45,0.4,0.45,'#bf6c3b')],
 dinner:[P('Dinner Plates 4pk','box',0.75,0.75,0.3,'#eceff1'),P('Flatware 20pc','box',0.5,0.7,0.12,'#90a4ae'),P('Cereal Bowls','box',0.6,0.4,0.6,'#ffe0b2')],
 glass:[P('Drinking Glasses 4pk','box',0.7,0.5,0.35,'#b3e5fc'),P('Water Bottle','cyl',0.25,0.8,0.25,'#26c6da'),P('Tumbler','cyl',0.3,0.65,0.3,'#7e57c2')],
 pantry:[P('Canister Set','cyl',0.45,0.6,0.45,'#bcaaa4'),P('Spice Rack','box',0.8,0.6,0.25,'#8d6e63'),P('Kitchen Towels 2pk','box',0.5,0.6,0.15,'#ef9a9a')],
 foodstor:[P('Food Containers 10pk','box',0.7,0.45,0.5,'#90caf9'),P('Lunch Box','box',0.6,0.5,0.35,'#ffb74d'),P('Storage Bowls','box',0.6,0.4,0.6,'#a5d6a7')],
 foil:[P('Foil Pans 3pk','box',0.8,0.25,0.6,'#cfd8dc'),P('Foil Roasting Pan','box',1.0,0.3,0.7,'#b0bec5'),P('Foil Cake Pans','box',0.7,0.25,0.6,'#eceff1')],
 rugs:[P('Area Rug','box',0.5,1.2,0.5,'#8d6e63'),P('Door Mat','box',0.6,0.9,0.15,'#5d4037')],
 bathrugs:[P('Bath Rug','box',0.5,0.9,0.4,'#80deea'),P('Bath Mat','box',0.5,0.9,0.4,'#f8bbd0')],
 baskets:[P('Woven Basket','box',0.9,0.6,0.7,'#bcaaa4'),P('Storage Bin','box',0.9,0.7,0.7,'#90a4ae'),P('Fabric Cube','box',0.9,0.9,0.9,'#7986cb')],
 furniture:[P('Folding Stool','box',0.9,1.4,0.4,'#607d8b'),P('Side Table (boxed)','box',1.2,1.2,0.4,'#8d6e63')],
 bathorg:[P('Shower Caddy','box',0.6,0.9,0.3,'#b0bec5'),P('Toothbrush Holder','box',0.35,0.45,0.35,'#eceff1'),P('Bath Storage Tote','box',0.6,0.5,0.4,'#80cbc4')],
 pillows:[P('Throw Pillow','box',1.2,1.2,0.5,'#f48fb1'),P('Fleece Throw','box',0.9,0.6,0.7,'#80deea'),P('Bed Pillow','box',1.5,0.9,0.6,'#eceff1')],
 sheets:[P('Sheet Set Queen','box',1.0,0.9,0.3,'#90caf9'),P('Comforter Set','box',1.3,0.9,0.7,'#9575cd')],
 bedding:[P('Mattress Pad','box',1.1,0.9,0.5,'#fafafa'),P('Pillowcases 2pk','box',0.8,0.6,0.2,'#b39ddb')],
 bath:[P('Bath Towel','box',0.8,0.5,0.6,'#4fc3f7'),P('Hand Towel','box',0.6,0.4,0.5,'#f06292'),P('Washcloths 6pk','box',0.5,0.4,0.4,'#fff59d'),P('Shower Curtain','box',0.6,0.8,0.12,'#80cbc4')],
 cards:[P('Birthday Card','box',0.42,0.6,0.02,'#e040fb'),P('Sympathy Card','box',0.42,0.6,0.02,'#90a4ae'),P('Anniversary Card','box',0.42,0.6,0.02,'#ff5252'),P('Holiday Card','box',0.42,0.6,0.02,'#2e7d32')],
 mailing:[P('Envelopes 100ct','box',0.6,0.4,0.15,'#fafafa'),P('Bubble Mailers','box',0.5,0.6,0.08,'#ffe082'),P('Packing Tape','box',0.35,0.45,0.08,'#795548')],
 giftwrap:[P('Gift Wrap Roll','cyl',0.25,2.5,0.25,'#ff5252'),P('Gift Wrap Roll','cyl',0.25,2.5,0.25,'#40c4ff'),P('Gift Wrap Roll','cyl',0.25,2.5,0.25,'#ffd740'),P('Gift Bags','box',0.6,0.7,0.2,'#e040fb')],
 party:[P('Party Plates','box',0.45,0.55,0.06,'#e040fb'),P('Party Balloons','box',0.4,0.55,0.06,'#ff5252'),P('Party Banner','box',0.4,0.6,0.06,'#40c4ff'),P('Birthday Candles','box',0.3,0.45,0.06,'#ffd740')],
 papercraft:[P('Construction Paper','box',0.75,0.9,0.1,'#ff7043'),P('Cardstock','box',0.75,0.9,0.1,'#66bb6a'),P('Stickers','box',0.35,0.5,0.04,'#ffca28')],
 crafts:[P('Craft Paint Set','box',0.4,0.55,0.06,'#e53935'),P('Glitter Glue','box',0.35,0.5,0.06,'#ab47bc'),P('Yarn','cyl',0.3,0.35,0.3,'#26a69a'),P('Craft Kit','box',0.45,0.55,0.06,'#ffa000')],
 poster:[P('Poster Board','box',0.9,1.8,0.06,'#fafafa'),P('Foam Board','box',0.9,1.8,0.06,'#ffeb3b')],
 books:[P('Coloring Book','box',0.6,0.8,0.06,'#ff7043'),P('Activity Book','box',0.6,0.8,0.06,'#42a5f5'),P('Paperback Novel','box',0.35,0.55,0.08,'#5d4037')],
 blocks:[P('Building Blocks Set','box',0.8,0.6,0.25,'#f44336'),P('Brick Builder Kit','box',0.6,0.5,0.2,'#ffeb3b'),P('Block Bucket','cyl',0.6,0.7,0.6,'#2196f3')],
 toys:[P('Fashion Doll','box',0.5,0.9,0.2,'#ec407a'),P('Toy Truck','box',0.8,0.5,0.35,'#ff9800'),P('Action Figure','box',0.45,0.7,0.15,'#3f51b5'),P('Puzzle','box',0.7,0.5,0.15,'#4caf50'),P('Play Ball','cyl',0.6,0.6,0.6,'#e53935')],
 novelty:[P('Slime Kit','box',0.35,0.45,0.06,'#76ff03'),P('Squishy Toy','box',0.35,0.45,0.06,'#ff4081'),P('Bubbles','box',0.3,0.5,0.06,'#40c4ff')],
 pens:[P('Ballpoint Pens 10pk','box',0.35,0.55,0.05,'#1565c0'),P('Pencils 24ct','box',0.35,0.55,0.05,'#ffca28'),P('Markers','box',0.35,0.5,0.05,'#e53935'),P('Highlighters','box',0.35,0.5,0.05,'#c6ff00')],
 stationery:[P('Spiral Notebook','box',0.7,0.9,0.05,'#42a5f5'),P('Composition Book','box',0.65,0.85,0.05,'#212121'),P('Folders','box',0.75,0.95,0.05,'#ef5350'),P('Copy Paper','box',0.75,0.3,0.6,'#fafafa')],
 asseen:[P('As Seen On TV Gadget','box',0.45,0.6,0.08,'#d32f2f'),P('LED Light Strip','box',0.4,0.55,0.08,'#1976d2')],
 bulbs:[P('LED Bulbs 4pk','box',0.4,0.5,0.1,'#ffb300'),P('LED Bulb 60W','box',0.25,0.4,0.25,'#ffd54f'),P('Night Light','box',0.3,0.45,0.08,'#4fc3f7')],
 hardware:[P('Duct Tape','box',0.35,0.45,0.08,'#9e9e9e'),P('Screwdriver Set','box',0.35,0.6,0.08,'#d84315'),P('Picture Hooks','box',0.3,0.45,0.05,'#607d8b'),P('Extension Cord','box',0.4,0.55,0.1,'#ff9800')],
 paint:[P('Spray Paint','cyl',0.22,0.7,0.22,'#ef5350'),P('Super Glue','box',0.3,0.45,0.05,'#ffeb3b'),P('Screws Assortment','box',0.35,0.45,0.08,'#78909c'),P('Paint Brush Set','box',0.35,0.6,0.06,'#8d6e63')],
 autoacc:[P('Air Freshener (car)','box',0.3,0.45,0.04,'#43a047'),P('Phone Car Mount','box',0.35,0.5,0.06,'#212121'),P('Tire Gauge','box',0.3,0.45,0.04,'#e53935')],
 auto:[P('Motor Oil 5W-30','cyl',0.35,0.7,0.25,'#fbc02d'),P('Windshield Wash 1gal','box',0.55,1.0,0.4,'#29b6f6'),P('Antifreeze','box',0.55,1.0,0.4,'#76ff03'),P('Fuel Treatment','cyl',0.22,0.55,0.22,'#d32f2f')],
 petcare:[
  P('Petmate Litter Scoop','petScoop',0.34,0.62,0.10,'#8195a0','petCare'),
  P('Play-N-Squeak Mouse Cat Toy','petMouse',0.34,0.58,0.12,'#9b6cbd','petCare'),
  P('Catnip Bouncing Balls 4ct','petBalls',0.36,0.56,0.12,'#4192a0','petCare'),
  P('Cat Teaser Wand with Feathers','petWand',0.32,0.68,0.10,'#d99d39','petCare'),
  P('Squeaky Plush Dog Toy','petPlush',0.38,0.58,0.13,'#e77b32','petCare'),
  P('Rope Dog Toy Small','petRope',0.38,0.60,0.13,'#bc4d42','petCare'),
  P('Flea Comb for Cats and Dogs','petComb',0.34,0.54,0.09,'#2e8791','petCare'),
  P('Pet Slicker Brush','petBrush',0.36,0.60,0.11,'#4a83aa','petCare'),
  P('Waste Bag Dispenser with Bags','petDispenser',0.36,0.58,0.12,'#353b42','petCare'),
  P('Adjustable Dog Collar Small','petCollar',0.38,0.58,0.11,'#c13c42','petCare')
 ],
 catfood:[
  P('Meow Mix Original Choice Dry Cat Food 3.15lb','pouch',0.72,0.98,0.32,'#20609b','petCatDry'),
  P('Purina Cat Chow Complete 3.15lb','pouch',0.72,0.98,0.32,'#27824c','petCatDry'),
  P('Friskies Seafood Sensations Dry Cat Food 3.15lb','pouch',0.72,0.98,0.32,'#d7a52d','petCatDry'),
  P('9Lives Daily Essentials Dry Cat Food 3.15lb','pouch',0.72,0.98,0.32,'#263e83','petCatDry'),
  P('Purina Kitten Chow Nurture 3.15lb','pouch',0.72,0.98,0.32,'#4d79b4','petCatDry'),
  P('Meow Mix Indoor Health Dry Cat Food 3.15lb','pouch',0.72,0.98,0.32,'#34815a','petCatDry'),
  P('Depot Choice Cat Litter 10lb','pouch',0.82,1.08,0.38,'#9b9b8b','petCatDry'),
  P('Fresh Step Lightweight Cat Litter 7lb','pouch',0.82,1.08,0.38,'#2c6475','petCatDry'),
  P('Purina Cat Chow Naturals 3.15lb','pouch',0.72,0.98,0.32,'#4f7950','petCatDry'),
  P('Friskies Gravy Swirlers Dry Cat Food 3.15lb','pouch',0.72,0.98,0.32,'#c2412f','petCatDry')
 ],
 wetcat:[
  P('Friskies PF Wet Cat Food Turkey/Gravy 5.5oz','can',0.25,0.3,0.25,'#bd342d','petCatWet'),
  P('Friskies PF Wet Cat Food Ocean Whitefish 5.5oz','can',0.25,0.3,0.25,'#2776a8','petCatWet'),
  P('Friskies PF Wet Cat Food Beef/Gravy 5.5oz','can',0.25,0.3,0.25,'#c18d2a','petCatWet'),
  P('Friskies PF Wet Cat Food Salmon Dinner 5.5oz','can',0.25,0.3,0.25,'#387b58','petCatWet'),
  P('Friskies PF Wet Cat Food Chicken Pate 5.5oz','can',0.25,0.3,0.25,'#da6c32','petCatWet'),
  P('Fancy Feast Classic Pate Chicken 3oz','can',0.22,0.26,0.22,'#353a43','petCatWet'),
  P('9Lives Meaty Paté Chicken 5.5oz','can',0.25,0.3,0.25,'#294c8b','petCatWet')
 ],
 petacc:[
  P('Pet Collar Adjustable','petCollar',0.38,0.58,0.11,'#d32f2f','petCare'),
  P('Dog Leash 4ft','petLeash',0.38,0.62,0.12,'#1565c0','petCare'),
  P('Stainless Steel Pet Bowl 1qt','petBowl',0.42,0.48,0.18,'#8b9599','petCare'),
  P('Pet Food Scoop','petScoop',0.34,0.56,0.10,'#43a047','petCare'),
  P('Dog Waste Bags 60ct','petBagRoll',0.34,0.54,0.12,'#414b55','petCare'),
  P('Pet ID Tags Assorted','petIdTag',0.32,0.50,0.10,'#cc9a30','petCare'),
  P('Cat Litter Liners 15ct','petLiners',0.38,0.54,0.13,'#638e7a','petCare'),
  P('Pet Grooming Brush','petBrush',0.36,0.58,0.11,'#c04b62','petCare')
 ],
 treats:[
  P('Pedigree Dentastix Small/Medium 7ct','pouch',0.48,0.66,0.16,'#238747','petTreat'),
  P('Pedigree Dentastix Large 5ct','pouch',0.48,0.66,0.16,'#176d3b','petTreat'),
  P('Milk-Bone Original Biscuits 24oz','pouch',0.54,0.7,0.19,'#d99d32','petTreat'),
  P('Milk-Bone Small Biscuits 24oz','pouch',0.54,0.7,0.19,'#e9bd50','petTreat'),
  P('Beggin Strips Bacon 6oz','pouch',0.48,0.66,0.16,'#ba2c25','petTreat'),
  P('Purina Puppy Chow Training Treats 6oz','pouch',0.47,0.64,0.15,'#e4b336','petTreat'),
  P('Ol Roy Rawhide Knotted Bone 2ct','multipack',0.44,0.62,0.14,'#b77c48','petTreat'),
  P('Ol Roy Chicken Jerky 10oz','pouch',0.5,0.68,0.17,'#bd5431','petTreat'),
  P('Pedigree Jumbone Mini 2ct','box',0.5,0.58,0.16,'#c73c28','petTreat'),
  P('Snausages Beef & Cheese 7oz','pouch',0.48,0.66,0.16,'#c44424','petTreat'),
  P('Purina Busy Bone Small 2ct','multipack',0.46,0.6,0.16,'#dfb849','petTreat'),
  P('Ol Roy Mini Biscuits 24oz','pouch',0.52,0.68,0.18,'#d5902c','petTreat')
 ],
 dogfood:[
  P('Pedigree Complete Nutrition Beef & Vegetable 18lb','pouch',1.12,0.72,0.50,'#c92d26','petFood'),
  P('Purina Dog Chow Complete Chicken 16lb','pouch',1.12,0.72,0.50,'#25804b','petFood'),
  P('Kibbles n Bits Original 16lb','pouch',1.10,0.72,0.50,'#2469a5','petFood'),
  P('Ol Roy Complete Nutrition 15lb','pouch',1.10,0.72,0.50,'#e3ba31','petFood'),
  P('Pedigree Small Dog Grilled Steak & Vegetable 8lb','pouch',0.98,0.68,0.44,'#bb3028','petFood'),
  P('Purina Puppy Chow Complete 8lb','pouch',0.98,0.68,0.44,'#e7c138','petFood'),
  P('Purina Beneful Originals Beef 7lb','pouch',0.94,0.66,0.42,'#397a45','petFood'),
  P('Alpo Come & Get It Beef 7lb','pouch',0.94,0.66,0.42,'#287844','petFood'),
  P('Purina Dog Chow Complete Chicken 4.4lb','pouch',0.76,0.60,0.36,'#25804b','petFood'),
  P('Purina Puppy Chow Complete 4.4lb','pouch',0.76,0.60,0.36,'#e7c138','petFood'),
  P('Kibbles n Bits Original 3.5lb','pouch',0.74,0.58,0.34,'#2469a5','petFood'),
  P('Pedigree Small Dog Grilled Steak & Vegetable 3.5lb','pouch',0.74,0.58,0.34,'#bb3028','petFood')
 ],
 dogfoodWet:[
  P('Pedigree Choice Cuts Beef Dinner 13.2oz','can',0.28,0.38,0.28,'#a92d26','petFood'),
  P('Pedigree Chopped Ground Dinner Chicken 13.2oz','can',0.28,0.38,0.28,'#b93c30','petFood'),
  P('Pedigree Choice Cuts Chicken Dinner 13.2oz','can',0.28,0.38,0.28,'#9d302c','petFood'),
  P('Alpo Chop House T-Bone Steak 13.2oz','can',0.28,0.38,0.28,'#287844','petFood'),
  P('Alpo Prime Cuts Beef & Gravy 13.2oz','can',0.28,0.38,0.28,'#3b7650','petFood'),
  P('Purina Beneful Prepared Meals Beef 10oz','can',0.28,0.36,0.28,'#397a45','petFood'),
  P('Cesar Classic Loaf Beef 3.5oz','can',0.24,0.30,0.24,'#272727','petFood'),
  P('Cesar Classic Loaf Chicken 3.5oz','can',0.24,0.30,0.24,'#303842','petFood')
 ],
 laundry:[P('Tide Original Liquid Laundry Detergent 84oz','jug',0.52,0.9,0.38,'#ef6429','g12HomeCare'),P('Gain Original Liquid Laundry Detergent 92oz','jug',0.54,0.92,0.4,'#55a34a','g12HomeCare'),P('Arm & Hammer Clean Burst Liquid Detergent 75oz','jug',0.5,0.86,0.36,'#df7132','g12HomeCare'),P('Tide PODS Original 32ct','tub',0.42,0.52,0.4,'#f28a32','g12HomeCare'),P('Gain Flings Original 31ct','tub',0.42,0.5,0.38,'#54a044','g12HomeCare'),P('Arm & Hammer Powder Laundry Detergent 55oz','box',0.42,0.72,0.25,'#cf5d32','g12HomeCare')],
 bleach:[P('Clorox Splash-Less Bleach 81oz','jug',0.5,0.9,0.38,'#f0eee5','g12HomeCare'),P('Clorox Disinfecting Bleach 77oz','jug',0.5,0.9,0.38,'#eee9dd','g12HomeCare'),P('Lysol Laundry Sanitizer 90oz','jug',0.5,0.88,0.36,'#63a7bd','g12HomeCare')],
 sponges:[P('Scrub Sponges 6pk','box',0.4,0.5,0.06,'#fdd835'),P('Steel Wool','box',0.35,0.45,0.06,'#90a4ae'),P('Scrub Brush','box',0.35,0.55,0.08,'#43a047')],
 fabric:[P('Downy April Fresh Liquid Fabric Softener 76oz','jug',0.48,0.82,0.34,'#3477b5','g12HomeCare'),P('Gain Moonlight Breeze Liquid Fabric Softener 75oz','jug',0.48,0.82,0.34,'#579c48','g12HomeCare'),P('Bounce Dryer Sheets Outdoor Fresh 80ct','box',0.46,0.52,0.2,'#3b94c6','g12HomeCare'),P('Downy Unstopables Fresh Scent Beads 26.5oz','tub',0.38,0.5,0.34,'#376ca8','g12HomeCare'),P('Snuggle Blue Sparkle Dryer Sheets 70ct','box',0.44,0.5,0.2,'#3974a8','g12HomeCare')],
 air:[P('Febreze Air Effects Gain Original 8.8oz','can',0.26,0.72,0.26,'#4a9a48','g12HomeCare'),P('Glade Clean Linen Aerosol 8oz','can',0.26,0.7,0.26,'#4e9ac0','g12HomeCare'),P('Air Wick Essential Mist Refill Lavender 0.67oz','bottle',0.22,0.48,0.2,'#86549a','g12HomeCare'),P('Glade PlugIns Scented Oil Refill Clean Linen 2ct','box',0.34,0.48,0.14,'#438d72','g12HomeCare'),P('Febreze Small Spaces Linen & Sky','box',0.28,0.46,0.12,'#397eb1','g12HomeCare'),P('Air Wick Scented Oil Warmer','box',0.32,0.4,0.14,'#a28354','g12HomeCare')],
 dish:[P('Dawn Ultra Original Dishwashing Liquid 24oz','bottle',0.28,0.72,0.24,'#168bc3','g12HomeCare'),P('Dawn Platinum Dish Soap 24oz','bottle',0.28,0.72,0.24,'#287fb5','g12HomeCare'),P('Palmolive Ultra Strength Original Dish Soap 20oz','bottle',0.27,0.7,0.23,'#388e59','g12HomeCare'),P('Cascade Complete ActionPacs 17ct','box',0.38,0.46,0.2,'#247cad','g12HomeCare'),P('Finish Quantum Dishwasher Tablets 15ct','box',0.38,0.46,0.2,'#233b78','g12HomeCare'),P('Dawn Powerwash Dish Spray 16oz','sprayBottle',0.34,0.78,0.3,'#1986bb','g12HomeCare')],
 cleaning:[P('Lysol All Purpose Cleaner Lemon Breeze 32oz','sprayBottle',0.34,0.78,0.3,'#278b58','g12HomeCare'),P('Windex Original Glass Cleaner 23oz','sprayBottle',0.34,0.78,0.3,'#168bc2','g12HomeCare'),P('Clorox Clean-Up Cleaner + Bleach 32oz','sprayBottle',0.34,0.78,0.3,'#f1eee1','g12HomeCare'),P('Mr Clean Multi-Surface Cleaner 16oz','bottle',0.3,0.68,0.25,'#298e77','g12HomeCare'),P('Clorox Disinfecting Wipes Fresh Scent 75ct','tub',0.38,0.5,0.34,'#e7e5db','g12HomeCare'),P('Clorox ToiletWand Refills 10ct','box',0.42,0.56,0.18,'#e7eee9','g12HomeCare'),P('Scrubbing Bubbles Bathroom Cleaner 20oz','can',0.28,0.72,0.28,'#4f9c70','g12HomeCare'),P('Lysol Power Toilet Bowl Cleaner 24oz','bottle',0.28,0.72,0.25,'#2766a3','g12HomeCare')],
 softsurf:[P('Febreze Fabric Refresher Original 16.9oz','sprayBottle',0.32,0.76,0.28,'#4a99c4','g12HomeCare'),P('Resolve Carpet Cleaner Foam 22oz','can',0.28,0.72,0.28,'#273e79','g12HomeCare'),P('Shout Advanced Stain Remover 22oz','sprayBottle',0.32,0.76,0.28,'#e5b832','g12HomeCare'),P('OxiClean Max Force Laundry Stain Remover 12oz','sprayBottle',0.32,0.72,0.28,'#2479a2','g12HomeCare')],
insect:[P('Raid Ant & Roach Killer 17.5oz','can',0.28,0.78,0.28,'#c83232','g13Pest'),P('Hot Shot Flying Insect Killer 15oz','can',0.28,0.74,0.28,'#efc52e','g13Pest'),P('Raid Essentials Ant & Roach Spray 12oz','can',0.26,0.68,0.26,'#32865b','g13Pest'),P('Hot Shot Ant Bait Stations 6ct','box',0.48,0.34,0.14,'#f0c72e','g13Pest'),P('Combat Max Ant Killing Bait 4ct','box',0.48,0.34,0.14,'#202b30','g13Pest'),P('Victor Mouse Snap Traps 2ct','box',0.48,0.26,0.16,'#d8c9a2','g13Pest'),P('Victor Mouse Glue Boards 4ct','box',0.48,0.30,0.12,'#dfd5b9','g13Pest'),P('Combat Max Roach Killing Bait 8ct','box',0.48,0.34,0.14,'#202b30','g13Pest')],
g13PestSpray:[P('Raid Ant & Roach Killer 17.5oz','can',0.28,0.78,0.28,'#c83232','g13Pest'),P('Hot Shot Flying Insect Killer 15oz','can',0.28,0.74,0.28,'#efc52e','g13Pest'),P('Raid Essentials Ant & Roach Spray 12oz','can',0.26,0.68,0.26,'#32865b','g13Pest'),P('Hot Shot Bed Bug & Flea Killer 14oz','can',0.28,0.73,0.28,'#d7e1e4','g13Pest')],
g13PestBait:[P('Hot Shot Ant Bait Stations 6ct','box',0.48,0.34,0.14,'#f0c72e','g13Pest'),P('Combat Max Ant Killing Bait 4ct','box',0.48,0.34,0.14,'#202b30','g13Pest'),P('Combat Max Roach Killing Bait 8ct','box',0.48,0.34,0.14,'#202b30','g13Pest'),P('Hot Shot Roach Bait Stations 6ct','box',0.48,0.34,0.14,'#d84832','g13Pest')],
g13PestTrap:[P('Victor Mouse Snap Traps 2ct','box',0.48,0.26,0.16,'#d8c9a2','g13Pest'),P('Victor Mouse Glue Boards 4ct','box',0.48,0.30,0.12,'#dfd5b9','g13Pest'),P('Catchmaster Mouse Glue Boards 2ct','box',0.48,0.30,0.12,'#e4d5ae','g13Pest'),P('Victor Rat Snap Trap','box',0.52,0.29,0.18,'#be9e68','g13Pest')],
trashbags:[P('Glad ForceFlex Tall Kitchen Bags 13gal 20ct','box',0.62,0.66,0.28,'#193e73','g13Trash'),P('Hefty Strong Tall Kitchen Bags 13gal 20ct','box',0.62,0.66,0.28,'#e53832','g13Trash'),P('DG Home Tall Kitchen Bags 13gal 25ct','box',0.62,0.62,0.28,'#2f608a','g13Trash'),P('Glad ForceFlex Large Drawstring Bags 30gal 25ct','box',0.68,0.72,0.30,'#194b82','g13Trash'),P('Hefty Lawn & Leaf Bags 39gal 18ct','box',0.68,0.72,0.30,'#d93a31','g13Trash'),P('Ziploc Gallon Freezer Bags 20ct','box',0.58,0.58,0.18,'#175c9d','g13Trash'),P('Ziploc Sandwich Bags 50ct','box',0.58,0.52,0.18,'#1f65a6','g13Trash'),P('DG Home Slider Storage Bags Quart 25ct','box',0.58,0.50,0.18,'#3483ae','g13Trash'),P('Reynolds Wrap Aluminum Foil 25sqft','box',0.82,0.22,0.20,'#9ba5aa','g13Trash'),P('DG Home Aluminum Foil 25sqft','box',0.82,0.22,0.20,'#b2b7b5','g13Trash'),P('Glad Cling N Seal Plastic Wrap 200sqft','box',0.82,0.22,0.20,'#2b6d9e','g13Trash'),P('DG Home Wax Paper 75sqft','box',0.82,0.22,0.20,'#dfd6b4','g13Trash')],
g13TrashLiners:[P('Glad ForceFlex Tall Kitchen Bags 13gal 20ct','box',0.62,0.66,0.28,'#193e73','g13Trash'),P('Hefty Strong Tall Kitchen Bags 13gal 20ct','box',0.62,0.66,0.28,'#e53832','g13Trash'),P('DG Home Tall Kitchen Bags 13gal 25ct','box',0.62,0.62,0.28,'#2f608a','g13Trash'),P('Glad ForceFlex Large Drawstring Bags 30gal 25ct','box',0.68,0.72,0.30,'#194b82','g13Trash'),P('Hefty Lawn & Leaf Bags 39gal 18ct','box',0.68,0.72,0.30,'#d93a31','g13Trash')],
g13StorageBags:[P('Ziploc Gallon Freezer Bags 20ct','box',0.58,0.58,0.18,'#175c9d','g13Trash'),P('Ziploc Sandwich Bags 50ct','box',0.58,0.52,0.18,'#1f65a6','g13Trash'),P('DG Home Slider Storage Bags Quart 25ct','box',0.58,0.50,0.18,'#3483ae','g13Trash'),P('Ziploc Storage Bags Gallon 40ct','box',0.58,0.58,0.18,'#235f9b','g13Trash'),P('DG Home Freezer Bags Quart 20ct','box',0.58,0.50,0.18,'#3982a6','g13Trash')],
g13WrapFoil:[P('Reynolds Wrap Aluminum Foil 25sqft','box',0.82,0.22,0.20,'#9ba5aa','g13Trash'),P('DG Home Aluminum Foil 25sqft','box',0.82,0.22,0.20,'#b2b7b5','g13Trash'),P('Glad Cling N Seal Plastic Wrap 200sqft','box',0.82,0.22,0.20,'#2b6d9e','g13Trash'),P('DG Home Wax Paper 75sqft','box',0.82,0.22,0.20,'#dfd6b4','g13Trash')],
 vvhba:[P('Value Shampoo','cyl',0.25,0.7,0.22,'#4db6ac'),P('Value Body Wash','cyl',0.25,0.7,0.22,'#f06292'),P('Value Toothpaste','box',0.5,0.15,0.15,'#42a5f5')],
 vvpaper:[P('Value Paper Towels','box',0.8,0.95,0.6,'#fff8e1'),P('Value Napkins','box',0.6,0.4,0.4,'#fafafa')],
 vvclean:[P('Value All-Purpose Cleaner','cyl',0.28,0.85,0.25,'#66bb6a'),P('Value Dish Soap','cyl',0.25,0.75,0.2,'#ffee58'),P('Value Bleach','box',0.5,0.9,0.35,'#eceff1')],
 dollarclean:[P('Dish Cloths','box',0.35,0.5,0.06,'#4fc3f7'),P('Rubber Gloves','box',0.35,0.55,0.06,'#fdd835'),P('Dust Pan','box',0.45,0.6,0.08,'#e53935')],
mops:[P('Plastic Push Broom','realBroom',0.92,4.55,0.34,'#d5bd68','g13Tool-pushBroom'),P('Quickie Bulldozer Push Broom','realBroom',1.12,4.65,0.38,'#456c91','g13Tool-pushBroom'),P('Corn Broom Natural Fiber','realNaturalBroom',0.98,4.60,0.36,'#a7793a','g13Tool-cornBroom'),P('String Mop & Bucket Set','realStringMop',0.88,4.45,0.36,'#3b8291','g13Tool-stringMop'),P('Sponge Floor Mop','realSpongeMop',0.98,4.55,0.50,'#d2b43f','g13Tool-spongeMop'),P('Swiffer Dusters Starter Kit','tool',0.82,4.25,0.34,'#5e8fbe','g13Tool-duster'),P('Microfiber Floor Duster','tool',0.90,4.35,0.34,'#5b9a77','g13Tool-microDuster'),P('Long-Handled Dustpan','realDustpan',0.84,3.68,0.62,'#c44537','g13Tool-dustPan')],
 soda:[],
 energy:[P('Monster Energy Original 16oz','can',0.23,0.50,0.23,'#151a19','bev'),P('Monster Energy Ultra Zero 16oz','can',0.23,0.50,0.23,'#e5e9e6','bev'),P('Red Bull Energy Drink 8.4oz','can',0.20,0.42,0.20,'#315d91','bev'),P('Red Bull Sugarfree 8.4oz','can',0.20,0.42,0.20,'#e1e3df','bev'),P('Rockstar Original 16oz','can',0.23,0.50,0.23,'#c5a329','bev'),P('Reign Total Body Fuel 16oz','can',0.23,0.50,0.23,'#34304e','bev'),P('Celsius Sparkling 12oz','can',0.21,0.44,0.21,'#e9e5d8','bev'),P('Monster Energy 4pk 16oz','multipack',0.48,0.53,0.34,'#222927','bev')],
 iso:[P('Gatorade Fruit Punch 28oz','bottle',0.27,0.78,0.27,'#d64226','bev'),P('Gatorade Cool Blue 28oz','bottle',0.27,0.78,0.27,'#247fc2','bev'),P('Gatorade Zero Glacier Freeze 28oz','bottle',0.27,0.78,0.27,'#60b9d4','bev'),P('Propel Berry 20oz','bottle',0.24,0.70,0.24,'#2f57a0','bev'),P('BodyArmor Blue Raspberry 16oz','bottle',0.27,0.72,0.27,'#26779b','bev'),P('Gatorade Powder Frost Glacier Freeze','tub',0.34,0.48,0.34,'#4b9eae','bev'),P('Propel Electrolyte Drink Mix Packets','pouch',0.35,0.48,0.12,'#31497e','bev'),P('Gatorade 6pk 20oz','multipack',0.55,0.58,0.38,'#e87824','bev')],
waterCases:[P('Aquafina Purified Water 24pk','box',1.2,0.78,0.8,'#3196c7','waterCase'),P('Pure Life Purified Water 24pk','box',1.2,0.78,0.8,'#287fb2','waterCase'),P('Dasani Purified Water 24pk','box',1.2,0.78,0.8,'#2874b4','waterCase')],
waterGallons:[P('Spring Water 1gal','jug',0.55,0.95,0.48,'#79aeca','water'),P('Distilled Water 1gal','jug',0.55,0.95,0.48,'#a2cbdc','water'),P('Purified Water 1gal','jug',0.55,0.95,0.48,'#3989b7','water')],
waterSingles:[P('Aquafina Purified Water 20oz','bottle',0.27,0.82,0.27,'#3997c4','water'),P('Dasani Purified Water 20oz','bottle',0.27,0.82,0.27,'#287ab6','water'),P('Smartwater Vapor Distilled Water 1L','bottle',0.28,0.91,0.28,'#6b9caf','water'),P('Ice Mountain Spring Water 20oz','bottle',0.27,0.82,0.27,'#3a8d6d','water'),P('Propel Electrolyte Water Berry 20oz','bottle',0.27,0.82,0.27,'#429bc8','water'),P('Sparkling Ice Lemon Lime 17oz','bottle',0.27,0.82,0.27,'#4d85b0','water')],
waterPacks:[P('Pure Life Purified Water 6pk','modelWaterPack',0.79,1.05,0.52,'#63a8c5','waterPack'),P('Aquafina Purified Water 24pk','box',1.2,0.78,0.8,'#3196c7','waterCase'),P('Dasani Purified Water 24pk','box',1.2,0.78,0.8,'#2874b4','waterCase')],
water:[P('Aquafina Purified Water 24pk','box',1.2,0.78,0.8,'#3196c7','waterCase'),P('Pure Life Purified Water 24pk','box',1.2,0.78,0.8,'#287fb2','waterCase'),P('Dasani Purified Water 24pk','box',1.2,0.78,0.8,'#2874b4','waterCase')],
 juice:[P('Depot Choice Apple Juice 64oz','jug',0.40,0.84,0.34,'#d6a638','bev'),P('Hawaiian Punch Fruit Juicy Red 1gal','jug',0.43,0.98,0.36,'#c72c34','bev'),P('Kool-Aid Tropical Punch Drink Mix','pouch',0.30,0.39,0.10,'#e3433a','bev'),P('Kool-Aid Jammers Tropical Punch 10pk','multipack',0.55,0.50,0.30,'#d33535','bev'),P('Tang Orange Drink Mix 20oz','tub',0.36,0.48,0.36,'#ef8e22','bev'),P('Crystal Light Lemonade Drink Mix','pouch',0.27,0.36,0.09,'#e8cb54','bev'),P("Wyler's Light Pink Lemonade Packets",'pouch',0.27,0.36,0.09,'#d883a6','bev'),P('Kool-Aid Blue Raspberry Drink Mix','pouch',0.30,0.39,0.10,'#337bb8','bev'),P('Depot Choice Grape Juice 64oz','jug',0.4,0.84,0.34,'#743d87','bev'),P('Depot Choice Cranberry Juice 64oz','jug',0.4,0.84,0.34,'#a83c54','bev'),P('Hawaiian Punch Green Berry 1gal','jug',0.43,0.98,0.36,'#5caa55','bev'),P('Hawaiian Punch Lemon Berry 1gal','jug',0.43,0.98,0.36,'#e8b54d','bev'),P('Kool-Aid Cherry Drink Mix','pouch',0.3,0.39,0.1,'#ce3454','bev'),P('Kool-Aid Grape Drink Mix','pouch',0.3,0.39,0.1,'#794b99','bev'),P('Crystal Light Raspberry Lemonade','pouch',0.27,0.36,0.09,'#c85d7a','bev'),P('Crystal Light Peach Tea','pouch',0.27,0.36,0.09,'#d99b67','bev'),P("Wyler's Light Strawberry Packets",'pouch',0.27,0.36,0.09,'#d85a73','bev'),P("Wyler's Light Grape Packets",'pouch',0.27,0.36,0.09,'#7d5aa1','bev'),P('Tang Orange Mango Drink Mix','tub',0.36,0.48,0.36,'#e8a534','bev'),P('Kool-Aid Jammers Grape 10pk','multipack',0.55,0.5,0.3,'#78549e','bev'),P('Kool-Aid Jammers Cherry 10pk','multipack',0.55,0.5,0.3,'#c43d47','bev'),P('Depot Choice Lemonade 64oz','jug',0.4,0.84,0.34,'#d1c152','bev'),P('Crystal Light Fruit Punch','pouch',0.27,0.36,0.09,'#d25759','bev'),P('Tang Tropical Drink Mix','tub',0.36,0.48,0.36,'#e67a43','bev')],
 meatsnk:[P('Beef Jerky','shareBag',0.45,0.6,0.12,'#6d4c41'),P('Meat Sticks','shareBag',0.45,0.6,0.12,'#bf360c'),P('Microwave Popcorn 3pk','box',0.45,0.3,0.25,'#fdd835'),P('Bagged Popcorn','shareBag',0.5,0.75,0.25,'#fff176')],
 nuts:[P('Salted Peanuts Jar','cyl',0.35,0.45,0.35,'#ff8f00'),P('Mixed Nuts Can','cyl',0.35,0.35,0.35,'#795548'),P('Cashews','cyl',0.32,0.4,0.32,'#5d4037'),P('Trail Mix Bag','shareBag',0.45,0.6,0.18,'#558b2f')],
 expanded:[P('Cheese Crackers','box',0.5,0.7,0.2,'#ff6f00'),P('Pork Rinds','shareBag',0.5,0.75,0.22,'#d84315'),P('Pretzels','shareBag',0.5,0.75,0.22,'#1e88e5'),P('Cheese Puffs','shareBag',0.5,0.75,0.22,'#fb8c00'),P('Snack Mix','shareBag',0.5,0.75,0.22,'#6d4c41')],
 coffee:[P('Ground Coffee','cyl',0.45,0.6,0.45,'#4e342e'),P('Instant Coffee','cyl',0.3,0.45,0.3,'#3e2723'),P('Tea Bags 100ct','box',0.45,0.35,0.3,'#2e7d32'),P('Coffee Pods 12ct','box',0.45,0.45,0.3,'#bf360c')],
 btea:[P('Bottled Sweet Tea','cyl',0.25,0.8,0.25,'#6d4c41'),P('Bottled Coffee Drink','cyl',0.22,0.6,0.22,'#3e2723'),P('Lemonade','cyl',0.25,0.8,0.25,'#fff176')],
 bread:[P('Bunny White Sandwich Bread 20oz','pouch',0.72,0.60,0.34,'#f6f0dc','bread'),P('Clover Valley Wheat Sandwich Bread 20oz','pouch',0.72,0.60,0.34,'#d9c399','bread'),P('Bunny Hamburger Buns 8ct','pouch',0.68,0.56,0.34,'#edd4a1','bread'),P('Bunny Hot Dog Buns 8ct','pouch',0.68,0.56,0.34,'#e5c48c','bread')],
 sweet:[P('Snack Cakes','box',0.6,0.45,0.4,'#f48fb1'),P('Mini Donuts','box',0.55,0.4,0.4,'#ffe082'),P('Honey Buns','box',0.5,0.4,0.35,'#ffb74d')],
 spices:[P('Black Pepper','cyl',0.18,0.4,0.18,'#212121'),P('Garlic Powder','cyl',0.18,0.4,0.18,'#fff59d'),P('Seasoned Salt','cyl',0.18,0.4,0.18,'#ff7043'),P('Cinnamon','cyl',0.18,0.4,0.18,'#8d6e63')],
 chips:[P('Depot Choice Potato Chips','shareBag',0.6,0.85,0.3,'#fbc02d'),P('BBQ Chips','shareBag',0.6,0.85,0.3,'#bf360c'),P('Tortilla Chips','shareBag',0.6,0.85,0.3,'#e53935'),P('Sour Cream Chips','shareBag',0.6,0.85,0.3,'#43a047')],
 valuechips:[P('Value Potato Chips','shareBag',0.55,0.8,0.28,'#ffeb3b'),P('Value Cheese Curls','shareBag',0.55,0.8,0.28,'#ff9800')],
 frito:[P('Corn Chips','shareBag',0.6,0.85,0.3,'#fdd835'),P('Nacho Tortilla Chips','shareBag',0.6,0.85,0.3,'#e53935'),P('Cheese Puffs','shareBag',0.6,0.85,0.3,'#fb8c00'),P('Potato Chips','shareBag',0.6,0.85,0.3,'#ffee58'),P('Ranch Tortilla Chips','shareBag',0.6,0.85,0.3,'#1e88e5')],
 crackers:[P('Saltine Crackers','box',0.68,0.82,0.2,'#d84315','cracker'),P('Butter Crackers','box',0.68,0.79,0.22,'#c62828','cracker'),P('Graham Crackers','box',0.7,0.88,0.22,'#6d4c41','cracker'),P('Wheat Crackers','box',0.66,0.84,0.2,'#ffa000','cracker'),P('Cheese Crackers','box',0.66,0.82,0.2,'#e45b20','cracker'),P('Club Crackers','box',0.7,0.88,0.2,'#e0b52e','cracker'),P('Triscuit Crackers','box',0.66,0.84,0.22,'#87613e','cracker'),P('Town House Crackers','box',0.68,0.86,0.22,'#bea05b','cracker')],
 baking:[P('Betty Crocker Super Moist Cake Mix 15.25oz','box',0.48,0.66,0.18,'#f5d167','baking'),P('Duncan Hines Fudge Brownie Mix 18.3oz','box',0.48,0.66,0.18,'#633b2e','baking'),P('Gold Medal All-Purpose Flour 5lb','pouch',0.55,0.76,0.28,'#eadbb5','baking'),P('Domino Granulated Sugar 4lb','pouch',0.5,0.72,0.28,'#f4ead1','baking'),P('Betty Crocker Rich & Creamy Frosting 16oz','tub',0.4,0.36,0.4,'#e8d4ab','baking')],
 global:[P('Taco Kit','box',0.5,0.6,0.22,'#ff6f00'),P('Salsa','cyl',0.3,0.45,0.3,'#d32f2f'),P('Ramen Noodles','box',0.4,0.15,0.3,'#fbc02d'),P('Soy Sauce','cyl',0.2,0.6,0.2,'#212121')],
 candy:[P('Hershey\'s Milk Chocolate 6pk','shareBag',0.49,0.75,0.18,'#4b2520','candy'),P('Reese\'s Peanut Butter Cups 4pk','shareBag',0.49,0.75,0.18,'#ef7624','candy'),P('M&M\'s Peanut Share Size 10.05oz','shareBag',0.51,0.77,0.18,'#3c69a2','candy'),P('Skittles Original Share Size 15.6oz','shareBag',0.56,0.82,0.19,'#d52e36','candy'),P('Starburst Original Share Size 15.6oz','shareBag',0.56,0.82,0.19,'#d52e37','candy'),P('Twizzlers Strawberry 16oz','shareBag',0.56,0.82,0.19,'#cf252b','candy'),P('Kit Kat Minis 8oz','shareBag',0.49,0.75,0.18,'#cf252b','candy'),P('Jolly Rancher Hard Candy 13oz','shareBag',0.54,0.80,0.19,'#2875b8','candy'),P('Hershey\'s Kisses Milk Chocolate 10oz','shareBag',0.51,0.77,0.18,'#6c4037','candy'),P('Albanese 12 Flavor Gummi Bears 7.5oz','shareBag',0.49,0.75,0.18,'#f2b72d','candy')],
 pegcandy:[P('Life Savers Wintergreen Mints 6.25oz','candyBag',0.39,0.84,0.13,'#23834c','candy'),P('Starburst Original Gummies 5.5oz','candyBag',0.38,0.82,0.13,'#e9b82b','candy'),P('Skittles Original Gummies 5.8oz','candyBag',0.38,0.83,0.13,'#d63835','candy'),P('Haribo Goldbears 5oz','candyBag',0.37,0.81,0.13,'#e6bd28','candy'),P('Swedish Fish 5oz','candyBag',0.37,0.81,0.13,'#226ab4','candy'),P('Trolli Sour Brite Crawlers 5oz','candyBag',0.37,0.81,0.13,'#633b92','candy'),P('Sour Patch Kids Original 5oz','candyBag',0.37,0.81,0.13,'#d6d52b','candy'),P('Sour Punch Bites 5oz','candyBag',0.37,0.81,0.13,'#245ba2','candy'),P('Airheads Xtremes Rainbow Berry 4oz','candyBag',0.36,0.79,0.13,'#d62d82','candy'),P('Jolly Rancher Gummies 5oz','candyBag',0.37,0.81,0.13,'#267ab8','candy'),P('Mike and Ike Original 5oz','candyBag',0.37,0.81,0.13,'#e53d37','candy'),P('Nerds Gummy Clusters 3oz','candyBag',0.34,0.76,0.13,'#613998','candy'),P('Albanese Gummi Bears 7.5oz','candyBag',0.40,0.87,0.13,'#e8ad27','candy'),P('Red Vines Twists 5oz','candyBag',0.37,0.81,0.13,'#c92c2e','candy'),P('Twizzlers Nibs 5oz','candyBag',0.37,0.81,0.13,'#ce2831','candy'),P('Laffy Taffy Assorted 5oz','candyBag',0.37,0.81,0.13,'#e65b93','candy'),P('Hershey\'s Kisses 7oz','candyBag',0.40,0.86,0.13,'#654239','candy'),P('Reese\'s Pieces 5oz','candyBag',0.37,0.81,0.13,'#ef7b22','candy'),P('M&M\'s Peanut 5oz','candyBag',0.37,0.81,0.13,'#3270a4','candy'),P('Brach\'s Star Brites Peppermint 5oz','candyBag',0.37,0.81,0.13,'#d72d37','candy'),P('Werther\'s Original Caramel 5oz','candyBag',0.37,0.81,0.13,'#c99b3b','candy'),P('Haribo Twin Snakes 5oz','candyBag',0.37,0.81,0.13,'#e4bf29','candy'),P('Life Savers Gummies 7oz','candyBag',0.40,0.86,0.13,'#337d4d','candy'),P('Sour Patch Watermelon 5oz','candyBag',0.37,0.81,0.13,'#38884b','candy')],
 bagcandy:[P('M&M\'s Peanut Share Size 10.05oz','shareBag',0.51,0.77,0.18,'#3270a4','candy'),P('M&M\'s Milk Chocolate Share Size 10.05oz','shareBag',0.51,0.77,0.18,'#572f28','candy'),P('Skittles Original Share Size 15.6oz','shareBag',0.56,0.82,0.19,'#d63835','candy'),P('Starburst Original Share Size 15.6oz','shareBag',0.56,0.82,0.19,'#e65d2d','candy'),P('Sour Patch Kids 12oz','shareBag',0.53,0.79,0.19,'#d6d52b','candy'),P('Haribo Goldbears 12.5oz','shareBag',0.53,0.79,0.19,'#e6bd28','candy'),P('Swedish Fish 8oz','shareBag',0.49,0.75,0.18,'#226ab4','candy'),P('Twizzlers Strawberry Twists 16oz','shareBag',0.56,0.82,0.19,'#cf252b','candy'),P('Reese\'s Pieces 10.5oz','shareBag',0.51,0.77,0.18,'#ed7623','candy'),P('Hershey\'s Kisses 10oz','shareBag',0.51,0.77,0.18,'#654239','candy'),P('Jolly Rancher Assorted 13oz','shareBag',0.54,0.80,0.19,'#2875b8','candy'),P('Trolli Sour Brite Crawlers 7.2oz','shareBag',0.48,0.74,0.18,'#633b92','candy'),P('Airheads Xtremes 6oz','shareBag',0.47,0.73,0.18,'#d62d82','candy'),P('Sour Punch Straws 5oz','shareBag',0.47,0.73,0.18,'#245ba2','candy'),P('Laffy Taffy Assorted 12oz','shareBag',0.53,0.79,0.19,'#e65b93','candy'),P('Albanese Gummi Bears 12oz','shareBag',0.53,0.79,0.19,'#e8ad27','candy'),P('Mike and Ike Original 5oz','shareBag',0.47,0.73,0.18,'#e53d37','candy'),P('Brach\'s Star Brites Peppermint 10oz','shareBag',0.51,0.77,0.18,'#d72d37','candy')],
 fruit:[P('Fruit Cups 4pk','box',0.5,0.35,0.3,'#ff9800'),P('Pudding Cups 4pk','box',0.5,0.35,0.3,'#6d4c41'),P('Applesauce 6pk','box',0.55,0.35,0.3,'#c6ff00'),P('Canned Peaches','cyl',0.28,0.38,0.28,'#ffb74d')],
 grocery1:[P('$1 Mac & Cheese','box',0.45,0.6,0.15,'#ffca28'),P('$1 Rice Side','box',0.4,0.55,0.12,'#ff7043'),P('$1 Canned Pasta','cyl',0.26,0.38,0.26,'#e53935')],
 cookies:[P('Sandwich Cookies','box',0.55,0.4,0.2,'#1565c0'),P('Chocolate Chip Cookies','box',0.55,0.4,0.2,'#6d4c41'),P('Vanilla Wafers','box',0.5,0.6,0.2,'#ffe082'),P('Fig Bars','box',0.5,0.45,0.2,'#8d6e63')],
 prepared:[P('Canned Chili','cyl',0.28,0.38,0.28,'#c62828'),P('Canned Tuna','cyl',0.3,0.14,0.3,'#1565c0'),P('Canned Chicken','cyl',0.3,0.2,0.3,'#ffb300'),P('Beef Stew','cyl',0.3,0.42,0.3,'#6d4c41'),P('Vienna Sausage','cyl',0.22,0.14,0.22,'#d32f2f')],
 quick:[P('Mac & Cheese','box',0.45,0.6,0.15,'#ffca28'),P('Instant Rice','box',0.45,0.6,0.2,'#eceff1'),P('Long Grain Rice 2lb','box',0.45,0.7,0.2,'#fff8e1'),P('Cup Noodles','cyl',0.28,0.35,0.28,'#e53935')],
 pasta:[P('Spaghetti','box',0.45,0.8,0.12,'#1565c0'),P('Elbow Macaroni','box',0.45,0.7,0.2,'#0d47a1'),P('Pasta Sauce Jar','cyl',0.3,0.55,0.3,'#c62828')],
 condiments:[P('Ketchup','cyl',0.25,0.7,0.22,'#d32f2f'),P('Mustard','cyl',0.22,0.6,0.2,'#fdd835'),P('Mayonnaise Jar','cyl',0.32,0.5,0.32,'#fafafa'),P('BBQ Sauce','cyl',0.22,0.65,0.22,'#6d4c41'),P('Peanut Butter','cyl',0.3,0.42,0.3,'#a1887f')],
 veg:[P('Green Beans','cyl',0.28,0.38,0.28,'#2e7d32'),P('Sweet Corn','cyl',0.28,0.38,0.28,'#fbc02d'),P('Sweet Peas','cyl',0.28,0.38,0.28,'#689f38'),P('Diced Tomatoes','cyl',0.28,0.38,0.28,'#e53935')],
 soup:[P('Chicken Noodle Soup','cyl',0.28,0.36,0.28,'#c62828'),P('Tomato Soup','cyl',0.28,0.36,0.28,'#d84315'),P('Ramen 12pk','box',0.7,0.35,0.4,'#fbc02d'),P('Broth','box',0.35,0.65,0.22,'#ffb300')],
 cereal:[
  P('Kelloggs Corn Flakes 12oz','box',0.62,0.98,0.2,'#df3029','cereal'),
  P('Kelloggs Frosted Flakes 13.5oz','box',0.66,1.02,0.22,'#2878bd','cereal'),
  P('Kelloggs Froot Loops 10.1oz','box',0.62,0.96,0.2,'#e64432','cereal'),
  P('Kelloggs Rice Krispies 9oz','box',0.6,0.94,0.19,'#2769a5','cereal'),
  P('General Mills Cheerios 8.9oz','box',0.6,0.94,0.19,'#e5b728','cereal'),
  P('Honey Nut Cheerios 10.8oz','box',0.64,0.98,0.21,'#d89929','cereal'),
  P('Capn Crunch Original 12.6oz','box',0.66,1.02,0.22,'#2362ad','cereal'),
  P('Cinnamon Toast Crunch 12oz','box',0.66,1.02,0.22,'#bd442f','cereal'),
  P('Lucky Charms 10.5oz','box',0.64,0.98,0.21,'#368b5b','cereal'),
  P('Trix Fruity Shapes 10.7oz','box',0.64,0.98,0.21,'#d33c3c','cereal'),
  P('Kelloggs Raisin Bran 16.1oz','box',0.68,1.05,0.23,'#895c3a','cereal'),
  P('Kelloggs Apple Jacks 10.1oz','box',0.62,0.96,0.2,'#e58228','cereal'),
  P('Kelloggs Mini-Wheats 14.3oz','box',0.68,1.05,0.23,'#38804b','cereal'),
  P('Clover Valley Crispy Rice 12oz','box',0.62,0.98,0.2,'#2386a1','cereal'),
  P('Clover Valley Toasted Oats 12oz','box',0.62,0.98,0.2,'#e0bd38','cereal'),
  P('Clover Valley Frosted Flakes 12oz','box',0.62,0.98,0.2,'#3478a7','cereal')
 ],
 hotbkf:[
  P('Quaker Instant Oatmeal Maple & Brown Sugar 8ct','box',0.5,0.7,0.2,'#bf7c38','hotBreakfast'),
  P('Quaker Instant Oatmeal Apples & Cinnamon 8ct','box',0.5,0.7,0.2,'#b74435','hotBreakfast'),
  P('Quaker Instant Oatmeal Variety Pack 8ct','box',0.52,0.72,0.21,'#2874a5','hotBreakfast'),
  P('Quaker Instant Grits Original 12ct','box',0.46,0.66,0.19,'#e8d6a0','hotBreakfast'),
  P('Quaker Instant Grits Butter 12ct','box',0.46,0.66,0.19,'#e6c64e','hotBreakfast'),
  P('Quaker Oatmeal Cup Maple Brown Sugar 1.51oz','tub',0.3,0.3,0.3,'#bd7d37','hotBreakfast'),
  P('Quaker Oatmeal Cup Apples Cinnamon 1.51oz','tub',0.3,0.3,0.3,'#c64b35','hotBreakfast'),
  P('Nutri-Grain Soft Baked Strawberry 8ct','box',0.48,0.56,0.18,'#cf3d43','hotBreakfast'),
  P('Quaker Chewy Chocolate Chip 8ct','box',0.48,0.56,0.18,'#744b35','hotBreakfast'),
  P('Pearl Milling Complete Pancake Mix 32oz','box',0.52,0.78,0.24,'#e4b933','hotBreakfast'),
  P('Pearl Milling Original Syrup 24oz','bottle',0.34,0.78,0.28,'#d64a2f','hotBreakfast'),
  P('Clover Valley Pancake Syrup 24oz','bottle',0.34,0.78,0.28,'#4d3628','hotBreakfast')
 ],
 bakingtier:[P('Toaster Pastries','box',0.5,0.35,0.25,'#1565c0'),P('Granola Bars','box',0.45,0.3,0.25,'#ff8f00')],
 infhbc:[P('Baby Shampoo','cyl',0.22,0.6,0.2,'#ffe082'),P('Baby Lotion','cyl',0.22,0.6,0.2,'#f8bbd0'),P('Diaper Rash Cream','box',0.3,0.4,0.12,'#80deea'),P('Baby Powder','cyl',0.22,0.55,0.22,'#fafafa')],
 wipes:[P('Baby Wipes 72ct','box',0.6,0.3,0.35,'#81d4fa'),P('Baby Wipes 3pk','box',0.7,0.45,0.4,'#b3e5fc'),P('Baby Food Jars','cyl',0.2,0.25,0.2,'#ffb74d'),P('Baby Food Pouches','box',0.4,0.45,0.2,'#aed581')],
 diapers:[P('Huggies Box Diapers Size 3','diaperPack',0.98,0.9,0.42,'#2586ad','babyDiaper'),P('Pampers Box Diapers Size 4','diaperPack',1.02,0.95,0.44,'#1f9bb2','babyDiaper'),P('Luvs Diapers Size 4','diaperPack',0.98,0.9,0.42,'#4b58a1','babyDiaper'),P('Huggies Little Movers Size 4','diaperPack',1.02,0.94,0.44,'#2586ad','babyDiaper'),P('Pampers Cruisers Size 4','diaperPack',1.02,0.94,0.44,'#1599ba','babyDiaper'),P('Huggies Snug and Dry Size 4','diaperPack',1.02,0.94,0.44,'#2586ad','babyDiaper'),P('Pull-Ups Training Pants 3T-4T','diaperPack',0.94,0.86,0.4,'#8b57a5','babyDiaper'),P('GoodNites Bedtime Underwear S-M','diaperPack',0.98,0.88,0.4,'#3d5795','babyDiaper'),P('Pampers Swaddlers Newborn','diaperPack',0.9,0.82,0.38,'#46a5bd','babyDiaper'),P('Huggies Little Snugglers Newborn','diaperPack',0.9,0.82,0.38,'#45a1bb','babyDiaper'),P('Cuties Diapers Size 4','diaperPack',0.96,0.88,0.4,'#568b72','babyDiaper'),P('Gentle Steps Training Pants 3T-4T','diaperPack',0.94,0.86,0.4,'#3995aa','babyDiaper')],
 largeplas:[P('Trash Can 13gal','cyl',1.1,1.6,1.1,'#78909c'),P('Storage Tote 18gal','box',1.6,1.1,1.1,'#90caf9'),P('Step Trash Can','box',1.0,1.3,0.8,'#eceff1'),P('Wastebasket','cyl',0.8,0.9,0.8,'#42a5f5')],
 cookware:[P('Saucepan 2qt','box',0.8,0.6,0.8,'#424242'),P('Fry Pan 10in','box',0.95,0.3,0.9,'#212121'),P('Baking Sheet','box',1.1,0.15,0.8,'#b0bec5'),P('Stock Pot','cyl',0.95,0.85,0.95,'#616161'),P('Mixing Bowls','box',0.8,0.5,0.8,'#ef5350')],
 bathtissue:[P('Depot Choice Bath Tissue 12','box',1.1,1.05,0.9,'#e3f2fd'),P('Bath Tissue 4 Rolls','box',0.8,0.5,0.45,'#bbdefb'),P('Bath Tissue Mega 6','box',1.0,0.8,0.65,'#fff8e1')],
 facial:[P('Facial Tissue','box',0.8,0.35,0.42,'#f3e5f5'),P('Facial Tissue Cube','box',0.4,0.45,0.42,'#b2dfdb'),P('Facial Tissue 3pk','box',0.8,0.7,0.42,'#e1bee7')],
 papertowel:[
  P('Bounty Select-A-Size Paper Towels 6 Rolls','paperpack',1.18,0.88,0.72,'#f5f4ea','paperGoods'),
  P('Bounty Paper Towels 1 Roll','paperroll',0.4,0.86,0.4,'#f5f4ea','paperGoods'),
  P('DG Home Paper Napkins 250ct','box',0.62,0.4,0.52,'#f8f6ec','paperGoods'),
  P('Sparkle Paper Towels 6 Double Rolls','paperpack',1.16,0.86,0.7,'#e5f0e9','paperGoods'),
  P('Sparkle Paper Towels 1 Roll','paperroll',0.4,0.84,0.4,'#e5f0e9','paperGoods'),
  P('DG Home Everyday Napkins 250ct','box',0.62,0.4,0.5,'#f5f2e6','paperGoods'),
  P('DG Home Paper Towels 6 Big Rolls','paperpack',1.14,0.86,0.7,'#e6eee4','paperGoods'),
  P('Brawny Paper Towels 1 Roll','paperroll',0.42,0.86,0.42,'#f1e8dd','paperGoods'),
  P('Value Paper Napkins 250ct','box',0.6,0.4,0.48,'#f5f5ef','paperGoods'),
  P('Scott Paper Towels 6 Rolls','paperpack',1.12,0.84,0.68,'#e8edf1','paperGoods'),
  P('Scott Paper Towels 1 Roll','paperroll',0.4,0.82,0.4,'#e8edf1','paperGoods'),
  P('Party Napkins 100ct','box',0.54,0.36,0.44,'#e9edf2','paperGoods'),
  P('Bounty Paper Towels 6 Double Rolls','paperpack',1.18,0.88,0.72,'#f5f4ea','paperGoods'),
  P('DG Home Paper Towels 1 Roll','paperroll',0.4,0.82,0.4,'#e6eee4','paperGoods'),
  P('Printed Paper Napkins 120ct','box',0.55,0.36,0.42,'#f3eee2','paperGoods'),
  P('Sparkle Paper Towels 6 Rolls','paperpack',1.14,0.84,0.68,'#e5f0e9','paperGoods'),
  P('Bounty Paper Towels 2 Double Rolls','paperpack',0.68,0.8,0.46,'#f5f4ea','paperGoods'),
  P('DG Home Luncheon Napkins 200ct','box',0.58,0.38,0.46,'#f5f2e6','paperGoods')
 ],
 picnic:[P('Red Plastic Cups 18oz 50ct','cups',0.42,0.78,0.42,'#c52b31','picnic'),P('Clear Plastic Cups 16oz 50ct','cups',0.4,0.76,0.4,'#b5cbd2','picnic'),P('Foam Cups 16oz 51ct','cups',0.4,0.8,0.4,'#eeede4','picnic'),P('Paper Hot Cups 12oz 40ct','cups',0.34,0.67,0.34,'#e0cbb1','picnic'),P('Blue Plastic Cups 18oz 50ct','cups',0.42,0.78,0.42,'#3979b8','picnic'),P('Plastic Party Cups 9oz 40ct','cups',0.35,0.66,0.35,'#db4e47','picnic'),P('Paper Plates 9in 100ct','plates',0.78,0.32,0.78,'#efeee7','picnic'),P('Heavy Duty Paper Plates 10in 44ct','plates',0.8,0.34,0.8,'#dbe7df','picnic'),P('Foam Plates 8in 50ct','plates',0.68,0.35,0.68,'#f0eee5','picnic'),P('Paper Bowls 20oz 50ct','plates',0.65,0.42,0.65,'#e3e5dc','picnic'),P('Printed Paper Plates 8in 40ct','plates',0.65,0.33,0.65,'#d6e5bb','picnic'),P('Plastic Bowls 20ct','plates',0.62,0.4,0.62,'#dbe3e4','picnic'),P('Plastic Forks 48ct','multipack',0.48,0.34,0.3,'#6b9bbb','picnic'),P('Plastic Spoons 48ct','multipack',0.48,0.34,0.3,'#5886ad','picnic'),P('Plastic Knives 48ct','multipack',0.48,0.34,0.3,'#80aab3','picnic'),P('Assorted Cutlery 96ct','multipack',0.57,0.43,0.3,'#335f86','picnic'),P('Paper Napkins 250ct','multipack',0.58,0.46,0.3,'#e7dfce','picnic'),P('Party Napkins 100ct','multipack',0.5,0.38,0.25,'#e7bd68','picnic')],
 shave:[P('Disposable Razors 10pk','box',0.4,0.55,0.08,'#1565c0'),P('Shave Gel','cyl',0.22,0.6,0.22,'#00897b'),P('Razor Cartridges','box',0.35,0.5,0.08,'#424242')],
 cosmetics:[
  P('e.l.f. Lip Lacquer Clear','beautyCard',0.46,0.82,0.045,'#df5b8d','cosLipGloss'),
  P('e.l.f. O Face Satin Lipstick','beautyCard',0.46,0.82,0.045,'#bc3152','cosLipstick'),
  P('CoverGirl Lash Blast Mascara','beautyCard',0.46,0.82,0.045,'#315e9c','cosMascara'),
  P('Wet n Wild MegaLast Nail Color','beautyCard',0.46,0.82,0.045,'#d64369','cosNail'),
  P('e.l.f. Bite Size Eyeshadow','beautyCard',0.46,0.82,0.045,'#9b6c86','cosPalette'),
  P('CoverGirl Clean Pressed Powder','beautyCard',0.46,0.82,0.045,'#d8a674','cosPowder'),
  P('e.l.f. Total Face Sponge','beautyCard',0.46,0.82,0.045,'#76528d','cosSponge'),
  P('L.A. Colors Auto Eyeliner','beautyCard',0.46,0.82,0.045,'#322d39','cosPencil'),
  P('e.l.f. Concealer Brush','beautyCard',0.46,0.82,0.045,'#574b43','cosBrush'),
  P('Wet n Wild Color Icon Blush','beautyCard',0.46,0.82,0.045,'#d4768c','cosPowder'),
  P('e.l.f. Hydrating Core Lip Shine','beautyCard',0.46,0.82,0.045,'#bf5571','cosLipGloss'),
  P('L.A. Colors Color Craze Nail Polish','beautyCard',0.46,0.82,0.045,'#b63562','cosNail')
 ],
 soap:[P('Bar Soap 8pk','box',0.5,0.3,0.3,'#4fc3f7'),P('Body Wash','cyl',0.27,0.75,0.22,'#ec407a'),P('Hand Soap Pump','cyl',0.22,0.6,0.22,'#81c784'),P('Hand Soap Refill','cyl',0.3,0.75,0.25,'#aed581')],
 dental:[P('Toothpaste','box',0.55,0.15,0.15,'#42a5f5'),P('Mouthwash','cyl',0.3,0.75,0.25,'#26a69a'),P('Toothbrushes 4pk','box',0.35,0.6,0.06,'#ef5350'),P('Dental Floss','box',0.25,0.35,0.06,'#90caf9')],
 infpeg:[P('Baby Bottles','box',0.35,0.55,0.08,'#81d4fa'),P('Pacifiers','box',0.3,0.45,0.06,'#f8bbd0'),P('Sippy Cup','box',0.35,0.55,0.08,'#c5e1a5'),P('Baby Spoons','box',0.3,0.45,0.05,'#fff59d')],
 deo:[P('Deodorant','cyl',0.2,0.5,0.15,'#1565c0'),P('Antiperspirant','cyl',0.2,0.5,0.15,'#ec407a'),P('Body Spray','cyl',0.2,0.65,0.2,'#212121')],
 sung:[P('Sunglasses','box',0.3,0.45,0.05,'#212121'),P('Kids Sunglasses','box',0.3,0.4,0.05,'#e91e63')],
 electronics:[P('Phone Charger','box',0.35,0.55,0.06,'#212121'),P('USB Cable','box',0.35,0.55,0.06,'#eceff1'),P('Prepaid Phone','box',0.35,0.55,0.08,'#424242'),P('Earbuds','box',0.3,0.5,0.06,'#1565c0')],
 supplies:[P('Batteries AA 8pk','box',0.35,0.5,0.06,'#ffb300'),P('Batteries AAA 8pk','box',0.35,0.5,0.06,'#212121'),P('Lighter 2pk','box',0.3,0.45,0.05,'#e53935'),P('Gift Card','box',0.3,0.45,0.03,'#43a047')],
 impulse:[P('Chewing Gum','box',0.22,0.3,0.06,'#00acc1'),P('Mints Tin','box',0.2,0.25,0.06,'#43a047'),P('Chocolate Bar','box',0.3,0.2,0.06,'#5d4037'),P('Peanut Candy Bar','box',0.3,0.2,0.06,'#ff6f00'),P('Lip Balm','box',0.15,0.3,0.05,'#ec407a'),P('Lighter','box',0.12,0.3,0.05,'#e53935')],
 rbags:[P('Reusable Bag','box',0.5,0.65,0.05,'#ffd200'),P('Insulated Tote','box',0.5,0.65,0.06,'#1565c0'),P('Reusable Bag Black','box',0.5,0.65,0.05,'#212121')],
 dvd:[P('Movie DVD','box',0.48,0.62,0.06,'#283593'),P('Kids Movie DVD','box',0.48,0.62,0.06,'#f57c00'),P('Action Movie DVD','box',0.48,0.62,0.06,'#b71c1c')],
 grill:[P('Charcoal Grill (boxed)','box',1.5,1.35,1.4,'#212121'),P('Charcoal 15lb','box',1.2,1.1,0.5,'#424242')],
 cokecool:[P('Cola 20oz','cyl',0.22,0.7,0.22,'#c62828'),P('Diet Cola 20oz','cyl',0.22,0.7,0.22,'#9e9e9e'),P('Cherry Cola 20oz','cyl',0.22,0.7,0.22,'#880e4f'),P('Cola 12oz Can','cyl',0.2,0.4,0.2,'#d32f2f')],
 tobacco:[P('Cigarettes Full Flavor','box',0.2,0.3,0.08,'#c62828'),P('Cigarettes Menthol','box',0.2,0.3,0.08,'#2e7d32'),P('Cigarettes Light','box',0.2,0.3,0.08,'#1565c0'),P('Cigarettes Gold','box',0.2,0.3,0.08,'#f9a825'),P('Cigarillos 2pk','box',0.2,0.35,0.06,'#6d4c41'),P('Rolling Papers','box',0.15,0.2,0.04,'#eceff1')],
 readers:[P('Reading Glasses +1.5','box',0.3,0.45,0.05,'#5d4037'),P('Reading Glasses +2.0','box',0.3,0.45,0.05,'#212121'),P('Glasses Case','box',0.3,0.45,0.06,'#1565c0')],
 prepaid:[P('Gift Card','box',0.3,0.45,0.03,'#43a047'),P('Prepaid Visa Card','box',0.3,0.45,0.03,'#1565c0'),P('Phone Refill Card','box',0.3,0.45,0.03,'#d32f2f'),P('Game Card','box',0.3,0.45,0.03,'#6a1b9a')],
 cotton:[P('Cotton Swabs 500ct','box',0.4,0.3,0.25,'#e3f2fd'),P('Cotton Balls','box',0.45,0.5,0.25,'#fafafa'),P('Cotton Rounds','box',0.3,0.35,0.2,'#f8bbd0')],
 beauty:[P('Face Mask Sheets','box',0.35,0.5,0.06,'#80cbc4'),P('Nail Polish Remover','cyl',0.2,0.45,0.2,'#f48fb1'),P('Makeup Wipes','box',0.4,0.25,0.25,'#ce93d8'),P('Lip Balm 3pk','box',0.3,0.45,0.05,'#ef5350')],
 hba:[P('Depot Choice Shampoo','cyl',0.27,0.72,0.22,'#26a69a'),P('Body Wash','cyl',0.27,0.75,0.22,'#ec407a'),P('Lotion','cyl',0.25,0.7,0.22,'#ffe0b2'),P('Toothpaste 2pk','box',0.55,0.2,0.2,'#42a5f5')],
 battphone:[P('Batteries AA 8pk','box',0.35,0.5,0.06,'#ffb300'),P('Batteries AAA 8pk','box',0.35,0.5,0.06,'#212121'),P('Phone Charger','box',0.35,0.55,0.06,'#424242'),P('Phone Case','box',0.3,0.55,0.05,'#1565c0')],
 kitchendom:[P('Kitchen Towels 2pk','box',0.5,0.6,0.15,'#ef9a9a'),P('Oven Mitts','box',0.45,0.6,0.12,'#e53935'),P('Dinner Plates 4pk','box',0.75,0.75,0.3,'#eceff1'),P('Utensil Set','box',0.45,0.7,0.1,'#212121')],
 cola:[P('Cola 12pk','box',0.85,0.42,0.6,'#c62828'),P('Diet Cola 12pk','box',0.85,0.42,0.6,'#9e9e9e'),P('Cola 2L','cyl',0.35,1.05,0.35,'#b71c1c')],
 citrus:[P('Citrus Soda 12pk','box',0.85,0.42,0.6,'#76ff03'),P('Citrus Soda 2L','cyl',0.35,1.05,0.35,'#64dd17'),P('Citrus Soda 20oz','cyl',0.22,0.7,0.22,'#aeea00')],
 sweetdeals:[P('Snack Cakes','box',0.6,0.45,0.4,'#f48fb1'),P('Cookies Value Pack','box',0.55,0.4,0.2,'#6d4c41'),P('Bagged Candy','box',0.55,0.75,0.2,'#e91e63')],
 // coolers
 drinkcool:[P('Cola 20oz','cyl',0.22,0.7,0.22,'#c62828'),P('Lemon-Lime 20oz','cyl',0.22,0.7,0.22,'#2e7d32'),P('Sweet Tea 20oz','cyl',0.22,0.7,0.22,'#6d4c41'),P('Sports Drink 20oz','cyl',0.22,0.7,0.22,'#ff6d00'),P('Spring Water 20oz','cyl',0.2,0.7,0.2,'#4fc3f7'),P('Energy Drink 16oz','cyl',0.2,0.5,0.2,'#212121')],
 dairy:[P('Whole Milk 1gal','box',0.5,0.85,0.5,'#fafafa'),P('2% Milk 1gal','box',0.5,0.85,0.5,'#e3f2fd'),P('Eggs 18ct','box',0.7,0.25,0.45,'#fff8e1'),P('Butter 1lb','box',0.45,0.22,0.3,'#fff176'),P('Shredded Cheese','box',0.4,0.5,0.1,'#ffb300'),P('Yogurt Cups','cyl',0.22,0.25,0.22,'#f8bbd0'),P('Coffee Creamer','cyl',0.25,0.55,0.25,'#d7ccc8')],
 deli:[P('Sliced Turkey','box',0.5,0.15,0.4,'#e57373'),P('Bologna','box',0.45,0.15,0.4,'#ef5350'),P('Hot Dogs','box',0.5,0.15,0.3,'#d32f2f'),P('Bacon','box',0.55,0.12,0.35,'#c62828'),P('Cheese Slices','box',0.4,0.15,0.35,'#ffd54f'),P('Lunch Kit','box',0.45,0.3,0.15,'#1565c0')],
 frozen:[P('Depot Choice Frozen Pizza','box',0.95,0.18,0.95,'#1565c0'),P('Frozen Dinner','box',0.6,0.15,0.45,'#c62828'),P('Frozen Vegetables','box',0.5,0.65,0.15,'#2e7d32'),P('Chicken Nuggets','box',0.6,0.75,0.2,'#ffb300'),P('Frozen Waffles','box',0.55,0.4,0.3,'#ffcc80')],
 icecream:[P('Ice Cream 48oz','box',0.5,0.45,0.45,'#f8bbd0'),P('Ice Cream Bars 6pk','box',0.55,0.3,0.4,'#795548'),P('Ice Cream Sandwiches','box',0.55,0.3,0.4,'#3e2723'),P('Sherbet','box',0.5,0.45,0.45,'#ffcc80')],
 unmapped:[P('UNMAPPED','box',0.5,0.6,0.3,'#9e9e9e')]
};
// G14 west Soda: packaged multipacks on the bottom shelf, large PET bottles
// above them, and a broad, recognizable 20 oz single-bottle assortment.
C.sodaCases=[
 P('Coca-Cola Original 12pk','multipack',0.78,0.54,0.62,'#c91f2c','soda'),P('Coca-Cola Zero Sugar 12pk','multipack',0.78,0.54,0.62,'#24272b','soda'),
 P('Pepsi Cola 12pk','multipack',0.78,0.54,0.62,'#1768a9','soda'),P('Pepsi Zero Sugar 12pk','multipack',0.78,0.54,0.62,'#142b4c','soda'),
 P('Mountain Dew Original 12pk','multipack',0.78,0.54,0.62,'#55a733','soda'),P('Dr Pepper Original 12pk','multipack',0.78,0.54,0.62,'#8e2532','soda'),
 P('Sprite Lemon-Lime 12pk','multipack',0.78,0.54,0.62,'#219a53','soda'),P('Sunkist Orange 12pk','multipack',0.78,0.54,0.62,'#e67b22','soda')
];
C.sodaLarge=[
 P('Coca-Cola Original 2L','bottle',0.35,1.08,0.34,'#a51f29','soda'),P('Coca-Cola Zero Sugar 2L','bottle',0.35,1.08,0.34,'#25272b','soda'),
 P('Pepsi Cola 2L','bottle',0.35,1.08,0.34,'#145c9e','soda'),P('Pepsi Zero Sugar 2L','bottle',0.35,1.08,0.34,'#183350','soda'),
 P('Mountain Dew Original 2L','bottle',0.35,1.08,0.34,'#51a239','soda'),P('Dr Pepper Original 2L','bottle',0.35,1.08,0.34,'#782331','soda'),
 P('Sprite Lemon-Lime 2L','bottle',0.35,1.08,0.34,'#238a4e','soda'),P('A&W Root Beer 2L','bottle',0.35,1.08,0.34,'#533522','soda')
];
C.sodaLargeMix=[
 P('Coca-Cola Cherry 2L','bottle',0.35,1.08,0.34,'#9e263f','soda'),P('Diet Coke 2L','bottle',0.35,1.08,0.34,'#9ca1a5','soda'),
 P('Dr Pepper Cream Soda 2L','bottle',0.35,1.08,0.34,'#894443','soda'),P('Canada Dry Ginger Ale 2L','bottle',0.35,1.08,0.34,'#36794d','soda'),
 P('Sunkist Orange 2L','bottle',0.35,1.08,0.34,'#e47b24','soda'),P('Crush Orange 2L','bottle',0.35,1.08,0.34,'#e87523','soda'),
 P('7UP Lemon-Lime 2L','bottle',0.35,1.08,0.34,'#2b8e46','soda'),P('Mountain Dew Code Red 2L','bottle',0.35,1.08,0.34,'#ae2731','soda')
];
C.sodaSingles=[
 P('Coca-Cola Original 20oz','bottle',0.26,0.80,0.26,'#a51f29','soda'),P('Coca-Cola Zero Sugar 20oz','bottle',0.26,0.80,0.26,'#25272b','soda'),
 P('Pepsi Cola 20oz','bottle',0.26,0.80,0.26,'#145c9e','soda'),P('Mountain Dew Original 20oz','bottle',0.26,0.80,0.26,'#51a239','soda'),
 P('Dr Pepper Original 20oz','bottle',0.26,0.80,0.26,'#782331','soda'),P('Sprite Lemon-Lime 20oz','bottle',0.26,0.80,0.26,'#238a4e','soda'),
 P('Sunkist Orange 20oz','bottle',0.26,0.80,0.26,'#e47b24','soda'),P('Canada Dry Ginger Ale 20oz','bottle',0.26,0.80,0.26,'#36794d','soda')
];
C.sodaSinglesMix=[
 P('Diet Coke 20oz','bottle',0.26,0.80,0.26,'#9ca1a5','soda'),P('Pepsi Zero Sugar 20oz','bottle',0.26,0.80,0.26,'#183350','soda'),
 P('Mountain Dew Code Red 20oz','bottle',0.26,0.80,0.26,'#ae2731','soda'),P('Mountain Dew Voltage 20oz','bottle',0.26,0.80,0.26,'#287a98','soda'),
 P('Dr Pepper Cream Soda 20oz','bottle',0.26,0.80,0.26,'#894443','soda'),P('Crush Orange 20oz','bottle',0.26,0.80,0.26,'#e87523','soda'),
 P('7UP Lemon-Lime 20oz','bottle',0.26,0.80,0.26,'#2b8e46','soda'),P('A&W Root Beer 20oz','bottle',0.26,0.80,0.26,'#533522','soda')
];
C.soda=C.sodaCases.concat(C.sodaLarge,C.sodaLargeMix,C.sodaSingles,C.sodaSinglesMix);
C.cola=[P('Coca-Cola Original 12pk','multipack',0.78,0.48,0.62,'#c91f2c','soda'),P('Coca-Cola Zero Sugar 12pk','multipack',0.78,0.48,0.62,'#24272b','soda'),P('Diet Coke 12pk','multipack',0.78,0.48,0.62,'#9ca1a5','soda'),P('Coca-Cola Original 2L','bottle',0.35,1.08,0.34,'#a51f29','soda'),P('Coca-Cola Zero Sugar 2L','bottle',0.35,1.08,0.34,'#25272b','soda')];
C.citrus=[P('Mountain Dew Original 12pk','multipack',0.78,0.48,0.62,'#55a733','soda'),P('Sprite Lemon-Lime 12pk','multipack',0.78,0.48,0.62,'#219a53','soda'),P('Mountain Dew Original 2L','bottle',0.35,1.08,0.34,'#51a239','soda'),P('Mountain Dew Code Red 2L','bottle',0.35,1.08,0.34,'#ae2731','soda'),P('Sprite Lemon-Lime 2L','bottle',0.35,1.08,0.34,'#238a4e','soda')];
// Focused I4 baking/dessert run: six shelf-specific assortments on each side.
// The left 4 ft carries baking staples; the two right bays carry dessert mixes.
C.bakeCore1=[P('Gold Medal All-Purpose Flour 5lb','pouch',0.55,0.76,0.28,'#eadbb5','baking'),P('Domino Granulated Sugar 4lb','pouch',0.5,0.72,0.28,'#f4ead1','baking'),P('Domino Light Brown Sugar 2lb','pouch',0.46,0.62,0.25,'#bd8952','baking'),P('Argo Corn Starch 16oz','box',0.38,0.58,0.2,'#f1e8d4','baking'),P('McCormick Pure Vanilla Extract 2oz','bottle',0.23,0.52,0.2,'#533a2b','baking')];
C.bakeCore2=[P('Gold Medal All-Purpose Flour 5lb','pouch',0.55,0.76,0.28,'#eadbb5','baking'),P('Domino Powdered Sugar 2lb','pouch',0.46,0.62,0.25,'#f7f2e7','baking'),P('Domino Dark Brown Sugar 2lb','pouch',0.46,0.62,0.25,'#9a6138','baking'),P('Clabber Girl Baking Powder 8.1oz','cyl',0.26,0.42,0.26,'#d7b36a','baking'),P('Arm & Hammer Baking Soda 1lb','box',0.36,0.53,0.2,'#f4f0e4','baking')];
C.bakeCore3=[P('Hershey’s Cocoa 8oz','box',0.38,0.54,0.2,'#4a3026','baking'),P('Nestlé Toll House Semi-Sweet Morsels 12oz','pouch',0.4,0.56,0.16,'#d5b899','baking'),P('Nestlé Toll House Milk Chocolate Morsels 12oz','pouch',0.4,0.56,0.16,'#cfad78','baking'),P('Baker’s Sweetened Coconut 7oz','pouch',0.36,0.5,0.13,'#f0e4cf','baking'),P('Planters Chopped Pecans 8oz','pouch',0.36,0.5,0.15,'#9f7546','baking')];
C.bakeCore4=[P('Gold Medal Bread Flour 5lb','pouch',0.55,0.76,0.28,'#e8dfc7','baking'),P('Domino Granulated Sugar 4lb','pouch',0.5,0.72,0.28,'#f4ead1','baking'),P('Domino Light Brown Sugar 2lb','pouch',0.46,0.62,0.25,'#bd8952','baking'),P('Argo Corn Starch 16oz','box',0.38,0.58,0.2,'#f1e8d4','baking'),P('Morton Iodized Salt 26oz','cyl',0.27,0.55,0.27,'#d7dce0','baking')];
C.bakeCore5=[P('Gold Medal All-Purpose Flour 5lb','pouch',0.55,0.76,0.28,'#eadbb5','baking'),P('Domino Powdered Sugar 2lb','pouch',0.46,0.62,0.25,'#f7f2e7','baking'),P('Hershey’s Cocoa 8oz','box',0.38,0.54,0.2,'#4a3026','baking'),P('Arm & Hammer Baking Soda 1lb','box',0.36,0.53,0.2,'#f4f0e4','baking'),P('McCormick Pure Vanilla Extract 2oz','bottle',0.23,0.52,0.2,'#533a2b','baking')];
C.bakeCore6=[P('Gold Medal All-Purpose Flour 5lb','pouch',0.55,0.76,0.28,'#eadbb5','baking'),P('Domino Granulated Sugar 4lb','pouch',0.5,0.72,0.28,'#f4ead1','baking'),P('Domino Dark Brown Sugar 2lb','pouch',0.46,0.62,0.25,'#9a6138','baking'),P('Clabber Girl Baking Powder 8.1oz','cyl',0.26,0.42,0.26,'#d7b36a','baking'),P('Nestlé Toll House Semi-Sweet Morsels 12oz','pouch',0.4,0.56,0.16,'#d5b899','baking')];
C.bakeDessert1=[P('Betty Crocker Super Moist Yellow Cake Mix 15.25oz','box',0.48,0.66,0.18,'#f5d167','baking'),P('Betty Crocker Devil’s Food Cake Mix 15.25oz','box',0.48,0.66,0.18,'#ae3c32','baking'),P('Duncan Hines Classic White Cake Mix 15.25oz','box',0.48,0.66,0.18,'#d9d5ca','baking'),P('Betty Crocker Chocolate Chip Cookie Mix 17.5oz','pouch',0.46,0.62,0.16,'#d6a05a','baking'),P('Jell-O Strawberry Gelatin 3oz','box',0.3,0.46,0.12,'#d83b53','baking')];
C.bakeDessert2=[P('Duncan Hines Fudge Brownie Mix 18.3oz','box',0.48,0.66,0.18,'#633b2e','baking'),P('Betty Crocker Fudge Brownie Mix 18.3oz','box',0.48,0.66,0.18,'#7a4434','baking'),P('Betty Crocker Sugar Cookie Mix 17.5oz','pouch',0.46,0.62,0.16,'#d6b88b','baking'),P('Pillsbury Chocolate Chip Cookie Mix 17.5oz','pouch',0.46,0.62,0.16,'#3474a7','baking'),P('Jell-O Chocolate Pudding 3.9oz','box',0.3,0.46,0.12,'#663d32','baking')];
C.bakeDessert3=[P('Betty Crocker Cream Cheese Frosting 16oz','tub',0.4,0.36,0.4,'#f1e7d5','baking'),P('Betty Crocker Rich & Creamy Vanilla Frosting 16oz','tub',0.4,0.36,0.4,'#e8d4ab','baking'),P('Betty Crocker Rich & Creamy Chocolate Frosting 16oz','tub',0.4,0.36,0.4,'#795246','baking'),P('Jell-O Vanilla Instant Pudding 3.4oz','box',0.3,0.46,0.12,'#f3dda1','baking'),P('Jell-O Lemon Gelatin 3oz','box',0.3,0.46,0.12,'#f2d34e','baking')];
C.bakeDessert4=[P('Betty Crocker Super Moist Yellow Cake Mix 15.25oz','box',0.48,0.66,0.18,'#f5d167','baking'),P('Duncan Hines Classic Dark Chocolate Fudge Brownie Mix 18.3oz','box',0.48,0.66,0.18,'#58392e','baking'),P('Betty Crocker Peanut Butter Cookie Mix 17.5oz','pouch',0.46,0.62,0.16,'#d3a44f','baking'),P('Jell-O Cheesecake Instant Pudding 3.4oz','box',0.3,0.46,0.12,'#e7c995','baking'),P('Comstock Cherry Pie Filling 21oz','can',0.34,0.42,0.34,'#b93640','baking')];
C.bakeDessert5=[P('Betty Crocker Devil’s Food Cake Mix 15.25oz','box',0.48,0.66,0.18,'#ae3c32','baking'),P('Duncan Hines Fudge Brownie Mix 18.3oz','box',0.48,0.66,0.18,'#633b2e','baking'),P('Pillsbury Sugar Cookie Mix 17.5oz','pouch',0.46,0.62,0.16,'#db3838','baking'),P('Jell-O Butterscotch Pudding 3.5oz','box',0.3,0.46,0.12,'#d69d3b','baking'),P('Comstock Apple Pie Filling 21oz','can',0.34,0.42,0.34,'#a78345','baking')];
C.bakeDessert6=[P('Betty Crocker Chocolate Chip Cookie Mix 17.5oz','pouch',0.46,0.62,0.16,'#d6a05a','baking'),P('Betty Crocker Fudge Brownie Mix 18.3oz','box',0.48,0.66,0.18,'#7a4434','baking'),P('Betty Crocker Rich & Creamy Chocolate Frosting 16oz','tub',0.4,0.36,0.4,'#795246','baking'),P('Domino Light Brown Sugar 2lb','pouch',0.46,0.62,0.25,'#bd8952','baking'),P('Nestlé Toll House Semi-Sweet Morsels 12oz','pouch',0.4,0.56,0.16,'#d5b899','baking')];
// cat: [category, food?, products key, mode]
function S(cat,food,key,mode){return {cat:cat,food:food,key:key,mode:mode||'shelf'}}
var L={
 // back wall (left to right)
 'Infants HBC':S('infant HBC',0,'infhbc'),'Wipes/Baby food':S('baby wipes + baby food',1,'wipes'),'Diapers/Box diapers/Training':S('diapers',0,'diapers'),
 'Large plastics/Trash cans':S('large plastics',0,'largeplas'),'Cookware':S('cookware',0,'cookware'),'Bath tissue':S('bath tissue',0,'bathtissue'),
 'Facial tissue':S('facial tissue',0,'facial'),'Paper towels':S('paper towels',0,'papertowel'),'Picnic/Disposable cups':S('disposable tableware',0,'picnic'),
 // left wall (front to back)
 'Shave':S('shave',0,'shave','peg'),'Cosmetics':S('cosmetics',0,'cosmetics','peg'),'Soap-shower/Handsoap':S('soap',0,'soap'),'Dental':S('dental',0,'dental'),'Infants pegged':S('infant accessories',0,'infpeg','peg'),
 // front wall / partition face
 'Deodorant':S('deodorant',0,'deo'),'Sunglasses':S('sunglasses',0,'sung','peg'),'Electronics':S('electronics',0,'electronics','peg'),'Store supplies':S('store supplies',0,'supplies','peg'),'Tobacco':S('tobacco',0,'tobacco'),
 // G1
 'Skin care':S('skin care',0,'skin'),'Textured hair':S('textured hair',0,'texhair'),'Hair care/Hair color':S('hair care',0,'hair'),'Hair appliance/Travel':S('hair appliances',0,'hairapp'),'Hair accessories':S('hair accessories',0,'hairacc','peg'),
 'Medicines/Medicine accessories':S('medicine',0,'meds'),'Cough-cold':S('cough-cold',0,'cough'),'First aid':S('first aid',0,'firstaid'),
 // G2
 'Nutritional':S('nutritional',0,'nutri'),'Foot care':S('foot care',0,'foot','peg'),'Adult incontinence':S('incontinence',0,'incont'),'Feminine hygiene':S('feminine hygiene',0,'fem'),
 'Ladies everyday':S('apparel',0,'ladies','peg'),'Undergarments & apparel':S('apparel',0,'under','peg'),'Mens acc & tees':S('apparel',0,'mens','peg'),'Closet organization':S('closet',0,'closet'),'Laundry acc':S('laundry accessories',0,'laundryacc','peg'),'Laundry plastics':S('laundry plastics',0,'laundryplas'),
 // G3-G5 seasonal
 'Headphones/Handsets':S('electronics',0,'headph','peg'),'Seasonal G-40..G-35':S('seasonal',0,'seasonal'),'Clearance':S('clearance',0,'clearance'),'Seasonal G-26..G-34':S('seasonal',0,'seasonal'),
 'Seasonal G-25..G-18':S('seasonal',0,'seasonal'),'Seasonal G-10..G-17':S('seasonal',0,'seasonal'),'Seasonal G-9..G-1':S('seasonal',0,'seasonal'),
 'Candles':S('candles',0,'candles'),'Z Framed art':S('home decor',0,'framed'),'Z Picture frames':S('home decor',0,'frames'),'Z Trend wall':S('home decor',0,'trend'),'Z Clocks':S('home decor',0,'clocks'),'Z Lamps':S('home decor',0,'lamps'),'Window treatments':S('window treatments',0,'window'),'Flowers':S('faux flowers',0,'flowers'),
 // G6
 'Z Dinnerware/Flatware':S('kitchen',0,'dinner'),'Z Glassware/Hydration':S('kitchen',0,'glass'),'Z Pantry':S('kitchen',0,'pantry'),'Food storage':S('food storage',0,'foodstor'),'Foil pans':S('foil pans',0,'foil'),
 'Z Rugs':S('rugs',0,'rugs'),'Z Bath rugs':S('rugs',0,'bathrugs'),'Z Baskets':S('storage',0,'baskets'),'Z Furniture':S('furniture',0,'furniture'),'Z Bath org':S('bath organization',0,'bathorg'),
 // G7/G8
 'Z Decorative pillows/Throws':S('bedding',0,'pillows'),'Z Sheets/Comforters':S('bedding',0,'sheets'),'Bedding':S('bedding',0,'bedding'),'Bath/Shower':S('bath textiles',0,'bath'),
 'Greeting cards':S('greeting cards',0,'cards','rack'),'Mailing':S('mailing',0,'mailing','peg'),'Giftwrap (A/B)':S('giftwrap',0,'giftwrap'),
 'Party goods/Party balloons':S('party',0,'party','peg'),'Giftwrap (C/D)':S('giftwrap',0,'giftwrap'),'Paper crafts':S('crafts',0,'papercraft'),'Crafts':S('crafts',0,'crafts','peg'),'Poster':S('poster board',0,'poster'),'Books':S('books',0,'books'),
 // G9
 'Building blocks':S('toys',0,'blocks'),'Core toys':S('toys',0,'toys'),'Novelty toys':S('toys',0,'novelty','peg'),'Pens':S('stationery',0,'pens','peg'),'Stationery':S('stationery',0,'stationery'),'As seen on TV':S('as seen on TV',0,'asseen','peg'),'Light bulbs':S('light bulbs',0,'bulbs','peg'),
 // G10
 'Hardware expanded':S('hardware',0,'hardware','peg'),'Paint-fasteners-hardware-paint acc':S('hardware',0,'paint','peg'),'Auto accessories':S('automotive',0,'autoacc','peg'),'Automotive-windshield wash':S('automotive',0,'auto'),
 'Pet care/Pet toys':S('pet supplies',0,'petcare','peg'),'Cat food':S('cat food',0,'catfood'),'Wet cat food':S('cat food',0,'wetcat'),'Pet acc/Pet goods':S('pet supplies',0,'petacc','peg'),
 // G11
 'Rawhide/Treats':S('dog treats',0,'treats','peg'),'Dog food/Wet dog food':S('dog food',0,'dogfood'),'Laundry detergent':S('laundry',0,'laundry'),'Bleach':S('laundry',0,'bleach'),
 // G12
 'Sponges':S('cleaning',0,'sponges','peg'),'Fabric enhancers':S('laundry',0,'fabric'),'Air care':S('air care',0,'air'),'Dish detergents':S('cleaning',0,'dish'),'Cleaning products':S('cleaning',0,'cleaning'),'Soft surface cleaners':S('cleaning',0,'softsurf'),
 // G13
 'Insect/Rodent control':{cat:'pest control',food:0,key:'insect',rows:['g13PestTrap','g13PestBait','g13PestTrap','g13PestBait','g13PestSpray','g13PestSpray'],mode:'shelf'},'Mops-brooms/Quick clean':S('cleaning tools',0,'mops','mop'),'Trash bags/Storage bags-foil':{cat:'trash bags/storage bags/foil',food:0,key:'trashbags',rows:['g13TrashLiners','g13TrashLiners','g13StorageBags','g13StorageBags','g13WrapFoil','g13WrapFoil'],mode:'shelf'},
 'Value Valley (8 HBA, 4 paper, 12 cleaning)':{cat:'value HBA/paper/cleaning',food:0,split:[[8,'vvhba'],[4,'vvpaper'],[12,'vvclean']],mode:'shelf'},
 '$1 Cleaning accessories':S('cleaning',0,'dollarclean','peg'),
 // G14
'Soda':{cat:'soda',food:1,key:'soda',rows:['sodaCases','sodaCases','sodaSingles','sodaSinglesMix','sodaLargeMix','sodaLarge'],mode:'shelf'},'Energy drinks':S('drinks',1,'energy'),'Isotonics':S('drinks',1,'iso'),'Water':{cat:'bottled water',food:1,key:'water',rows:['waterPacks','waterCases','waterCases','waterGallons','waterSingles','waterSingles'],mode:'shelf'},
 // islands
 'Juice-drink mix':S('juice/drink mix',1,'juice'),'Meat snacks/Popcorn':S('meat snacks/popcorn',1,'meatsnk'),'Nuts':S('nuts',1,'nuts'),'Expanded snacks':S('expanded snacks',1,'expanded'),
 'Coffee/Tea':S('coffee/tea',1,'coffee'),'Bottled tea & drinks':S('drinks',1,'btea'),'Bread-baked goods':S('bread',1,'bread'),'Sweet goods':S('sweet goods',1,'sweet'),'Spices':S('spices',1,'spices'),
 'Chips':S('chips',1,'chips'),'Value chips':S('chips',1,'valuechips'),'Frito Lay (D)':S('chips',1,'frito'),'Frito Lay (A-C)':S('chips',1,'frito'),
 'Crackers':S('crackers',1,'crackers'),'Baking-desserts':{cat:'baking/desserts',food:1,key:'baking',zones:[{name:'Baking staples',ratio:1,rows:['bakeCore1','bakeCore2','bakeCore3','bakeCore4','bakeCore5','bakeCore6']},{name:'Dessert mixes',ratio:2,rows:['bakeDessert1','bakeDessert2','bakeDessert3','bakeDessert4','bakeDessert5','bakeDessert6']}]},'Global':S('global foods',1,'global'),'Candy':S('candy',1,'candy'),'Pegged candy':{cat:'candy',food:1,key:'pegcandy',mode:'peg',black:true},'Fruit/Pudding':S('fruit/pudding',1,'fruit'),'$1 Grocery':S('grocery',1,'grocery1'),
 'Bagged candy':S('candy',1,'bagcandy'),'Cookies':S('cookies',1,'cookies'),'Prepared food/Canned meat':S('canned meat',1,'prepared'),'Quick meals/Rice':S('quick meals',1,'quick'),'Pasta':S('pasta',1,'pasta'),
 'Condiments':S('condiments',1,'condiments'),'Vegetables':S('canned vegetables',1,'veg'),'Dry soup/Soup':S('soup',1,'soup'),'Cereal':S('cereal',1,'cereal'),'Hot breakfast/Cereal bars':S('hot breakfast',1,'hotbkf'),
 // coolers
 'Drink cooler':S('cold drinks',1,'drinkcool'),'Dairy':S('dairy',1,'dairy'),'Deli':S('deli',1,'deli'),'Frozen food':S('frozen food',1,'frozen'),'Ice cream':S('ice cream',1,'icecream'),
 // named endcaps (EC MAG nn / EC MC nn / tier tables are generic promo modules -> resolved in store3d.js to the adjacent segment)
 'EC HBA':S('HBA',0,'hba'),'EC BEAUTY':S('beauty',0,'beauty'),'EC COTTON':S('cotton',0,'cotton'),'EC MAG WELL BEING':S('nutritional',0,'nutri'),'EC READERS':S('reading glasses',0,'readers','peg'),'EC PREPAID CARDS':S('prepaid cards',0,'prepaid','peg'),
 'EC TABLETOP/KITCHEN DOMESTICS':S('kitchen',0,'kitchendom'),'EC BATTERIES/PHONE ACC':S('batteries/phone',0,'battphone','peg'),'EC GREETING CARDS':S('greeting cards',0,'cards','rack'),'EC LEGO':S('toys',0,'blocks'),
 'EC CAT':S('cat food',0,'catfood'),'EC LAUNDRY':S('laundry',0,'laundry'),'EC PET':S('dog food',0,'dogfood'),'EC HOUSE OF CLEAN':S('cleaning',0,'cleaning'),
 'EC STARBUCKS W/ LIPTON':S('bottled coffee/tea',1,'btea'),'EC MAG FRITO':S('chips',1,'frito'),'EC FRITO RACK':S('chips',1,'frito'),'EC MAG COKE':S('soda',1,'cola'),'EC MAG COFFEE':S('coffee/tea',1,'coffee'),
 'EC MAG MTN DEW':S('soda',1,'citrus'),'EC MAG BREAKFAST':S('hot breakfast',1,'hotbkf'),'EC MAG SWEET DEALS':S('sweet goods',1,'sweetdeals')
};
function generic(label){return /^EC (MAG \d+|MC \d+|MAG TIER TABLE \d+)$/.test(label)}
function get(label){var m=L[label];if(m)return m;return null}
return {C:C,L:L,get:get,generic:generic}})();
