/* ALZA — Fútbol kit graphics rendered purely in CSS (no real badges/brands).
   Stylized jerseys, shorts, full kits and boots for sample imagery.
   Exports KitGraphic to window. */
(function () {
  const { useMemo: useMK } = React;

  function patternBg(pattern, c1, c2) {
    switch (pattern) {
      case "stripes": return `repeating-linear-gradient(90deg, ${c1} 0 9%, ${c2} 9% 18%)`;
      case "hoops":   return `repeating-linear-gradient(180deg, ${c1} 0 12%, ${c2} 12% 24%)`;
      case "halves":  return `linear-gradient(90deg, ${c1} 0 50%, ${c2} 50% 100%)`;
      case "sash":    return `linear-gradient(122deg, ${c1} 0 34%, ${c2} 34% 50%, ${c1} 50% 100%)`;
      case "shoulders": return `linear-gradient(180deg, ${c2} 0 20%, ${c1} 20%)`;
      default: return c1;
    }
  }

  const JERSEY_CLIP =
    "polygon(22% 10%, 40% 10%, 50% 18%, 60% 10%, 78% 10%, 99% 28%, 83% 44%, 74% 32%, 77% 96%, 23% 96%, 26% 32%, 17% 44%, 1% 28%)";
  const SHORTS_CLIP =
    "polygon(7% 5%, 93% 5%, 93% 38%, 60% 95%, 50% 56%, 40% 95%, 7% 38%)";
  const BOOT_CLIP =
    "polygon(8% 40%, 13% 30%, 30% 28%, 40% 44%, 58% 47%, 95% 60%, 99% 70%, 92% 76%, 12% 76%, 4% 58%)";

  function readableOn(hex) {
    const c = (hex || "#fff").replace("#", "");
    const r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
    const L = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return L > 0.58 ? "#15140F" : "#FFFFFF";
  }

  function Jersey({ pattern, c1, c2, num, scale = 1, top = 50 }) {
    const ink = readableOn(pattern === "shoulders" || pattern === "solid" ? c1 : c1);
    return (
      <div style={{
        position: "absolute", left: "50%", top: top + "%",
        transform: `translate(-50%,-50%) scale(${scale})`,
        width: "66%", aspectRatio: "1 / 1", zIndex: 2,
      }}>
        {/* body */}
        <div style={{
          position: "absolute", inset: 0, clipPath: JERSEY_CLIP,
          background: patternBg(pattern, c1, c2),
          filter: "drop-shadow(0 18px 26px rgba(20,18,12,.28))",
        }} />
        {/* sleeve trim */}
        <div style={{
          position: "absolute", inset: 0, clipPath: JERSEY_CLIP,
          background: `linear-gradient(180deg, transparent 0 6%, ${c2} 6% 9%, transparent 9%)`,
          opacity: pattern === "stripes" || pattern === "hoops" ? 0 : 0.85,
        }} />
        {/* fabric sheen */}
        <div style={{
          position: "absolute", inset: 0, clipPath: JERSEY_CLIP,
          background: "linear-gradient(118deg, rgba(255,255,255,.22) 0 28%, transparent 46%)",
          mixBlendMode: "soft-light",
        }} />
        {/* collar */}
        <div style={{
          position: "absolute", left: "50%", top: "10%", transform: "translateX(-50%)",
          width: "20%", height: "9%", background: c2,
          clipPath: "polygon(0 0, 100% 0, 78% 100%, 50% 60%, 22% 100%)",
        }} />
        {/* number */}
        {num ? (
          <div style={{
            position: "absolute", inset: 0, display: "grid", placeItems: "center",
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: "44%", color: ink, opacity: 0.95, paddingTop: "9%",
            letterSpacing: "-.02em",
          }}>{num}</div>
        ) : null}
      </div>
    );
  }

  function Shorts({ c1, c2, scale = 1, top = 50, left = 50 }) {
    return (
      <div style={{
        position: "absolute", left: left + "%", top: top + "%",
        transform: `translate(-50%,-50%) scale(${scale})`,
        width: "46%", aspectRatio: "1 / 0.92", zIndex: 1,
      }}>
        <div style={{
          position: "absolute", inset: 0, clipPath: SHORTS_CLIP,
          background: c1, filter: "drop-shadow(0 14px 20px rgba(20,18,12,.26))",
        }} />
        {/* waistband */}
        <div style={{
          position: "absolute", inset: 0, clipPath: SHORTS_CLIP,
          background: `linear-gradient(180deg, ${c2} 0 9%, transparent 9%)`,
        }} />
        {/* side stripe */}
        <div style={{
          position: "absolute", inset: 0, clipPath: SHORTS_CLIP,
          background: `linear-gradient(90deg, transparent 0 16%, ${c2} 16% 21%, transparent 21% 79%, ${c2} 79% 84%, transparent 84%)`,
          opacity: 0.9,
        }} />
        <div style={{
          position: "absolute", inset: 0, clipPath: SHORTS_CLIP,
          background: "linear-gradient(118deg, rgba(255,255,255,.2) 0 30%, transparent 48%)",
          mixBlendMode: "soft-light",
        }} />
      </div>
    );
  }

  function Boot({ c1, c2, scale = 1 }) {
    const studs = [22, 38, 54, 70, 86];
    return (
      <div style={{
        position: "absolute", left: "50%", top: "52%",
        transform: `translate(-50%,-50%) rotate(-4deg) scale(${scale})`,
        width: "78%", aspectRatio: "1 / 0.78", zIndex: 2,
      }}>
        {/* upper */}
        <div style={{
          position: "absolute", inset: 0, clipPath: BOOT_CLIP,
          background: `linear-gradient(160deg, ${c1} 0 60%, ${c2} 100%)`,
          filter: "drop-shadow(0 16px 22px rgba(20,18,12,.3))",
        }} />
        {/* swoosh-free accent band */}
        <div style={{
          position: "absolute", inset: 0, clipPath: BOOT_CLIP,
          background: `linear-gradient(118deg, transparent 0 40%, ${c2} 40% 50%, transparent 50%)`,
          opacity: 0.85,
        }} />
        {/* laces hint */}
        <div style={{
          position: "absolute", left: "34%", top: "30%", width: "24%", height: "16%",
          background: `repeating-linear-gradient(118deg, ${c2} 0 2px, transparent 2px 7px)`,
          clipPath: "polygon(0 30%, 100% 0, 100% 70%, 0 100%)", opacity: 0.7,
        }} />
        {/* sole */}
        <div style={{
          position: "absolute", left: "3%", right: "3%", bottom: "16%", height: "10%",
          background: "#16150F", borderRadius: "0 0 6px 8px",
        }} />
        {/* studs */}
        {studs.map((x) => (
          <div key={x} style={{
            position: "absolute", left: x + "%", bottom: "8%",
            width: "4%", height: "7%", background: "#16150F", borderRadius: "0 0 40% 40%",
          }} />
        ))}
        <div style={{
          position: "absolute", inset: 0, clipPath: BOOT_CLIP,
          background: "linear-gradient(120deg, rgba(255,255,255,.24) 0 26%, transparent 44%)",
          mixBlendMode: "soft-light",
        }} />
      </div>
    );
  }

  function KitGraphic({ kit, className = "" }) {
    if (!kit) return null;
    const { kind = "jersey", pattern = "solid", c1 = "#fff", c2 = "#111", num } = kit;
    return (
      <div className={"kitg " + className} style={{
        position: "absolute", inset: 0, overflow: "hidden",
        background: "radial-gradient(120% 90% at 50% 22%, #F2EFE9 0%, #E4DFD6 52%, #D2CCC0 100%)",
      }}>
        {/* floor shadow */}
        <div style={{
          position: "absolute", left: "50%", bottom: "10%", transform: "translateX(-50%)",
          width: "58%", height: "8%", background: "radial-gradient(closest-side, rgba(20,18,12,.22), transparent)",
          filter: "blur(4px)",
        }} />
        {kind === "jersey" && <Jersey pattern={pattern} c1={c1} c2={c2} num={num} />}
        {kind === "shorts" && <Shorts c1={c1} c2={c2} scale={1.5} />}
        {kind === "boot" && <Boot c1={c1} c2={c2} />}
        {kind === "kit" && (
          <>
            <Jersey pattern={pattern} c1={c1} c2={c2} num={num} scale={0.84} top={40} />
            <Shorts c1={c1} c2={c2} scale={0.96} top={76} left={50} />
          </>
        )}
      </div>
    );
  }

  window.KitGraphic = KitGraphic;
})();
