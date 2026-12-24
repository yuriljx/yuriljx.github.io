"use client";

import { Fragment, useMemo, useState, type ReactNode } from "react";
import {
  acceptedManuscripts,
  localize,
  manuscripts,
  profile,
  publications,
  publicationTopics,
  type Locale,
  type PublicationTopic,
} from "../content";
import { ArrowOut, Check, Copy } from "./icons";
import { tx } from "./hooks";

type Filter = "all" | "first" | PublicationTopic;

const ui = {
  title: localize("Publications", "论文发表", "論文"),
  intro: localize(
    "My four first-author articles span two problems in fruit breeding. Three link ploidy to haskap traits, and one measures grape growth from vineyard photographs.",
    "我的四篇第一作者论文聚焦果树育种中的两个问题。三篇系统解析蓝靛果倍性与性状的联系，一篇用田间照片量化葡萄果粒生长。",
    "筆頭著者論文4報のうち、3報でハスカップの倍数性と形質の関係を明らかにし、1報で圃場写真からブドウ果粒の生長を定量化しました。",
  ),
  all: localize("All", "全部", "すべて"),
  first: localize("First author", "第一作者", "筆頭著者"),
  firstBadge: localize("First author", "第一作者", "筆頭"),
  filterLabel: localize("Filter publications", "筛选论文", "論文を絞り込む"),
  showing: localize("Showing", "显示", "表示中"),
  of: localize("of", "/", "/"),
  copy: localize("Copy citation", "复制引用", "引用をコピー"),
  copied: localize("Copied", "已复制", "コピーしました"),
  code: localize("Code", "代码", "コード"),
  accepted: localize("Accepted for publication", "已接收待发表", "掲載決定"),
  review: localize("Preprints and manuscripts under review", "预印本与在审稿件", "プレプリント・査読中の論文"),
  scholar: localize("Full record on Google Scholar", "在 Google Scholar 查看完整记录", "Google Scholar で全記録を見る"),
  orcid: localize("ORCID record", "ORCID 记录", "ORCID 記録"),
};

/** Renders *italic* segments (species names) inside titles. */
function RichTitle({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? <i key={i}>{part.slice(1, -1)}</i> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

function Authors({ authors, self }: { authors: readonly string[]; self: number }) {
  const nodes: ReactNode[] = [];
  authors.forEach((author, i) => {
    if (i) nodes.push("; ");
    nodes.push(i === self ? <mark key={i}>{author}</mark> : author);
  });
  return <p className="paper-authors">{nodes}</p>;
}

function plainCitation(p: (typeof publications)[number]) {
  return `${p.authors.join("; ")} (${p.year}). ${p.title.replace(/\*/g, "")}. ${p.journal}, ${p.details}. https://doi.org/${p.doi}`;
}

export default function Publications({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [copied, setCopied] = useState<string | null>(null);

  const filters = useMemo(() => {
    const items: Array<{ id: Filter; label: string; count: number }> = [
      { id: "all", label: tx(ui.all, locale), count: publications.length },
      { id: "first", label: tx(ui.first, locale), count: publications.filter((p) => p.self === 0).length },
      ...publicationTopics.map((topic) => ({
        id: topic.id as Filter,
        label: tx(topic.label, locale),
        count: publications.filter((p) => p.topic === topic.id).length,
      })),
    ];
    return items;
  }, [locale]);

  const visible = publications.filter((p) =>
    filter === "all" ? true : filter === "first" ? p.self === 0 : p.topic === filter,
  );

  const copyCitation = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      window.setTimeout(() => setCopied((current) => (current === id ? null : current)), 1800);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section className="section-block" id="publications" aria-labelledby="publications-title">
      <div className="section-heading split" data-reveal>
        <h2 id="publications-title">{tx(ui.title, locale)}</h2>
        <p>{tx(ui.intro, locale)}</p>
      </div>

      <div className="filter-bar" role="toolbar" aria-label={tx(ui.filterLabel, locale)} data-reveal>
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? "active" : ""}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}<small>{item.count}</small>
          </button>
        ))}
        <span className="filter-status" aria-live="polite">
          {tx(ui.showing, locale)} {visible.length} {tx(ui.of, locale)} {publications.length}
        </span>
      </div>

      <ol className="publication-list" key={filter}>
        {visible.map((p, index) => (
          <li className={`publication-item ${p.self === 0 ? "is-first" : ""}`} key={p.id} style={{ "--i": index } as React.CSSProperties}>
            <a className="paper-thumb" href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
              <img src={p.thumb} alt={tx(p.thumbAlt, locale)} loading="lazy" decoding="async" width={1000} height={800} />
            </a>
            <div className="paper-copy">
              <div className="paper-labels">
                <time dateTime={p.year}>{p.year}</time>
                {p.self === 0 && <span className="first-badge">{tx(ui.firstBadge, locale)}</span>}
                <span className="topic-label">{tx(publicationTopics.find((t) => t.id === p.topic)!.label, locale)}</span>
              </div>
              <h3><a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer"><RichTitle text={p.title} /></a></h3>
              <Authors authors={p.authors} self={p.self} />
              <div className="paper-venue-line">
                <strong><i>{p.journal}</i>, {p.details}</strong>
                <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">DOI <ArrowOut /></a>
                {"code" in p && p.code && <a href={p.code} target="_blank" rel="noreferrer">{tx(ui.code, locale)} <ArrowOut /></a>}
                <button type="button" className="cite-button" onClick={() => copyCitation(p.id, plainCitation(p))}>
                  {copied === p.id ? <Check /> : <Copy />}
                  <span aria-live="polite">{copied === p.id ? tx(ui.copied, locale) : tx(ui.copy, locale)}</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {([
        { heading: ui.accepted, entries: acceptedManuscripts },
        { heading: ui.review, entries: manuscripts },
      ] as const).map(({ heading, entries }) => (
        <div className="manuscripts" key={heading.en} data-reveal>
          <h3 className="sub-heading">{tx(heading, locale)}<small>{entries.length}</small></h3>
          <ol>
            {entries.map((m) => (
              <li key={m.id}>
                <span className="ms-id">{m.id}</span>
                <div>
                  <p className="ms-title"><RichTitle text={m.title} /></p>
                  <Authors authors={m.authors} self={m.self} />
                  <p className="ms-venue">
                    <i>{m.journal}</i>
                    <span className="ms-status">{tx(m.status, locale)}</span>
                    {"preprint" in m && m.preprint && (
                      <a href={m.preprint.href} target="_blank" rel="noreferrer">{tx(m.preprint.label, locale)} <ArrowOut /></a>
                    )}
                    {"extra" in m && m.extra && (
                      <a href={m.extra.href} target="_blank" rel="noreferrer">{tx(m.extra.label, locale)} <ArrowOut /></a>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}

      <div className="section-links" data-reveal>
        <a href={profile.scholarUrl} target="_blank" rel="noreferrer">{tx(ui.scholar, locale)} <ArrowOut /></a>
        <a href={profile.orcidUrl} target="_blank" rel="noreferrer">{tx(ui.orcid, locale)} · {profile.orcid} <ArrowOut /></a>
        <a href={profile.researchmapUrl} target="_blank" rel="noreferrer">researchmap <ArrowOut /></a>
        <a href={profile.wosUrl} target="_blank" rel="noreferrer">Web of Science · D-8799-2015 <ArrowOut /></a>
      </div>
    </section>
  );
}
