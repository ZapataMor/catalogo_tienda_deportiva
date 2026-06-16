/* ALZA — presentational components. Exports to window for app.jsx. */
const { useState, useEffect, useRef, useCallback } = React;
const fmt = (v) => window.ALZA.fmtCOP(v);

/* ---------------- Icon ---------------- */
const ICONS = {
  menu: "M3 6h18M3 12h18M3 18h18",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  cart: "M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7zM9 7a3 3 0 0 1 6 0",
  close: "M6 6l12 12M18 6L6 18",
  arrowR: "M5 12h14M13 6l6 6-6 6",
  arrowL: "M19 12H5M11 18l-6-6 6-6",
  arrowUR: "M7 17L17 7M8 7h9v9",
  heart: "M12 20s-7-4.5-7-9.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 7 3.5C19 15.5 12 20 12 20z",
  sliders: "M4 6h11M19 6h1M4 12h5M13 12h7M4 18h9M17 18h3M15 4v4M9 10v4M13 16v4",
  chevD: "M6 9l6 6 6-6",
  grid4: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  grid2: "M4 4h16v16H4zM12 4v16",
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14",
  check: "M5 12l5 5L20 6",
  truck: "M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  refresh: "M4 12a8 8 0 0 1 13.7-5.6L20 8M20 4v4h-4M20 12a8 8 0 0 1-13.7 5.6L4 16M4 20v-4h4",
  shield: "M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z",
};
function Icon({ name, style }) {
  return (
    <svg viewBox="0 0 24 24" style={style} aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

/* ---------------- Placeholder ---------------- */
function Placeholder({ tone, label, glyph, className = "", swap }) {
  const a = swap ? tone[1] : tone[0];
  const b = swap ? tone[0] : tone[1];
  const isDark = tone.__dark;
  return (
    <div
      className={"ph " + (isDark ? "is-dark " : "") + className}
      style={{ "--ph-a": a, "--ph-b": b }}
    >
      {glyph ? <div className="ph__glyph">{glyph}</div> : null}
      {label ? <div className="ph__label">{label}</div> : null}
    </div>
  );
}

/* ---------------- Product Card ---------------- */
function ProductCard({ p, onOpen, fav, onFav, onAdd, delay }) {
  const sale = !!p.oldPrice;
  const [imgLoaded, setImgLoaded] = useState(false);
  
  return (
    <article className={"card reveal" + (delay ? " d" + delay : "")}>
      <div className="card__media" onClick={() => onOpen(p)} role="button" tabIndex={0}
           onKeyDown={(e) => e.key === "Enter" && onOpen(p)}>
        <div className="card__badges">
          {p.isNew && <span className="badge badge--new">Nuevo</span>}
          {sale && <span className="badge badge--sale">−{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
        </div>
        <button className={"card__fav" + (fav ? " on" : "")}
                onClick={(e) => { e.stopPropagation(); onFav(p.id); }} aria-label="Favorito">
          <Icon name="heart" />
        </button>
        <div className="phwrap">
          {p.kit ? (
            <KitGraphic kit={p.kit} className="base" />
          ) : p.image ? (
            <>
              <img 
                src={p.image} 
                alt={p.name}
                className="card__image base"
                onLoad={() => setImgLoaded(true)}
              />
              {!imgLoaded && (
                <Placeholder className="base" tone={p.tone} glyph={p.name[0]}
                             label={"cargando..."} />
              )}
            </>
          ) : (
            <Placeholder className="base" tone={p.tone} glyph={p.name[0]}
                         label={"foto · " + p.cat} />
          )}
          {p.kit ? (
            <KitGraphic kit={{ ...p.kit, num: undefined }} className="alt" />
          ) : (
            <Placeholder className="alt" tone={p.tone} glyph="◆" swap
                         label="vista alt." />
          )}
        </div>
        <button className="card__quick" onClick={(e) => { e.stopPropagation(); onAdd(p); }}>
          Agregar rápido
        </button>
      </div>
      <div className="card__info" onClick={() => onOpen(p)} role="button" tabIndex={-1}>
        <div className="card__row">
          <div>
            <div className="card__name">{p.name}</div>
            <div className="card__tag">{p.tag}</div>
          </div>
          <div className="card__price">
            {sale && <span className="old">{fmt(p.oldPrice)}</span>}
            <span className={"now" + (sale ? " sale" : "")}>{fmt(p.price)}</span>
          </div>
        </div>
        <div className="card__swatches">
          {p.colors.slice(0, 4).map((c, i) => (
            <span key={i} className="swatch" style={{ background: c }} />
          ))}
          {p.colors.length > 4 && <span className="card__more">+{p.colors.length - 4}</span>}
        </div>
      </div>
    </article>
  );
}

/* ---------------- Top Bar ---------------- */
function TopBar({ onMenu, onSearch, onCart, cartCount, onLogo, onNav, activeCat, onDark, brand }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const cats = window.ALZA.categories;
  return (
    <header className={"topbar" + (scrolled ? " scrolled" : "") + (onDark ? " on-dark" : "")}>
      <div className="topbar__inner">
        <div className="topbar__left">
          <button className="iconbtn show-mobile" onClick={onMenu} aria-label="Menú" style={{}}>
            <Icon name="menu" />
          </button>
          <nav className="navlinks">
            {cats.slice(0, 5).map((c) => (
              <button key={c.id} className={activeCat === c.id ? "active" : ""}
                      onClick={() => onNav(c.id)}>{c.label}</button>
            ))}
          </nav>
        </div>
        <button className="logo" onClick={onLogo}>{brand}</button>
        <div className="topbar__right">
          <button className="iconbtn" onClick={onSearch} aria-label="Buscar"><Icon name="search" /></button>
          <button className="iconbtn cartbtn" onClick={onCart} aria-label="Carrito">
            <Icon name="cart" />
            {cartCount > 0 && <span className="cartbtn__count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero({ onShop, onLookbook }) {
  return (
    <section className="hero">
      <div className="hero__media">
        <img src="uploads/pasted-1781513107365-0.png" alt="Campaña editorial" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div className="hero__inner">
        <div className="hero__kicker kicker">Temporada 26 · Edición de autor</div>
        <h1>Vístete<br />de <em>presente</em></h1>
        <p className="hero__sub">
          Calzado, deporte y sastrería con alma. Piezas pensadas para moverse —
          construidas para durar.
        </p>
        <div className="hero__cta">
          <button className="btn btn--accent" onClick={onShop}>
            Explorar catálogo <Icon name="arrowR" style={{ width: 16, height: 16 }} />
          </button>
          <button className="btn btn--ghost-light" onClick={onLookbook}>Ver lookbook</button>
        </div>
      </div>
      <div className="hero__cue">
        <span>Desliza</span>
        <span className="line" />
      </div>
    </section>
  );
}

/* ---------------- Category Bento ---------------- */
function CategoryBento({ onNav }) {
  const cats = window.ALZA.categories;
  // layout map for asymmetry on desktop
  const layout = {
    calzado: "span-2 row-2",
    deportiva: "",
    camisas: "",
    pantalones: "span-2",
    interior: "",
    accesorios: "",
    novedades: "",
    ofertas: "is-accent",
  };
  
  // Category images mapping
  const categoryImages = {
    calzado: "uploads/pasted-1781513046233-0.png",
    deportiva: "uploads/pasted-1781513098059-0.png",
    camisas: "uploads/pasted-1781513011054-0.png",
    pantalones: "uploads/pasted-1781513363330-0.png",
    interior: "uploads/pasted-1781513102252-0.png",
    accesorios: "uploads/pasted-1781513337709-0.png",
    novedades: "uploads/pasted-1781513053004-0.png",
    ofertas: null,
  };
  
  const tones = window.ALZA.TONES;
  return (
    <div className="bento">
      {cats.map((c, i) => {
        const isAccent = layout[c.id].includes("is-accent");
        const t = tones[(i + 2) % 6];
        const catImage = categoryImages[c.id];
        
        return (
          <button key={c.id} className={"cat-tile reveal " + layout[c.id] + (i < 4 ? " d" + (i + 1) : "")}
                  onClick={() => onNav(c.id)}>
            {!isAccent && catImage ? (
              <img src={catImage} alt={c.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : !isAccent ? (
              <Placeholder tone={c.id === "calzado" ? { 0: "#201F1B", 1: "#34322C", __dark: true } : t}
                           glyph={c.label[0]} label={"foto · " + c.id} />
            ) : null}
            <span className="cat-tile__arrow"><Icon name="arrowUR" /></span>
            <div className="cat-tile__body">
              <div className="cat-tile__kicker">{c.kicker}</div>
              <div className="cat-tile__name serif">{c.label}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- New Rail ---------------- */
function NewRail({ products, onOpen, onAdd, favs, onFav, onViewAll }) {
  return (
    <div className="rail">
      {products.map((p) => (
        <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd}
                     fav={favs.has(p.id)} onFav={onFav} />
      ))}
    </div>
  );
}

/* ---------------- Editorial split ---------------- */
function Editorial({ onShop }) {
  return (
    <section className="editorial reveal">
      <div className="editorial__grid">
        <div className="editorial__media">
          <img src="uploads/pasted-1781513112627-0.png" alt="Lookbook" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div className="editorial__text">
          <div className="kicker" style={{ color: "var(--accent)" }}>Lookbook · Movimiento</div>
          <h2>La calle como <em>pasarela</em></h2>
          <p>
            Una colección que cruza el rendimiento deportivo con el lenguaje de la
            sastrería contemporánea. Texturas nobles, siluetas limpias, cero ruido.
          </p>
          <div>
            <button className="btn btn--ghost-light" onClick={onShop}>
              Ver la colección <Icon name="arrowR" style={{ width: 16, height: 16 }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function Marquee() {
  const items = ["Envío gratis +$199.900", "30 días de cambios", "Pago contra entrega", "Hecho para durar", "Nueva temporada"];
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

/* ---------------- Value props ---------------- */
function ValueProps() {
  const items = [
    { icon: "truck", t: "Envío a todo el país", s: "Gratis en compras +$199.900" },
    { icon: "refresh", t: "Cambios fáciles", s: "30 días, sin preguntas" },
    { icon: "shield", t: "Pago seguro", s: "Contra entrega o en línea" },
  ];
  return (
    <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 1, background: "var(--line)", border: "1px solid var(--line)", borderRadius: "var(--radius)", overflow: "hidden" }}>
        {items.map((it) => (
          <div key={it.t} className="reveal" style={{ background: "var(--paper)", padding: "26px 22px", display: "flex", gap: 14, alignItems: "center" }}>
            <Icon name={it.icon} style={{ width: 26, height: 26, stroke: "var(--accent)", fill: "none", strokeWidth: 1.5, flex: "none" }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{it.t}</div>
              <div style={{ fontSize: 12.5, color: "var(--graphite)", marginTop: 2 }}>{it.s}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Footer ---------------- */
function Footer({ brand, onNav }) {
  const cats = window.ALZA.categories;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__news reveal">
          <h2>Sé el primero en ver lo <em>nuevo</em></h2>
          <form className="news-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Tu correo electrónico" aria-label="Correo" />
            <button className="btn btn--accent" type="submit">Suscribirme</button>
          </form>
        </div>
        <div className="footer__cols">
          <div className="footer__brand">
            <div className="logo">{brand}</div>
            <p>Moda con alma para quienes se mueven. Diseñado en Latinoamérica, hecho para el mundo.</p>
          </div>
          <div className="fcol">
            <h4>Catálogo</h4>
            <ul>
              {cats.slice(0, 6).map((c) => (
                <li key={c.id}><a onClick={() => onNav(c.id)} style={{ cursor: "pointer" }}>{c.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="fcol">
            <h4>Ayuda</h4>
            <ul>
              <li><a>Envíos y entregas</a></li>
              <li><a>Cambios y devoluciones</a></li>
              <li><a>Guía de tallas</a></li>
              <li><a>Contacto</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h4>Marca</h4>
            <ul>
              <li><a>Nuestra historia</a></li>
              <li><a>Sostenibilidad</a></li>
              <li><a>Tiendas</a></li>
              <li><a>Trabaja con nosotros</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 {brand}. Todos los derechos reservados.</span>
          <span>Instagram · TikTok · Pinterest</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Icon, Placeholder, ProductCard, TopBar, Hero, CategoryBento,
  NewRail, Editorial, Marquee, ValueProps, Footer, fmt,
});
