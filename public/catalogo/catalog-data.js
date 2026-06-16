/* ALZA — sample catalog data
   Prices in Colombian pesos (COP). Placeholder imagery is described, not drawn. */
(function () {
  // Curated muted tones for product placeholders (warm/cool neutrals, low saturation)
  const TONES = [
    ["#E7E1D6", "#CFC7B8"], // warm sand
    ["#DCDAD4", "#C2BFB6"], // greige
    ["#D9DCDD", "#BEC4C6"], // cool ash
    ["#E3DDD3", "#C8BFAE"], // oat
    ["#D6D8D6", "#B9BDB9"], // pale sage-grey
    ["#E5DCD2", "#CDBFAE"], // clay
    ["#1A1917", "#2A2825"], // noir (dark)
    ["#D2D0CB", "#B4B1A9"], // stone
  ];

  const categories = [
    { id: "calzado",    label: "Calzado",        kicker: "Tenis & sneakers",         sizeType: "shoe"    },
    { id: "deportiva",  label: "Deportiva",      kicker: "Training & running",       sizeType: "apparel" },
    { id: "camisas",    label: "Camisas & tees", kicker: "Algodón premium",          sizeType: "apparel" },
    { id: "pantalones", label: "Pantalones",     kicker: "Jeans & sastre",           sizeType: "waist"   },
    { id: "interior",   label: "Interior",       kicker: "Esenciales",               sizeType: "apparel" },
    { id: "accesorios", label: "Accesorios",     kicker: "Gorras, bolsos & más",     sizeType: "one"     },
    { id: "novedades",  label: "Novedades",      kicker: "Lo nuevo de la temporada", sizeType: null, virtual: "new" },
    { id: "ofertas",    label: "Ofertas",        kicker: "Precios por tiempo limitado", sizeType: null, virtual: "sale" },
  ];

  const SIZES = {
    shoe:    ["38", "39", "40", "41", "42", "43", "44"],
    apparel: ["XS", "S", "M", "L", "XL", "XXL"],
    waist:   ["28", "30", "32", "34", "36", "38"],
    one:     ["Única"],
  };

  // color swatch palettes (sober + occasional accent)
  const C = {
    noir: "#16150F", crudo: "#E8E1D3", arena: "#C9B79A", grafito: "#4A4A48",
    indigo: "#2C3A4B", oliva: "#5C5B43", vino: "#5A2A2E", hueso: "#F2EDE3",
    rojo: "#FF4D2E", cielo: "#9FB2C2", cafe: "#6B5340", verde: "#33523F",
  };

  // Image sources - cycling through the uploaded images
  const IMG_SHOES = [
    "uploads/pasted-1781513046233-0.png",
    "uploads/pasted-1781513053004-0.png",
    "uploads/pasted-1781513061082-0.png",
    "uploads/pasted-1781513314042-0.png",
    "uploads/pasted-1781513319005-0.png",
    "uploads/pasted-1781513325869-0.png",
    "uploads/pasted-1781513329767-0.png",
    "uploads/pasted-1781513333726-0.png",
  ];

  const IMG_APPAREL = [
    "uploads/pasted-1781513006245-0.png",
    "uploads/pasted-1781513011054-0.png",
    "uploads/pasted-1781513017474-0.png",
    "uploads/pasted-1781513098059-0.png",
    "uploads/pasted-1781513102252-0.png",
    "uploads/pasted-1781513107365-0.png",
    "uploads/pasted-1781513112627-0.png",
    "uploads/pasted-1781513117145-0.png",
    "uploads/pasted-1781513136923-0.png",
    "uploads/pasted-1781513337709-0.png",
    "uploads/pasted-1781513350792-0.png",
    "uploads/pasted-1781513354190-0.png",
  ];

  const IMG_PANTS = [
    "uploads/pasted-1781513098059-0.png",
    "uploads/pasted-1781513363330-0.png",
    "uploads/pasted-1781513102252-0.png",
    "uploads/pasted-1781513107365-0.png",
  ];

  // raw definitions: [name, tag, price, oldPrice|0, colors[], toneIndex, imgIdx]
  const defs = {
    calzado: [
      ["Vortex Runner Pro", "Running", 429900, 0, [C.noir, C.cielo, C.rojo], 6, 0],
      ["Aero Glide 2", "Lifestyle", 329900, 0, [C.hueso, C.grafito], 3, 1],
      ["Cumbre Trail GTX", "Trail", 389900, 0, [C.oliva, C.noir], 4, 2],
      ["Senda Canvas", "Casual", 219900, 179900, [C.crudo, C.noir], 0, 3],
      ["Rauda Speed", "Running", 359900, 0, [C.rojo, C.noir], 6, 4],
      ["Nimbo Court", "Court", 289900, 0, [C.hueso, C.indigo], 2, 5],
      ["Volcán Hi", "Hi-top", 309900, 0, [C.noir, C.arena], 6, 6],
      ["Brío Knit", "Lifestyle", 259900, 209900, [C.grafito, C.cielo], 5, 7],
      ["Litoral Slip-on", "Casual", 189900, 0, [C.crudo, C.arena], 0, 0],
      ["Eclipse Low", "Lifestyle", 279900, 0, [C.noir, C.hueso], 6, 1],
      ["Ágora Retro", "Heritage", 299900, 0, [C.hueso, C.vino], 1, 2],
      ["Páramo Boot", "Outdoor", 419900, 0, [C.cafe, C.noir], 4, 3],
    ],
    deportiva: [
      ["Camiseta Dry Vértice", "Training", 89900, 0, [C.noir, C.cielo, C.hueso], 4, 0],
      ["Short Veloz 5\"", "Running", 79900, 59900, [C.noir, C.oliva], 3, 1],
      ["Leggings Apex", "Training", 139900, 0, [C.noir, C.grafito], 6, 2],
      ["Cortavientos Ráfaga", "Outerwear", 199900, 0, [C.rojo, C.noir], 6, 3],
      ["Buzo Técnico Cumbre", "Mid-layer", 169900, 0, [C.grafito, C.crudo], 5, 4],
      ["Top Aura", "Training", 99900, 0, [C.hueso, C.noir], 1, 5],
      ["Sudadera Maratón", "Esencial", 149900, 119900, [C.crudo, C.indigo], 0, 6],
      ["Pantaloneta Hídrica", "Swim", 89900, 0, [C.indigo, C.noir], 2, 7],
      ["Conjunto Pulse", "Training", 219900, 0, [C.noir, C.grafito], 6, 8],
      ["Tank Esfuerzo", "Training", 69900, 0, [C.hueso, C.cielo], 2, 9],
      ["Medias Compresión", "Recovery", 59900, 0, [C.noir, C.crudo], 4, 10],
      ["Chaqueta Térmica Flux", "Outerwear", 239900, 199900, [C.oliva, C.noir], 4, 11],
    ],
    camisas: [
      ["Camiseta Esencial Pima", "Algodón", 69900, 0, [C.crudo, C.noir, C.cielo], 0, 0],
      ["Camisa Oxford Lino", "Lino", 159900, 0, [C.hueso, C.indigo], 1, 1],
      ["Polo Piqué Clásico", "Polo", 119900, 0, [C.noir, C.hueso, C.vino], 5, 2],
      ["Camiseta Box Fit", "Algodón", 79900, 0, [C.crudo, C.grafito], 0, 3],
      ["Camisa Manga Larga Grafito", "Camisa", 139900, 109900, [C.grafito, C.crudo], 5, 4],
      ["Henley Costilla", "Algodón", 89900, 0, [C.arena, C.noir], 3, 5],
      ["Camiseta Gráfica Atelier", "Estampada", 84900, 0, [C.noir, C.hueso], 6, 6],
      ["Overshirt Sarga", "Camisa", 169900, 0, [C.oliva, C.arena], 4, 7],
      ["Polo Ribete", "Polo", 109900, 0, [C.indigo, C.hueso], 2, 8],
      ["Camiseta Cuello V", "Algodón", 64900, 49900, [C.hueso, C.noir], 1, 9],
      ["Camisa Popelín", "Camisa", 149900, 0, [C.hueso, C.cielo], 2, 10],
      ["Camiseta Oversize Crudo", "Algodón", 89900, 0, [C.crudo, C.grafito], 0, 11],
    ],
    pantalones: [
      ["Jean Slim Índigo", "Denim", 169900, 0, [C.indigo, C.noir], 2, 0],
      ["Chino Sarga Arena", "Chino", 139900, 0, [C.arena, C.crudo, C.oliva], 3, 1],
      ["Jean Recto Crudo", "Denim", 159900, 129900, [C.crudo, C.indigo], 0, 2],
      ["Jogger Estructurado", "Jogger", 129900, 0, [C.noir, C.grafito], 6, 3],
      ["Pantalón Plisado Sastre", "Sastre", 189900, 0, [C.grafito, C.noir], 5, 0],
      ["Jean Carrot", "Denim", 179900, 0, [C.indigo, C.noir], 2, 1],
      ["Cargo Utility", "Cargo", 169900, 0, [C.oliva, C.arena], 4, 2],
      ["Pantalón Lino Verano", "Lino", 149900, 0, [C.hueso, C.arena], 1, 3],
      ["Jean Negro Coal", "Denim", 169900, 139900, [C.noir, C.grafito], 6, 0],
      ["Chino Cónico", "Chino", 134900, 0, [C.arena, C.noir], 3, 1],
      ["Bermuda Sarga", "Short", 99900, 0, [C.crudo, C.oliva], 0, 2],
      ["Jean Wide Leg", "Denim", 189900, 0, [C.indigo, C.crudo], 2, 3],
    ],
    interior: [
      ["Bóxer Pima (3-pack)", "Algodón", 79900, 0, [C.noir, C.grafito, C.crudo], 5, 0],
      ["Bóxer Microfibra Active", "Active", 49900, 0, [C.noir, C.indigo], 6, 1],
      ["Camiseta Interior Térmica", "Térmica", 59900, 0, [C.crudo, C.noir], 0, 2],
      ["Brief Clásico (2-pack)", "Esencial", 54900, 0, [C.noir, C.hueso], 4, 3],
      ["Bóxer Trunk Modal", "Modal", 44900, 34900, [C.grafito, C.indigo], 5, 0],
      ["Medias Invisibles (3-pack)", "Esencial", 39900, 0, [C.noir, C.crudo], 1, 1],
      ["Camiseta Sin Mangas", "Algodón", 49900, 0, [C.hueso, C.noir], 2, 2],
      ["Bóxer Seamless Deportivo", "Active", 54900, 0, [C.noir, C.grafito], 6, 3],
      ["Pack Esenciales Interior", "Pack", 89900, 69900, [C.noir, C.crudo], 3, 0],
      ["Bóxer Estampado", "Algodón", 42900, 0, [C.indigo, C.vino], 2, 1],
    ],
    accesorios: [
      ["Gorra Estructurada Logo", "Headwear", 79900, 0, [C.noir, C.crudo, C.rojo], 6, 0],
      ["Bolso Tote Lona", "Bolso", 99900, 0, [C.crudo, C.noir], 0, 1],
      ["Morral Urbano 20L", "Bolso", 159900, 129900, [C.noir, C.grafito], 6, 2],
      ["Medias Acanaladas (2-pack)", "Calcetería", 34900, 0, [C.crudo, C.noir], 1, 3],
      ["Gorra Trucker Malla", "Headwear", 69900, 0, [C.hueso, C.indigo], 2, 4],
      ["Riñonera Técnica", "Bolso", 89900, 0, [C.noir, C.oliva], 4, 5],
      ["Bufanda Lana Merino", "Invierno", 119900, 0, [C.arena, C.grafito], 3, 6],
      ["Cinturón Cuero Grano", "Cuero", 109900, 0, [C.cafe, C.noir], 4, 7],
      ["Beanie Costilla", "Headwear", 49900, 0, [C.noir, C.vino], 5, 8],
      ["Bolso Crossbody", "Bolso", 129900, 0, [C.noir, C.crudo], 6, 9],
      ["Guantes Touch", "Invierno", 44900, 34900, [C.grafito, C.noir], 5, 10],
      ["Gorra 6 Paneles", "Headwear", 64900, 0, [C.crudo, C.oliva], 0, 11],
    ],
  };

  const COLOR_NAMES = {
    [C.noir]: "Noir", [C.crudo]: "Crudo", [C.arena]: "Arena", [C.grafito]: "Grafito",
    [C.indigo]: "Índigo", [C.oliva]: "Oliva", [C.vino]: "Vino", [C.hueso]: "Hueso",
    [C.rojo]: "Rojo", [C.cielo]: "Cielo", [C.cafe]: "Café", [C.verde]: "Verde",
  };

  const products = [];
  let n = 0;
  Object.keys(defs).forEach((cat) => {
    defs[cat].forEach((d, i) => {
      n += 1;
      const [name, tag, price, oldPrice, colors, tone, imgIdx] = d;
      // "new" = first 4 of each real category get the new flag spread out
      const isNew = i < 4 && (i + n) % 2 === 0 ? true : i === 0;
      
      // Select appropriate image array based on category
      let imgArray = IMG_APPAREL;
      if (cat === "calzado") imgArray = IMG_SHOES;
      else if (cat === "pantalones") imgArray = IMG_PANTS;
      
      const imgPath = imgArray[imgIdx % imgArray.length];
      
      products.push({
        id: "p" + n,
        name,
        tag,
        cat,
        price,
        oldPrice: oldPrice || null,
        colors,
        colorNames: colors.map((c) => COLOR_NAMES[c] || "Color"),
        sizes: SIZES[categories.find((x) => x.id === cat).sizeType] || SIZES.one,
        isNew,
        tone: TONES[tone] || TONES[0],
        toneIdx: tone,
        image: imgPath,
      });
    });
  });

  // ---- Fútbol: stylized CSS kit graphics (no real badges/brands) ----
  const FUT = [
    { name: "Camiseta Canarinha Pro", cat: "deportiva", price: 139900, old: 0,
      kit: { kind: "jersey", pattern: "shoulders", c1: "#F4D03F", c2: "#1E7A46", num: "10" },
      colors: [C.verde, C.rojo], names: ["Amarillo", "Verde"], isNew: true },
    { name: "Camiseta Rayas Albiceleste", cat: "deportiva", price: 134900, old: 0,
      kit: { kind: "jersey", pattern: "stripes", c1: "#FFFFFF", c2: "#74B6E6", num: "9" },
      colors: [C.cielo, C.hueso], names: ["Celeste", "Blanco"], isNew: true },
    { name: "Camiseta Furia Roja", cat: "deportiva", price: 129900, old: 99900,
      kit: { kind: "jersey", pattern: "solid", c1: "#C0392B", c2: "#16150F", num: "7" },
      colors: [C.rojo, C.noir], names: ["Rojo", "Noir"] },
    { name: "Camiseta Rossonera", cat: "deportiva", price: 144900, old: 0,
      kit: { kind: "jersey", pattern: "stripes", c1: "#B02A22", c2: "#16150F", num: "11" },
      colors: [C.rojo, C.noir], names: ["Rojo", "Negro"], isNew: true },
    { name: "Camiseta Oranje Match", cat: "deportiva", price: 129900, old: 0,
      kit: { kind: "jersey", pattern: "sash", c1: "#E8730C", c2: "#16150F", num: "8" },
      colors: [C.rojo, C.noir], names: ["Naranja", "Noir"] },
    { name: "Conjunto Selección Pro", cat: "deportiva", price: 219900, old: 189900,
      kit: { kind: "kit", pattern: "shoulders", c1: "#F4D03F", c2: "#1E7A46", num: "10" },
      colors: [C.verde, C.rojo], names: ["Amarillo", "Verde"], isNew: true },
    { name: "Conjunto Blaugrana", cat: "deportiva", price: 224900, old: 0,
      kit: { kind: "kit", pattern: "halves", c1: "#1B2A6B", c2: "#7A1F3D", num: "10" },
      colors: [C.indigo, C.vino], names: ["Azul", "Granate"] },
    { name: "Conjunto Les Bleus", cat: "deportiva", price: 209900, old: 0,
      kit: { kind: "kit", pattern: "solid", c1: "#1F3A93", c2: "#C0392B", num: "6" },
      colors: [C.indigo, C.rojo], names: ["Azul", "Rojo"], isNew: true },
    { name: "Pantaloneta Match Azul", cat: "deportiva", price: 79900, old: 0,
      kit: { kind: "shorts", c1: "#1F3A93", c2: "#FFFFFF" },
      colors: [C.indigo, C.hueso], names: ["Azul", "Blanco"] },
    { name: "Pantaloneta Veloz Blanca", cat: "deportiva", price: 74900, old: 59900,
      kit: { kind: "shorts", c1: "#F2EDE3", c2: "#16150F" },
      colors: [C.hueso, C.noir], names: ["Blanco", "Noir"] },
    { name: "Pantaloneta Canarinha", cat: "deportiva", price: 79900, old: 0,
      kit: { kind: "shorts", c1: "#1E7A46", c2: "#F4D03F" },
      colors: [C.verde, C.rojo], names: ["Verde", "Amarillo"], isNew: true },
    { name: "Guayos Velocidad FG", cat: "calzado", price: 289900, old: 0,
      kit: { kind: "boot", c1: "#C0392B", c2: "#16150F" },
      colors: [C.rojo, C.noir], names: ["Rojo", "Noir"], isNew: true },
    { name: "Guayos Control AG", cat: "calzado", price: 269900, old: 229900,
      kit: { kind: "boot", c1: "#1F3A93", c2: "#F4D03F" },
      colors: [C.indigo, C.rojo], names: ["Azul", "Amarillo"] },
    { name: "Guayos Pro Striker", cat: "calzado", price: 319900, old: 0,
      kit: { kind: "boot", c1: "#16150F", c2: "#E8730C" },
      colors: [C.noir, C.rojo], names: ["Noir", "Naranja"], isNew: true },
  ];

  FUT.forEach((f) => {
    n += 1;
    products.push({
      id: "p" + n,
      name: f.name,
      tag: "Fútbol",
      cat: f.cat,
      price: f.price,
      oldPrice: f.old || null,
      colors: f.colors,
      colorNames: f.names,
      sizes: SIZES[categories.find((x) => x.id === f.cat).sizeType] || SIZES.one,
      isNew: !!f.isNew,
      tone: TONES[0],
      toneIdx: 0,
      kit: f.kit,
    });
  });

  function fmtCOP(v) {
    return "$" + v.toLocaleString("es-CO");
  }

  window.ALZA = {
    categories,
    products,
    fmtCOP,
    TONES,
    catLabel: (id) => (categories.find((c) => c.id === id) || {}).label || id,
  };
})();
