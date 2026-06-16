/* ALZA — overlays: filters bottom-sheet, cart drawer, menu, search, toast */
const { useState: useStateO, useEffect: useEffectO, useMemo: useMemoO } = React;

/* ---------------- Filter Bottom-Sheet ---------------- */
function FilterSheet({ open, onClose, filters, setFilters, maxPrice, allColors, allSizes, resultCount, onApply }) {
  const f = filters;
  const toggle = (key, val) => {
    setFilters((prev) => {
      const arr = new Set(prev[key]);
      arr.has(val) ? arr.delete(val) : arr.add(val);
      return { ...prev, [key]: [...arr] };
    });
  };
  const sorts = [
    ["destacados", "Destacados"], ["nuevo", "Novedades"],
    ["precio-asc", "Precio: menor"], ["precio-desc", "Precio: mayor"],
  ];
  return (
    <>
      <div className={"scrim" + (open ? " open" : "")} onClick={onClose} />
      <div className={"sheet" + (open ? " open" : "")} role="dialog" aria-label="Filtros">
        <div className="sheet__grab" />
        <div className="sheet__head">
          <h3 className="serif">Filtrar & ordenar</h3>
          <button className="closebtn" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
        </div>
        <div className="sheet__body">
          <div className="fgroup">
            <div className="fgroup__label">Ordenar por</div>
            <div className="opts">
              {sorts.map(([v, l]) => (
                <button key={v} className={"opt" + (f.sort === v ? " active" : "")}
                        onClick={() => setFilters((p) => ({ ...p, sort: v }))}>{l}</button>
              ))}
            </div>
          </div>
          <div className="fgroup">
            <div className="fgroup__label">Talla</div>
            <div className="opts">
              {allSizes.map((s) => (
                <button key={s} className={"opt" + (f.sizes.includes(s) ? " active" : "")}
                        onClick={() => toggle("sizes", s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="fgroup">
            <div className="fgroup__label">Color</div>
            <div className="opts">
              {allColors.map((c) => (
                <button key={c.hex} className={"opt" + (f.colors.includes(c.hex) ? " active" : "")}
                        onClick={() => toggle("colors", c.hex)}>
                  <span className="sw" style={{ background: c.hex }} />{c.name}
                </button>
              ))}
            </div>
          </div>
          <div className="fgroup">
            <div className="fgroup__label">Precio máximo</div>
            <div className="price-range">
              <input type="range" min={30000} max={maxPrice} step={10000}
                     value={f.price} onChange={(e) => setFilters((p) => ({ ...p, price: +e.target.value }))} />
              <span className="val">{window.ALZA.fmtCOP(f.price)}</span>
            </div>
          </div>
          <div className="fgroup">
            <div className="fgroup__label">Solo</div>
            <div className="opts">
              <button className={"opt" + (f.onlyNew ? " active" : "")} onClick={() => setFilters((p) => ({ ...p, onlyNew: !p.onlyNew }))}>Novedades</button>
              <button className={"opt" + (f.onlySale ? " active" : "")} onClick={() => setFilters((p) => ({ ...p, onlySale: !p.onlySale }))}>En oferta</button>
            </div>
          </div>
        </div>
        <div className="sheet__foot">
          <button className="btn btn--ghost btn--block" onClick={() => setFilters((p) => ({
            ...p, sizes: [], colors: [], price: maxPrice, onlyNew: false, onlySale: false, sort: "destacados",
          }))}>Limpiar</button>
          <button className="btn btn--solid btn--block" onClick={onApply}>Ver {resultCount} productos</button>
        </div>
      </div>
    </>
  );
}

/* ---------------- Cart Drawer ---------------- */
function CartDrawer({ open, onClose, items, setItems, onCheckout, onBrowse }) {
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const ship = subtotal > 199900 || subtotal === 0 ? 0 : 14900;
  const setQty = (key, d) => setItems((prev) => prev
    .map((it) => it.key === key ? { ...it, qty: Math.max(1, it.qty + d) } : it));
  const remove = (key) => setItems((prev) => prev.filter((it) => it.key !== key));
  const freeLeft = Math.max(0, 199900 - subtotal);
  const pct = Math.min(100, (subtotal / 199900) * 100);
  return (
    <>
      <div className={"scrim" + (open ? " open" : "")} onClick={onClose} />
      <aside className={"drawer" + (open ? " open" : "")} role="dialog" aria-label="Carrito">
        <div className="drawer__head">
          <h3 className="serif">Tu bolsa{items.length ? ` (${items.reduce((s, i) => s + i.qty, 0)})` : ""}</h3>
          <button className="closebtn" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
        </div>
        {items.length === 0 ? (
          <div className="drawer__body">
            <div className="cart-empty">
              <span className="serif">Tu bolsa está vacía</span>
              Aún no has agregado piezas. Explora el catálogo y encuentra lo tuyo.
              <div style={{ marginTop: 22 }}>
                <button className="btn btn--solid" onClick={onBrowse}>Explorar catálogo</button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              <div style={{ padding: "12px 0 4px" }}>
                <div style={{ height: 4, background: "var(--paper-3)", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: pct + "%", background: "var(--accent)", transition: "width .5s var(--ease)" }} />
                </div>
                <div style={{ fontSize: 11.5, color: "var(--graphite)", marginTop: 8 }}>
                  {freeLeft > 0 ? <>Te faltan <strong style={{ color: "var(--ink)" }}>{window.ALZA.fmtCOP(freeLeft)}</strong> para envío gratis</> : <strong style={{ color: "var(--ink)" }}>¡Tienes envío gratis! ✦</strong>}
                </div>
              </div>
              {items.map((it) => (
                <div className="cart-item" key={it.key}>
                  <div className="cart-item__media">
                    <Placeholder tone={it.tone} glyph={it.name[0]} />
                  </div>
                  <div className="cart-item__body">
                    <div className="cart-item__name">{it.name}</div>
                    <div className="cart-item__meta">{it.colorName} · Talla {it.size}</div>
                    <div className="cart-item__bottom">
                      <div className="stepper">
                        <button onClick={() => setQty(it.key, -1)} aria-label="Menos"><Icon name="minus" style={{ width: 14, height: 14, stroke: "currentColor", fill: "none", strokeWidth: 2 }} /></button>
                        <span>{it.qty}</span>
                        <button onClick={() => setQty(it.key, 1)} aria-label="Más"><Icon name="plus" style={{ width: 14, height: 14, stroke: "currentColor", fill: "none", strokeWidth: 2 }} /></button>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>{window.ALZA.fmtCOP(it.price * it.qty)}</span>
                        <button className="cart-remove" onClick={() => remove(it.key)}>Quitar</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer__foot">
              <div className="summ-row"><span>Subtotal</span><span>{window.ALZA.fmtCOP(subtotal)}</span></div>
              <div className="summ-row"><span>Envío</span><span>{ship === 0 ? "Gratis" : window.ALZA.fmtCOP(ship)}</span></div>
              <div className="summ-row total"><span>Total</span><span>{window.ALZA.fmtCOP(subtotal + ship)}</span></div>
              <button className="btn btn--accent btn--block" onClick={onCheckout}>Finalizar compra</button>
              <button className="btn btn--ghost btn--block" style={{ marginTop: 10 }} onClick={onClose}>Seguir comprando</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

/* ---------------- Mobile Menu Overlay ---------------- */
function MenuOverlay({ open, onClose, onNav, brand }) {
  const cats = window.ALZA.categories;
  return (
    <nav className={"menu" + (open ? " open" : "")} aria-label="Categorías">
      <div className="menu__list">
        {cats.map((c) => (
          <button key={c.id} onClick={() => { onNav(c.id); onClose(); }}>
            <span className="nm serif">{c.label}</span>
            <span className="kk">{c.kicker}</span>
          </button>
        ))}
      </div>
      <div className="menu__foot">
        <span>Ayuda</span><span>Tiendas</span><span>Cuenta</span>
      </div>
    </nav>
  );
}

/* ---------------- Search Overlay ---------------- */
function SearchOverlay({ open, onClose, onOpenProduct }) {
  const [q, setQ] = useStateO("");
  const inputRef = React.useRef(null);
  useEffectO(() => { if (open) setTimeout(() => inputRef.current && inputRef.current.focus(), 250); else setQ(""); }, [open]);
  const results = useMemoO(() => {
    if (!q.trim()) return [];
    const t = q.toLowerCase();
    return window.ALZA.products.filter((p) =>
      p.name.toLowerCase().includes(t) || p.tag.toLowerCase().includes(t) || window.ALZA.catLabel(p.cat).toLowerCase().includes(t)
    ).slice(0, 8);
  }, [q]);
  const suggs = ["Tenis", "Jean", "Camiseta", "Gorra", "Oferta"];
  return (
    <div className={"search" + (open ? " open" : "")} role="dialog" aria-label="Buscar">
      <div className="search__bar">
        <Icon name="search" style={{ width: 22, height: 22, stroke: "var(--graphite)", fill: "none", strokeWidth: 1.6 }} />
        <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar productos…" />
        <button className="closebtn" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
      </div>
      <div className="search__body">
        {!q && (
          <>
            <div className="kicker" style={{ marginBottom: 12 }}>Sugerencias</div>
            <div className="search__sugg">
              {suggs.map((s) => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}
            </div>
          </>
        )}
        {q && results.length === 0 && (
          <div style={{ color: "var(--graphite)", padding: "20px 0" }}>Sin resultados para “{q}”.</div>
        )}
        {results.length > 0 && (
          <div className="search__results">
            {results.map((p) => (
              <div className="sresult" key={p.id} onClick={() => { onOpenProduct(p); onClose(); }} role="button" tabIndex={0}>
                <div className="sresult__media"><Placeholder tone={p.tone} glyph={p.name[0]} /></div>
                <div>
                  <div className="sresult__name">{p.name}</div>
                  <div className="sresult__meta">{window.ALZA.catLabel(p.cat)} · {window.ALZA.fmtCOP(p.price)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Toast ---------------- */
function Toast({ msg }) {
  return (
    <div className={"toast" + (msg ? " show" : "")} role="status">
      <span className="dot" />{msg}
    </div>
  );
}

Object.assign(window, { FilterSheet, CartDrawer, MenuOverlay, SearchOverlay, Toast });
