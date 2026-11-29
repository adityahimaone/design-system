"use client";

/* Footer F3 · Frozen Specimen — Hero C turned around.
   Renders the exact same Reachable crowd + beacon + parabolic emerald arc +
   mid-flight envelope + reply bubble, held completely still on deterministic
   seed 11 (zero animation loop) as a quiet closing specimen plate. */
import { useEffect, useRef } from "react";
import { DEFAULT_REACH_DATA, REACHABLE_PEEPS, type Reach } from "./cold-email-crowd-hero";

const FOOTER_CSS = `
.rcf-wrap{
  position:relative;
  border-top:1px solid var(--rc-rule,rgba(43,46,40,.1));
  background:var(--rc-surface-page,#F5F9F4);
  color:var(--rc-text-primary,#2B2E28);
  font-family:var(--rc-font-reading,'DM Sans',sans-serif);
}
.rcf-stage{
  position:relative;
  width:100%;
  height:340px;
  overflow:hidden;
  background:var(--rc-surface-page,#F5F9F4);
  --ac:46,125,91;
  --panel:var(--rc-surface-plate,#FFFFFF);
  --btn-border:rgba(43,46,40,.11);
}
[data-reachable="night"] .rcf-stage{
  --ac:64,168,122;
  --panel:#16221C;
  --btn-border:rgba(245,249,244,.14);
}
.rcf-stage .bg{position:absolute;inset:0;overflow:hidden}
.rcf-stage .bg i{position:absolute;border-radius:50%;filter:blur(72px);opacity:.18}
[data-reachable="night"] .rcf-stage .bg i{opacity:.32}
.rcf-stage .b1{left:-10%;top:22%;width:54%;height:110%;background:#b5d98c}
.rcf-stage .b2{left:30%;top:36%;width:52%;height:96%;background:#8cc5a6}
.rcf-stage .b3{right:-12%;top:18%;width:54%;height:110%;background:#c6e4f1}
[data-reachable="night"] .rcf-stage .b1{background:#1e4a34}
[data-reachable="night"] .rcf-stage .b2{background:#193e30}
[data-reachable="night"] .rcf-stage .b3{background:#18323e}
.rcf-stage .fx{position:absolute;z-index:3;inset:0;width:100%;height:100%;pointer-events:none}
.rcf-stage .crowd{position:absolute;z-index:2;left:0;right:0;top:76px;height:264px;pointer-events:none}
.rcf-stage .pw{position:absolute;left:0}
.rcf-stage .pe{width:100%;height:100%;transform-origin:50% 88%}
.rcf-stage .pw img{display:block;width:100%;height:100%}
[data-reachable="night"] .rcf-stage .pw img{opacity:.85}
.rcf-stage .beacon{position:absolute;z-index:5;left:50%;top:28px;width:52px;height:52px;margin-left:-26px}
.rcf-stage .btile{
  width:100%;height:100%;border-radius:16px;background:rgb(var(--ac));
  display:grid;place-items:center;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 0 5px rgba(255,255,255,.55),0 14px 28px -10px rgba(var(--ac),.68);
}
[data-reachable="night"] .rcf-stage .btile{
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 0 0 5px rgba(14,22,18,.7),0 14px 28px -10px rgba(0,0,0,.78);
}
.rcf-stage .btile img{width:26px;height:26px;display:block}
.rcf-stage .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none}
.rcf-stage .cen{position:absolute;left:0;bottom:0;transform:translateX(-50%);width:max-content}
.rcf-stage .tbox{
  position:relative;display:flex;align-items:center;gap:8px;height:34px;
  padding:0 12px 0 7px;border-radius:11px;background:var(--panel);
  border:1px solid var(--btn-border);
  box-shadow:0 14px 32px -14px rgba(20,30,24,.36);
  font-size:12.5px;font-weight:600;white-space:nowrap;
}
.rcf-stage .tbox::after{
  content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;
  background:var(--panel);border-right:1px solid var(--btn-border);border-bottom:1px solid var(--btn-border);
  transform:rotate(45deg);
}
.rcf-stage .tg{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:6px;font-size:11.5px;font-weight:500}
.rcf-stage .tg.caution{color:#7A5A12;background:#FBF3DB}
.rcf-stage .tg.route{color:#1C6B3A;background:#DBEDDB}
.rcf-stage .tg.plain{color:#4B4A47;background:#EFEFED}
[data-reachable="night"] .rcf-stage .tg.caution{color:#F3CA6B;background:rgba(196,139,26,.22)}
[data-reachable="night"] .rcf-stage .tg.route{color:#8BE0B7;background:rgba(46,125,91,.28)}
[data-reachable="night"] .rcf-stage .tg.plain{color:#D0D7D1;background:rgba(245,249,244,.12)}
.rcf-stamp{
  position:absolute;z-index:6;left:24px;bottom:14px;
  font-family:var(--rc-font-mono,'JetBrains Mono',monospace);
  font-size:11px;letter-spacing:.04em;
  color:var(--rc-muted,#5C6158);
  background:var(--panel);
  border:1px solid var(--btn-border);
  padding:4px 10px;border-radius:8px;
}
.rcf-colophon{
  border-top:1px solid var(--rc-rule,rgba(43,46,40,.1));
  max-width:1240px;margin:0 auto;padding:36px 24px 48px;
  display:grid;grid-template-columns:1.2fr 1fr auto;gap:28px;align-items:center;
}
.rcf-colophon .brand-row{display:flex;align-items:center;gap:12px}
.rcf-colophon .brand-row img{height:28px;width:auto;display:block}
.rcf-colophon .meta{font-size:13.5px;line-height:1.55;color:var(--rc-muted,#5C6158);margin:10px 0 0;max-width:46ch}
.rcf-colophon .links{display:flex;flex-wrap:wrap;gap:16px;font-size:13.5px;font-weight:500}
.rcf-colophon .links a{color:var(--rc-text-primary,#2B2E28);opacity:.78;transition:opacity .18s}
.rcf-colophon .links a:hover{opacity:1;text-decoration:underline;text-underline-offset:4px}
.rcf-colophon .top-btn{
  display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 16px;
  border-radius:10px;background:var(--rc-signal,#2E7D5B);color:#fff;
  font-size:13.5px;font-weight:600;text-decoration:none;
  transition:background .18s;
}
.rcf-colophon .top-btn:hover{background:var(--rc-forest,#216145)}
@media (max-width:860px){
  .rcf-colophon{grid-template-columns:1fr;gap:20px}
}
`;

export function ReachableFrozenFooter({ data = DEFAULT_REACH_DATA }: { data?: Reach[] }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fx = stage.querySelector(".fx") as HTMLCanvasElement;
    const crowd = stage.querySelector(".crowd") as HTMLElement;
    const g = fx.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);

    const drawFrozen = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      fx.width = W * dpr;
      fx.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clear previous frozen elements
      crowd.innerHTML = "";
      stage.querySelectorAll(".tip").forEach((n) => n.remove());

      let seed = 11;
      const rnd = () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };

      const AC =
        getComputedStyle(stage).getPropertyValue("--ac").trim() || "46,125,91";
      const COL = `rgb(${AC})`;
      const al = (o: number) => `rgba(${AC},${o})`;
      const BY = 54;
      const TOP = 76;
      const BH = 264;

      const P: any[] = [];
      for (let i = 0; i < 28; i++) {
        const t = 34 + rnd() * 52;
        const depth = (t - 34) / 52;
        const w = 118 + (t - 34) * 2.1;
        const h = w * 1.35;
        const dir = rnd() < 0.5 ? 1 : -1;
        const x = 4 + (i / 27) * 92 + (rnd() - 0.5) * 4;
        const px = (x / 100) * W;
        const el = document.createElement("div");
        el.className = "pw";
        el.style.cssText = `top:${t.toFixed(1)}%;width:${w.toFixed(
          1
        )}px;height:${h.toFixed(1)}px;z-index:${t | 0}`;
        const pe = document.createElement("div");
        pe.className = "pe";
        pe.style.transform = `translate3d(${(px - w / 2).toFixed(1)}px,${(
          -h / 2
        ).toFixed(1)}px,0)`;
        const img = document.createElement("img");
        img.alt = "";
        img.draggable = false;
        img.decoding = "async";
        img.src = REACHABLE_PEEPS[(rnd() * REACHABLE_PEEPS.length) | 0];
        img.style.filter = `blur(${Math.max(0, (74 - t) * 0.045).toFixed(
          2
        )}px) contrast(${(0.38 + 0.28 * depth).toFixed(2)}) brightness(${(
          1 /
          (0.68 + 0.15 * depth)
        ).toFixed(2)})`;
        img.style.transform = `scaleX(${dir})`;
        pe.appendChild(img);
        el.appendChild(pe);
        crowd.appendChild(el);
        P.push({ el, img, px, t, w, h, dir });
      }

      // Pick two deterministic targets (one left, one right) for the frozen frame
      const leftTarget =
        P.find((p) => p.px > W * 0.18 && p.px < W * 0.36 && p.t > 52) || P[6];
      const rightTarget =
        P.find((p) => p.px > W * 0.64 && p.px < W * 0.84 && p.t > 52) || P[20];

      const targets = [
        { p: leftTarget, d: data[0], mode: "flight" as const },
        { p: rightTarget, d: data[1], mode: "reply" as const },
      ];

      g.clearRect(0, 0, W, H);
      for (const item of targets) {
        const { p, d, mode } = item;
        p.el.style.zIndex = "200";
        p.img.style.filter =
          mode === "reply" ? `drop-shadow(0 0 12px ${al(0.55)})` : "none";
        p.img.style.transform = `scaleX(${p.dir}) scale(1.06)`;

        const hx = p.px;
        const hy = TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3;
        const P0 = [W / 2, BY];
        const P1 = [(P0[0] + hx) / 2, Math.min(BY, hy) - 28];
        const B = (u: number) => {
          const v = 1 - u;
          return [
            v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
            v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
          ];
        };

        // Arc thread
        g.save();
        g.strokeStyle = COL;
        g.lineWidth = 1.4;
        g.globalAlpha = mode === "flight" ? 0.6 : 0.4;
        if (mode === "flight") g.setLineDash([3, 6]);
        g.beginPath();
        for (let i = 0; i <= 28; i++) {
          const q = B(i / 28);
          i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]);
        }
        g.stroke();
        g.restore();

        if (mode === "flight") {
          // Envelope held mid-flight at u = 0.62
          const q = B(0.62);
          const q2 = B(0.64);
          const dx = q2[0] - q[0];
          const rot =
            Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) *
            (dx >= 0 ? 1 : -1) *
            0.55;
          g.save();
          g.translate(q[0], q[1]);
          g.rotate(rot);
          g.shadowColor = al(0.5);
          g.shadowBlur = 14;
          g.fillStyle = "#fff";
          g.strokeStyle = COL;
          g.lineWidth = 2;
          g.lineJoin = "round";
          g.beginPath();
          g.roundRect(-14, -9.5, 28, 19, 4);
          g.fill();
          g.shadowBlur = 0;
          g.stroke();
          g.beginPath();
          g.moveTo(-11.5, -6.5);
          g.lineTo(0, 2.2);
          g.lineTo(11.5, -6.5);
          g.stroke();
          g.restore();
        } else {
          // Return pulse dot
          const q = B(0.36);
          g.save();
          g.shadowColor = al(0.75);
          g.shadowBlur = 10;
          g.fillStyle = COL;
          g.beginPath();
          g.arc(q[0], q[1], 5.5, 0, Math.PI * 2);
          g.fill();
          g.shadowBlur = 0;
          g.fillStyle = "#fff";
          g.beginPath();
          g.arc(q[0], q[1], 2.2, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }

        // Frozen tooltip bubble
        const tip = document.createElement("div");
        tip.className = "tip";
        tip.style.transform = `translate(${hx.toFixed(1)}px,${(
          hy -
          p.h * 0.22 -
          12
        ).toFixed(1)}px)`;
        tip.innerHTML =
          mode === "flight"
            ? `<div class="cen"><div class="tbox"><span class="tg ${d.tc}">${d.tag}</span>${d.signal}</div></div>`
            : `<div class="cen"><div class="tbox"><span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”</div></div>`;
        stage.appendChild(tip);
      }
    };

    drawFrozen();
    const ro = new ResizeObserver(drawFrozen);
    ro.observe(stage);

    const mo = new MutationObserver(drawFrozen);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-reachable"],
    });

    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [data]);

  return (
    <footer className="rcf-wrap" aria-label="Reachable frozen specimen footer">
      <style>{FOOTER_CSS}</style>
      <div className="rcf-stage" ref={stageRef} aria-hidden="true">
        <div className="bg">
          <i className="b1" />
          <i className="b2" />
          <i className="b3" />
        </div>
        <div className="crowd" />
        <canvas className="fx" />
        <div className="beacon">
          <div className="btile">
            <img src="/brand/reachable/mark-reverse.svg" alt="" />
          </div>
        </div>
        <div className="rcf-stamp">
          F3 · FROZEN SPECIMEN · SEED 11 · FRAME 438 · ZERO LOOP
        </div>
      </div>
      <div className="rcf-colophon">
        <div>
          <div className="brand-row">
            <img
              src="/brand/reachable/lockup.svg"
              alt="Reachable"
              className="rc-logo-day"
            />
            <img
              src="/brand/reachable/lockup-reverse.svg"
              alt="Reachable"
              className="rc-logo-night"
            />
          </div>
          <p className="meta">
            Case 28 · Botanical sage ground, optical glass controls, Source Serif
            4 display, DM Sans UI, JetBrains Mono figures, and one forest-emerald
            route arc.
          </p>
        </div>
        <nav className="links" aria-label="Specification exports">
          <a href="/brand/reachable/DESIGN.md">DESIGN.md</a>
          <a href="/brand/reachable/tokens.json">tokens.json</a>
          <a href="/brand/reachable/reachable-figma.html">Figma HTML</a>
          <a href="/brand/reachable/reachable-brandkit.webp">6-Panel Board</a>
          <a href="/">All Cases</a>
        </nav>
        <a className="top-btn" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default ReachableFrozenFooter;
