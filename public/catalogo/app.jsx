/* ALZA — main app: routing, state, tweaks, home page */
const { useState: useS, useEffect: useE, useMemo: useM, useRef: useR, useCallback: useCb } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "brand": "ALZA",
  "accent": "#FF4D2E",
  "fontPair": "Editorial",
  "radius": 3,
  "density": 3
}/*EDITMODE-END*/;

const FONT_PAIRS = {
  Editorial: { display: '"Bodoni Moda", Georgia, serif', sans: '"Archivo", system-ui, sans-serif' },
  Moderna:   { display: '"Syne", system-ui, sans-serif',   sans: '"Space Grotesk", system-ui, sans-serif' },
  Mixta:     { display: '"Bodoni Moda", Georgia, serif',   sans: '"Space Grotesk", system-ui, sans-serif' },
};

function readable(hex) {
  const c = hex.replace("#", "");
  const r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
  const L = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return L > 0.6 ? "#14130F" : "#ffffff";
}

/* ---------------- Home Page ---------------- */
function HomePage({ onNav, onOpen, onAdd, favs, onFav }) {
  const P = window.ALZA.products;
  const news = P.filter((p) => p.isNew).slice(0, 8);
  const sales = P.filter((p) => p.oldPrice).slice(0, 8);
  return (
    <div className="page">
      <Hero onShop={() => onNav("novedades")} onLookbook={() => onNav("novedades")} />
      <Marquee />

      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="kicker">Catálogo completo</span>
              <h2 className="serif">Compra por categoría</h2>
            </div>
            <button className="sec-head__link" onClick={() => onNav("novedades")}>
              Ver todo <Icon name="arrowR" style={{ width: 15, height: 15 }} />
            </button>
          </div>
          <CategoryBento onNav={onNav} />
        </div>
      </section>

      <section className="section section--paper2">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="kicker">Recién llegado</span>
              <h2 className="serif">Lo nuevo</h2>
            </div>
            <button className="sec-head__link" onClick={() => onNav("novedades")}>
              Ver novedades <Icon name="arrowR" style={{ width: 15, height: 15 }} />
            </button>
          </div>
        </div>
        <div className="wrap">
          <NewRail products={news} onOpen={onOpen} onAdd={onAdd} favs={favs} onFav={onFav} />
        </div>
      </section>

      <Editorial onShop={() => onNav("novedades")} />

      <section className="section">
        <ValueProps />
      </section>

      <section className="section section--paper2" style={{ paddingTop: 0, background: "var(--paper)" }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <span className="kicker" style={{ color: "var(--accent)" }}>Precio especial</span>
              <h2 className="serif">Ofertas de la semana</h2>
            </div>
            <button className="sec-head__link" onClick={() => onNav("ofertas")}>
              Ver ofertas <Icon name="arrowR" style={{ width: 15, height: 15 }} />
            </button>
          </div>
        </div>
        <div className="wrap">
          <NewRail products={sales} onOpen={onOpen} onAdd={onAdd} favs={favs} onFav={onFav} />
        </div>
      </section>
    </div>
  );
}

/* ---------------- App ---------------- */
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = useS({ view: "home", catId: null, productId: null });
  const [cart, setCart] = useS([]);
  const [favs, setFavs] = useS(new Set());
  const [overlay, setOverlay] = useS({ menu: false, search: false, cart: false, filter: false });
  const [cols, setCols] = useS(t.density || 3);
  const [toast, setToast] = useS("");
  const toastTimer = useR(null);
  const cats = window.ALZA.categories;
  const P = window.ALZA.products;

  const defaultFilters = { sort: "destacados", sizes: [], colors: [], price: 500000, onlyNew: false, onlySale: false };
  const [filters, setFilters] = useS(defaultFilters);

  /* ---- apply theme tokens ---- */
  useE(() => {
    const r = document.documentElement.style;
    r.setProperty("--accent", t.accent);
    r.setProperty("--accent-ink", readable(t.accent));
    r.setProperty("--radius", (t.radius || 0) + "px");
    const fp = FONT_PAIRS[t.fontPair] || FONT_PAIRS.Editorial;
    r.setProperty("--font-display", fp.display);
    r.setProperty("--font-sans", fp.sans);
  }, [t.accent, t.radius, t.fontPair]);

  useE(() => { setCols(t.density || 3); }, [t.density]);

  /* ---- body scroll lock ---- */
  const anyOverlay = overlay.menu || overlay.search || overlay.cart || overlay.filter;
  useE(() => {
    document.body.classList.toggle("no-scroll", anyOverlay);
  }, [anyOverlay]);

  /* ---- toast ---- */
  const showToast = useCb((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  /* ---- current category + facets + filtered list ---- */
  const cat = cats.find((c) => c.id === route.catId) || null;
  const baseList = useM(() => {
    if (!cat) return [];
    if (cat.virtual === "new") return P.filter((p) => p.isNew);
    if (cat.virtual === "sale") return P.filter((p) => p.oldPrice);
    return P.filter((p) => p.cat === cat.id);
  }, [cat]);

  const facets = useM(() => {
    const sizes = []; const colorMap = {};
    let maxPrice = 0;
    baseList.forEach((p) => {
      p.sizes.forEach((s) => { if (!sizes.includes(s)) sizes.push(s); });
      p.colors.forEach((c, i) => { colorMap[c] = p.colorNames[i]; });
      if (p.price > maxPrice) maxPrice = p.price;
    });
    const colors = Object.keys(colorMap).map((hex) => ({ hex, name: colorMap[hex] }));
    return { sizes, colors, maxPrice: Math.ceil(maxPrice / 10000) * 10000 };
  }, [baseList]);

  const filtered = useM(() => {
    let arr = baseList.filter((p) => {
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c))) return false;
      if (p.price > filters.price) return false;
      if (filters.onlyNew && !p.isNew) return false;
      if (filters.onlySale && !p.oldPrice) return false;
      return true;
    });
    const s = filters.sort;
    if (s === "precio-asc") arr = [...arr].sort((a, b) => a.price - b.price);
    else if (s === "precio-desc") arr = [...arr].sort((a, b) => b.price - a.price);
    else if (s === "nuevo") arr = [...arr].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return arr;
  }, [baseList, filters]);

  const activeFilterCount =
    filters.sizes.length + filters.colors.length +
    (filters.onlyNew ? 1 : 0) + (filters.onlySale ? 1 : 0) +
    (filters.price < facets.maxPrice ? 1 : 0) + (filters.sort !== "destacados" ? 1 : 0);

  /* ---- navigation ---- */
  const goHome = () => { setRoute({ view: "home", catId: null, productId: null }); window.scrollTo(0, 0); };
  const goCat = (catId) => {
    if (catId === "__home") return goHome();
    const c = cats.find((x) => x.id === catId);
    const base = c.virtual === "new" ? P.filter((p) => p.isNew) : c.virtual === "sale" ? P.filter((p) => p.oldPrice) : P.filter((p) => p.cat === catId);
    const mp = Math.ceil(Math.max(...base.map((p) => p.price), 0) / 10000) * 10000;
    setFilters({ ...defaultFilters, price: mp });
    setRoute({ view: "category", catId, productId: null });
    setOverlay((o) => ({ ...o, menu: false }));
    window.scrollTo(0, 0);
  };
  const openProduct = (p) => { setRoute({ view: "product", catId: p.cat, productId: p.id }); };

  /* ---- cart ---- */
  const addToCart = (p, opts) => {
    const size = (opts && opts.size) || p.sizes[Math.min(2, p.sizes.length - 1)] || p.sizes[0];
    const colorIdx = (opts && opts.colorIdx) || 0;
    const key = p.id + "|" + size + "|" + colorIdx;
    setCart((prev) => {
      const found = prev.find((it) => it.key === key);
      if (found) return prev.map((it) => it.key === key ? { ...it, qty: it.qty + 1 } : it);
      return [...prev, { key, id: p.id, name: p.name, price: p.price, tone: p.tone, size, colorName: p.colorNames[colorIdx], qty: 1 }];
    });
    showToast("Agregado a la bolsa");
  };
  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  const toggleFav = (id) => setFavs((prev) => {
    const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n;
  });

  /* ---- reveal on scroll ---- */
  useE(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    const id = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    }, 60);
    // Insurance: never leave content permanently hidden (abandoned tab / static capture / print)
    const safety = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    }, 4500);
    return () => { clearTimeout(id); clearTimeout(safety); io.disconnect(); };
  }, [route.view, route.catId, route.productId, filtered.length, cols]);

  const product = route.productId ? P.find((p) => p.id === route.productId) : null;
  const related = product ? P.filter((p) => p.cat === product.cat && p.id !== product.id).slice(0, 6) : [];
  const onDark = route.view === "home";

  return (
    <>
      <TopBar
        brand={t.brand}
        onMenu={() => setOverlay((o) => ({ ...o, menu: !o.menu }))}
        onSearch={() => setOverlay((o) => ({ ...o, search: true }))}
        onCart={() => setOverlay((o) => ({ ...o, cart: true }))}
        cartCount={cartCount}
        onLogo={goHome}
        onNav={goCat}
        activeCat={route.catId}
        onDark={onDark}
      />

      <main>
        {route.view === "home" && (
          <HomePage onNav={goCat} onOpen={openProduct} onAdd={addToCart} favs={favs} onFav={toggleFav} />
        )}
        {route.view === "category" && cat && (
          <CollectionPage
            cat={cat} list={filtered} onNav={goCat} onOpen={openProduct} onAdd={addToCart}
            favs={favs} onFav={toggleFav}
            onOpenFilters={() => setOverlay((o) => ({ ...o, filter: true }))}
            activeFilterCount={activeFilterCount} cols={cols} setCols={setCols}
          />
        )}
        {route.view === "product" && product && (
          <ProductPage p={product} onBack={() => goCat(product.cat)} onAdd={addToCart}
                       favs={favs} onFav={toggleFav} related={related} onOpen={openProduct} />
        )}
      </main>

      <Footer brand={t.brand} onNav={goCat} />

      {/* overlays */}
      <MenuOverlay open={overlay.menu} onClose={() => setOverlay((o) => ({ ...o, menu: false }))} onNav={goCat} brand={t.brand} />
      <SearchOverlay open={overlay.search} onClose={() => setOverlay((o) => ({ ...o, search: false }))} onOpenProduct={openProduct} />
      <div className={"scrim" + (overlay.menu ? " open" : "")} style={{ zIndex: 70 }} onClick={() => setOverlay((o) => ({ ...o, menu: false }))} />
      <CartDrawer open={overlay.cart} onClose={() => setOverlay((o) => ({ ...o, cart: false }))}
                  items={cart} setItems={setCart} onCheckout={() => showToast("Checkout es solo demostración ✦")}
                  onBrowse={() => { setOverlay((o) => ({ ...o, cart: false })); goCat("novedades"); }} />
      <FilterSheet open={overlay.filter} onClose={() => setOverlay((o) => ({ ...o, filter: false }))}
                   filters={filters} setFilters={setFilters} maxPrice={facets.maxPrice || 500000}
                   allColors={facets.colors} allSizes={facets.sizes} resultCount={filtered.length}
                   onApply={() => setOverlay((o) => ({ ...o, filter: false }))} />

      <Toast msg={toast} />

      <TweaksPanel>
        <TweakSection label="Marca" />
        <TweakText label="Nombre" value={t.brand} onChange={(v) => setTweak("brand", v)} />
        <TweakSection label="Color de acento" />
        <TweakColor label="Acento" value={t.accent}
                    options={["#FF4D2E", "#C8A24B", "#3B5BFF", "#1F6F4A", "#B53A6B", "#E8E2D6"]}
                    onChange={(v) => setTweak("accent", v)} />
        <TweakSection label="Tipografía" />
        <TweakRadio label="Pareja" value={t.fontPair} options={["Editorial", "Moderna", "Mixta"]}
                    onChange={(v) => setTweak("fontPair", v)} />
        <TweakSection label="Forma & densidad" />
        <TweakRadio label="Bordes" value={String(t.radius)} options={["0", "3", "12"]}
                    onChange={(v) => setTweak("radius", +v)} />
        <TweakRadio label="Grilla (desktop)" value={String(t.density)} options={["2", "3", "4"]}
                    onChange={(v) => setTweak("density", +v)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
