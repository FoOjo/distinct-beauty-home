/* =====================================================================
   Distinct Beauty Home — shared data + layout
   EDIT HERE to change products, prices, descriptions, photos and videos.
   Photos go in /images, videos in /videos.
   ===================================================================== */

const fmt = n => "₦" + n.toLocaleString("en-NG");

/* Each category = one card in "Hairs of the season".
   image : main photo for the category (optional — a colour block shows if empty)
   best  : the Best Seller shown in the big hero
   range : [length in inches, price] for every other hair in the category */
const CATEGORIES = {
  "body-wave": {
    name: "Body Wave", g: "#3a2418,#8a5a3c", image: "",
    intro: "Soft, bouncy waves with a glossy finish.",
    best: { name: "Signature Body Wave HD Lace", length: 24, price: 285000,
      desc: "Picture a golden-hour rooftop dinner in Victoria Island. The city glows behind you and a warm breeze lifts your waves as you walk to the table. Soft, full, and effortless, this is the hair that arrives before you do." },
    range: [[18,210000],[20,245000],[22,265000],[26,320000],[30,380000]]
  },
  "bone-straight": {
    name: "Bone Straight", g: "#1c1412,#6d4a38", image: "images/bone-straight.jpg",
    primary: "closure", idBy: "closure", hideClosurePicker: true, lace: "HD lace",   // each product = one closure type
    /* ...and every closure product can be bought in any of these lengths and colours (chosen on its page) */
    lengthSelect: true, lengths: [10,12,14,16,18,20,22,24,26,28,30],
    colors: [
      { id: "black",          name: "Black",          css: "#121212" },
      { id: "ombre",          name: "Ombre",          css: "linear-gradient(180deg,#2a1a10,#c9993f)" },
      { id: "chestnut",       name: "Chestnut",       css: "#7a3f1f" },
      { id: "burgundy",       name: "Burgundy",       css: "#7a1230" },
      { id: "darkroot-brown", name: "Darkroot Brown", css: "linear-gradient(180deg,#25150d,#9a6330)" },
      { id: "orange",         name: "Orange",         css: "#d9631a" },
      { id: "blonde",         name: "Blonde",         css: "#e6cc85" }
    ],
    colorPrefix: "images/bone-straight-", colorViews: ["front", "side", "back"], defaultColor: "black",
    intro: "Sleek, glass-smooth lengths that fall like silk.",
    best: { name: "Signature Bone Straight HD Lace", length: 22, price: 270000, closure: "2x6",
      desc: "Imagine a Monday morning in a glass-walled boardroom in Lekki. Sunlight pours across the table and every head turns as you present, your hair falling sleek and sharp past your shoulders. Or a late dinner in Ikoyi where the candlelight catches every strand. Polished, powerful, and unmistakably yours." },
    range: [[22,240000,"4x4"],[22,255000,"5x5"],[22,285000,"6x6"],[22,330000,"13x4"],[22,360000,"13x6"]]
  },
  "pixie-curls": {
    name: "Pixie Curls", g: "#3a2a20,#b07a52", image: "images/pixie-curls-side2.jpg",
    closure: "5x5", lengthPicker: true,   // differentiated by length AND colour
    /* Colour options. Photos for each colour live at images/pixie-curls-<id>-<view>.jpg
       (views: front, side, back, side2). Replace them with real photos any time. */
    lace: "HD lace", defaultColor: "black", colorViews: ["front", "side", "back", "side2"],
    colors: [
      { id: "black",          name: "Black",          css: "#121212" },
      { id: "chestnut-brown", name: "Chestnut Brown", css: "#7a3f1f" },
      { id: "piano",          name: "Piano",          css: "repeating-linear-gradient(90deg,#141414 0 5px,#b98a45 5px 7px)" },
      { id: "burgundy",       name: "Burgundy",       css: "#7a1230" },
      { id: "darkroot-brown", name: "Darkroot Brown", css: "linear-gradient(180deg,#25150d,#9a6330)" },
      { id: "honey-brown",    name: "Honey Brown",    css: "#b97c32" }
    ],
    colorPrefix: "images/pixie-curls-",
    intro: "Bouncy, defined curls full of personality.",
    best: { name: "Signature Pixie Curls HD Lace", length: 18, price: 185000, closure: "5x5",
      desc: "Picture a golden Sunday afternoon at an open-air art market in Lagos. You wander between the stalls with an iced drink in your hand, the breeze on your neck, and your pixie curls bouncing with every step. Full, cheeky and effortlessly stylish, with nothing to pin and nothing to fuss over." },
    range: [[12,140000],[14,155000],[16,170000],[20,205000],[22,225000],[24,250000],[26,275000],[28,300000],[30,330000]]
  },
  "deep-curls": {
    name: "Deep Curls", g: "#5b3a26,#c79a6d", image: "",
    intro: "Defined, voluminous curls that hold their shape.",
    best: { name: "Signature Deep Curl HD Lace", length: 22, price: 285000,
      desc: "Think of a Saturday brunch on a sun-drenched terrace in Lagos. Music drifts through the air, the champagne is cold, and your curls bounce with every laugh. Big, bold and full of life, made for the woman who loves to be seen." },
    range: [[14,175000],[18,225000],[20,255000],[24,310000],[28,365000]]
  },
  "bob-wigs": {
    name: "Bob Wigs", g: "#2b1a12,#a8734f", image: "",
    intro: "Chic, lightweight cuts that frame the face.",
    best: { name: "Signature Blunt Bob HD Lace", length: 12, price: 165000,
      desc: "Picture a bright Tuesday on the way to a client lunch. You step out of the car, the wind catches your sharp, blunt cut, and you look put together in seconds. Light on the neck, easy in the heat, and ready for anything the day brings." },
    range: [[8,105000],[10,120000],[14,145000],[16,170000],[18,190000]]
  },
  "honey-blonde": {
    name: "Honey Blonde", g: "#6b3b2a,#d9a07c", image: "",
    intro: "Sun-kissed 613 and honey tones with luminous shine.",
    best: { name: "Signature Honey Blonde 613 Frontal", length: 24, price: 360000,
      desc: "See yourself at a beachfront party at sunset on the Atlantic. The sky turns amber, and your honey-blonde lengths glow in the last light as the DJ starts up. Luminous, golden and made for the photos you will still love years from now." },
    range: [[16,240000],[20,295000],[22,325000],[26,405000],[30,460000]]
  },
  "braided-wigs": {
    name: "Braided Wigs", g: "#14100f,#4a3226", image: "",
    intro: "Neat, knotless braids with zero hours in the chair.",
    best: { name: "Signature Knotless Braided Wig", length: 30, price: 195000,
      desc: "Imagine landing in a new city with a carry-on and no time to spare. The braids are already done, light on your scalp, long down your back, and perfect for the market, the beach and the dance floor. Step off the plane and straight into your holiday." },
    range: [[18,135000],[22,155000],[26,175000],[32,215000],[36,245000]]
  }
};

/* Variation text so each hair has its own details */
const LACES = ["13x4 HD lace frontal", "5x5 HD closure", "13x6 transparent lace", "Glueless lace front", "4x4 closure"];
const DENSITIES = ["150% density", "180% density", "200% density", "180% density", "150% density"];
const VIEWS = ["Front", "Side", "Back", "Close-up"];

/* Build the product list from the categories */
const PRODUCTS = {};
Object.entries(CATEGORIES).forEach(([slug, c]) => {
  const mk = (id, name, length, price, desc, best, i, closure) => PRODUCTS[id] = {
    id, cat: slug, name, length, price, best, desc, closure: closure || c.closure,
    lace: c.lace || LACES[i % LACES.length],
    density: DENSITIES[i % DENSITIES.length],
    images: [],      // e.g. ["images/bone-straight-front.jpg","images/bone-straight-side.jpg","...back.jpg","...close.jpg"]
    video: ""        // e.g. "videos/bone-straight-2x6.mp4"
  };
  mk(`${slug}-${c.idBy === "closure" ? c.best.closure : c.best.length}`, c.best.name, c.best.length, c.best.price, c.best.desc, true, 0, c.best.closure);
  c.range.forEach(([len, price, closure], i) => mk(`${slug}-${c.idBy === "closure" ? closure : len}`,
    closure ? `${c.name} ${closure} Closure` : `${c.name} ${len}″`, len, price,
    `A ${len}-inch ${c.name.toLowerCase()} wig${closure ? " with a " + closure + " closure" : ""} in 100% human hair. ${c.intro} Pre-plucked hairline, bleached knots and an adjustable cap, ready to wear straight from the box.`,
    false, i + 1, closure));
});
/* Real photos for Bone Straight (order: Front, Side, Back, Close-up).
   Close-up is left empty, so a zoomed crop is used until you add one. */
Object.values(PRODUCTS).filter(p => p.cat === "bone-straight").forEach(p => {
  p.images = ["images/bone-straight-front.jpg", "images/bone-straight-side.jpg", "images/bone-straight-back.jpg"];
});

/* Real photos for Pixie Curls (order: Front, Side, Back, Three-quarter) */
Object.values(PRODUCTS).filter(p => p.cat === "pixie-curls").forEach(p => {
  p.images = ["images/pixie-curls-front.jpg", "images/pixie-curls-side.jpg", "images/pixie-curls-back.jpg", "images/pixie-curls-side2.jpg"];
  p.viewLabels = ["Front", "Side", "Back", "Three-quarter"];
});

/* Example of adding your own photos/video to one product:
   PRODUCTS["bone-straight-2x6"].images = ["images/a.jpg","images/b.jpg","images/c.jpg","images/d.jpg"];
   PRODUCTS["bone-straight-2x6"].video  = "videos/bone-straight-2x6.mp4";            */

/* Price of a length relative to the 22" price (used when length is chosen on the product page) */
const LEN_FACTOR = {10:.556,12:.611,14:.685,16:.759,18:.833,20:.907,22:1,24:1.093,26:1.185,28:1.315,30:1.444};
const priceForLength = (p, len) => Math.round(p.price * (LEN_FACTOR[len] / LEN_FACTOR[p.length]) / 1000) * 1000;

/* Hair colours used to draw the length guide (id -> [top colour, bottom colour]) */
const HAIR_FILL = {
  "black": ["#161616"], "ombre": ["#2a1a10", "#d2a24a"], "chestnut": ["#7a3f1f"], "chestnut-brown": ["#7a3f1f"],
  "piano": ["#1a1a1a", "#8f6b35"], "burgundy": ["#7a1230"], "darkroot-brown": ["#25150d", "#a56a33"],
  "orange": ["#d9631a"], "blonde": ["#e6cc85"], "honey-brown": ["#b97c32"]
};

/* Helpers */
const catOf = p => CATEGORIES[p.cat];
const byClosure = p => catOf(p).primary === "closure";
const hasColors = p => !!catOf(p).colors;
const colorPhotos = (p, colorId) => catOf(p).colorViews.map(v => catOf(p).colorPrefix + colorId + "-" + v + ".jpg");
const CLOSURE_ORDER = ["2x6","4x4","5x5","6x6","13x4","13x6"];
/* label for the main differentiator: closure for Bone Straight, length for the rest */
const primaryLabel = p => byClosure(p) ? p.closure : p.length + "″";
const sortSiblings = list => list.sort((a, b) => byClosure(a)
  ? CLOSURE_ORDER.indexOf(a.closure) - CLOSURE_ORDER.indexOf(b.closure) : a.length - b.length);
const photo = (p, i = 0) => p.images[i] || catOf(p).image || "";
const qs = k => new URLSearchParams(location.search).get(k);
const toast = msg => {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
};
const card = p => `
  <a class="prod" href="product.html?p=${p.id}">
    <div class="ph" style="--g:linear-gradient(160deg,${catOf(p).g})">
      ${photo(p) ? `<img src="${photo(p)}" alt="${p.name}" loading="lazy">` : `<em>Photo</em>`}
    </div>
    <div class="brand">Distinct</div>
    <div class="name">${p.name}</div>
    <div class="meta">${byClosure(p) ? p.closure + " closure · " + p.length + "″" : hasColors(p) ? p.length + "″ · " + catOf(p).colors.length + " colours" : p.length + "″ · " + p.lace}</div>
    <div class="price">${fmt(p.price)}</div>
  </a>`;

/* Shared header + footer */
document.getElementById("site-header").innerHTML = `
<div class="promo">FREE DELIVERY ON ORDERS OVER ₦150,000 &nbsp;·&nbsp; 100% HUMAN HAIR, ETHICALLY SOURCED</div>
<header><div class="wrap">
  <div class="head">
    <a class="back" href="index.html">← Home</a>
    <a class="logo" href="index.html"><b>Distinct</b><small>Beauty Home</small></a>
    <div class="icons"><a href="#">Account</a><a href="#">Bag (<span id="bagc">0</span>)</a></div>
  </div>
  <nav><ul>
    <li><a href="index.html#new">New In</a></li><li><a href="#" class="sale">Sales</a></li>
    <li><a href="#">Partyhair</a></li><li><a href="#">Everyday Hair</a></li>
    <li><a href="#">Work Hair</a></li><li><a href="#">Hair Care</a></li><li><a href="#">Hairducation</a></li>
  </ul></nav>
</div></header>`;
document.getElementById("site-footer").innerHTML = `
<footer><div class="wrap"><div class="fcols">
  <div><div class="flogo">Distinct</div><p>Beauty Home. Luxury hair and beauty, made for you.</p></div>
  <div><h4>Shop</h4><ul><li>New In</li><li>Sales</li><li>Partyhair</li><li>Everyday Hair</li><li>Work Hair</li></ul></div>
  <div><h4>Care &amp; Learn</h4><ul><li>Hair Care</li><li>Hairducation</li></ul></div>
  <div><h4>Help</h4><ul><li>Delivery</li><li>Returns</li><li>Contact us</li></ul></div>
</div><div class="copy-r">© 2026 Distinct Beauty Home. All rights reserved.</div></div></footer>`;
let bag = 0;
const addToBag = name => { bag++; document.getElementById("bagc").textContent = bag; toast(`${name} added to bag`); };
