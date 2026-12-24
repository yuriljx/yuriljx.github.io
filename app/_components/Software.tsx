"use client";

import { useState } from "react";
import { localize, openSoftware, researchTools, type Locale } from "../content";
import { useLightbox } from "./Lightbox";
import { ArrowOut, Expand } from "./icons";
import { tx } from "./hooks";

const ui = {
  title: localize("Software", "研究软件", "ソフトウェア"),
  intro: localize(
    "I release the tools I build for my research. Use them to measure grape growth, compare genomic predictions and track rice calli across images.",
    "我把研究中开发的工具开放给同行，用它们测量葡萄生长、比较基因组预测结果，或连续追踪水稻愈伤组织。",
    "研究で開発したソフトウェアを公開しています。ブドウの生長計測、ゲノム予測の比較、イネカルスの時系列追跡に使えます。",
  ),
  open: localize("Open software", "开放软件", "公開ソフトウェア"),
  tools: localize("Rice research tools", "水稻研究工具", "イネ研究ツール"),
  toolsNote: localize(
    "Four tools connect breeding records, genome searches, cultivar comparisons and sample analysis.",
    "四款工具覆盖育种记录、基因组资源检索、品种性状比较和样本分析。",
    "育種記録の管理、ゲノム情報の検索、品種間の形質比較、試料の解析に取り組む4つのツールです。",
  ),
  showcase: localize("Explore project", "查看项目", "プロジェクトを見る"),
  images: localize("View images", "查看图片", "画像を見る"),
  figure: localize("Figure", "图", "図"),
  results: localize("Accuracy metrics ready for comparison", "可直接比较预测准确度", "予測精度を比較"),
  inputs: localize("Input files verified", "输入文件核对完成", "入力ファイルを確認"),
  cells: localize("4,940 prediction cells scored", "已评估 4,940 个预测单元", "4,940セルの予測結果を評価"),
  rows: localize("9,240 rows of metrics exported", "已导出 9,240 行指标", "評価指標を9,240行出力"),
  datasets: localize("rice NAM · MAGIC · IRRI comparisons", "水稻 NAM · MAGIC · IRRI 比较", "イネ NAM・MAGIC・IRRI 比較"),
};

function ReproductionPanel({ locale }: { locale: Locale }) {
  return (
    <div className="repro-panel" aria-hidden="true">
      <div className="repro-bar"><i /><i /><i /><span>reproduce.py</span></div>
      <pre>
        <span className="repro-line"><b>$</b> python reproduce.py &lt;NAM workbook&gt; &lt;IRRI zip&gt; &lt;new output dir&gt;</span>
        <span className="repro-line muted"># {tx(ui.datasets, locale)}</span>
        <span className="repro-line ok">✓ {tx(ui.inputs, locale)}</span>
        <span className="repro-line ok">✓ {tx(ui.cells, locale)}</span>
        <span className="repro-line ok">✓ {tx(ui.rows, locale)}</span>
        <span className="repro-line muted">  {tx(ui.results, locale)}</span>
      </pre>
      <div className="repro-badges"><span>v1.0.0</span><span>DOI 10.5281/zenodo.23438608</span><span>MIT · CC BY 4.0</span></div>
    </div>
  );
}

function OpenSoftwareCard({ project, locale }: { project: (typeof openSoftware)[number]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const openLightbox = useLightbox();
  const visual = project.visuals[active];

  return (
    <article className="open-card" id={project.slug === "callustrack" ? "tool-callustrack" : `software-${project.slug}`} data-reveal>
      <div className="open-media">
        {project.visuals.length ? (
          <>
            <button
              type="button"
              className="open-image"
              onClick={() => openLightbox({ title: project.title, items: project.visuals, index: active })}
              aria-label={`${tx(ui.images, locale)}: ${project.title}`}
            >
              <img src={visual.src} alt={tx(visual.alt, locale)} width={visual.width} height={visual.height} loading="lazy" decoding="async" key={visual.src} />
              <span className="mosaic-expand" aria-hidden="true"><Expand /></span>
            </button>
            <div className="open-selector">
              {project.visuals.map((item, i) => (
                <button
                  type="button"
                  key={item.src}
                  className={i === active ? "active" : ""}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <span>{tx(ui.figure, locale)} {i + 1}</span>
                  <small>{tx(item.caption, locale)}</small>
                </button>
              ))}
            </div>
          </>
        ) : (
          <ReproductionPanel locale={locale} />
        )}
      </div>
      <div className="open-copy">
        <span className="software-status">{tx(project.meta, locale)}</span>
        <h4>{project.title}</h4>
        <p>{tx(project.summary, locale)}</p>
        <ul>{project.points.map((point) => <li key={point.en}>{tx(point, locale)}</li>)}</ul>
        <div className="tag-row">{project.stack.map((item) => <small key={typeof item === "string" ? item : item.en}>{typeof item === "string" ? item : tx(item, locale)}</small>)}</div>
        <div className="open-links">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {typeof link.label === "string" ? link.label : tx(link.label, locale)} <ArrowOut />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Software({ locale }: { locale: Locale }) {
  const openLightbox = useLightbox();

  return (
    <section className="section-block" id="software" aria-labelledby="software-title">
      <div className="section-heading split" data-reveal>
        <h2 id="software-title">{tx(ui.title, locale)}</h2>
        <p>{tx(ui.intro, locale)}</p>
      </div>

      <h3 className="sub-heading" data-reveal>{tx(ui.open, locale)}<small>{openSoftware.length}</small></h3>
      <div className="open-list">
        {openSoftware.map((project) => <OpenSoftwareCard project={project} locale={locale} key={project.slug} />)}
      </div>

      <div className="tools-head" data-reveal>
        <h3 className="sub-heading">{tx(ui.tools, locale)}<small>{researchTools.length}</small></h3>
        <p>{tx(ui.toolsNote, locale)}</p>
      </div>
      <ul className="tool-grid">
        {researchTools.map((tool, index) => (
          <li className="tool-card" id={`tool-${tool.slug}`} key={tool.slug} data-reveal style={{ "--i": index } as React.CSSProperties}>
            <button
              type="button"
              className="tool-thumb"
              onClick={() => openLightbox({ title: tool.title, items: tool.visuals, index: 0 })}
              aria-label={`${tx(ui.images, locale)}: ${tool.title}`}
            >
              <img src={tool.visuals[0].src} alt={tx(tool.visuals[0].alt, locale)} width={tool.visuals[0].width} height={tool.visuals[0].height} loading="lazy" decoding="async" />
              <span className="tool-count"><Expand /></span>
            </button>
            <div className="tool-copy">
              <span className="tool-version">{tool.version}</span>
              <h4>{tool.title}</h4>
              <p>{tx(tool.summary, locale)}</p>
              <div className="tag-row">{tool.features.map((feature) => <small key={feature.en}>{tx(feature, locale)}</small>)}</div>
              <a className="tool-link" href={tool.link} target="_blank" rel="noreferrer">{tx(ui.showcase, locale)} <ArrowOut /></a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
