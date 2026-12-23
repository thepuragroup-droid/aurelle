// Builds the product catalogue and the matching Runway photo prompts.
//   node scripts/build-catalog.mjs
// Writes data/products.json and data/image-prompts.json. Deterministic: same input, same output.
//
// Each design comes in one or more metals. A metal version is its own product with its own photo,
// so the picture always shows exactly what is sold. `piece` describes the object for the photo
// prompt; "{metal}" in it is replaced with the metal in words.

import { writeFileSync, mkdirSync } from "node:fs";

const METALS = {
  yellow: { label: "yellow gold-tone", factor: 1 },
  rose: { label: "rose gold-tone", factor: 1 },
};

const SIZES = {
  rings: ["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"],
  necklaces: ['16"', '18"', '20"'],
  earrings: [],
  bracelets: ["S", "M", "L"],
};

// How each category is laid out in the shot (kept identical across a category for a consistent catalogue).
const COMPOSITION = {
  rings: "standing upright, centered, seen at a slight three-quarter angle",
  necklaces: "the chain laid in a soft loose curve from the top of the frame, the pendant or centre of the piece centered",
  earrings: "the pair placed side by side, one upright and one resting at a slight angle, centered",
  bracelets: "laid in a relaxed loop, centered",
};

const STUDIO =
  "Resting on warm oatmeal linen fabric in a soft sand-beige tone, seamless warm beige background. Soft diffused natural daylight from the upper left, gentle soft shadow, subtle highlights on the metal, shallow depth of field with the background softly blurred. Calm, quiet, high-end catalogue look, generous negative space around the piece. No text, no logos, no hands, no props.";

/** @typedef {{ name: string, type: string, metals: (keyof typeof METALS)[], stone: string, base: number, piece: string, description: string, details: string[], best?: boolean, isNew?: boolean, bridal?: boolean }} Design */

/** @type {Record<string, Design[]>} */
const DESIGNS = {
  rings: [
    { name: "Lumen", type: "Solitaire", metals: ["yellow", "rose"], stone: "clear", base: 4200, best: true, bridal: true,
      piece: "a single {metal} solitaire engagement ring with an oval clear brilliant-cut stone in a four-claw setting on a slim polished band",
      description: "An oval stone held high in four fine claws on a slim, rounded band. Simple enough to wear every day for decades.",
      details: ["Oval centre stone, 8 × 6 mm", "Four-claw setting", "Band width 1.8 mm"] },
    { name: "Vera", type: "Solitaire", metals: ["yellow"], stone: "clear", base: 3800, bridal: true,
      piece: "a {metal} solitaire engagement ring with a round clear brilliant-cut stone in a six-claw cathedral setting",
      description: "A round brilliant-cut stone set in six claws that rise from the band like arches. The classic, made with care.",
      details: ["Round brilliant-cut stone, 6 mm", "Six-claw cathedral setting", "Band width 2 mm"] },
    { name: "Aria", type: "Pavé Band", metals: ["yellow", "rose"], stone: "clear", base: 1900, best: true, bridal: true,
      piece: "a slim {metal} eternity band set all the way around with small round clear pavé stones",
      description: "Small stones set all the way around a slim band, so it catches light from every side. Made to sit beside an engagement ring.",
      details: ["Small round pavé stones", "Band width 2 mm", "Full eternity setting"] },
    { name: "Strata", type: "Band", metals: ["yellow", "rose"], stone: "none", base: 980, best: true, bridal: true,
      piece: "a plain polished {metal} wedding band with a softly domed profile, 4 mm wide",
      description: "A plain, softly domed band with a mirror polish inside and out. Comfortable from the first day.",
      details: ["Band width 4 mm", "Comfort-fit interior", "Engraving available"] },
    { name: "Kindle", type: "Band", metals: ["yellow", "rose"], stone: "none", base: 620,
      piece: "a very thin {metal} stacking ring with a sharp knife-edge profile",
      description: "A thin band with a fine knife edge that throws a single line of light. Wear one, or stack three.",
      details: ["Band width 1.2 mm", "Knife-edge profile", "Sold individually"] },
    { name: "Orme", type: "Signet", metals: ["yellow", "rose"], stone: "none", base: 1450,
      piece: "a {metal} signet ring with a smooth polished oval face and tapering shoulders",
      description: "A smooth oval signet with tapering shoulders. Left plain, or engraved with an initial by hand.",
      details: ["Face 12 × 10 mm", "Hand engraving available", "Solid, not hollow"] },
    { name: "Selene", type: "Ring", metals: ["yellow"], stone: "pearl", base: 890,
      piece: "a slim {metal} ring topped with a single round lustrous white simulated pearl",
      description: "A single round simulated pearl set on a slim band. Quiet on its own and lovely in a stack.",
      details: ["Round simulated pearl, 7 mm", "Band width 1.5 mm", "Hand-selected for lustre"] },
    { name: "Marin", type: "Halo Ring", metals: ["yellow"], stone: "blue", base: 3600,
      piece: "a {metal} ring with an oval deep blue gemstone surrounded by a halo of small clear stones",
      description: "A deep blue oval stone framed by a fine halo of small clear stones. A colour that holds its own for a lifetime.",
      details: ["Oval blue stone, 8 × 6 mm", "Halo of small clear stones", "Band width 1.8 mm"] },
    { name: "Verde", type: "Three-Stone Ring", metals: ["yellow"], stone: "green", base: 4800,
      piece: "a {metal} ring with a rectangular step-cut deep green gemstone flanked by two small tapered clear baguette stones",
      description: "A rectangular deep green stone between two tapered baguette stones. Clean lines that let the colour do the work.",
      details: ["Rectangular green stone, 7 × 5 mm", "Two tapered baguette side stones", "Band width 2 mm"] },
    { name: "Opaline", type: "Ring", metals: ["yellow", "rose"], stone: "iridescent", base: 1280,
      piece: "a {metal} ring with a round milky white iridescent cabochon stone in a smooth bezel setting",
      description: "A round iridescent cabochon in a smooth bezel, full of soft flashes of colour that change as you move.",
      details: ["Iridescent cabochon, 8 mm", "Bezel setting", "Band width 2 mm"] },
    { name: "Twine", type: "Ring", metals: ["yellow", "rose"], stone: "none", base: 740,
      piece: "a {metal} ring made of two fine round wires twisted together like a cord",
      description: "Two fine wires twisted together by hand into one cord. Light, textured and easy to stack.",
      details: ["Twisted double wire", "Band width 2.2 mm", "Hand-twisted"] },
    { name: "Tessera", type: "Toi et Moi", metals: ["yellow"], stone: "clear", base: 5200, isNew: true,
      piece: "a {metal} toi et moi ring with a pear-shaped clear stone and an oval clear stone set side by side on an open band",
      description: "A pear and an oval stone meeting on an open band: two stones for two people.",
      details: ["Pear-cut stone, 7 × 5 mm", "Oval stone, 7 × 5 mm", "Open band, width 1.8 mm"] },
    { name: "Dune", type: "Dome Ring", metals: ["yellow", "rose"], stone: "none", base: 1650,
      piece: "a wide sculptural {metal} dome ring with a smooth high-polish rounded surface",
      description: "A wide, rounded dome with a deep polish. A sculptural ring that feels soft on the hand.",
      details: ["Width at top 10 mm", "Solid", "High polish"] },
    { name: "Constellation", type: "Stacking Ring", metals: ["yellow", "rose"], stone: "clear", base: 1180,
      piece: "a slim {metal} stacking ring with tiny round clear stones scattered unevenly along the band in flush settings",
      description: "Tiny stones set flush and scattered along a slim band, like stars across a clear night.",
      details: ["Seven small stones", "Flush settings", "Band width 1.6 mm"] },
    { name: "Ember", type: "Cocktail Ring", metals: ["yellow"], stone: "pink", base: 3900, isNew: true,
      piece: "a {metal} cocktail ring with a large cushion-cut pink gemstone in a raised claw setting",
      description: "A large cushion-cut pink stone raised in claws above the hand. For the evenings that need one.",
      details: ["Cushion-cut pink stone, 9 mm", "Raised claw setting", "Band width 2.4 mm"] },
    { name: "Lattice", type: "Ring", metals: ["yellow", "rose"], stone: "none", base: 1320, isNew: true,
      piece: "a {metal} ring with an open lattice band of fine interwoven metal lines",
      description: "An open lattice of fine interwoven lines, light to wear and quietly intricate up close.",
      details: ["Open lattice work", "Band width 6 mm", "Hand-finished"] },
  ],
  necklaces: [
    { name: "Meridian", type: "Pendant", metals: ["yellow", "rose"], stone: "none", base: 1850, best: true,
      piece: "a {metal} necklace with a polished oval hoop pendant on a fine snake chain",
      description: "A polished oval hoop on a supple snake chain. Pure form, no ornament.",
      details: ["Pendant 22 × 16 mm", "Snake chain 1.2 mm", "Lobster clasp"] },
    { name: "Perle", type: "Pendant", metals: ["yellow", "rose"], stone: "pearl", base: 680, best: true,
      piece: "a fine {metal} chain necklace with a single round lustrous white simulated pearl drop pendant",
      description: "A single round simulated pearl on a fine chain. The necklace you reach for without thinking.",
      details: ["Round simulated pearl, 8 mm", "Cable chain 1 mm", "Spring-ring clasp"] },
    { name: "Filament", type: "Chain", metals: ["yellow", "rose"], stone: "none", base: 540, best: true,
      piece: "a very fine {metal} cable chain necklace with no pendant",
      description: "A fine cable chain, perfect alone or for carrying a pendant you already love.",
      details: ["Cable chain 1 mm", "Spring-ring clasp", "Adjustable ring at 16\" and 18\""] },
    { name: "Halo", type: "Pendant", metals: ["yellow"], stone: "clear", base: 2400, best: true,
      piece: "a {metal} solitaire necklace with a single round clear brilliant-cut stone in a four-claw setting on a fine chain",
      description: "A single round stone in four claws, floating on a fine chain at the collarbone.",
      details: ["Round brilliant-cut stone, 5 mm", "Four-claw setting", "Cable chain 1 mm"] },
    { name: "Riviera", type: "Tennis Necklace", metals: ["yellow"], stone: "clear", base: 9800,
      piece: "a {metal} tennis necklace set with a continuous line of round clear stones",
      description: "A continuous line of round stones, each in its own setting, so the necklace moves like a ribbon.",
      details: ["Continuous line of round stones", "Box clasp with double safety", "Individually set"] },
    { name: "Sol", type: "Medallion", metals: ["yellow", "rose"], stone: "none", base: 1260, isNew: true,
      piece: "a {metal} necklace with a round polished disc medallion pendant with fine radiating lines, on a fine chain",
      description: "A round medallion with fine radiating lines cut by hand, like low sun on water.",
      details: ["Medallion 18 mm", "Hand-cut lines", "Cable chain 1.2 mm"] },
    { name: "Tidal", type: "Paperclip Chain", metals: ["yellow", "rose"], stone: "none", base: 1480, best: true,
      piece: "a {metal} paperclip link chain necklace with long flat oval links",
      description: "Long, flat paperclip links with a soft polish. Modern, and light on the neck.",
      details: ["Links 12 × 4 mm", "Lobster clasp", "Hollow links, solid feel"] },
    { name: "Cascade", type: "Lariat", metals: ["yellow"], stone: "clear", base: 1690, isNew: true,
      piece: "a {metal} lariat Y-necklace on a fine chain ending in a single small clear stone drop",
      description: "A fine Y-shaped lariat that ends in a single bezel-set drop. Made for open necklines.",
      details: ["Bezel-set stone, 3.5 mm", "Drop length 6 cm", "Cable chain 0.9 mm"] },
    { name: "Verde", type: "Pendant", metals: ["yellow"], stone: "green", base: 3200,
      piece: "a {metal} necklace with a rectangular step-cut deep green gemstone pendant in a slim frame setting on a fine chain",
      description: "A rectangular green stone in a slim frame. A clean rectangle of deep green at the throat.",
      details: ["Rectangular green stone, 7 × 5 mm", "Frame setting", "Cable chain 1 mm"] },
    { name: "Marin", type: "Pendant", metals: ["yellow"], stone: "blue", base: 2100,
      piece: "a {metal} necklace with an oval deep blue gemstone pendant in a delicate claw setting on a fine chain",
      description: "An oval blue stone held in delicate claws. Deep colour on a fine line of metal.",
      details: ["Oval blue stone, 7 × 5 mm", "Claw setting", "Cable chain 1 mm"] },
    { name: "Opaline", type: "Pendant", metals: ["yellow", "rose"], stone: "iridescent", base: 1150,
      piece: "a {metal} necklace with an oval milky white iridescent cabochon stone pendant in a smooth bezel on a fine chain",
      description: "An oval iridescent cabochon in a smooth bezel, alive with soft shifting colour.",
      details: ["Iridescent cabochon, 10 × 8 mm", "Bezel setting", "Cable chain 1 mm"] },
    { name: "Silk", type: "Herringbone Chain", metals: ["yellow", "rose"], stone: "none", base: 2200,
      piece: "a flat {metal} herringbone chain necklace with a liquid high-polish surface",
      description: "A flat herringbone chain that lies like poured metal. Best worn on its own.",
      details: ["Width 4 mm", "Lobster clasp", "Lies flat"] },
    { name: "Constellation", type: "Station Necklace", metals: ["yellow", "rose"], stone: "clear", base: 1350,
      piece: "a fine {metal} chain necklace with small bezel-set round clear stones spaced evenly along the chain",
      description: "Small bezel-set stones spaced along a fine chain. Scattered light that layers with everything.",
      details: ["Five small stones", "Bezel settings", "Cable chain 0.9 mm"] },
    { name: "Celeste", type: "Strand", metals: ["yellow"], stone: "pearl", base: 2900,
      piece: "a classic strand of round lustrous white simulated pearls with a small {metal} clasp",
      description: "A classic strand of matched simulated pearls, hand-knotted, closed with a small clasp.",
      details: ["Round simulated pearls, 7–7.5 mm", "Hand-knotted", "Clasp in the chosen metal"] },
    { name: "Crescent", type: "Pendant", metals: ["yellow", "rose"], stone: "none", base: 890, best: true,
      piece: "a {metal} necklace with a small polished crescent moon pendant on a fine chain",
      description: "A small polished crescent on a fine chain. A quiet everyday piece.",
      details: ["Pendant 14 mm", "Cable chain 1 mm", "Spring-ring clasp"] },
  ],
  earrings: [
    { name: "Aria", type: "Pavé Huggies", metals: ["yellow", "rose"], stone: "clear", base: 1450, best: true,
      piece: "a pair of small {metal} huggie hoop earrings set with a row of tiny clear pavé stones",
      description: "Small huggies set with a row of small stones, hinged to close snugly against the lobe.",
      details: ["Diameter 12 mm", "Row of pavé stones", "Hinged closure"] },
    { name: "Lune", type: "Drops", metals: ["yellow", "rose"], stone: "pearl", base: 980, best: true,
      piece: "a pair of {metal} drop earrings, each a round lustrous white simulated pearl hanging from a small polished hook",
      description: "Round simulated pearls hanging from small polished hooks. They move as you do.",
      details: ["Round simulated pearls, 8 mm", "Drop length 22 mm", "Hook fitting"] },
    { name: "Halo", type: "Solitaire Studs", metals: ["yellow"], stone: "clear", base: 2800, best: true,
      piece: "a pair of {metal} stud earrings, each a single round clear brilliant-cut stone in a four-claw setting",
      description: "A matched pair of round stones in four claws. The studs you never take out.",
      details: ["Round brilliant-cut stones, 5 mm", "Matched pair", "Screw backs"] },
    { name: "Strata", type: "Hoops", metals: ["yellow", "rose"], stone: "none", base: 1150, best: true,
      piece: "a pair of medium {metal} hoop earrings made of smooth polished round tube",
      description: "Medium hoops in smooth round tube, polished to a soft mirror. Your everyday hoop.",
      details: ["Diameter 25 mm", "Tube 3 mm", "Hinged latch"] },
    { name: "Kindle", type: "Mini Hoops", metals: ["yellow", "rose"], stone: "none", base: 520,
      piece: "a pair of very small thin {metal} hoop earrings",
      description: "Small, thin hoops for second and third piercings, or for days that want almost nothing.",
      details: ["Diameter 10 mm", "Wire 1 mm", "Click closure"] },
    { name: "Selene", type: "Studs", metals: ["yellow"], stone: "pearl", base: 640,
      piece: "a pair of round lustrous white simulated pearl stud earrings on {metal} posts",
      description: "Round simulated pearls on simple posts, chosen as a pair for matching lustre.",
      details: ["Round simulated pearls, 7 mm", "Matched pair", "Butterfly backs"] },
    { name: "Marin", type: "Halo Studs", metals: ["yellow"], stone: "blue", base: 2300,
      piece: "a pair of {metal} stud earrings, each an oval deep blue gemstone framed by a halo of tiny clear stones",
      description: "Oval blue stones framed in fine halos of small clear stones. Colour close to the face.",
      details: ["Oval blue stones, 6 × 4 mm", "Halos of small clear stones", "Screw backs"] },
    { name: "Verde", type: "Drops", metals: ["yellow"], stone: "green", base: 3400,
      piece: "a pair of {metal} drop earrings, each a rectangular step-cut deep green gemstone hanging below a small round clear stone",
      description: "Rectangular green stones hanging below small round stones. Elegant, never fussy.",
      details: ["Rectangular green stones, 7 × 5 mm", "Small round top stones", "Drop length 20 mm"] },
    { name: "Opaline", type: "Studs", metals: ["yellow", "rose"], stone: "iridescent", base: 820,
      piece: "a pair of {metal} stud earrings, each a round milky white iridescent cabochon stone in a smooth bezel",
      description: "Round iridescent cabochons in smooth bezels, each showing its own flashes of colour.",
      details: ["Iridescent cabochons, 6 mm", "Bezel settings", "Butterfly backs"] },
    { name: "Dune", type: "Dome Studs", metals: ["yellow", "rose"], stone: "none", base: 940,
      piece: "a pair of {metal} button stud earrings with a smooth sculptural domed shape",
      description: "Smooth domed buttons that sit close to the ear. Sculptural, and easy to wear.",
      details: ["Diameter 14 mm", "Solid", "Butterfly backs"] },
    { name: "Cascade", type: "Line Drops", metals: ["yellow"], stone: "clear", base: 3900,
      piece: "a pair of {metal} linear drop earrings, each a single line of round clear stones hanging straight down",
      description: "A single line of stones falling straight from the lobe. Light that follows every turn of the head.",
      details: ["Line of round stones", "Drop length 40 mm", "Post and butterfly"] },
    { name: "Twine", type: "Hoops", metals: ["yellow", "rose"], stone: "none", base: 1080,
      piece: "a pair of {metal} hoop earrings made of two fine wires twisted together like a cord",
      description: "Hoops of two fine wires twisted by hand. Texture that catches light softly.",
      details: ["Diameter 20 mm", "Twisted double wire", "Hinged latch"] },
    { name: "Crescent", type: "Studs", metals: ["yellow", "rose"], stone: "none", base: 560,
      piece: "a pair of small polished {metal} crescent moon stud earrings",
      description: "Small polished crescents to match the pendant, or to wear on their own.",
      details: ["Height 9 mm", "Polished", "Butterfly backs"] },
    { name: "Lattice", type: "Drops", metals: ["yellow", "rose"], stone: "none", base: 1380, isNew: true,
      piece: "a pair of {metal} drop earrings with an open oval lattice of fine interwoven metal lines",
      description: "Open oval drops of fine interwoven lines. Intricate, but almost weightless.",
      details: ["Drop length 30 mm", "Open lattice work", "Hook fitting"] },
    { name: "Constellation", type: "Ear Climbers", metals: ["yellow"], stone: "clear", base: 1120, isNew: true,
      piece: "a pair of slim curved {metal} ear climber earrings set with a line of tiny round clear stones",
      description: "Slim climbers that follow the curve of the ear, set with tiny stones.",
      details: ["Length 18 mm", "Line of small stones", "Butterfly backs"] },
  ],
  bracelets: [
    { name: "Riviera", type: "Tennis Bracelet", metals: ["yellow"], stone: "clear", base: 6800, best: true,
      piece: "a {metal} tennis bracelet set with a continuous line of round clear stones",
      description: "A continuous line of round stones, each set on its own so the bracelet flows on the wrist.",
      details: ["Continuous line of round stones", "Box clasp with double safety", "Individually set"] },
    { name: "Tidal", type: "Paperclip Bracelet", metals: ["yellow", "rose"], stone: "none", base: 1180, best: true,
      piece: "a {metal} paperclip link chain bracelet with long flat oval links",
      description: "Long flat paperclip links, polished soft. Wear with the necklace or on its own.",
      details: ["Links 10 × 3.5 mm", "Lobster clasp", "Hollow links, solid feel"] },
    { name: "Ostra", type: "Toggle Bracelet", metals: ["yellow", "rose"], stone: "none", base: 2600, best: true,
      piece: "a chunky {metal} oval link chain bracelet with a polished toggle clasp",
      description: "Chunky oval links closed with a polished toggle. Substantial, and made to be noticed.",
      details: ["Links 11 × 8 mm", "Toggle clasp", "Solid links"] },
    { name: "Serpentine", type: "Cuff", metals: ["yellow", "rose"], stone: "none", base: 3200, best: true,
      piece: "a sculpted open {metal} cuff bracelet with a gentle wave in its form",
      description: "An open cuff with a gentle wave, shaped by hand to sit flat on the wrist.",
      details: ["Width 8 mm", "Solid", "Slightly adjustable"] },
    { name: "Strata", type: "Bangle", metals: ["yellow", "rose"], stone: "none", base: 1650, best: true,
      piece: "a slim polished round {metal} bangle bracelet",
      description: "A slim, round, polished bangle. Wear one, or let three ring together.",
      details: ["Width 2.5 mm", "Solid", "Slips over the hand"] },
    { name: "Aria", type: "Pavé Bangle", metals: ["yellow"], stone: "clear", base: 4200,
      piece: "a slim hinged {metal} bangle bracelet with a row of clear pavé stones across the top",
      description: "A slim hinged bangle with small stones set across the top half. Easy on, easy off.",
      details: ["Pavé stones across the top", "Hinged with safety catch", "Width 3 mm"] },
    { name: "Filament", type: "Chain Bracelet", metals: ["yellow", "rose"], stone: "none", base: 420,
      piece: "a very fine {metal} cable chain bracelet with no charms",
      description: "A fine cable chain for the wrist. Barely there, and always on.",
      details: ["Cable chain 1 mm", "Spring-ring clasp", "Adjustable ring"] },
    { name: "Perle", type: "Bracelet", metals: ["yellow", "rose"], stone: "pearl", base: 760,
      piece: "a fine {metal} chain bracelet with small round lustrous white simulated pearls spaced along it",
      description: "Small round simulated pearls spaced along a fine chain, like dew on a line.",
      details: ["Five round simulated pearls, 5 mm", "Cable chain 1 mm", "Spring-ring clasp"] },
    { name: "Marin", type: "Line Bracelet", metals: ["yellow"], stone: "blue", base: 3800,
      piece: "a {metal} line bracelet set with a continuous row of oval deep blue gemstones",
      description: "A continuous line of oval blue stones. Colour you can wear every day.",
      details: ["Continuous line of oval blue stones", "Box clasp with safety", "Individually set"] },
    { name: "Constellation", type: "Station Bracelet", metals: ["yellow", "rose"], stone: "clear", base: 980,
      piece: "a fine {metal} chain bracelet with small bezel-set round clear stones spaced along the chain",
      description: "Small bezel-set stones spaced along a fine chain. Made to stack.",
      details: ["Four small stones", "Bezel settings", "Adjustable ring"] },
    { name: "Silk", type: "Herringbone Bracelet", metals: ["yellow", "rose"], stone: "none", base: 1450, isNew: true,
      piece: "a flat {metal} herringbone chain bracelet with a liquid high-polish surface",
      description: "A flat herringbone bracelet that lies on the wrist like poured metal.",
      details: ["Width 4 mm", "Lobster clasp", "Lies flat"] },
    { name: "Twine", type: "Bangle", metals: ["yellow", "rose"], stone: "none", base: 1780,
      piece: "a {metal} bangle bracelet made of two round wires twisted together like a rope",
      description: "Two wires twisted by hand into a rope bangle. Texture and weight in balance.",
      details: ["Width 3.5 mm", "Twisted double wire", "Slips over the hand"] },
    { name: "Halo", type: "Solitaire Bracelet", metals: ["yellow"], stone: "clear", base: 890,
      piece: "a fine {metal} chain bracelet with a single round clear stone in a bezel setting at its centre",
      description: "A single bezel-set stone on a fine chain. A small, lasting gift.",
      details: ["Round stone, 3.5 mm", "Bezel setting", "Cable chain 0.9 mm"] },
    { name: "Verde", type: "Line Bracelet", metals: ["yellow"], stone: "green", base: 5600, isNew: true,
      piece: "a {metal} line bracelet set with a continuous row of rectangular step-cut deep green gemstones",
      description: "A line of rectangular green stones set end to end. Deep green, clean geometry.",
      details: ["Continuous line of rectangular green stones", "Box clasp with safety", "Individually set"] },
  ],
};

const TARGET = { rings: 26, necklaces: 24, earrings: 24, bracelets: 23 };
const METAL_SUFFIX = { yellow: "yellow", rose: "rose" };

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const products = [];
const prompts = [];
let n = 0;

for (const [category, designs] of Object.entries(DESIGNS)) {
  let count = 0;
  for (const [di, d] of designs.entries()) {
    for (const [mi, metal] of d.metals.entries()) {
      n += 1;
      count += 1;
      const name = `${d.name} ${d.type}`;
      const slug = slugify(`${name} ${METAL_SUFFIX[metal]}`);
      const m = METALS[metal];
      const tags = [];
      if (d.isNew) tags.push("new");
      if (d.best && mi === 0) tags.push("bestseller");
      if (d.bridal) tags.push("bridal");
      // spread "added" dates over the last two years; new pieces land this month
      const day = d.isNew ? 1 + ((di + mi) % 20) : 1 + ((n * 7) % 27);
      const month = d.isNew ? 12 : 1 + ((n * 5) % 11); // older pieces always predate December 2026
      const year = d.isNew ? 2026 : 2025 + (n % 2);
      products.push({
        slug,
        no: String(n).padStart(3, "0"),
        name,
        category,
        type: d.type,
        metal,
        stone: d.stone,
        price: Math.round((d.base * m.factor) / 10) * 10,
        description: d.description,
        details: [m.label[0].toUpperCase() + m.label.slice(1), ...d.details, "Made by hand in our atelier"],
        sizes: SIZES[category],
        tags,
        image: `/products/${slug}.jpg`,
        addedAt: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      });
      prompts.push({
        slug,
        prompt: `Luxury jewelry e-commerce product photograph: ${d.piece.replace("{metal}", m.label)}, ${COMPOSITION[category]}. ${STUDIO}`,
      });
    }
  }
  if (count !== TARGET[category]) throw new Error(`${category}: ${count} products, expected ${TARGET[category]}`);
}

mkdirSync("data", { recursive: true });
writeFileSync("data/products.json", JSON.stringify(products, null, 2) + "\n");
writeFileSync("data/image-prompts.json", JSON.stringify(prompts, null, 2) + "\n");
console.log(`wrote ${products.length} products and ${prompts.length} prompts`);
