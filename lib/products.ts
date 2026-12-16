export type CategorySlug = "formals" | "chikankari" | "festive" | "luxury-pret";
export type CollectionSlug = "signature" | "luxury-edit" | "winter-edit" | "eid-edit";
export type Size = "XS" | "S" | "M" | "L" | "XL";
export type Availability = "made-to-order" | "limited" | "archived";

export type Category = { slug: CategorySlug; name: string; description: string; image: string };

export type Collection = {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  /** object-position for the banner crop. */
  focus: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: CategorySlug;
  collection?: CollectionSlug;
  /** Garment silhouette, e.g. Kalidar. */
  type: string;
  fabric: string;
  color: string;
  occasion: string;
  description: string;
  embroidery: string[];
  pieces: string[];
  sizes: Size[];
  customSizingAvailable: boolean;
  madeToOrder: true;
  /** Working days in the atelier, min and max. */
  stitchingTime: [number, number];
  /** Working days from final inspection to dispatch. */
  dispatchTime: number;
  availability: Availability;
  isNew?: boolean;
  createdAt: string;
  badge: string;
};

/** What the measurement drawer is opened for: a garment and its estimated cost in PKR. */
/** The "custom design" promise: one label and link reused by the home CTAs and product badges. */
export const customDesign = { label: "Your Custom Design", href: "/custom-orders" } as const;

export type MeasureItem = { slug?: string; title: string; price: number };

export const sizeOrder: Size[] = ["XS", "S", "M", "L", "XL"];

export const categories: Category[] = [
  {
    slug: "formals",
    name: "Formals",
    description:
      "Bridal, wedding-guest and evening formals: zardozi lehengas, velvet, raw silk and jacquard sets, each cut to your measurements.",
    image: "/images/products/blush-silver/1.jpg",
  },
  {
    slug: "chikankari",
    name: "Chikankari",
    description:
      "Hand-worked chikankari and cutwork kurta sets in lawn and cotton silk, stitched to your length and shoulder.",
    image: "/images/products/sky-chikankari/1.jpg",
  },
  {
    slug: "festive",
    name: "Festive",
    description:
      "Eid, mehndi and celebration wear with lighter embellishment and a quicker stitching window.",
    image: "/images/products/pink-bow/1.jpg",
  },
  {
    slug: "luxury-pret",
    name: "Luxury Prêt",
    description:
      "Everyday luxury: bespoke kurta sets, long kameez and sleeveless silhouettes in raw silk and cotton silk.",
    image: "/images/products/powder-blue-block/1.jpg",
  },
];

export const collections: Collection[] = [
  {
    slug: "signature",
    name: "The Signature Collection",
    tagline: "Archival silhouettes, cut again for you",
    description:
      "The house silhouettes that defined ZARKOONY, re-cut each season in new fabrics and handwork. Every piece is stitched to order.",
    image: "/images/collections/signature.jpg",
    focus: "center",
  },
  {
    slug: "luxury-edit",
    name: "Luxury Edit",
    tagline: "Our richest fabrics and handwork",
    description:
      "Raw silk and organza carrying the heaviest tilla, zardozi and sequin work in the atelier.",
    image: "/images/collections/luxury-edit.jpg",
    focus: "center",
  },
  {
    slug: "winter-edit",
    name: "Winter Edit",
    tagline: "Jacquard and raw silk for the season",
    description:
      "Jewel-tone jacquard and raw silk kurta sets with gold and kashmiri embroidery, lined and finished for the wedding season.",
    image: "/images/collections/winter-edit.jpg",
    focus: "center",
  },
  {
    slug: "eid-edit",
    name: "Eid Edit",
    tagline: "Festive pieces stitched in time for Eid",
    description:
      "Lighter embellishment on lawn, cotton silk and organza, with a shorter stitching window so the piece arrives before the day.",
    image: "/images/collections/eid-edit.jpg",
    focus: "center",
  },
];

// The shoot: forty-seven outfits, one product each; `count` is how many photos the outfit's folder holds.
const shot = (outfit: string, count = 1) =>
  Array.from({ length: count }, (_, i) => `/images/products/${outfit}/${i + 1}.jpg`);

const base = {
  sizes: sizeOrder,
  customSizingAvailable: true,
  madeToOrder: true as const,
  dispatchTime: 2,
  availability: "made-to-order" as const,
};

const formal = { ...base, category: "formals" as const, stitchingTime: [14, 21] as [number, number] };
const festive = { ...base, category: "festive" as const, stitchingTime: [12, 18] as [number, number] };
const pret = { ...base, category: "luxury-pret" as const, stitchingTime: [10, 14] as [number, number] };
const chikan = { ...base, category: "chikankari" as const, stitchingTime: [10, 14] as [number, number] };

export const products: Product[] = [
  // The December 2026 additions lead the catalogue: "featured" order is this array's order.
  {
    ...formal,
    id: "zk-041",
    slug: "ramsha-olive-paisley-shawl-set",
    name: "Ramsha Olive Paisley Shawl Set",
    price: 58500,
    images: shot("olive-paisley-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Olive",
    occasion: "Winter wedding",
    description:
      "An olive velvet kurta with multicolour resham florals on the gold-worked placket and sleeves, a paisley scallop in blue, coral and gold along the cuffs, side and hem, a velvet trouser and an indigo printed shawl finished in the same paisley border. The kurta length is set to you so the border sits level.",
    embroidery: ["Gold-worked floral placket", "Multicolour paisley scallop on cuffs and hem", "Paisley-bordered printed shawl"],
    pieces: ["Kurta", "Velvet trouser", "Printed shawl"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-042",
    slug: "saira-mustard-velvet-shawl-set",
    name: "Saira Mustard Velvet Shawl Set",
    price: 48500,
    images: shot("mustard-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Mustard",
    occasion: "Winter festive",
    description:
      "A mustard velvet kurta with silver zardozi around the scalloped V neckline, fine worked cuffs and a scalloped hem with a corner spray, a velvet trouser and a velvet shawl edged in the same scallop. Cut to your shoulder and length.",
    embroidery: ["Silver zardozi neckline", "Scalloped hem with corner spray", "Scallop-edged velvet shawl"],
    pieces: ["Kurta", "Velvet trouser", "Velvet shawl"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-043",
    slug: "maryam-champagne-zardozi-set",
    name: "Maryam Champagne Zardozi Set",
    price: 42500,
    images: shot("champagne-zardozi", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Champagne",
    occasion: "Wedding guest",
    description:
      "A champagne raw silk kurta worked in antique-gold zardozi vines with maroon and coral accents, a full embroidered neckline, scalloped cuffs and hem, a straight trouser and an organza dupatta with a deep embroidered border. The panels are placed to your measurements so the vines fall straight.",
    embroidery: ["Antique-gold zardozi vines", "Maroon and coral floral accents", "Embroidered organza dupatta"],
    pieces: ["Kurta", "Straight raw-silk trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-044",
    slug: "aleena-green-velvet-pearl-dress",
    name: "Aleena Green Velvet Pearl Dress",
    price: 45500,
    images: shot("green-pearl-velvet", 8),
    collection: "winter-edit",
    type: "Long Kameez",
    fabric: "Velvet",
    color: "Bottle green",
    occasion: "Winter wedding",
    description:
      "An ankle-length bottle-green velvet dress with lines of scattered pearls falling from the neckline into a wide flare, sheer scalloped bell cuffs embroidered with silver bows and a silver scalloped hem. The flare and length are drafted to your height.",
    embroidery: ["Scattered pearl lines", "Sheer bell cuffs with silver bows", "Silver scalloped hem"],
    pieces: ["Long kameez"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-045",
    slug: "areeba-blush-ivory-jaal-set",
    name: "Areeba Blush Ivory Jaal Set",
    price: 35500,
    images: shot("blush-ivory-jaal", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Blush pink",
    occasion: "Nikkah and dinners",
    description:
      "A blush raw silk kurta with a dense ivory floral yoke, an ivory and gold lattice jaal down the front and a floral hem, with a lace-edged straight trouser and a scalloped organza dupatta scattered with small ivory flowers. The yoke is scaled to your shoulder at the fitting.",
    embroidery: ["Ivory floral yoke and hem", "Ivory and gold lattice jaal", "Scalloped organza dupatta"],
    pieces: ["Kurta", "Straight trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-046",
    slug: "kiran-ice-blue-sleeveless-set",
    name: "Kiran Ice Blue Sleeveless Set",
    price: 34500,
    images: shot("ice-blue-sleeveless", 8),
    collection: "luxury-edit",
    type: "Sleeveless Kurta Set",
    fabric: "Raw Silk",
    color: "Ice blue",
    occasion: "Wedding guest",
    description:
      "A sleeveless ice-blue silk kurta with silver and rose beadwork around the V neckline and placket, fine embroidered vines rising from the hem, a straight trouser and an organza dupatta bordered in the same work. The armhole and length are set at your fitting.",
    embroidery: ["Silver and rose beaded neckline", "Embroidered vines from the hem", "Embroidered organza dupatta"],
    pieces: ["Sleeveless kurta", "Straight trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...chikan,
    id: "zk-047",
    slug: "hira-orange-cutwork-set",
    name: "Hira Orange Cutwork Set",
    price: 22500,
    images: shot("orange-cutwork", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Chikankari Lawn",
    color: "Orange",
    occasion: "Mehndi and Eid",
    description:
      "A bright orange kurta in all-over floral cutwork, with a fabric-button placket, a beaded edge on the round neckline and cuffs, a straight trouser and a soft dupatta finished in a scallop. Cut to your shoulder and length.",
    embroidery: ["All-over floral cutwork", "Beaded neckline and cuffs", "Scallop-edged dupatta"],
    pieces: ["Kurta", "Straight trouser", "Dupatta"],
    isNew: true,
    createdAt: "2026-12-17",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-028",
    slug: "komal-forest-velvet-bow-set",
    name: "Komal Forest Velvet Bow Set",
    price: 56500,
    images: shot("forest-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Forest green",
    occasion: "Winter wedding",
    description:
      "A forest-green velvet kurta with silver zardozi bows and floral sprays, scattered sequins and a scalloped silver edge on the neckline, cuffs and hem, with a velvet trouser and a chiffon dupatta finished in the same scallop. Cut to your shoulder and length.",
    embroidery: ["Silver zardozi bows and sprays", "Scalloped silver neckline, cuffs and hem", "Scallop-edged chiffon dupatta"],
    pieces: ["Kurta", "Velvet trouser", "Chiffon dupatta"],
    isNew: true,
    createdAt: "2026-12-14",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-029",
    slug: "sofia-ivory-pearl-set",
    name: "Sofia Ivory Pearl Set",
    price: 38500,
    images: shot("ivory-pearl", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Organza",
    color: "Ivory",
    occasion: "Nikkah and dinners",
    description:
      "An ivory organza kurta with lines of pearl and silver work down the V neckline, placket and side panels, embroidered cuffs, a straight trouser and a net dupatta bordered in the same pearls. The panels are placed to your measurements so the lines fall straight.",
    embroidery: ["Pearl and silver placket lines", "Embroidered cuffs and hem", "Pearl-bordered net dupatta"],
    pieces: ["Kurta", "Straight trouser", "Net dupatta"],
    isNew: true,
    createdAt: "2026-12-14",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-030",
    slug: "laiba-pink-velvet-floral-set",
    name: "Laiba Pink Velvet Floral Set",
    price: 49500,
    images: shot("pink-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Rose pink",
    occasion: "Winter wedding",
    description:
      "A rose-pink velvet kurta with multicolour resham florals: a paisley spray at the centre front, a deep floral hem, a beaded scalloped neckline and embroidered cuffs, with a straight trouser and a scallop-edged chiffon dupatta. The kurta length is set to you so the hem border sits level.",
    embroidery: ["Multicolour resham paisley spray", "Deep floral hem and cuffs", "Beaded scalloped neckline"],
    pieces: ["Kurta", "Straight trouser", "Chiffon dupatta"],
    isNew: true,
    createdAt: "2026-12-14",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-031",
    slug: "sabeen-maroon-raw-silk-set",
    name: "Sabeen Maroon Raw Silk Set",
    price: 36500,
    images: shot("maroon-raw-silk", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Maroon",
    occasion: "Wedding guest",
    description:
      "A maroon raw silk kurta with tone-on-tone resham and sequin work around the notched neckline, on the cuffs and along the hem, with a straight trouser and an organza dupatta bordered in the same embroidery. Cut to your shoulder and length.",
    embroidery: ["Tone-on-tone resham neckline", "Embroidered cuffs and hem border", "Embroidered organza dupatta"],
    pieces: ["Kurta", "Straight raw-silk trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-12-13",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-032",
    slug: "tehreem-olive-velvet-patchwork-set",
    name: "Tehreem Olive Velvet Patchwork Set",
    price: 52500,
    images: shot("olive-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Olive",
    occasion: "Winter wedding",
    description:
      "An olive velvet kurta with a patchwork yoke of ivory and olive panels, each worked in zardozi florals and birds, embroidered cuffs, a velvet trouser and an organza dupatta with a scalloped embroidered edge. The yoke is scaled to your shoulder at the fitting.",
    embroidery: ["Zardozi patchwork yoke", "Embroidered cuffs", "Scallop-edged organza dupatta"],
    pieces: ["Kurta", "Velvet trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-12-13",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-033",
    slug: "mehrunisa-chestnut-rose-velvet-set",
    name: "Mehrunisa Chestnut Rose Velvet Set",
    price: 54500,
    images: shot("chestnut-rose-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Chestnut brown",
    occasion: "Winter wedding",
    description:
      "A chestnut-brown velvet kurta scattered with zardozi roses, with a notched neckline and a sequin edge on the cuffs and hem, a velvet trouser and a velvet shawl bordered in the same sequins. The kurta length and sleeve are cut to you.",
    embroidery: ["Scattered zardozi roses", "Sequin-edged cuffs and hem", "Sequin-bordered velvet shawl"],
    pieces: ["Kurta", "Velvet trouser", "Velvet shawl"],
    isNew: true,
    createdAt: "2026-12-13",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-034",
    slug: "farah-teal-velvet-kameez",
    name: "Farah Teal Velvet Kameez",
    price: 46500,
    images: shot("teal-velvet", 8),
    collection: "winter-edit",
    type: "Long Kameez",
    fabric: "Velvet",
    color: "Teal",
    occasion: "Winter wedding",
    description:
      "A long teal embossed-velvet kameez with lines of pearl and gold work down the front, tassels at the neckline and three pearl bands on each sleeve, worn over a navy flared trouser. The flare and length are drafted to your height.",
    embroidery: ["Pearl and gold front lines", "Tasselled neckline", "Pearl-banded sleeves"],
    pieces: ["Long kameez", "Flared trouser"],
    isNew: true,
    createdAt: "2026-12-12",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-035",
    slug: "rameen-copper-velvet-kameez",
    name: "Rameen Copper Velvet Kameez",
    price: 44500,
    images: shot("copper-velvet", 8),
    collection: "winter-edit",
    type: "Long Kameez",
    fabric: "Velvet",
    color: "Copper",
    occasion: "Winter wedding",
    description:
      "A copper embossed-velvet long kameez scattered with small crystal clusters, with a beaded round neckline and keyhole, wide sleeves and a matching straight trouser. The length is set to you.",
    embroidery: ["Scattered crystal clusters", "Beaded keyhole neckline"],
    pieces: ["Long kameez", "Straight trouser"],
    isNew: true,
    createdAt: "2026-12-12",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-036",
    slug: "hareem-cream-floral-shawl-set",
    name: "Hareem Cream Floral Shawl Set",
    price: 42500,
    images: shot("cream-floral-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Cream",
    occasion: "Winter festive",
    description:
      "A cream floral velvet kurta with pink resham roses on the neckline and cuffs and an olive scalloped edge at the hem, a matching trouser and a mocha velvet shawl with a scalloped embroidered border. Cut to your shoulder and length.",
    embroidery: ["Resham rose neckline and cuffs", "Olive scalloped hem", "Scallop-bordered velvet shawl"],
    pieces: ["Kurta", "Straight trouser", "Velvet shawl"],
    isNew: true,
    createdAt: "2026-12-12",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-037",
    slug: "iqra-mint-mirror-set",
    name: "Iqra Mint Mirror Set",
    price: 32500,
    images: shot("mint-mirror", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Organza",
    color: "Mint",
    occasion: "Eid",
    description:
      "A mint kurta worked in wavy lines of silver sequins and tilla, with mirror work around the notched neckline, a straight trouser and a pink net dupatta edged in lace. Stitched to your length.",
    embroidery: ["Silver sequin and tilla lines", "Mirror-work neckline", "Lace-edged pink net dupatta"],
    pieces: ["Kurta", "Straight trouser", "Net dupatta"],
    isNew: true,
    createdAt: "2026-12-11",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-038",
    slug: "zunaira-olive-aari-set",
    name: "Zunaira Olive Aari Set",
    price: 31500,
    images: shot("olive-aari", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Cotton Silk",
    color: "Olive",
    occasion: "Mehndi and Eid",
    description:
      "An olive cotton-silk kurta with ivory aari embroidery: paisley vines down the front, a worked neckline with pink resham buds and wide embroidered cuffs and hem, with a straight trouser and a dupatta finished in an ivory scallop. Cut to your height so the hem border sits level.",
    embroidery: ["Ivory aari paisley vines", "Worked neckline with resham buds", "Scallop-edged dupatta"],
    pieces: ["Kurta", "Straight trouser", "Dupatta"],
    isNew: true,
    createdAt: "2026-12-11",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-039",
    slug: "minahil-beige-floral-organza-set",
    name: "Minahil Beige Floral Organza Set",
    price: 29500,
    images: shot("beige-floral-organza", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Organza",
    color: "Beige",
    occasion: "Eid",
    description:
      "A beige organza kurta with multicolour resham florals climbing from the hem and across the sleeves, a scalloped front panel edged in red and green and a pearl-button placket, over a straight trouser. The kurta length is set to you.",
    embroidery: ["Multicolour resham florals", "Scalloped contrast-edged panel", "Pearl-button placket"],
    pieces: ["Kurta", "Straight trouser"],
    isNew: true,
    createdAt: "2026-12-10",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-040",
    slug: "anum-coral-applique-set",
    name: "Anum Coral Appliqué Set",
    price: 27500,
    images: shot("coral-applique", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Cotton Silk",
    color: "Coral",
    occasion: "Eid",
    description:
      "A coral cotton-silk kurta with tone-on-tone appliqué lotuses and vines, a scalloped neckline, cuffs and hem, a straight trouser and a dupatta finished in the same scallop. Cut to your shoulder and length.",
    embroidery: ["Tone-on-tone appliqué lotuses", "Scalloped neckline, cuffs and hem", "Scallop-edged dupatta"],
    pieces: ["Kurta", "Straight trouser", "Dupatta"],
    isNew: true,
    createdAt: "2026-12-10",
    badge: "New",
  },
  // The November 2026 additions.
  {
    ...formal,
    stitchingTime: [28, 42],
    id: "zk-020",
    slug: "arzoo-red-zardozi-lehenga",
    name: "Arzoo Red Zardozi Lehenga",
    price: 185000,
    images: shot("red-zardozi-lehenga", 8),
    collection: "luxury-edit",
    type: "Lehenga Set",
    fabric: "Net",
    color: "Red",
    occasion: "Bridal",
    description:
      "A red bridal lehenga worked from waist to hem in gold zardozi, with a hip-length embroidered kurti and a net dupatta finished in a deep scalloped gold border. The kurti and the lehenga length are drafted from your own measurements, with a fitting before the final finish.",
    embroidery: ["All-over gold zardozi lehenga", "Embroidered kurti with worked neckline", "Scalloped gold-bordered net dupatta"],
    pieces: ["Embroidered kurti", "Lehenga", "Net dupatta"],
    isNew: true,
    createdAt: "2026-11-04",
    badge: "New",
  },
  {
    ...formal,
    stitchingTime: [28, 42],
    id: "zk-021",
    slug: "mahnoor-mint-bridal-pishwas",
    name: "Mahnoor Mint Bridal Pishwas",
    price: 165000,
    images: shot("mint-bridal", 8),
    collection: "luxury-edit",
    type: "Pishwas",
    fabric: "Net",
    color: "Mint",
    occasion: "Bridal",
    description:
      "A floor-length mint net pishwas covered in silver zardozi and crystal work, with full embroidered sleeves and a net dupatta carrying a heavy silver border. The bodice and flare are cut to your measurements so the length just clears the floor.",
    embroidery: ["All-over silver zardozi", "Embroidered full sleeves", "Silver-bordered net dupatta"],
    pieces: ["Pishwas", "Inner slip", "Net dupatta"],
    isNew: true,
    createdAt: "2026-11-04",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-022",
    slug: "shehrbano-maroon-velvet-gharara",
    name: "Shehrbano Maroon Velvet Gharara",
    price: 58500,
    images: shot("maroon-velvet-gharara", 8),
    collection: "winter-edit",
    type: "Gharara Set",
    fabric: "Velvet",
    color: "Maroon",
    occasion: "Winter wedding",
    description:
      "A maroon velvet short kurta with pearl and silver embroidery on the keyhole neckline, cuffs and hem, over a flared velvet gharara scattered with small buttis, and a net dupatta with a scalloped pearl border. The kurta and gharara lengths are set to you.",
    embroidery: ["Pearl and silver keyhole neckline", "Embroidered cuffs and hem", "Scalloped pearl-bordered net dupatta"],
    pieces: ["Short kurta", "Gharara", "Net dupatta"],
    isNew: true,
    createdAt: "2026-11-03",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-023",
    slug: "alizeh-cocoa-velvet-set",
    name: "Alizeh Cocoa Velvet Set",
    price: 49500,
    images: shot("cocoa-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Cocoa brown",
    occasion: "Winter wedding",
    description:
      "A cocoa-brown velvet kurta with gold zardozi around the notched neckline, wide embroidered cuffs and a worked hem, with a straight trouser and an organza dupatta bordered in gold florals. Cut to your shoulder and length.",
    embroidery: ["Gold zardozi notched neckline", "Wide embroidered cuffs", "Gold-bordered organza dupatta"],
    pieces: ["Kurta", "Straight trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-11-03",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-024",
    slug: "zainab-wine-velvet-set",
    name: "Zainab Wine Velvet Set",
    price: 52500,
    images: shot("wine-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Wine",
    occasion: "Winter wedding",
    description:
      "A wine velvet kurta with silver zardozi lotus motifs around the notched neckline and at the hem, a velvet trouser with an embroidered cuff and a velvet shawl bordered in the same vine work. The kurta length and sleeve are cut to you.",
    embroidery: ["Silver zardozi lotus neckline", "Embroidered hem and cuffs", "Vine-bordered velvet shawl"],
    pieces: ["Kurta", "Velvet trouser", "Velvet shawl"],
    isNew: true,
    createdAt: "2026-11-02",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-025",
    slug: "gulnaz-plum-velvet-shawl-set",
    name: "Gulnaz Plum Velvet Shawl Set",
    price: 48500,
    images: shot("plum-velvet", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Velvet",
    color: "Plum",
    occasion: "Winter wedding",
    description:
      "A plum burnout-velvet kurta with scalloped cutwork at the cuffs and hem, a straight trouser and a full cutwork velvet shawl. The kurta is cut to your shoulder and length.",
    embroidery: ["Burnout velvet body", "Scalloped cutwork cuffs and hem", "Cutwork velvet shawl"],
    pieces: ["Kurta", "Straight trouser", "Cutwork velvet shawl"],
    isNew: true,
    createdAt: "2026-11-02",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-026",
    slug: "nimra-bottle-green-raw-silk-set",
    name: "Nimra Bottle Green Raw Silk Set",
    price: 29500,
    images: shot("bottle-green", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Bottle green",
    occasion: "Mehndi and Eid",
    description:
      "A bottle-green raw silk kurta with maroon and pink resham florals around the neckline, gold gota lines panelling the skirt, a straight trouser and a sequin-scattered chiffon dupatta. Stitched to your length.",
    embroidery: ["Resham floral neckline", "Gold gota panel lines", "Sequin-scattered chiffon dupatta"],
    pieces: ["Kurta", "Straight trouser", "Chiffon dupatta"],
    isNew: true,
    createdAt: "2026-11-01",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-027",
    slug: "anaya-blush-cutwork-set",
    name: "Anaya Blush Cutwork Set",
    price: 28500,
    images: shot("blush-cutwork", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Cotton Silk",
    color: "Blush pink",
    occasion: "Eid",
    description:
      "A blush pink kurta with cutwork panels and a scalloped lace hem and cuffs, a straight trouser and a chiffon dupatta finished in a deep cutwork border. Cut to your shoulder and length.",
    embroidery: ["Cutwork panels", "Scalloped lace hem and cuffs", "Cutwork-bordered chiffon dupatta"],
    pieces: ["Kurta", "Straight trouser", "Chiffon dupatta"],
    isNew: true,
    createdAt: "2026-11-01",
    badge: "New",
  },
  {
    ...formal,
    id: "zk-001",
    slug: "zariya-blush-raw-silk-set",
    name: "Zariya Blush Raw Silk Set",
    price: 34500,
    images: shot("blush-silver", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Blush pink",
    occasion: "Wedding guest",
    description:
      "A blush raw silk kurta with silver tilla on the neckline, placket and scalloped hem, a straight trouser and a scarlet organza dupatta bordered in the same work. Cut to your shoulder and length so the placket sits exactly where it should.",
    embroidery: ["Silver tilla neckline and placket", "Scalloped embroidered hem", "Embroidered scarlet organza dupatta"],
    pieces: ["Kurta", "Straight raw-silk trouser", "Organza dupatta"],
    createdAt: "2026-06-12",
    badge: "Luxury Edit",
  },
  {
    ...formal,
    id: "zk-002",
    slug: "mehr-rose-gold-jaal-set",
    name: "Mehr Rose Gold Jaal Set",
    price: 32500,
    images: shot("rose-gold-jaal", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Rose gold",
    occasion: "Evening formal",
    description:
      "A rose-gold raw silk kurta covered in a tone-on-tone gold jaal, with an embroidered neckline and sleeve borders over a matching straight trouser. The jaal is matched at the side seams at your fitting.",
    embroidery: ["All-over gold jaal", "Embroidered round neckline", "Gold sleeve borders"],
    pieces: ["Kurta", "Straight raw-silk trouser"],
    createdAt: "2026-05-20",
    badge: "Luxury Edit",
  },
  {
    ...formal,
    id: "zk-003",
    slug: "sahar-emerald-tilla-set",
    name: "Sahar Emerald Tilla Set",
    price: 36500,
    images: shot("emerald-gold", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Emerald",
    occasion: "Mehndi and wedding",
    description:
      "An emerald raw silk kurta with gold tilla lattice work from the neckline to the hem border and a matching straight trouser. The bodice is drafted from your own measurements so the lattice sits flat.",
    embroidery: ["Gold tilla lattice body", "Embroidered neckline", "Gold hem and sleeve borders"],
    pieces: ["Kurta", "Straight raw-silk trouser"],
    createdAt: "2026-07-02",
    badge: customDesign.label,
  },
  {
    ...formal,
    id: "zk-004",
    slug: "laila-plum-jacquard-set",
    name: "Laila Plum Jacquard Set",
    price: 39500,
    compareAtPrice: 44500,
    images: shot("plum-jacquard", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Jacquard",
    color: "Plum",
    occasion: "Wedding guest",
    description:
      "A plum self-jacquard kurta with a gold-embroidered V neckline and a straight trouser, worn with an organza dupatta edged in gold paisleys. The kurta length and sleeve are cut to you.",
    embroidery: ["Gold V neckline", "Paisley-bordered organza dupatta", "Scalloped gold dupatta edge"],
    pieces: ["Jacquard kurta", "Straight trouser", "Organza dupatta"],
    createdAt: "2026-04-15",
    badge: customDesign.label,
  },
  {
    ...formal,
    id: "zk-005",
    slug: "noor-champagne-raw-silk-set",
    name: "Noor Champagne Raw Silk Set",
    price: 29500,
    images: shot("champagne-raw-silk", 8),
    collection: "luxury-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Champagne",
    occasion: "Nikkah and dinners",
    description:
      "A champagne raw silk kurta with a single gold motif at the chest, scattered gold buttis and embroidered sleeves, over a matching straight trouser. Understated and structured, with your measurements doing the tailoring.",
    embroidery: ["Gold chest motif", "Scattered gold buttis", "Embroidered sleeve panels"],
    pieces: ["Kurta", "Straight raw-silk trouser"],
    createdAt: "2026-06-30",
    badge: "Signature Edit",
  },
  {
    ...formal,
    id: "zk-006",
    slug: "mahira-mint-sequin-kurta",
    name: "Mahira Mint Sequin Kurta",
    price: 31000,
    images: shot("mint-sequin", 8),
    collection: "signature",
    type: "Sleeveless Kurta Set",
    fabric: "Organza",
    color: "Mint",
    occasion: "Evening formal",
    description:
      "A sleeveless mint organza kurta over a silk slip, embroidered in vertical lines of sequins with a beaded round neckline and hem, worn with a straight cotton-silk trouser. The armhole and length are set at your fitting.",
    embroidery: ["Vertical sequin lines", "Beaded round neckline", "Beaded hem border"],
    pieces: ["Sleeveless kurta", "Silk slip", "Straight trouser"],
    createdAt: "2026-03-10",
    badge: "Signature Edit",
  },
  {
    ...formal,
    id: "zk-007",
    slug: "rania-peach-gold-kurta",
    name: "Rania Peach Gold Kurta",
    price: 33500,
    images: shot("peach-gold", 8),
    collection: "luxury-edit",
    type: "Sleeveless Kurta Set",
    fabric: "Raw Silk",
    color: "Peach",
    occasion: "Mehndi and wedding",
    description:
      "A sleeveless peach raw silk kurta with a gold-embroidered V bodice and large gold paisley motifs through the skirt, over a matching straight trouser. The bodice is drafted to your bust and waist so the V sits where it should.",
    embroidery: ["Gold V bodice", "Gold paisley skirt motifs", "Gold hem border"],
    pieces: ["Sleeveless kurta", "Straight raw-silk trouser"],
    createdAt: "2026-05-05",
    badge: "Luxury Edit",
  },
  {
    ...festive,
    id: "zk-008",
    slug: "hoor-rust-floral-set",
    name: "Hoor Rust Floral Set",
    price: 24900,
    images: shot("rust-raw-silk", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Rust",
    occasion: "Eid",
    description:
      "A rust raw silk kurta with pink and green resham florals on the placket, sleeves and scalloped hem, with a matching straight trouser. Light enough for an Eid afternoon, stitched to your length.",
    embroidery: ["Resham floral placket", "Embroidered sleeve cuffs", "Scalloped floral hem"],
    pieces: ["Kurta", "Straight trouser"],
    isNew: true,
    createdAt: "2026-09-14",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-009",
    slug: "ayla-black-floral-set",
    name: "Ayla Black Floral Set",
    price: 27500,
    images: shot("black-floral", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Cotton Silk",
    color: "Black",
    occasion: "Winter festive",
    description:
      "A black cotton-silk kurta with multicolour resham florals across the yoke, sleeves and hem, a straight trouser and a black chiffon dupatta with a scalloped embroidered edge. Cut to your height so the hem border sits level.",
    embroidery: ["Multicolour resham yoke", "Embroidered scalloped hem", "Scalloped chiffon dupatta edge"],
    pieces: ["Kurta", "Straight trouser", "Chiffon dupatta"],
    createdAt: "2026-07-20",
    badge: customDesign.label,
  },
  {
    ...festive,
    id: "zk-010",
    slug: "zoya-pink-bow-set",
    name: "Zoya Pink Bow Set",
    price: 26500,
    images: shot("pink-bow", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Cotton Silk",
    color: "Hot pink",
    occasion: "Eid",
    description:
      "A hot-pink cotton-silk kurta with silver bow motifs down the front and a keyhole neckline, worn with a straight trouser and a gold-edged organza dupatta. The kurta length is set to you.",
    embroidery: ["Silver bow motifs", "Embroidered keyhole neckline", "Gold-edged organza dupatta"],
    pieces: ["Kurta", "Straight trouser", "Organza dupatta"],
    isNew: true,
    createdAt: "2026-09-22",
    badge: "New",
  },
  {
    ...festive,
    id: "zk-011",
    slug: "dua-fuchsia-kashmiri-kurta",
    name: "Dua Fuchsia Kashmiri Kurta",
    price: 28500,
    images: shot("fuchsia-kashmiri", 8),
    collection: "winter-edit",
    type: "Kurta Set",
    fabric: "Raw Silk",
    color: "Fuchsia",
    occasion: "Winter festive",
    description:
      "A fuchsia raw silk kurta with cream kashmiri embroidery on the yoke, sleeves and a deep hem panel, worn with an ivory straight trouser. The yoke is scaled to your shoulder at the fitting.",
    embroidery: ["Cream kashmiri yoke", "Embroidered sleeve bands", "Deep embroidered hem panel"],
    pieces: ["Kurta", "Straight trouser"],
    isNew: true,
    createdAt: "2026-09-28",
    badge: "New",
  },
  {
    ...chikan,
    id: "zk-012",
    slug: "sana-sage-chikankari-set",
    name: "Sana Sage Chikankari Set",
    price: 18500,
    images: shot("sage-chikankari", 8),
    collection: "signature",
    type: "Kurta Set",
    fabric: "Chikankari Lawn",
    color: "Sage green",
    occasion: "Everyday luxury",
    description:
      "A sage green chikankari kurta with a white cutwork hem and sleeve borders, a V neckline and a matching straight trouser. The everyday piece, cut to your shoulder and length so it needs no alteration.",
    embroidery: ["All-over chikankari", "White cutwork hem", "Cutwork sleeve borders"],
    pieces: ["Kurta", "Straight trouser"],
    isNew: true,
    createdAt: "2026-10-01",
    badge: "New",
  },
  {
    ...chikan,
    id: "zk-013",
    slug: "nayab-lemon-chikankari-set",
    name: "Nayab Lemon Chikankari Set",
    price: 16900,
    images: shot("lemon-chikankari", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Chikankari Lawn",
    color: "Lemon",
    occasion: "Everyday luxury",
    description:
      "A pale lemon chikankari kurta with a tasselled tie neckline and lace-edged sleeves, over a matching straight trouser. Simple and light, with your measurements doing the tailoring.",
    embroidery: ["All-over chikankari", "Tasselled tie neckline", "Lace sleeve edging"],
    pieces: ["Kurta", "Straight trouser"],
    isNew: true,
    createdAt: "2026-10-03",
    badge: "New",
  },
  {
    ...chikan,
    id: "zk-014",
    slug: "parisa-sky-chikankari-set",
    name: "Parisa Sky Chikankari Set",
    price: 21500,
    images: shot("sky-chikankari", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Chikankari Lawn",
    color: "Sky blue",
    occasion: "Eid",
    description:
      "A sky-blue chikankari kurta with a scalloped hem and square neckline, a straight trouser and a tone-on-tone organza dupatta. Lightly worked, cut to your length.",
    embroidery: ["All-over chikankari", "Scalloped embroidered hem", "Embroidered organza dupatta"],
    pieces: ["Kurta", "Straight trouser", "Organza dupatta"],
    createdAt: "2026-08-05",
    badge: customDesign.label,
  },
  {
    ...chikan,
    id: "zk-015",
    slug: "inaya-cream-cutwork-set",
    name: "Inaya Cream Cutwork Set",
    price: 23500,
    images: shot("cream-cutwork", 8),
    collection: "eid-edit",
    type: "Kurta Set",
    fabric: "Chikankari Lawn",
    color: "Cream",
    occasion: "Eid",
    description:
      "A cream cutwork kurta with pastel pink, blue and green florals, a straight trouser and a pink-to-blue ombré dupatta edged in lace. The cutwork panels are matched at the side seams at your fitting.",
    embroidery: ["All-over cutwork", "Pastel resham florals", "Lace-edged ombré dupatta"],
    pieces: ["Kurta", "Straight trouser", "Ombré dupatta"],
    isNew: true,
    createdAt: "2026-09-30",
    badge: "New",
  },
  {
    ...pret,
    id: "zk-016",
    slug: "eshal-powder-blue-set",
    name: "Eshal Powder Blue Set",
    price: 19500,
    images: shot("powder-blue-block", 8),
    collection: "signature",
    type: "Kurta Set",
    fabric: "Cotton Silk",
    color: "Powder blue",
    occasion: "Everyday luxury",
    description:
      "A powder-blue cotton-silk kurta with ivory block-printed motifs and a tasselled tie neckline, over a matching straight trouser. Cut to your length.",
    embroidery: ["Ivory block-print motifs", "Tasselled tie neckline"],
    pieces: ["Kurta", "Straight trouser"],
    createdAt: "2026-08-18",
    badge: "Signature Edit",
  },
  {
    ...pret,
    id: "zk-017",
    slug: "amal-beige-long-kameez",
    name: "Amal Beige Long Kameez",
    price: 27500,
    images: shot("beige-long-kameez", 8),
    collection: "signature",
    type: "Long Kameez",
    fabric: "Cotton Silk",
    color: "Beige",
    occasion: "Evening and dinners",
    description:
      "A sleeveless floor-length beige kameez with pastel resham florals, an embroidered round neckline and a gold-worked hem, over a matching straight trouser. The waist and length are drafted to you so the hem clears the floor.",
    embroidery: ["Pastel resham florals", "Embroidered round neckline", "Gold-worked hem"],
    pieces: ["Long kameez", "Straight trouser"],
    createdAt: "2026-06-05",
    badge: customDesign.label,
  },
  {
    ...pret,
    id: "zk-018",
    slug: "hania-cream-sleeveless-set",
    name: "Hania Cream Sleeveless Set",
    price: 22500,
    images: shot("cream-sleeveless", 8),
    collection: "luxury-edit",
    type: "Sleeveless Kurta Set",
    fabric: "Raw Silk",
    color: "Cream",
    occasion: "Everyday luxury",
    description:
      "A sleeveless cream raw silk kurta with white thread embroidery down the front and around the hem, over a matching straight trouser. The armhole and length are set at your fitting.",
    embroidery: ["White thread front panel", "Embroidered hem border"],
    pieces: ["Sleeveless kurta", "Straight raw-silk trouser"],
    createdAt: "2026-08-25",
    badge: "Made to Order",
  },
  {
    ...pret,
    id: "zk-019",
    slug: "mina-black-lattice-dress",
    name: "Mina Black Lattice Dress",
    price: 24500,
    images: shot("black-lattice", 8),
    collection: "winter-edit",
    type: "Long Kameez",
    fabric: "Cotton Silk",
    color: "Black",
    occasion: "Evening and dinners",
    description:
      "A sleeveless ankle-length black kameez embroidered in a gold lattice from neckline to hem, with a side slit. Worn alone or over a trouser; the length is set to you.",
    embroidery: ["All-over gold lattice", "Embroidered round neckline"],
    pieces: ["Long kameez"],
    isNew: true,
    createdAt: "2026-10-05",
    badge: "New",
  },
];

/** "14–21 working days" */
export const stitchingLabel = (product: Pick<Product, "stitchingTime">) =>
  `${product.stitchingTime[0]}–${product.stitchingTime[1]} working days`;

/**
 * The custom-size fields, in inches, as finished garment measurements (what the stitched piece
 * should measure, not the body). `group` is which diagram they sit beside; `min`/`max` are sanity
 * bounds for validation, not size limits. Widths are flat, edge to edge, as on the size chart.
 */
export const measurementFields = [
  { group: "top", key: "shirtLength", label: "Front length", hint: "From the shoulder seam straight down to where the hem should fall.", min: 20, max: 64, placeholder: "44" },
  { group: "top", key: "shoulder", label: "Shoulder", hint: "Across the back, seam to seam, from one shoulder point to the other.", min: 11, max: 22, placeholder: "14.5" },
  { group: "top", key: "bust", label: "Bust", hint: "Flat across the fullest part of the bust, side seam to side seam.", min: 14, max: 32, placeholder: "18" },
  { group: "top", key: "waist", label: "Waist", hint: "Flat across the narrowest point of the waist, side seam to side seam.", min: 12, max: 30, placeholder: "17" },
  { group: "top", key: "hips", label: "Hip", hint: "Flat across the fullest part of the hips, side seam to side seam.", min: 14, max: 34, placeholder: "20" },
  { group: "top", key: "bottom", label: "Daman (bottom)", hint: "Flat across the hem of the kameez, from one side to the other.", min: 16, max: 40, placeholder: "24" },
  { group: "top", key: "sleeveLength", label: "Sleeve length", hint: "From the shoulder seam along the outside of the arm to where the sleeve should end.", min: 4, max: 30, placeholder: "22" },
  { group: "top", key: "cuff", label: "Cuff opening", hint: "Flat across the sleeve opening at the wrist.", min: 4, max: 14, placeholder: "9" },
  { group: "top", key: "armhole", label: "Arm hole", hint: "Straight from the shoulder point down to the underarm seam.", min: 6, max: 14, placeholder: "9" },
  { group: "bottom", key: "trouserLength", label: "Trouser length", hint: "Down the side, from the top of the waistband to the hem.", min: 20, max: 50, placeholder: "39" },
  { group: "bottom", key: "frontRise", label: "Front rise", hint: "From the top of the waistband down the front to the crotch seam.", min: 8, max: 18, placeholder: "12.5" },
  { group: "bottom", key: "backRise", label: "Back rise", hint: "From the top of the waistband down the back to the crotch seam.", min: 10, max: 20, placeholder: "15" },
  { group: "bottom", key: "trouserWaist", label: "Waist (relaxed)", hint: "Flat across the waistband with the elastic or drawstring relaxed.", min: 10, max: 30, placeholder: "15" },
  { group: "bottom", key: "trouserHip", label: "Trouser hip", hint: "Flat across the fullest part of the hips, side seam to side seam.", min: 14, max: 34, placeholder: "20" },
  { group: "bottom", key: "thigh", label: "Thigh", hint: "Flat across the leg just below the crotch, inseam to outseam.", min: 8, max: 20, placeholder: "12" },
  { group: "bottom", key: "knee", label: "Knee", hint: "Flat across the leg at the knee.", min: 6, max: 16, placeholder: "9" },
  { group: "bottom", key: "trouserBottom", label: "Bottom opening", hint: "Flat across the hem of one leg.", min: 4, max: 20, placeholder: "7.5" },
] as const;

export type MeasurementGroup = (typeof measurementFields)[number]["group"];

export type MeasurementKey = (typeof measurementFields)[number]["key"];

export const standardSizes = [
  { size: "XS", note: 'Bust 32"' },
  { size: "S", note: 'Bust 34"' },
  { size: "M", note: 'Bust 36"' },
  { size: "L", note: 'Bust 38"' },
  { size: "XL", note: 'Bust 40"' },
  { size: "Custom", note: "Bespoke" },
] as const;

/** Standard atelier block, in inches, in `sizeOrder`. TODO confirm against the house block. */
export const sizeChart = [
  { label: "Bust", values: [32, 34, 36, 38, 40] },
  { label: "Waist", values: [26, 28, 30, 32, 34] },
  { label: "Hips", values: [35, 37, 39, 41, 43] },
  { label: "Shoulder", values: [13.5, 14, 14.5, 15, 15.5] },
  { label: "Shirt length", values: [42, 43, 44, 45, 46] },
  { label: "Trouser length", values: [38, 38, 39, 39, 40] },
];

/**
 * Finished-garment measurements per piece, in inches, in `sizeOrder` (the Baroque-style size chart).
 * TODO confirm against the atelier's graded patterns.
 */
export const garmentCharts = {
  top: [
    { label: "Front length", values: [42, 43, 44, 45, 46] },
    { label: "Shoulder", values: [13.5, 14, 14.5, 15, 15.5] },
    { label: "Bust", values: [16, 17, 18, 19, 20] },
    { label: "Bottom", values: [22, 23, 24, 25, 26] },
    { label: "Sleeve length", values: [21, 21.5, 22, 22.5, 23] },
    { label: "Cuff opening", values: [8.5, 9, 9, 9.5, 10] },
    { label: "Arm hole", values: [8, 8.5, 9, 9.5, 10] },
    { label: "Neck width", values: [6, 6, 6.5, 6.5, 7] },
    { label: "Front drop", values: [2.5, 2.5, 3, 3, 3.5] },
    { label: "Front slit", values: [3, 3, 3, 3.5, 3.5] },
    { label: "Side vent", values: [20, 21, 22, 23, 24] },
  ],
  bottom: [
    { label: "Side length", values: [38, 38, 39, 39, 40] },
    { label: "Front rise", values: [11.5, 12, 12.5, 13, 13.5] },
    { label: "Back rise", values: [14, 14.5, 15, 15.5, 16] },
    { label: "Waist", values: [13, 14, 15, 16, 17] },
    { label: "Hip", values: [18, 19, 20, 21, 22] },
    { label: "Thigh", values: [11, 11.5, 12, 12.5, 13] },
    { label: "Bottom", values: [7, 7, 7.5, 7.5, 8] },
  ],
};

/** Which chart a piece gets: trousers and skirts the bottom block, dupattas and slips none. */
export const chartForPiece = (piece: string) => {
  const name = piece.toLowerCase();
  if (/dupatta|shawl|slip|veil/.test(name)) return undefined;
  return /trouser|churidar|sharara|gharara|lehenga|culotte/.test(name) ? garmentCharts.bottom : garmentCharts.top;
};

/** Which custom-size groups a product's pieces need; a kameez alone skips the trouser diagram. */
export const groupsForPieces = (pieces: string[]): MeasurementGroup[] =>
  pieces.some((p) => chartForPiece(p) === garmentCharts.bottom) ? ["top", "bottom"] : ["top"];

// Fixed locale so server and client render the same string.
export const formatPrice = (price: number) => `PKR ${price.toLocaleString("en-US")}`;

/** Display rate for the United States; Stripe charges at its own rate on the day. TODO confirm. */
export const USD_RATE = 278;

export const formatUsd = (pkr: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    Math.round(pkr / USD_RATE),
  );
