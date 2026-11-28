// Deal data for the Black Friday deal finder.
// Every price was read by hand from a named deal roundup on 28 Nov 2026
// (see ../research/deals-checked.md). Discount % is computed from the two
// prices in app.js, never typed in by hand.
//   signal: "new-low" | "strong" | "routine" | "inflated"
//   group: deals sharing a group are the same product at different stores.
// Store links are built from the store's own search page for the product,
// so they always land on the store even if a product page moves.

export const CHECKED_AT = "28 Nov 2026, 18:45 WIB";

export const DEALS = [
  // ---- Audio ----
  { id: "app3-amz", name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", group: "airpods-pro-3", q: "Apple AirPods Pro 3", sale: 149, usual: 249, signal: "new-low", evidence: "Lowest price ever tracked for AirPods Pro 3 — 9to5Mac, 27 Nov.", source: "9to5Mac" },
  { id: "app3-wmt", name: "Apple AirPods Pro 3", cat: "Audio", store: "Walmart", group: "airpods-pro-3", q: "Apple AirPods Pro 3", sale: 149, usual: 249, signal: "new-low", evidence: "Same record-low $149 at Walmart — CNN Underscored.", source: "CNN Underscored" },
  { id: "xm5-bb", name: "Sony WH-1000XM5 noise-cancelling headphones", cat: "Audio", store: "Best Buy", group: "sony-xm5", q: "Sony WH-1000XM5 headphones", sale: 169.99, usual: 398, signal: "new-low", evidence: "Record low — beats the previous all-time low of $198.", source: "Best Buy sale" },
  { id: "xm5-amz", name: "Sony WH-1000XM5 noise-cancelling headphones", cat: "Audio", store: "Amazon", group: "sony-xm5", q: "Sony WH-1000XM5 headphones", sale: 179, usual: 399.99, signal: "strong", evidence: "55% off Sony's flagship noise-cancelling headphones.", source: "GizmoChina" },
  { id: "bose-qc1", name: "Bose QuietComfort Headphones (1st Gen)", cat: "Audio", store: "Amazon", group: null, q: "Bose QuietComfort Headphones", sale: 169, usual: 359, signal: "strong", evidence: "53% off — the older model, still excellent noise cancelling.", source: "MacRumors" },
  { id: "bose-qc2", name: "Bose QuietComfort Headphones (2nd Gen)", cat: "Audio", store: "Best Buy", group: null, q: "Bose QuietComfort Headphones 2nd Gen", sale: 199, usual: 359, signal: "strong", evidence: "45% off the current model with USB-C audio.", source: "Best Buy sale" },
  { id: "beats-pro", name: "Beats Studio Pro wireless headphones", cat: "Audio", store: "Best Buy", group: null, q: "Beats Studio Pro", sale: 149.99, usual: 299.99, signal: "strong", evidence: "Half price — lossless USB-C audio, works on Apple and Android.", source: "Best Buy sale" },
  { id: "beats-solo4", name: "Beats Solo 4 on-ear headphones", cat: "Audio", store: "Best Buy", group: null, q: "Beats Solo 4", sale: 99.99, usual: 199.99, signal: "strong", evidence: "Half price, 50-hour battery — the cheapest way into Beats.", source: "Best Buy sale" },
  { id: "sony-ch720n", name: "Sony WH-CH720N noise-cancelling headphones", cat: "Audio", store: "Best Buy", group: null, q: "Sony WH-CH720N", sale: 88, usual: 149.99, signal: "strong", evidence: "Budget noise cancelling at $88 — the cheapest ANC deal of the sale.", source: "Best Buy sale" },

  // ---- TV ----
  { id: "hisense-98", name: "Hisense 98\" QD5 4K TV (2026)", cat: "TV", store: "Best Buy", group: null, q: "Hisense 98 inch QD5 TV", sale: 799.99, usual: 2499.99, signal: "strong", evidence: "68% off a 98-inch set — the biggest screen cut of the weekend.", source: "The Shortcut" },
  { id: "lg-c6", name: "LG 65\" C6 OLED 4K TV", cat: "TV", store: "Best Buy", group: null, q: "LG 65 inch C6 OLED TV", sale: 1399.99, usual: 2699.99, signal: "strong", evidence: "48% off LG's 2026 OLED with Dolby Vision.", source: "The Shortcut" },
  { id: "lg-b6e55", name: "LG 55\" B6E OLED 4K TV", cat: "TV", store: "Best Buy", group: null, q: "LG 55 inch B6E OLED TV", sale: 699.99, usual: 1399.99, signal: "strong", evidence: "Half price — the cheapest way into a current-year OLED panel.", source: "The Gadgeteer" },
  { id: "lg-b6-65", name: "LG 65\" B6 OLED 4K TV", cat: "TV", store: "Amazon", group: null, q: "LG 65 inch B6 OLED TV", sale: 999.99, usual: 1999.99, signal: "strong", evidence: "Half price on the 65-inch entry OLED.", source: "The Gadgeteer" },
  { id: "sony-b6-65", name: "Sony 65\" BRAVIA 6 OLED 4K TV", cat: "TV", store: "Amazon", group: null, q: "Sony 65 inch BRAVIA 6 OLED TV", sale: 1198, usual: 1999.99, signal: "strong", evidence: "40% off — Google TV, four HDMI 2.1 ports for PS5 and PC.", source: "PC Guide" },
  { id: "sony-b6-77", name: "Sony 77\" BRAVIA 6 OLED 4K TV", cat: "TV", store: "Amazon", group: null, q: "Sony 77 inch BRAVIA 6 OLED TV", sale: 1798, usual: 2999.99, signal: "strong", evidence: "$1,202 off the 77-inch OLED.", source: "PC Guide" },
  { id: "sam-s90h", name: "Samsung 65\" S90H OLED 4K TV", cat: "TV", store: "Amazon", group: null, q: "Samsung 65 inch S90H OLED TV", sale: 1397.99, usual: 2699.99, signal: "strong", evidence: "48% off — glare-free matte screen, 165Hz gaming.", source: "The Gadgeteer" },
  { id: "hisense-h5r1", name: "Hisense 65\" H5R1 4K Roku TV", cat: "TV", store: "Walmart", group: null, q: "Hisense 65 inch H5R1 4K Roku TV", sale: 228, usual: 398, signal: "strong", evidence: "A 65-inch 4K TV for $228 — the cheapest big-screen deal we found.", source: "TradingView" },
  { id: "tcl-65", name: "TCL 65\" 4K UHD HDR Smart TV with Fire TV", cat: "TV", store: "Best Buy", group: null, q: "TCL 65 inch 4K Fire TV", sale: 229.99, usual: 469.99, signal: "strong", evidence: "51% off a 65-inch 4K set with Fire TV built in.", source: "TradingView" },
  { id: "firestick", name: "Amazon Fire TV Stick 4K", cat: "TV", store: "Amazon", group: null, q: "Fire TV Stick 4K", sale: 19.99, usual: 59.99, signal: "strong", evidence: "67% off — the classic stocking-stuffer deal.", source: "The Shortcut" },

  // ---- Laptops ----
  { id: "mba13", name: "Apple MacBook Air 13\" (M5, 16GB/512GB)", cat: "Laptops", store: "Amazon", group: null, q: "Apple MacBook Air 13 M5", sale: 999, usual: 1299, signal: "strong", evidence: "$300 off Apple's list price — the best MacBook Air price of the sale.", source: "TechResearchOnline" },
  { id: "mba15", name: "Apple MacBook Air 15\" (M5, 16GB/512GB)", cat: "Laptops", store: "Amazon", group: null, q: "Apple MacBook Air 15 M5", sale: 1199, usual: 1499, signal: "strong", evidence: "$300 off the 15-inch M5 Air.", source: "TechResearchOnline" },
  { id: "omnibook5", name: "HP OmniBook 5 14\" 2K OLED Touch laptop", cat: "Laptops", store: "Best Buy", group: null, q: "HP OmniBook 5 14 OLED laptop", sale: 449.99, usual: 799.99, signal: "strong", evidence: "$350 off an OLED touchscreen laptop under $450.", source: "TradingView" },
  { id: "xps13", name: "Dell XPS 13 (Core 5 320, 8GB/256GB)", cat: "Laptops", store: "Dell", group: null, q: "XPS 13", sale: 549.99, usual: 749.99, signal: "strong", evidence: "$200 off Dell's own list — 2.2 lb, 120Hz touch display.", source: "Product Bible" },
  { id: "ideapad3x", name: "Lenovo IdeaPad Slim 3x (Snapdragon X, 16GB/256GB)", cat: "Laptops", store: "Best Buy", group: null, q: "Lenovo IdeaPad Slim 3x", sale: 500, usual: 850, signal: "strong", evidence: "41% off a Snapdragon X laptop with 16GB of RAM.", source: "TechResearchOnline" },
  { id: "yoga7a", name: "Lenovo Yoga 7a 2-in-1 16\" (Ryzen AI 5, 16GB/512GB)", cat: "Laptops", store: "Best Buy", group: null, q: "Lenovo Yoga 7a 2-in-1", sale: 700, usual: 1250, signal: "strong", evidence: "44% off a 16-inch touchscreen 2-in-1.", source: "TechResearchOnline" },
  { id: "rog-g16", name: "ASUS ROG Strix G16 gaming laptop (Ryzen 9, RTX 5060)", cat: "Laptops", store: "Amazon", group: null, q: "ASUS ROG Strix G16 gaming laptop", sale: 2399.99, usual: 4499.99, signal: "inflated", evidence: "The $4,499.99 list price looks inflated against the street price — the real saving is smaller than the 47% tag suggests.", source: "Koupon" },
  { id: "ideapad5i", name: "Lenovo IdeaPad 5i 2-in-1 14\" (Core Ultra 5, 16GB/1TB)", cat: "Laptops", store: "Lenovo", group: null, q: "Lenovo IdeaPad 5i 2-in-1 14", sale: 749.99, usual: 1299.99, signal: "inflated", evidence: "Lenovo's 'Est Value' of $1,299.99 is an inflated reference price, not a real street price.", source: "Product Bible" },

  // ---- Gaming ----
  { id: "switch2", name: "Nintendo Switch 2 + Mario Kart World bundle", cat: "Gaming", store: "Walmart", group: null, q: "Nintendo Switch 2 Mario Kart World bundle", sale: 499, usual: 549.99, signal: "routine", evidence: "Only $50 off — but it is the only console price cut this year. PS5 and Xbox have no official cut.", source: "The Shortcut" },
  { id: "quest3s", name: "Meta Quest 3S 128GB VR headset", cat: "Gaming", store: "Walmart", group: null, q: "Meta Quest 3S 128GB", sale: 297, usual: 349.99, signal: "routine", evidence: "15% off the standalone VR headset.", source: "The Shortcut" },
  { id: "dualsense", name: "PlayStation DualSense wireless controller", cat: "Gaming", store: "Walmart", group: null, q: "PlayStation DualSense controller", sale: 54, usual: 74.99, signal: "strong", evidence: "28% off — the standard controller at its Black Friday price everywhere.", source: "The Shortcut" },
  { id: "dualsense-edge", name: "PlayStation DualSense Edge controller", cat: "Gaming", store: "Amazon", group: null, q: "PlayStation DualSense Edge controller", sale: 169, usual: 199.99, signal: "routine", evidence: "15% off the pro controller.", source: "The Shortcut" },
  { id: "mh-wilds", name: "Monster Hunter Wilds (PS5)", cat: "Gaming", store: "Amazon", group: null, q: "Monster Hunter Wilds PS5", sale: 24, usual: 70, signal: "strong", evidence: "66% off a $70 launch title — the deepest game discount we found.", source: "UltraGamerz" },
  { id: "elden-ring", name: "Elden Ring (PS5)", cat: "Gaming", store: "Amazon", group: null, q: "Elden Ring PS5", sale: 20, usual: 50, signal: "strong", evidence: "60% off — $20 for one of the best games of the decade.", source: "UltraGamerz" },
  { id: "yotei", name: "Ghost of Yotei (PS5)", cat: "Gaming", store: "PlayStation Direct", group: null, q: "Ghost of Yotei PS5", sale: 34.99, usual: 69.99, signal: "strong", evidence: "Half price on Sony's 2025 flagship, direct from PlayStation.", source: "UltraGamerz" },
  { id: "ssd-9100", name: "Samsung 9100 Pro 2TB SSD", cat: "Gaming", store: "Amazon", group: null, q: "Samsung 9100 Pro 2TB SSD", sale: 349.99, usual: 679.97, signal: "strong", evidence: "49% off fast 2TB storage for PC or PS5 expansion.", source: "TradingView" },

  // ---- Home ----
  { id: "dyson-v9", name: "Dyson V9 Motorbar cordless vacuum", cat: "Home", store: "Amazon", group: null, q: "Dyson V9 Motorbar cordless vacuum", sale: 270, usual: 599.99, signal: "strong", evidence: "55% off — $330 below list, the deepest home cut on this page.", source: "Inksight" },
  { id: "shark-ai", name: "Shark AI Ultra robot vacuum, self-empty base", cat: "Home", store: "Amazon", group: null, q: "Shark AI Ultra robot vacuum self empty", sale: 259.99, usual: 549.99, signal: "strong", evidence: "53% off a self-emptying robot vacuum.", source: "Inksight" },
  { id: "kitchenaid", name: "KitchenAid Deluxe 4.5-Qt tilt-head stand mixer", cat: "Home", store: "Walmart", group: null, q: "KitchenAid Deluxe 4.5 quart stand mixer", sale: 279, usual: 449.99, signal: "strong", evidence: "38% off the classic stand mixer.", source: "Inksight" },
  { id: "ninja-flip", name: "Ninja Flip toaster oven & air fryer (SP151)", cat: "Home", store: "Amazon", group: null, q: "Ninja Flip toaster oven air fryer SP151", sale: 140, usual: 249.99, signal: "strong", evidence: "44% off the flip-up oven that saves counter space.", source: "Inksight" },
  { id: "keurig-duo", name: "Keurig K-Duo Hot and Iced coffee maker", cat: "Home", store: "Amazon", group: null, q: "Keurig K-Duo Hot and Iced coffee maker", sale: 130, usual: 219.99, signal: "strong", evidence: "41% off the dual-brew coffee maker.", source: "Inksight" },
  { id: "ninja-xl", name: "Ninja Air Fryer XL", cat: "Home", store: "Amazon", group: null, q: "Ninja Air Fryer XL", sale: 89.99, usual: 179.99, signal: "strong", evidence: "Half price on the big-basket air fryer.", source: "PopSci" },
  { id: "keurig-express", name: "Keurig K-Express single-serve coffee maker", cat: "Home", store: "Amazon", group: null, q: "Keurig K-Express coffee maker", sale: 60, usual: 110, signal: "strong", evidence: "45% off the cheapest Keurig that still brews a proper cup.", source: "PopSci" },
  { id: "shark-nav", name: "Shark Navigator Lift-Away upright vacuum", cat: "Home", store: "Amazon", group: null, q: "Shark Navigator Lift-Away upright vacuum", sale: 169.99, usual: 299.99, signal: "strong", evidence: "43% off the lift-away upright.", source: "PopSci" },
  { id: "gourmia", name: "Gourmia 8-Qt air fryer", cat: "Home", store: "Walmart", group: null, q: "Gourmia 8 quart air fryer", sale: 39, usual: 119, signal: "strong", evidence: "67% off — the cheapest air fryer deal of the sale.", source: "Walmart sale" },
  { id: "shark-detect", name: "Shark Detect Lift-Away ADV upright vacuum", cat: "Home", store: "Walmart", group: null, q: "Shark Detect Lift-Away ADV upright vacuum", sale: 144, usual: 379.99, signal: "strong", evidence: "62% off the Detect upright.", source: "Walmart sale" },

  // ---- Wearables ----
  { id: "watch-s12", name: "Apple Watch Series 12 GPS 42mm", cat: "Wearables", store: "Amazon", group: null, q: "Apple Watch Series 12 GPS 42mm", sale: 329, usual: 399, signal: "new-low", evidence: "Record low in all configurations — never this cheap before.", source: "9to5Mac" },
  { id: "watch-se3", name: "Apple Watch SE 3", cat: "Wearables", store: "Amazon", group: null, q: "Apple Watch SE 3", sale: 179, usual: 249, signal: "strong", evidence: "28% off the budget Apple Watch with always-on display.", source: "20SomethingFinance" },
  { id: "pixel-watch5", name: "Google Pixel Watch 5 41mm", cat: "Wearables", store: "Amazon", group: null, q: "Google Pixel Watch 5 41mm", sale: 300, usual: 400, signal: "strong", evidence: "$100 off Google's latest watch.", source: "9to5Google" },
  { id: "galaxy-watch8", name: "Samsung Galaxy Watch 8", cat: "Wearables", store: "Amazon", group: null, q: "Samsung Galaxy Watch 8", sale: 199.99, usual: 349.99, signal: "strong", evidence: "43% off Samsung's current watch.", source: "20SomethingFinance" },
  { id: "galaxy-watch7", name: "Samsung Galaxy Watch 7 40mm", cat: "Wearables", store: "Amazon", group: null, q: "Samsung Galaxy Watch 7 40mm", sale: 149.99, usual: 249.99, signal: "strong", evidence: "$100 off the previous-gen watch — same sensors, lower price.", source: "PhoneArena" },
  { id: "garmin-instinct3", name: "Garmin Instinct 3 AMOLED rugged GPS watch", cat: "Wearables", store: "Amazon", group: null, q: "Garmin Instinct 3 AMOLED", sale: 249.99, usual: 449.99, signal: "strong", evidence: "44% off the rugged AMOLED GPS watch.", source: "Amazon sale" },
  { id: "airtag2", name: "Apple AirTag 2", cat: "Wearables", store: "Amazon", group: null, q: "Apple AirTag 2", sale: 18, usual: 29, signal: "new-low", evidence: "All-time low for the new tracker.", source: "9to5Mac" },

  // ---- Phones ----
  { id: "s26-ultra", name: "Samsung Galaxy S26 Ultra 256GB", cat: "Phones", store: "Amazon", group: null, q: "Samsung Galaxy S26 Ultra 256GB", sale: 949.99, usual: 1399.99, signal: "strong", evidence: "$450 off Samsung's flagship phone.", source: "The Shortcut" },
  { id: "s26-fe", name: "Samsung Galaxy S26 FE 128GB", cat: "Phones", store: "Amazon", group: null, q: "Samsung Galaxy S26 FE 128GB", sale: 499.99, usual: 699.99, signal: "routine", evidence: "$200 off the fan-edition phone — solid, not spectacular.", source: "TradingView" },

  // ---- Toys & Gifts ----
  { id: "lego-fox", name: "LEGO Creator 3-in-1 Forest Animals Red Fox 31154", cat: "Toys & Gifts", store: "Amazon", group: null, q: "LEGO Creator Forest Animals Red Fox 31154", sale: 34.99, usual: 49.99, signal: "routine", evidence: "30% off — a typical LEGO sale, not a blowout.", source: "Amazon sale" },
  { id: "lego-n1", name: "LEGO Star Wars Mandalorian N-1 Starfighter 75325", cat: "Toys & Gifts", store: "Amazon", group: null, q: "LEGO Star Wars Mandalorian N-1 Starfighter 75325", sale: 41.99, usual: 59.99, signal: "routine", evidence: "30% off — a typical LEGO sale, not a blowout.", source: "Amazon sale" },
  { id: "kindle", name: "Amazon Kindle Paperwhite", cat: "Toys & Gifts", store: "Target", group: null, q: "Kindle Paperwhite", sale: 129.99, usual: 199.99, signal: "strong", evidence: "$70 off the Paperwhite at Target.", source: "TradingView" },
];

export const CATEGORIES = ["All", "Audio", "TV", "Laptops", "Gaming", "Home", "Wearables", "Phones", "Toys & Gifts"];

export const STORES = ["All stores", "Amazon", "Walmart", "Best Buy", "Target", "Dell", "Lenovo", "PlayStation Direct"];

export const SIGNAL_LABELS = {
  "new-low": "NEW LOW",
  "strong": "STRONG DEAL",
  "routine": "ROUTINE SALE",
  "inflated": "CHECK THE PRICE",
};

export const SIGNAL_BLURBS = {
  "new-low": "Lowest price ever tracked for this product.",
  "strong": "A deep cut on a known product — genuinely worth buying.",
  "routine": "A typical seasonal sale. Buy it only if you wanted it anyway.",
  "inflated": "The 'was' price looks raised, so the real saving is smaller than the tag claims.",
};
