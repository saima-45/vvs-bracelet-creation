const PRODUCTS = [
  {
    "id": 1,
    "code": "#1",
    "name": "Pink & Black Beaded Charm Bracelets (Cat Outline & Bat Charms)",
    "category": "Accessories",
    "price": "₹349",
    "image": "assets/product-01-1.webp",
    "images": [
      "assets/product-01-1.webp"
    ],
    "description": "Set of 2 beaded stretch bracelets with crystal-accented cat outline and silver bat charms."
  },
  {
    "id": 2,
    "code": "#2",
    "name": "Black Beaded Handbag with Gold Chain & Crystal Clasp",
    "category": "Accessories",
    "price": "₹1,999",
    "image": "assets/product-02-1.webp",
    "images": [
      "assets/product-02-1.webp"
    ],
    "description": "Hand-woven crystal beads with gold crossbody chain and hexagonal crystal clasp."
  },
  {
    "id": 3,
    "code": "#3",
    "name": "Gold Initial \"V\" Crystal Pendant Necklace",
    "category": "Jewellery",
    "price": "₹99",
    "image": "assets/product-03-1.webp",
    "images": [
      "assets/product-03-1.webp"
    ],
    "description": "Anti-tarnish gold chain featuring a pavé crystal-studded initial \"V\" pendant."
  },
  {
    "id": 4,
    "code": "#4",
    "name": "Gold Wire-Wrapped Moonstone/Opal Orb & Star Charm Necklace",
    "category": "Jewellery",
    "price": "₹109",
    "image": "assets/product-04-1.webp",
    "images": [
      "assets/product-04-1.webp"
    ],
    "description": "Dainty gold chain with wire-wrapped iridescent orb, star charm, and gold bead drops."
  },
  {
    "id": 5,
    "code": "#5",
    "name": "Silver Hexagonal Crushed-Petal & Gold-Flake Drop Earrings",
    "category": "Jewellery",
    "price": "₹249",
    "image": "assets/product-05-1.webp",
    "images": [
      "assets/product-05-1.webp"
    ],
    "description": "Handcrafted resin earrings with oxidized silver filigree frames and ghungroo drops."
  },
  {
    "id": 6,
    "code": "#6",
    "name": "Silver Round Pressed-Flower & Gold-Flake Dangle Earrings",
    "category": "Jewellery",
    "price": "₹119",
    "image": "assets/product-06-1.webp",
    "images": [
      "assets/product-06-1.webp"
    ],
    "description": "Handcrafted clear resin round dangles with real pressed red petals and gold leaf."
  },
  {
    "id": 7,
    "code": "#7",
    "name": "Silver Round Black-Resin Pressed-Flower & Gold-Flake Dangle Earrings",
    "category": "Jewellery",
    "price": "₹249",
    "image": "assets/product-07-1.webp",
    "images": [
      "assets/product-07-1.webp"
    ],
    "description": "Handcrafted dark resin round dangles with coral petals, gold flakes, and ghungroo border."
  },
  {
    "id": 8,
    "code": "#8",
    "name": "Black, White & Pearl Beaded \"K\" Phone Charm Strap with Bows & Butterfly",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-08-1.webp",
    "images": [
      "assets/product-08-1.webp"
    ],
    "description": "Hand-strung pearl and crystal phone strap with initial \"K\", white bow, and butterfly."
  },
  {
    "id": 9,
    "code": "#9",
    "name": "Black & Crackle-Quartz Beaded Bracelet with Tree-of-Life Charm",
    "category": "Bracelets",
    "price": "₹119",
    "image": "assets/product-09-1.webp",
    "images": [
      "assets/product-09-1.webp"
    ],
    "description": "Stretch bracelet with crackle-quartz beads, rhinestone spacers, and silver Tree-of-Life charm."
  },
  {
    "id": 10,
    "code": "#10",
    "name": "Matte Black Beaded Bracelet with White Howlite Center Bead",
    "category": "Bracelets",
    "price": "₹99",
    "image": "assets/product-10-1.webp",
    "images": [
      "assets/product-10-1.webp"
    ],
    "description": "Minimalist matte black stone stretch bracelet accented with a veined white howlite centerpiece."
  },
  {
    "id": 11,
    "code": "#11",
    "name": "Lavender Gift Box Set with Pearl & Pink Crystal Bracelets and Pink Square Clips",
    "category": "Flowers & Gifts",
    "price": "₹199",
    "image": "assets/product-11-1.webp",
    "images": [
      "assets/product-11-1.webp"
    ],
    "description": "Ribbon-tied lavender gift box containing pearl & crystal bracelets and rhinestone hair clips."
  },
  {
    "id": 12,
    "code": "#12",
    "name": "Green Crochet Clover Phone Charm Strap with Pearls, Silver Bow & Flower Charm",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-12-1.webp",
    "images": [
      "assets/product-12-1.webp"
    ],
    "description": "Handmade green crochet four-leaf clover phone strap with pearl beads and silver charms."
  },
  {
    "id": 13,
    "code": "#13",
    "name": "Black & White Howlite Beaded Bracelet with \"VIDHI\" Letter Beads & Tassel Chain",
    "category": "Bracelets",
    "price": "₹149",
    "image": "assets/product-13-1.webp",
    "images": [
      "assets/product-13-1.webp"
    ],
    "description": "Adjustable marble-bead bracelet customized with \"VIDHI\" letter beads and silver extension chain."
  },
  {
    "id": 14,
    "code": "#14",
    "name": "Pink Crackle-Bead Loop & Crystal Bow Bag/Phone Charm",
    "category": "Keychains & Charms",
    "price": "₹149",
    "image": "assets/product-14-1.webp",
    "images": [
      "assets/product-14-1.webp"
    ],
    "description": "Sparkling pink crackle-bead ring charm topped with a faceted crystal bow and gunmetal clasp."
  },
  {
    "id": 15,
    "code": "#15",
    "name": "White Heart & Pink Crystal Hoop Earrings with Pearl Accents",
    "category": "Jewellery",
    "price": "₹79",
    "image": "assets/product-15-1.webp",
    "images": [
      "assets/product-15-1.webp"
    ],
    "description": "White heart studs suspending circular hoops of alternating freshwater pearls and pink crystals."
  },
  {
    "id": 16,
    "code": "#16",
    "name": "Silver Swan Pendant Necklace with Iridescent Pink Teardrop Stone",
    "category": "Jewellery",
    "price": "₹99",
    "image": "assets/product-16-1.webp",
    "images": [
      "assets/product-16-1.webp"
    ],
    "description": "Anti-tarnish silver chain with crystal-lined swan pendant and iridescent pink teardrop center."
  },
  {
    "id": 17,
    "code": "#17",
    "name": "Blue Crackle-Quartz Beaded Bracelet with \"SIMRAH\" Letter Beads",
    "category": "Bracelets",
    "price": "₹129",
    "image": "assets/product-17-1.webp",
    "images": [
      "assets/product-17-1.webp"
    ],
    "description": "Adjustable blue crackle-quartz and gold spacer bracelet personalized with \"SIMRAH\" beads."
  },
  {
    "id": 18,
    "code": "#18",
    "name": "Multi-Strand Pearl Kundan Bridal Necklace Set with Earrings & Haathphool",
    "category": "Jewellery",
    "price": "₹1,799",
    "image": "assets/product-18-1.webp",
    "images": [
      "assets/product-18-1.webp",
      "assets/product-18-2.webp"
    ],
    "description": "Five-strand pearl rani haar with pastel mint & blush kundan centerpiece, earrings, and hand harness."
  },
  {
    "id": 19,
    "code": "#19",
    "name": "White Pearl & Pink Crystal Beaded Bracelet with Pearl Heart & Crystal Drop",
    "category": "Bracelets",
    "price": "₹119",
    "image": "assets/product-19-1.webp",
    "images": [
      "assets/product-19-1.webp"
    ],
    "description": "Baroque pearl and faceted blush crystal stretch bracelet with pearl heart and dangling crystal."
  },
  {
    "id": 20,
    "code": "#20",
    "name": "Black, White & Crackle-Bead \"P\" Keychain Strap with White Bow & Dolphin Charm",
    "category": "Keychains & Charms",
    "price": "₹159",
    "image": "assets/product-20-1.webp",
    "images": [
      "assets/product-20-1.webp"
    ],
    "description": "Beaded wrist keychain strap featuring initial \"P\", white ribbon bow, and silver dolphin charm."
  },
  {
    "id": 21,
    "code": "#21",
    "name": "Cream Crochet Star Phone Charm Strap with Silver Bow, Pearl & Star Beads",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-21-1.webp",
    "images": [
      "assets/product-21-1.webp"
    ],
    "description": "Handmade soft cream crochet star phone charm with pearl bow and celestial star accents."
  },
  {
    "id": 22,
    "code": "#22",
    "name": "Pink Beaded Mini Handbag Keychain with Rose-Gold Triangle Charm",
    "category": "Keychains & Charms",
    "price": "₹149",
    "image": "assets/product-22-1.webp",
    "images": [
      "assets/product-22-1.webp"
    ],
    "description": "Miniature hand-woven pink crystal purse keychain accented with a rose-gold triangle charm."
  },
  {
    "id": 23,
    "code": "#23",
    "name": "Gold Crystal Heart Pendant Necklace with Blush Butterfly Centerpiece",
    "category": "Jewellery",
    "price": "₹79",
    "image": "assets/product-23-1.webp",
    "images": [
      "assets/product-23-1.webp"
    ],
    "description": "Dainty gold chain featuring a crystal-pavé open heart frame with a translucent blush butterfly."
  },
  {
    "id": 24,
    "code": "#24",
    "name": "Pink Crackle & Clear Crystal Beaded Bracelet with Blush Butterfly & Crystal Drop",
    "category": "Bracelets",
    "price": "₹79",
    "image": "assets/product-24-1.webp",
    "images": [
      "assets/product-24-1.webp"
    ],
    "description": "Stretch bracelet of pink crackle and faceted clear beads with a matte blush butterfly charm."
  },
  {
    "id": 25,
    "code": "#25",
    "name": "Pink & Blue Cat's-Eye Crystal Beaded Planet Charm Bracelets",
    "category": "Bracelets",
    "price": "₹199",
    "image": "assets/product-25-1.webp",
    "images": [
      "assets/product-25-1.webp"
    ],
    "description": "Premium cat's-eye bead bracelets with clear faceted crystals and enamel Saturn planet charms."
  },
  {
    "id": 26,
    "code": "#26",
    "name": "Blush Rose-Quartz Beaded Bracelet with \"CHITRA\" Letter Beads",
    "category": "Bracelets",
    "price": "₹109",
    "image": "assets/product-26-1.webp",
    "images": [
      "assets/product-26-1.webp"
    ],
    "description": "Adjustable soft pink beaded bracelet personalized with \"CHITRA\" letter cubes and gold chain."
  },
  {
    "id": 27,
    "code": "#27",
    "name": "Matte & Faceted Black Beaded Bracelet with Silver Leaf Charm & Bead Drop",
    "category": "Bracelets",
    "price": "₹129",
    "image": "assets/product-27-1.webp",
    "images": [
      "assets/product-27-1.webp"
    ],
    "description": "Alternating matte and faceted black beads with a silver botanical leaf charm and bead drop."
  },
  {
    "id": 28,
    "code": "#28",
    "name": "Orange Pipe-Cleaner Flower Bouquet in Marble Wrap with Gold Butterfly",
    "category": "Flowers & Gifts",
    "price": "₹299",
    "image": "assets/product-28-1.webp",
    "images": [
      "assets/product-28-1.webp",
      "assets/product-28-2.webp"
    ],
    "description": "Handcrafted plush orange chenille stem flower wrapped in gold-veined marble paper with butterfly."
  },
  {
    "id": 29,
    "code": "#29",
    "name": "Pressed-Flower & Gold-Lettered \"BFF KM\" Heart Resin Keychain with Charms",
    "category": "Keychains & Charms",
    "price": "₹179",
    "image": "assets/product-29-1.webp",
    "images": [
      "assets/product-29-1.webp"
    ],
    "description": "Custom pressed-flower heart resin keychain with gold \"BFF KM\" lettering, butterfly, and bow."
  },
  {
    "id": 30,
    "code": "#30",
    "name": "White Floral & Gold-Fleck Bead Wire-Zigzag Choker Necklace",
    "category": "Jewellery",
    "price": "₹139",
    "image": "assets/product-30-1.webp",
    "images": [
      "assets/product-30-1.webp"
    ],
    "description": "Hand-wired zigzag choker featuring milky white beads infused with tiny yellow florals and gold."
  },
  {
    "id": 31,
    "code": "#31",
    "name": "White & Gold-Fleck Bead Bracelet with \"CHARMI\" Letter Beads & Unicorn Charm",
    "category": "Bracelets",
    "price": "₹139",
    "image": "assets/product-31-1.webp",
    "images": [
      "assets/product-31-1.webp"
    ],
    "description": "Premium marbled white and champagne crystal bead bracelet with \"CHARMI\" letters and unicorn charm."
  },
  {
    "id": 32,
    "code": "#32",
    "name": "Blush Pink Pipe-Cleaner Rose Bouquet in Marble Wrap with White Ribbon",
    "category": "Flowers & Gifts",
    "price": "₹399",
    "image": "assets/product-32-1.webp",
    "images": [
      "assets/product-32-1.webp",
      "assets/product-32-2.webp"
    ],
    "description": "Handcrafted layered blush pink chenille rose bouquet wrapped in gold-marble paper with satin bow."
  },
  {
    "id": 33,
    "code": "#33",
    "name": "Matte Black & White Beaded Adjustable Macramé Bracelet",
    "category": "Bracelets",
    "price": "₹149",
    "image": "assets/product-33-1.webp",
    "images": [
      "assets/product-33-1.webp"
    ],
    "description": "Men's / boys' matte black and white stone bead bracelet with braided black macramé sliding closure."
  },
  {
    "id": 34,
    "code": "#34",
    "name": "Matching Split-Heart Pressed-Flower Resin Couple Keychains with Blue Wave & Star",
    "category": "Keychains & Charms",
    "price": "₹319",
    "image": "assets/product-34-1.webp",
    "images": [
      "assets/product-34-1.webp"
    ],
    "description": "Set of 2 interlocking cut-out heart resin keychains with yellow petals, blue ocean wave, and stars."
  },
  {
    "id": 35,
    "code": "#35",
    "name": "Polaroid Photo Gift Box with Red Pipe-Cleaner Rose & Assorted Accessories",
    "category": "Flowers & Gifts",
    "price": "₹1,249",
    "image": "assets/product-35-1.webp",
    "images": [
      "assets/product-35-1.webp"
    ],
    "description": "Custom photo-collage keepsake box with red chenille rose, jewelry pieces, satin scrunchie, and bangles."
  },
  {
    "id": 36,
    "code": "#36",
    "name": "Black, White & Crackle-Bead Initial Keychain Straps (\"K\", \"J\", \"V\", \"S\")",
    "category": "Keychains & Charms",
    "price": "₹59 each",
    "image": "assets/product-36-1.webp",
    "images": [
      "assets/product-36-1.webp"
    ],
    "description": "Beaded wrist keychain straps with bow, butterfly, and custom initial bead (₹59 per keychain)."
  },
  {
    "id": 37,
    "code": "#37",
    "name": "Pearl & Blush Beaded Bow Hairpin with Heart Accents & Twin Bobby Pins",
    "category": "Accessories",
    "price": "₹199",
    "image": "assets/product-37-1.webp",
    "images": [
      "assets/product-37-1.webp"
    ],
    "description": "Hand-beaded ivory pearl and blush seed-bead bow hairpin with crystal heart tails and double pins."
  },
  {
    "id": 38,
    "code": "#38",
    "name": "White Pearl, Crystal & Bow Phone Charm Strap with Butterfly & Bow Charms",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-38-1.webp",
    "images": [
      "assets/product-38-1.webp"
    ],
    "description": "Lustrous pearl and clear crystal phone strap with translucent bow, butterfly, and silver ribbon charm."
  },
  {
    "id": 39,
    "code": "#39",
    "name": "White Beaded Bracelet with Gold-Rimmed Blue Evil Eye Center Bead",
    "category": "Bracelets",
    "price": "₹99",
    "image": "assets/product-39-1.webp",
    "images": [
      "assets/product-39-1.webp"
    ],
    "description": "Smooth milky white stone stretch bracelet centered with a gold-bezel blue Nazar evil eye bead."
  },
  {
    "id": 40,
    "code": "#40",
    "name": "Lilac & Pink Crackle-Bead Magnetic Heart Couple Bracelets with Butterfly Charms",
    "category": "Accessories",
    "price": "₹299 (set) / ₹149 (one)",
    "image": "assets/product-40-1.webp",
    "images": [
      "assets/product-40-1.webp"
    ],
    "description": "Best-friends / couple magnetic heart set with gold chains and crystal-studded butterfly charms (₹149 each)."
  },
  {
    "id": 41,
    "code": "#41",
    "name": "Matte White & Matte Black Beaded Magnetic Heart Couple Bracelets",
    "category": "Bracelets",
    "price": "₹199",
    "image": "assets/product-41-1.webp",
    "images": [
      "assets/product-41-1.webp"
    ],
    "description": "Classic yin-yang matte white and black beaded couple bracelets with interlocking magnetic heart."
  },
  {
    "id": 42,
    "code": "#42",
    "name": "Pressed-Flower Resin \"BFF MK\" & \"BFF KM\" Heart Couple Keychains with Charms",
    "category": "Keychains & Charms",
    "price": "₹349",
    "image": "assets/product-42-1.webp",
    "images": [
      "assets/product-42-1.webp"
    ],
    "description": "Pair of custom pressed-flower heart resin keychains with gold lettering and dangling butterfly/bow charms."
  },
  {
    "id": 43,
    "code": "#43",
    "name": "Geode-Style Crimson & Pearlescent Pressed-Flower Resin Heart Couple Keychains",
    "category": "Keychains & Charms",
    "price": "₹599",
    "image": "assets/product-43-1.webp",
    "images": [
      "assets/product-43-1.webp"
    ],
    "description": "Set of 2 gold-rimmed geode resin heart keychains with crimson rose petals and baby's breath."
  },
  {
    "id": 44,
    "code": "#44",
    "name": "Silver-Toned Kundan & Pearl Maang Tikka with Champagne Teardrop Stone",
    "category": "Jewellery",
    "price": "₹199",
    "image": "assets/product-44-1.webp",
    "images": [
      "assets/product-44-1.webp"
    ],
    "description": "Traditional faceted champagne kundan maang tikka framed with crystals and a delicate pearl chain."
  },
  {
    "id": 45,
    "code": "#45",
    "name": "Champagne Crystal & Black Beaded Bow Phone Strap Charm",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-45-1.webp",
    "images": [
      "assets/product-45-1.webp"
    ],
    "description": "Faceted champagne crystal rondelle wrist strap accented with a delicate black beaded bow and drops."
  },
  {
    "id": 46,
    "code": "#46",
    "name": "Pressed-Flower Resin Heart Necklace & Round Link Bracelet Set",
    "category": "Jewellery",
    "price": "₹329 (set) / ₹149 & ₹199",
    "image": "assets/product-46-1.webp",
    "images": [
      "assets/product-46-1.webp"
    ],
    "description": "Silver chain heart pendant necklace & 6-link round bracelet set (₹149 necklace / ₹199 bracelet)."
  },
  {
    "id": 47,
    "code": "#47",
    "name": "Handmade Purple & Yellow Pipe-Cleaner Daisy Keychain",
    "category": "Keychains & Charms",
    "price": "₹79",
    "image": "assets/product-47-1.webp",
    "images": [
      "assets/product-47-1.webp"
    ],
    "description": "Plush purple looped-petal daisy flower keychain with bright yellow center and gold keyring."
  },
  {
    "id": 48,
    "code": "#48",
    "name": "Curated Gift Box & Wrapped Orange Pipe-Cleaner Flower Bouquet",
    "category": "Flowers & Gifts",
    "price": "₹699",
    "image": "assets/product-48-1.webp",
    "images": [
      "assets/product-48-1.webp"
    ],
    "description": "Personalized message gift box with pearl jhumkas, charm bracelet, chocolates, and wrapped flower."
  },
  {
    "id": 49,
    "code": "#49",
    "name": "Rectangular Pressed-Flower Resin Keychain (\"Vandan\")",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-49-1.webp",
    "images": [
      "assets/product-49-1.webp"
    ],
    "description": "Crystal-clear rectangular resin keychain preserving a golden dried bloom with custom blue lettering."
  },
  {
    "id": 50,
    "code": "#50",
    "name": "Royal Blue Hexagonal Kundan & Pearl Choker Necklace",
    "category": "Jewellery",
    "price": "₹349",
    "image": "assets/product-50-1.webp",
    "images": [
      "assets/product-50-1.webp"
    ],
    "description": "Six hexagonal royal blue enamel kundan panels with double-strand pearls and sapphire bead drops."
  },
  {
    "id": 51,
    "code": "#51",
    "name": "Pearl & Crackle-Bead Couple Bracelets (Red & Blue) with Crystal Cat Charms",
    "category": "Bracelets",
    "price": "₹249 (set) / ₹119 (one)",
    "image": "assets/product-51-1.webp",
    "images": [
      "assets/product-51-1.webp"
    ],
    "description": "Best-friends / sisters pearl & crackle-bead bracelets with crystal cat charms (₹119 each)."
  },
  {
    "id": 52,
    "code": "#52",
    "name": "Silver Chain Necklace with Shimmering Pearlescent Oval Resin Pendant",
    "category": "Jewellery",
    "price": "₹169",
    "image": "assets/product-52-1.webp",
    "images": [
      "assets/product-52-1.webp"
    ],
    "description": "Silver link chain with a glittery pearlescent oval resin pendant encasing pressed crimson petals."
  },
  {
    "id": 53,
    "code": "#53",
    "name": "Black Luxury Gift Box with Framed Car Art, Hoodie, Blue Bouquet & Chocolates",
    "category": "Flowers & Gifts",
    "price": "₹1,599",
    "image": "assets/product-53-1.webp",
    "images": [
      "assets/product-53-1.webp"
    ],
    "description": "Magnetic black gift hamper with framed car artwork, hoodie, blue flower bouquet, chocolates & accessories."
  },
  {
    "id": 54,
    "code": "#54",
    "name": "Blush Velvet Gift Box with Blue Penguin Plush, Pipe-Cleaner Bouquet & Outfit",
    "category": "Flowers & Gifts",
    "price": "₹1,199",
    "image": "assets/product-54-1.webp",
    "images": [
      "assets/product-54-1.webp"
    ],
    "description": "Velvet keepsake box featuring a plush blue penguin, handcrafted pipe-cleaner bouquet, and outfit."
  },
  {
    "id": 55,
    "code": "#55",
    "name": "Gold-Flake & Crimson Pressed-Flower Resin Heart Necklace, Earrings & Ring Set",
    "category": "Jewellery",
    "price": "₹299",
    "image": "assets/product-55-1.webp",
    "images": [
      "assets/product-55-1.webp"
    ],
    "description": "3-piece matching resin jewelry set with gold-chain heart pendant, double-heart earrings, and ring."
  },
  {
    "id": 56,
    "code": "#56",
    "name": "Pearl & Blush Crystal Heart Jewelry Gift Set (Choker, Bracelet, Earrings & Necklace)",
    "category": "Jewellery",
    "price": "₹399",
    "image": "assets/product-56-1.webp",
    "images": [
      "assets/product-56-1.webp"
    ],
    "description": "4-piece coordinated pearl & blush crystal set including choker, bracelet, hoop earrings, and chain necklace."
  },
  {
    "id": 57,
    "code": "#57",
    "name": "Blue Crystal, Pearl & Evil-Eye Phone Charm Strap with Blue Bow & Butterfly",
    "category": "Keychains & Charms",
    "price": "₹199",
    "image": "assets/product-57-1.webp",
    "images": [
      "assets/product-57-1.webp"
    ],
    "description": "Hand-strung sapphire crystal and pearl phone strap with translucent blue bow, butterfly & evil-eye bead."
  },
  {
    "id": 58,
    "code": "#58",
    "name": "Handmade Orange Pipe-Cleaner Sunflower Fridge Magnet",
    "category": "Flowers & Gifts",
    "price": "₹149",
    "image": "assets/product-58-1.webp",
    "images": [
      "assets/product-58-1.webp"
    ],
    "description": "3D plush orange chenille stem sunflower magnet with dark brown textured center."
  },
  {
    "id": 59,
    "code": "#59",
    "name": "Handmade Turquoise & Black Pipe-Cleaner Butterfly Fridge Magnet",
    "category": "Flowers & Gifts",
    "price": "₹149",
    "image": "assets/product-59-1.webp",
    "images": [
      "assets/product-59-1.webp"
    ],
    "description": "3D handcrafted turquoise and black chenille stem butterfly fridge magnet."
  },
  {
    "id": 60,
    "code": "#60",
    "name": "Blush Pink Cat's-Eye & Iridescent Aura-Bead Bracelet with Crystal Flower Charm",
    "category": "Bracelets",
    "price": "₹129",
    "image": "assets/product-60-1.webp",
    "images": [
      "assets/product-60-1.webp"
    ],
    "description": "Luminous blush pink cat's-eye beads paired with iridescent aura-quartz accents and a sparkling crystal flower charm."
  }
];
