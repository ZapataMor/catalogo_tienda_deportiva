/* ALZA — pages: Collection (category grid) + Product detail */
const { useState: useStateP, useEffect: useEffectP, useRef: useRefP } = React;

/* ---------------- Collection / Category page ---------------- */
function CollectionPage({ cat, list, onNav, onOpen, onAdd, favs, onFav, onOpenFilters, activeFilterCount, cols, setCols }) {
  const cats = window.ALZA.categories;
  return (
    <div className="page">
      <div className="spacer-bar" />
      <div className="wrap">
        <div className="coll-hero">
          <div className="coll-hero__top">
            <div>
              <div className="crumbs">
                <button onClick={() => onNav("__home")}>Inicio</button>
                <span>/</span>
                <span style={{ color: "var(--ink)" }}>{cat.label}</span>
              </div>
              <h1>{cat.label}</h1>
            </div>
            <div className="coll-hero__count">{cat.kicker}</div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="chips">
          {cats.map((c) => (
            <button key={c.id} className={"chip" + (c.id === cat.id ? " active" : "")}
                    onClick={() => onNav(c.id)}>{c.label}</button>
          ))}
        </div>

        <div className="coll-toolbar">
          <span className="count">{list.length} {list.length === 1 ? "producto" : "productos"}</span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div className="view-toggle">
              <button className={cols === 2 ? "active" : ""} onClick={() => setCols(2)} aria-label="2 columnas"><Icon name="grid2" /></button>
              <button className={cols === 4 ? "active" : ""} onClick={() => setCols(4)} aria-label="4 columnas"><Icon name="grid4" /></button>
            </div>
            <button className="toolbtn" onClick={onOpenFilters}>
              <Icon name="sliders" /> Filtrar
              {activeFilterCount > 0 && <span className="dot" />}
            </button>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="center-load" style={{ flexDirection: "column", gap: 14, color: "var(--graphite)" }}>
            <span className="serif" style={{ fontSize: 26, color: "var(--ink)" }}>Sin resultados</span>
            Ajusta los filtros para ver más piezas.
          </div>
        ) : (
          <div className={"pgrid cols-" + cols} style={{ paddingBottom: 70 }}>
            {list.map((p, i) => (
              <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd}
                           fav={favs.has(p.id)} onFav={onFav} delay={(i % 4) + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Product Detail page ---------------- */
function ProductPage({ p, onBack, onAdd, favs, onFav, related, onOpen }) {
  const [colorIdx, setColorIdx] = useStateP(0);
  const [size, setSize] = useStateP(null);
  const [img, setImg] = useStateP(0);
  const [acc, setAcc] = useStateP("desc");
  const [warn, setWarn] = useStateP(false);
  const sale = !!p.oldPrice;

  useEffectP(() => { setColorIdx(0); setSize(null); setImg(0); setWarn(false); window.scrollTo(0, 0); }, [p.id]);

  const views = ["frontal", "detalle", "espalda", "uso"];
  const fav = favs.has(p.id);
  const cuota = Math.round((p.price / 4) / 100) * 100;

  const add = () => {
    if (!size) { setWarn(true); return; }
    onAdd(p, { size, colorIdx });
  };

  const accordions = [
    { id: "desc", t: "Descripción", b: `${p.name} — pieza de la línea ${p.tag}. Confección premium con materiales seleccionados, costuras reforzadas y un acabado pensado para el uso diario. Silueta contemporánea, fiel a la talla.` },
    { id: "mat", t: "Materiales & cuidado", b: "Composición principal de algodón y fibras técnicas. Lavar a máquina en frío, no usar blanqueador, secar a la sombra. Planchar a temperatura baja si es necesario." },
    { id: "env", t: "Envío & cambios", b: "Envío a todo el país en 2–5 días hábiles. Gratis en compras superiores a $199.900. Cambios y devoluciones gratuitos dentro de los 30 días." },
  ];

  return (
    <div className="page pdp">
      <div className="pdp-back">
        <div className="wrap">
          <button onClick={onBack}><Icon name="arrowL" /> Volver a {window.ALZA.catLabel(p.cat)}</button>
        </div>
      </div>
      <div className="pdp__grid">
        <div className="pdp__gallery">
          <div className="pdp__main">
            {p.kit ? (
              <KitGraphic kit={p.kit} />
            ) : p.image ? (
              <img src={p.image} alt={p.name} style={{ width: "100%", height: "auto", display: "block" }} />
            ) : (
              <Placeholder tone={p.tone} glyph={p.name[0]} swap={img % 2 === 1}
                           label={"foto · " + views[img] + " · 1200×1500"} />
            )}
            <div className="pdp__thumbs">
              {views.map((v, i) => (
                <button key={v} className={"pdp__thumb" + (img === i ? " active" : "")} onClick={() => setImg(i)} aria-label={v}>
                  {p.kit ? (
                    <KitGraphic kit={i === 0 ? p.kit : { ...p.kit, num: undefined }} />
                  ) : p.image ? (
                    <img src={p.image} alt={v} style={{ width: "100%", height: "auto" }} />
                  ) : (
                    <Placeholder tone={p.tone} glyph="" swap={i % 2 === 1} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pdp__info">
          <div className="kicker tag">{window.ALZA.catLabel(p.cat)} · {p.tag}</div>
          <h1>{p.name}</h1>
          <div className="pdp__price">
            {sale && <span className="old">{window.ALZA.fmtCOP(p.oldPrice)}</span>}
            <span className={"now" + (sale ? " sale" : "")}>{window.ALZA.fmtCOP(p.price)}</span>
          </div>
          <div className="pdp__pay">o 4 cuotas de {window.ALZA.fmtCOP(cuota)} sin interés</div>

          <div className="pdp__block">
            <div className="lbl"><span>Color</span><span className="pick">{p.colorNames[colorIdx]}</span></div>
            <div className="color-row">
              {p.colors.map((c, i) => (
                <button key={i} className={"colorpick" + (i === colorIdx ? " active" : "")}
                        style={{ background: c }} onClick={() => setColorIdx(i)} aria-label={p.colorNames[i]} />
              ))}
            </div>
          </div>

          <div className="pdp__block">
            <div className="lbl">
              <span>Talla {warn && <em style={{ color: "var(--accent)", fontStyle: "normal", marginLeft: 6 }}>· elige una</em>}</span>
              <span className="pick" style={{ textDecoration: "underline", textUnderlineOffset: 2, cursor: "pointer" }}>Guía de tallas</span>
            </div>
            <div className="size-grid">
              {p.sizes.map((s) => (
                <button key={s} className={"sizecell" + (size === s ? " active" : "")}
                        onClick={() => { setSize(s); setWarn(false); }}>{s}</button>
              ))}
            </div>
          </div>

          <div className="pdp__cta">
            <button className="btn btn--accent btn--block" onClick={add}>Agregar a la bolsa</button>
            <button className={"btn btn--ghost"} style={{ width: 56, flex: "none", padding: 0, justifyContent: "center" }}
                    onClick={() => onFav(p.id)} aria-label="Favorito">
              <Icon name="heart" style={{ width: 20, height: 20, stroke: fav ? "var(--accent)" : "currentColor", fill: fav ? "var(--accent)" : "none", strokeWidth: 1.6 }} />
            </button>
          </div>

          <div className="pdp__acc">
            {accordions.map((a) => (
              <div key={a.id} className={"acc-item" + (acc === a.id ? " open" : "")}>
                <button className="acc-head" onClick={() => setAcc(acc === a.id ? "" : a.id)}>
                  {a.t}<span className="pm" />
                </button>
                <div className="acc-body" style={{ maxHeight: acc === a.id ? 240 : 0 }}>
                  <div className="acc-body__inner">{a.b}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="kicker">Combínalo</span>
                <h2 className="serif">Completa el look</h2>
              </div>
            </div>
            <div className="rail">
              {related.map((rp) => (
                <ProductCard key={rp.id} p={rp} onOpen={onOpen} onAdd={(prod) => onAdd(prod, { size: prod.sizes[2] || prod.sizes[0], colorIdx: 0 })}
                             fav={favs.has(rp.id)} onFav={onFav} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

Object.assign(window, { CollectionPage, ProductPage });
