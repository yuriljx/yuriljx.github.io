"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { callusVisuals, localize, type Locale } from "../content";
import { useLightbox } from "./Lightbox";
import { tx, useOnScreen, useReducedMotion } from "./hooks";

const panels = [
  {
    id: "growth",
    tab: localize("Field growth", "田间生长", "圃場の成長"),
    caption: localize(
      "I measured berry diameter from field photos and traced growth through the season. The mean absolute error was 0.8 mm against caliper measurements of 89 berries.",
      "我用田间照片追踪果径的季节变化。与 89 颗葡萄的卡尺实测值相比，平均绝对误差为 0.8 毫米。",
      "圃場写真から果粒径の推移を追跡しました。89粒のノギス実測値に対する平均絶対誤差は0.8 mmでした。",
    ),
    facts: ["mAP50 0.931", "R² 0.97", "MAE 0.8 mm"],
    href: "#research-field",
  },
  {
    id: "ploidy",
    tab: localize("Ploidy", "倍性", "倍数性"),
    caption: localize(
      "I combined flow cytometry and chemical analysis to link ploidy to fruit composition and reproductive traits in haskap.",
      "我结合流式细胞术与化学分析，揭示蓝靛果倍性与果实成分、繁殖性状的联系。",
      "フローサイトメトリーと化学分析を組み合わせ、ハスカップの倍数性と果実成分、繁殖特性との関係を明らかにしました。",
    ),
    facts: ["FCM", "GC–MS", localize("3 papers", "3 篇论文", "論文3報")],
    href: "#research-ploidy",
  },
  {
    id: "callus",
    tab: localize("Callus", "愈伤组织", "カルス"),
    caption: localize(
      "I built CallusTrack to trace individual rice calli across dates and study the earliest signs of green shoot formation.",
      "我开发了 CallusTrack，跨日期追踪每块水稻愈伤组织，研究绿苗分化的早期信号。",
      "開発したCallusTrackでイネのカルスを一つずつ追跡し、緑色シュート形成の初期兆候を調べています。",
    ),
    facts: [localize("Time series", "时序图像", "時系列画像"), localize("Segmentation", "图像分割", "領域分割"), localize("Tracking", "个体追踪", "個体追跡")],
    href: "#research-rice",
  },
] as const;

type PanelId = (typeof panels)[number]["id"];

const label = {
  figure: localize("RESEARCH HIGHLIGHTS", "研究亮点", "研究ハイライト"),
  schematic: localize("Method diagram", "方法示意图", "手法の模式図"),
  more: localize("Read more", "了解更多", "詳しく見る"),
  pick: localize("Choose a figure", "选择图示", "図を選択"),
  days: localize("Days", "天数", "日数"),
  diameter: localize("Relative diameter", "相对直径", "相対果粒径"),
  dna: localize("Relative DNA content", "相对 DNA 含量", "相対DNA量"),
  aneuploid: localize("aneuploid", "非整倍体", "異数体"),
  morphology: localize("Morphology", "形态", "形態"),
  reproduction: localize("Reproduction", "繁殖", "繁殖"),
  chemistry: localize("Fruit chemistry", "果实化学", "果実成分"),
  quality: localize("Integrated quality", "综合品质", "総合品質"),
  review: localize("CallusTrack · Segmentation", "CallusTrack · 愈伤组织分割", "CallusTrack・領域分割"),
  expand: localize("Enlarge the CallusTrack screenshot", "放大 CallusTrack 截图", "CallusTrackの画面を拡大"),
};

/* --- Growth panel --------------------------------------------------- */

const growth = (t: number) => 0.52 / (1 + Math.exp(-0.13 * (t - 24))) + 0.43 / (1 + Math.exp(-0.12 * (t - 80)));
const noise = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return (x - Math.floor(x) - 0.5) * 0.075;
};

function GrowthPanel({ locale }: { locale: Locale }) {
  const W = 460;
  const H = 380;
  const pad = { l: 40, r: 12, t: 30, b: 42 };
  const sx = (t: number) => pad.l + (t / 120) * (W - pad.l - pad.r);
  const sy = (y: number) => H - pad.b - y * (H - pad.t - pad.b);

  const points = useMemo(
    () => Array.from({ length: 23 }, (_, i) => {
      const t = 5 + i * 5;
      return { t, y: Math.max(0.02, Math.min(1, growth(t) + noise(i))) };
    }),
    [],
  );
  const curve = useMemo(() => {
    const steps = 96;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const t = (i / steps) * 120;
      return `${i ? "L" : "M"}${sx(t).toFixed(1)},${sy(growth(t)).toFixed(1)}`;
    }).join("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stages = [
    { from: 0, to: 42, name: "I" },
    { from: 42, to: 62, name: "II" },
    { from: 62, to: 120, name: "III" },
  ];

  return (
    <svg className="lf-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tx(panels[0].caption, locale)}>
      {stages.map((stage, index) => (
        <g key={stage.name}>
          <rect className={`lf-band ${index % 2 ? "alt" : ""}`} x={sx(stage.from)} y={pad.t} width={sx(stage.to) - sx(stage.from)} height={H - pad.t - pad.b} />
          <text className="lf-stage" x={(sx(stage.from) + sx(stage.to)) / 2} y={pad.t + 14} textAnchor="middle">{stage.name}</text>
        </g>
      ))}
      <path className="lf-axis" d={`M${pad.l},${pad.t} V${H - pad.b} H${W - pad.r}`} />
      {[0, 30, 60, 90, 120].map((t) => (
        <g key={t}>
          <path className="lf-tick" d={`M${sx(t)},${H - pad.b} v4`} />
          <text className="lf-tick-label" x={sx(t)} y={H - pad.b + 16} textAnchor="middle">{t}</text>
        </g>
      ))}
      {[0, 0.5, 1].map((y) => (
        <text key={y} className="lf-tick-label" x={pad.l - 8} y={sy(y) + 3} textAnchor="end">{y}</text>
      ))}
      <text className="lf-axis-label" x={W - pad.r} y={H - 6} textAnchor="end">{tx(label.days, locale)}</text>
      <text className="lf-axis-label" x={pad.l} y={14}>{tx(label.diameter, locale)}</text>

      {/* detection inset */}
      <g className="lf-inset" transform={`translate(${pad.l + 14} ${pad.t + 28})`}>
        <rect className="lf-inset-frame" width="118" height="78" />
        {[[30, 40, 13], [62, 30, 15], [88, 50, 12], [56, 58, 11]].map(([cx, cy, r], i) => (
          <g key={i} style={{ "--d": `${i * 120}ms` } as CSSProperties}>
            <circle className="lf-berry" cx={cx} cy={cy} r={r} />
            <rect className="lf-bbox" x={cx - r - 3} y={cy - r - 3} width={(r + 3) * 2} height={(r + 3) * 2} />
          </g>
        ))}
        <text className="lf-inset-label" x="4" y="74">YOLOv8</text>
      </g>

      {points.map((p, i) => (
        <circle
          key={p.t}
          className="lf-point"
          cx={sx(p.t)}
          cy={sy(p.y)}
          r={3.4}
          style={{ "--d": `${250 + i * 45}ms` } as CSSProperties}
        />
      ))}
      <path className="lf-curve" d={curve} pathLength={1} />
    </svg>
  );
}

/* --- Ploidy panel --------------------------------------------------- */

function gaussianPath(mu: number, sigma: number, amp: number, sx: (x: number) => number, sy: (y: number) => number) {
  const parts: string[] = [];
  for (let x = mu - sigma * 3.2; x <= mu + sigma * 3.2; x += sigma / 6) {
    const y = amp * Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma));
    parts.push(`${parts.length ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
  }
  parts.push(`L${sx(mu + sigma * 3.2).toFixed(1)},${sy(0).toFixed(1)} L${sx(mu - sigma * 3.2).toFixed(1)},${sy(0).toFixed(1)} Z`);
  return parts.join(" ");
}

function PloidyPanel({ locale }: { locale: Locale }) {
  const W = 460;
  const H = 380;
  const plot = { l: 30, r: 440, t: 44, b: 210 };
  const sx = (x: number) => plot.l + ((x - 20) / 160) * (plot.r - plot.l);
  const sy = (y: number) => plot.b - y * (plot.b - plot.t);
  const peaks = [
    { mu: 62, sigma: 7, amp: 0.92, cls: "p2", name: "2x" },
    { mu: 124, sigma: 9, amp: 0.78, cls: "p4", name: "4x" },
    { mu: 96, sigma: 8, amp: 0.46, cls: "pa", name: tx(label.aneuploid, locale) },
  ];
  const traits = [label.morphology, label.reproduction, label.chemistry, label.quality];

  return (
    <svg className="lf-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tx(panels[1].caption, locale)}>
      <path className="lf-axis" d={`M${plot.l},${plot.t - 10} V${plot.b} H${plot.r}`} />
      <text className="lf-axis-label" x={plot.r} y={plot.b + 18} textAnchor="end">{tx(label.dna, locale)}</text>
      <text className="lf-axis-label" x={plot.l} y={18}>FCM</text>
      {peaks.map((peak, i) => (
        <g key={peak.cls} className={`lf-peak ${peak.cls}`} style={{ "--d": `${200 + i * 260}ms` } as CSSProperties}>
          <path d={gaussianPath(peak.mu, peak.sigma, peak.amp, sx, sy)} />
          <text x={sx(peak.mu)} y={sy(peak.amp) - 8} textAnchor="middle">{peak.name}</text>
        </g>
      ))}
      <path className="lf-link" d={`M235,${plot.b + 24} V${plot.b + 44}`} pathLength={1} style={{ "--d": "900ms" } as CSSProperties} />
      <path className="lf-arrow" d={`M229,${plot.b + 38} L235,${plot.b + 46} L241,${plot.b + 38}`} style={{ "--d": "1300ms" } as CSSProperties} />
      {traits.map((trait, i) => {
        const x = i % 2 ? 240 : 30;
        const y = i < 2 ? 266 : 316;
        return (
          <g key={i} className="lf-trait" style={{ "--d": `${1000 + i * 160}ms` } as CSSProperties}>
            <rect x={x} y={y} width="190" height="38" />
            <text x={x + 14} y={y + 24}>{tx(trait, locale)}</text>
          </g>
        );
      })}
    </svg>
  );
}

function CallusPanel({ locale }: { locale: Locale }) {
  const openLightbox = useLightbox();
  const panel = callusVisuals[0];

  return (
    <button
      className="lf-review"
      type="button"
      aria-label={tx(label.expand, locale)}
      onClick={() => openLightbox({ title: "CallusTrack", items: callusVisuals, index: 0 })}
    >
      <Image unoptimized src={panel.src} width={panel.width} height={panel.height} alt={tx(panel.alt, locale)} />
      <span>{tx(panel.caption, locale)}</span>
    </button>
  );
}

/* --- Wrapper -------------------------------------------------------- */

export default function LiveFigure({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<PanelId>("growth");
  const [hovering, setHovering] = useState(false);
  const [manual, setManual] = useState(false);
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.15);
  const reduced = useReducedMotion();

  const index = panels.findIndex((panel) => panel.id === active);
  const panel = panels[index];
  const autoplay = !reduced && !hovering && !manual && onScreen;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setActive(panels[(index + 1) % panels.length].id), 8200);
    return () => window.clearTimeout(timer);
  }, [autoplay, index]);

  return (
    <div
      className="live-figure"
      ref={ref}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="lf-head">
        <div className="lf-topline">
          <span className="lf-code">{tx(label.figure, locale)}</span>
          <small>{tx(active === "callus" ? label.review : label.schematic, locale)}</small>
        </div>
        <div className="lf-tabs" role="tablist" aria-label={tx(label.pick, locale)}>
          {panels.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`lf-tab-${item.id}`}
              aria-selected={item.id === active}
              aria-controls="lf-panel"
              className={item.id === active ? "active" : ""}
              onClick={() => {
                setManual(true);
                setActive(item.id);
              }}
            >
              {tx(item.tab, locale)}
              {item.id === active && autoplay && <i className="lf-progress" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      <div className="lf-body" id="lf-panel" role="tabpanel" aria-labelledby={`lf-tab-${active}`} key={active}>
        {active === "growth" && <GrowthPanel locale={locale} />}
        {active === "ploidy" && <PloidyPanel locale={locale} />}
        {active === "callus" && <CallusPanel locale={locale} />}
      </div>
      <div className="lf-foot">
        <p>{tx(panel.caption, locale)}</p>
        <div className="lf-facts">
          {panel.facts.map((fact) => <span key={typeof fact === "string" ? fact : fact.en}>{typeof fact === "string" ? fact : tx(fact, locale)}</span>)}
          <a href={panel.href}>{tx(label.more, locale)} →</a>
        </div>
      </div>
    </div>
  );
}
