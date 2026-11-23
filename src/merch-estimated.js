/* ESTIMATED brand-level stock for food, snack, drink, candy, household and endcap sets that have no store photos yet.
   Names follow brands a small-box discount store typically carries (national brands + Depot Choice store brand). Not verified for store 23073:
   every set listed here is marked estimated in MERCH-AUDIT.md and its SKU records are placeholders (src/sku.js). */
(function(M){var C=M.C,EST={};
function ren(k,names,cols){var S=C[k];if(!S)return;C[k]=S.map(function(p,i){var q=p.slice();if(names[i])q[0]=names[i];if(cols&&cols[i])q[5]=cols[i];return q});EST[k]=1}
ren('soda',['Coca-Cola 12pk','Sprite 12pk','Mug Root Beer 12pk','Pepsi 2L'],['#d32f2f','#2e7d32','#5d4037','#1565c0']);
// Beverage pilot: intentionally varied package forms, dimensions, and facings.
// These are brand/category estimates, not inventory verified for store 23073.
ren('energy',['Monster Energy Original 16oz','Monster Energy Ultra Zero 16oz','Red Bull Energy Drink 8.4oz','Red Bull Sugarfree 8.4oz','Rockstar Original 16oz','Reign Total Body Fuel 16oz','Celsius Sparkling 12oz','Monster Energy 4pk 16oz'],['#151a19','#e5e9e6','#315d91','#e1e3df','#c5a329','#34304e','#e9e5d8','#222927']);
ren('iso',['Gatorade Fruit Punch 28oz','Gatorade Cool Blue 28oz','Gatorade Zero Glacier Freeze 28oz','Propel Berry 20oz','BodyArmor Blue Raspberry 16oz','Gatorade Powder Frost Glacier Freeze','Propel Electrolyte Drink Mix Packets','Gatorade 6pk 20oz'],['#d64226','#247fc2','#60b9d4','#2f57a0','#26779b','#4b9eae','#31497e','#e87824']);
ren('water',['Depot Choice Water 24pk','Depot Choice Spring Water 1gal']);
ren('juice',['Depot Choice Apple Juice 64oz','Hawaiian Punch Fruit Juicy Red 1gal','Kool-Aid Tropical Punch Drink Mix','Kool-Aid Jammers Tropical Punch 10pk','Tang Orange Drink Mix 20oz','Crystal Light Lemonade Drink Mix',"Wyler's Light Pink Lemonade Packets",'Kool-Aid Blue Raspberry Drink Mix'],['#d6a638','#c72c34','#e3433a','#d33535','#ef8e22','#e8cb54','#d883a6','#337bb8']);
ren('meatsnk',['Jack Link\'s Beef Jerky','Slim Jim Meat Sticks','Pop Secret Butter 3pk','SkinnyPop Popcorn']);
ren('nuts',['Planters Salted Peanuts','Planters Mixed Nuts','Depot Choice Cashews','Depot Choice Trail Mix']);
ren('expanded',['Cheez-It Original','Utz Pork Rinds','Rold Gold Pretzels','Cheetos Puffs','Chex Mix Traditional']);
ren('coffee',['Folgers Classic Roast','Maxwell House Instant','Lipton Tea Bags 100ct','Depot Choice Coffee Pods 12ct']);
ren('btea',['Pure Leaf Sweet Tea','Starbucks Frappuccino','Minute Maid Lemonade']);
ren('bread',['Bunny White Sandwich Bread 20oz','Clover Valley Wheat Sandwich Bread 20oz','Bunny Hamburger Buns 8ct','Bunny Hot Dog Buns 8ct'],['#f6f0dc','#d9c399','#edd4a1','#e5c48c']);
// Back-wall paper goods assortment from the simulator's paper-towel bay. Brand mix and exact facings are estimates.
ren('papertowel',[],['#f5f4ea','#f5f4ea','#f8f6ec','#e5f0e9','#e5f0e9','#f5f2e6','#e6eee4','#f1e8dd','#f5f5ef','#e8edf1','#e8edf1','#e9edf2','#f5f4ea','#e6eee4','#f3eee2','#e5f0e9','#f5f4ea','#f5f2e6']);
ren('sweet',['Little Debbie Oatmeal Creme Pies','Hostess Donettes','Little Debbie Honey Buns']);
ren('spices',['Depot Choice Black Pepper','Depot Choice Garlic Powder','Lawry\'s Seasoned Salt','Depot Choice Cinnamon']);
ren('chips',['Depot Choice Potato Chips','Lay\'s BBQ','Tostitos Tortilla Chips','Ruffles Cheddar & Sour Cream']);
ren('valuechips',['Depot Choice Value Chips','Depot Choice Cheese Curls']);
ren('frito',['Fritos Original','Doritos Nacho Cheese','Cheetos Crunchy','Lay\'s Classic','Doritos Cool Ranch'],['#fbc02d','#e65100','#ff6f00','#fdd835','#1565c0']);
ren('crackers',['Nabisco Premium Saltines','Ritz Original Crackers','Wheat Thins Original','Honey Maid Graham Crackers','Cheez-It Original','Club Original Crackers','Triscuit Original','Town House Original'],['#c83c28','#bd292b','#d48c20','#7d5036','#e45b20','#d8a72f','#91663f','#b99a59']);
ren('baking',['Betty Crocker Super Moist Cake Mix 15.25oz','Duncan Hines Fudge Brownie Mix 18.3oz','Gold Medal All-Purpose Flour 5lb','Domino Granulated Sugar 4lb','Betty Crocker Rich & Creamy Frosting 16oz'],['#f5d167','#633b2e','#eadbb5','#f4ead1','#e8d4ab']);
ren('global',['Old El Paso Taco Kit','Pace Salsa','Maruchan Ramen','Kikkoman Soy Sauce']);
ren('candy',["Hershey's Milk Chocolate 6pk","Reese's Peanut Butter Cups 4pk","M&M's Peanut Share Size 10.05oz","Skittles Original Share Size 15.6oz","Starburst Original Share Size 15.6oz","Twizzlers Strawberry 16oz","Kit Kat Minis 8oz","Jolly Rancher Hard Candy 13oz","Hershey's Kisses Milk Chocolate 10oz","Albanese 12 Flavor Gummi Bears 7.5oz"]);
ren('pegcandy',['Life Savers Wintergreen Mints 6.25oz','Starburst Original Gummies 5.5oz','Skittles Original Gummies 5.8oz','Haribo Goldbears 5oz','Swedish Fish 5oz','Trolli Sour Brite Crawlers 5oz','Sour Patch Kids Original 5oz','Sour Punch Bites 5oz','Airheads Xtremes Rainbow Berry 4oz','Jolly Rancher Gummies 5oz','Mike and Ike Original 5oz','Nerds Gummy Clusters 3oz','Albanese Gummi Bears 7.5oz','Red Vines Twists 5oz','Twizzlers Nibs 5oz','Laffy Taffy Assorted 5oz',"Hershey's Kisses 7oz","Reese's Pieces 5oz","M&M's Peanut 5oz","Brach's Star Brites Peppermint 5oz","Werther's Original Caramel 5oz",'Haribo Twin Snakes 5oz','Life Savers Gummies 7oz','Sour Patch Watermelon 5oz']);
ren('bagcandy',["M&M's Peanut Share Size 10.05oz","M&M's Milk Chocolate Share Size 10.05oz","Skittles Original Share Size 15.6oz","Starburst Original Share Size 15.6oz",'Sour Patch Kids 12oz','Haribo Goldbears 12.5oz','Swedish Fish 8oz','Twizzlers Strawberry Twists 16oz',"Reese's Pieces 10.5oz","Hershey's Kisses 10oz",'Jolly Rancher Assorted 13oz','Trolli Sour Brite Crawlers 7.2oz','Airheads Xtremes 6oz','Sour Punch Straws 5oz','Laffy Taffy Assorted 12oz','Albanese Gummi Bears 12oz','Mike and Ike Original 5oz',"Brach's Star Brites Peppermint 10oz"]);
ren('fruit',['Del Monte Fruit Cups 4pk','Snack Pack Pudding 4pk','Mott\'s Applesauce 6pk','Depot Choice Peaches']);
ren('grocery1',['Depot Choice Mac & Cheese $1','Knorr Rice Side $1','Chef Boyardee Ravioli $1']);
ren('cookies',['Oreo Cookies','Chips Ahoy!','Nilla Wafers','Fig Newtons']);
ren('prepared',['Hormel Chili','StarKist Tuna','Depot Choice Chunk Chicken','Dinty Moore Beef Stew','Armour Vienna Sausage']);
ren('quick',['Kraft Mac & Cheese','Minute Rice','Depot Choice Long Grain Rice 2lb','Maruchan Instant Lunch']);
ren('pasta',['Depot Choice Spaghetti','Depot Choice Elbow Macaroni','Ragú Pasta Sauce']);
ren('condiments',['Heinz Ketchup','French\'s Mustard','Hellmann\'s Mayonnaise','Sweet Baby Ray\'s BBQ','Jif Peanut Butter']);
ren('veg',['Del Monte Green Beans','Del Monte Sweet Corn','Depot Choice Sweet Peas','Hunt\'s Diced Tomatoes']);
ren('soup',['Campbell\'s Chicken Noodle','Campbell\'s Tomato','Maruchan Ramen 12pk','Swanson Chicken Broth']);
ren('cereal',['Kelloggs Corn Flakes 12oz','Kelloggs Frosted Flakes 13.5oz','Kelloggs Froot Loops 10.1oz','Kelloggs Rice Krispies 9oz','General Mills Cheerios 8.9oz','Honey Nut Cheerios 10.8oz','Capn Crunch Original 12.6oz','Cinnamon Toast Crunch 12oz','Lucky Charms 10.5oz','Trix Fruity Shapes 10.7oz','Kelloggs Raisin Bran 16.1oz','Kelloggs Apple Jacks 10.1oz','Kelloggs Mini-Wheats 14.3oz','Clover Valley Crispy Rice 12oz','Clover Valley Toasted Oats 12oz','Clover Valley Frosted Flakes 12oz'],['#df3029','#2878bd','#e64432','#2769a5','#e5b728','#d89929','#2362ad','#bd442f','#368b5b','#d33c3c','#895c3a','#e58228','#38804b','#2386a1','#e0bd38','#3478a7']);
ren('hotbkf',['Quaker Instant Oatmeal Maple & Brown Sugar 8ct','Quaker Instant Oatmeal Apples & Cinnamon 8ct','Quaker Instant Oatmeal Variety Pack 8ct','Quaker Instant Grits Original 12ct','Quaker Instant Grits Butter 12ct','Quaker Oatmeal Cup Maple Brown Sugar 1.51oz','Quaker Oatmeal Cup Apples Cinnamon 1.51oz','Nutri-Grain Soft Baked Strawberry 8ct','Quaker Chewy Chocolate Chip 8ct','Pearl Milling Complete Pancake Mix 32oz','Pearl Milling Original Syrup 24oz','Clover Valley Pancake Syrup 24oz'],['#bf7c38','#b74435','#2874a5','#e8d6a0','#e6c64e','#bd7d37','#c64b35','#cf3d43','#744b35','#e4b933','#d64a2f','#4d3628']);
ren('bakingtier',['Pop-Tarts Frosted Strawberry','Nature Valley Granola Bars']);
ren('cola',['Coca-Cola 12pk','Diet Coke 12pk','Coca-Cola 2L']);
ren('citrus',['Mountain Dew 12pk','Mountain Dew 2L','Mountain Dew 20oz']);
ren('sweetdeals',['Little Debbie Snack Cakes','Depot Choice Cookies Value Pack','Brach\'s Bagged Candy']);
ren('drinkcool',['Coca-Cola 20oz','Sprite 20oz','Pure Leaf Sweet Tea 18.5oz','Gatorade 20oz','Depot Choice Water 20oz','Monster Energy 16oz']);
ren('dairy',['Depot Choice Whole Milk 1gal','Depot Choice 2% Milk 1gal','Depot Choice Eggs 18ct','Land O Lakes Butter','Kraft Shredded Cheddar','Yoplait Yogurt','Coffee mate Creamer']);
C.dairy.push(['Long Life Milk Carton 1L','box',0.34,0.72,0.28,'#ece5d5']);
// Estimated cold-case assortment. The four doors nearest the drink coolers
// carry milk; the other dairy doors carry juice, creamer, butter and yogurt.
C.coldMilk=[
 ['Whole Milk 1gal','jug',.48,.85,.46,'#f2f1e5'],['2% Reduced Fat Milk 1gal','jug',.48,.85,.46,'#e6edf3'],['1% Low Fat Milk 1gal','jug',.48,.85,.46,'#d9edf5'],['Fat Free Milk 1gal','jug',.48,.85,.46,'#e4f1ea'],
 ['Whole Milk Half Gallon','jug',.38,.76,.35,'#f3efe3'],['2% Milk Half Gallon','jug',.38,.76,.35,'#e5edf5'],['Chocolate Milk Half Gallon','jug',.38,.76,.35,'#8d5c44'],['Lactose Free Milk Half Gallon','jug',.38,.76,.35,'#eee4dc'],
 ['Whole Milk Quart','box',.27,.65,.25,'#f3efe6'],['2% Milk Quart','box',.27,.65,.25,'#dcecf6'],['Chocolate Milk Quart','box',.27,.65,.25,'#a37250'],['Long Life Milk Carton 1L','box',.34,.72,.28,'#ece5d5']];
C.coldMixed=[
 ['Orange Juice No Pulp 59oz','jug',.36,.75,.31,'#ed9a29'],['Orange Juice Some Pulp 59oz','jug',.36,.75,.31,'#f4aa38'],['Apple Juice 64oz','jug',.35,.76,.32,'#c99a33'],['Lemonade 59oz','jug',.35,.75,.31,'#ebd45d'],
 ['Half and Half Quart','box',.27,.61,.24,'#e7e3d3'],['Heavy Whipping Cream Pint','box',.24,.55,.22,'#ede8dc'],['French Vanilla Coffee Creamer 32oz','bottle',.30,.68,.27,'#dfc9a8'],['Hazelnut Coffee Creamer 32oz','bottle',.30,.68,.27,'#ad7751'],['Sweet Cream Coffee Creamer 32oz','bottle',.30,.68,.27,'#e9dfca'],
 ['Salted Butter 1lb','box',.43,.21,.25,'#e6c753'],['Unsalted Butter 1lb','box',.43,.21,.25,'#e7ddbb'],['Spreadable Butter Tub 15oz','tub',.35,.25,.35,'#ead07c'],['Cream Cheese 8oz','box',.34,.18,.22,'#edf0e7'],['Sour Cream 16oz','tub',.34,.30,.34,'#f1ece2'],
 ['Plain Yogurt 32oz','tub',.34,.38,.34,'#f2f0e8'],['Strawberry Yogurt 6oz','tub',.23,.28,.23,'#eab4b3'],['Vanilla Yogurt 6oz','tub',.23,.28,.23,'#ede7cf'],['Blueberry Yogurt 6oz','tub',.23,.28,.23,'#9e91b2'],
 ['Shredded Cheddar 8oz','pouch',.35,.45,.15,'#e6a637'],['Shredded Mozzarella 8oz','pouch',.35,.45,.15,'#eadcb7'],['Cheddar Cheese Wedge 8oz','box',.28,.22,.18,'#e6b14b'],['Eggs 18ct','box',.62,.22,.40,'#ede9d8']];

ren('deli',['Oscar Mayer Turkey','Oscar Mayer Bologna','Ball Park Franks','Depot Choice Bacon','Kraft Singles','Lunchables']);
ren('impulse',['Extra Gum','Altoids','Snickers','Reese\'s King Size','ChapStick','BIC Lighter']);
ren('cokecool',['Coca-Cola 20oz','Diet Coke 20oz','Cherry Coke 20oz','Coca-Cola 12oz Can']);
ren('laundry',['Gain Liquid 92oz','Depot Choice Detergent','Tide Pods','Arm & Hammer Powder']);
ren('bleach',['Clorox Bleach','Clorox Splash-less']);
ren('dish',['Dawn Dish Soap','Cascade Pods','Palmolive Lemon']);
ren('cleaning',['Lysol All Purpose','Windex','Clorox Toilet Bowl','Clorox Wipes','Scrubbing Bubbles']);
ren('trashbags',['Depot Choice Trash Bags 40ct','Glad Kitchen 13gal','Ziploc Storage Bags','Reynolds Wrap']);
ren('dogfood',['Pedigree Complete Nutrition Beef & Vegetable 18lb','Purina Dog Chow Complete Chicken 16lb','Kibbles n Bits Original 16lb','Ol Roy Complete Nutrition 15lb','Pedigree Small Dog Grilled Steak & Vegetable 8lb','Purina Puppy Chow Complete 8lb','Purina Beneful Originals Beef 7lb','Alpo Come & Get It Beef 7lb','Purina Dog Chow Complete Chicken 4.4lb','Purina Puppy Chow Complete 4.4lb','Kibbles n Bits Original 3.5lb','Pedigree Small Dog Grilled Steak & Vegetable 3.5lb'],['#c92d26','#25804b','#2469a5','#e3ba31','#bb3028','#e7c138','#397a45','#287844','#25804b','#e7c138','#2469a5','#bb3028']);
ren('dogfoodWet',['Pedigree Choice Cuts Beef Dinner 13.2oz','Pedigree Chopped Ground Dinner Chicken 13.2oz','Pedigree Choice Cuts Chicken Dinner 13.2oz','Alpo Chop House T-Bone Steak 13.2oz','Alpo Prime Cuts Beef & Gravy 13.2oz','Purina Beneful Prepared Meals Beef 10oz','Cesar Classic Loaf Beef 3.5oz','Cesar Classic Loaf Chicken 3.5oz'],['#a92d26','#b93c30','#9d302c','#287844','#3b7650','#397a45','#272727','#303842']);
ren('catfood',['Meow Mix Original Choice Dry Cat Food 3.15lb','Purina Cat Chow Complete 3.15lb','Friskies Seafood Sensations Dry Cat Food 3.15lb','9Lives Daily Essentials Dry Cat Food 3.15lb','Purina Kitten Chow Nurture 3.15lb','Meow Mix Indoor Health Dry Cat Food 3.15lb','Depot Choice Cat Litter 10lb','Fresh Step Lightweight Cat Litter 7lb','Purina Cat Chow Naturals 3.15lb','Friskies Gravy Swirlers Dry Cat Food 3.15lb'],['#20609b','#27824c','#d7a52d','#263e83','#4d79b4','#34815a','#9b9b8b','#2c6475','#4f7950','#c2412f']);
ren('wetcat',['Friskies PF Wet Cat Food Turkey/Gravy 5.5oz','Friskies PF Wet Cat Food Ocean Whitefish 5.5oz','Friskies PF Wet Cat Food Beef/Gravy 5.5oz','Friskies PF Wet Cat Food Salmon Dinner 5.5oz','Friskies PF Wet Cat Food Chicken Pate 5.5oz','Fancy Feast Classic Pate Chicken 3oz','9Lives Meaty Paté Chicken 5.5oz'],['#bd342d','#2776a8','#c18d2a','#387b58','#da6c32','#353a43','#294c8b']);
ren('petcare',['Petmate Litter Scoop','Play-N-Squeak Mouse Cat Toy','Catnip Bouncing Balls 4ct','Cat Teaser Wand with Feathers','Squeaky Plush Dog Toy','Rope Dog Toy Small','Flea Comb for Cats and Dogs','Pet Slicker Brush','Waste Bag Dispenser with Bags','Adjustable Dog Collar Small'],['#8195a0','#9b6cbd','#4192a0','#d99d39','#e77b32','#bc4d42','#2e8791','#4a83aa','#353b42','#c13c42']);
ren('petacc',['Pet Collar Adjustable','Dog Leash 4ft','Stainless Steel Pet Bowl 1qt','Pet Food Scoop','Dog Waste Bags 60ct','Pet ID Tags Assorted','Cat Litter Liners 15ct','Pet Grooming Brush'],['#d32f2f','#1565c0','#8b9599','#43a047','#414b55','#cc9a30','#638e7a','#c04b62']);
ren('treats',['Pedigree Dentastix Small/Medium 7ct','Pedigree Dentastix Large 5ct','Milk-Bone Original Biscuits 24oz','Milk-Bone Small Biscuits 24oz','Beggin Strips Bacon 6oz','Purina Puppy Chow Training Treats 6oz','Ol Roy Rawhide Knotted Bone 2ct','Ol Roy Chicken Jerky 10oz','Pedigree Jumbone Mini 2ct','Snausages Beef & Cheese 7oz','Purina Busy Bone Small 2ct','Ol Roy Mini Biscuits 24oz'],['#238747','#176d3b','#d99d32','#e9bd50','#ba2c25','#e4b336','#b77c48','#bd5431','#c73c28','#c44424','#dfb849','#d5902c']);
M.EST=EST})(MERCH);
