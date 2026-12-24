"use client";

import { useState } from "react";
import { localize, profile, type Locale } from "../content";
import { ArrowOut, Check, Copy } from "./icons";
import { tx } from "./hooks";

const ui = {
  eyebrow: localize("CONTACT", "联系", "連絡先"),
  title: localize(
    "Let’s build new ways to measure crop growth, improve tissue culture and share research software.",
    "欢迎与我合作开发作物生长测量方法、改进组织培养技术，共同打造开放的科研软件。",
    "作物の生長計測、組織培養技術の改良、研究用ソフトウェアの共同開発について、ぜひご連絡ください。",
  ),
  languages: localize("Correspondence in English, Chinese or Japanese.", "可使用英语、中文或日语联系。", "英語・中国語・日本語で対応できます。"),
  copy: localize("Copy email address", "复制邮箱地址", "メールアドレスをコピー"),
  copied: localize("Copied", "已复制", "コピーしました"),
};

export default function Contact({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title" data-reveal>
      <div>
        <p className="eyebrow">{tx(ui.eyebrow, locale)}</p>
        <h2 id="contact-title">{tx(ui.title, locale)}</h2>
        <p className="contact-note">{tx(ui.languages, locale)}</p>
      </div>
      <address>
        <span className="contact-affiliation">{tx(profile.affiliation, locale)}<br />{tx(profile.location, locale)}</span>
        <span className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(profile.email);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1800);
              } catch {
                setCopied(false);
              }
            }}
            aria-label={tx(ui.copy, locale)}
            title={tx(ui.copy, locale)}
          >
            {copied ? <Check /> : <Copy />}
            <span className="sr-only" aria-live="polite">{copied ? tx(ui.copied, locale) : ""}</span>
          </button>
        </span>
        <a href="mailto:yuriljx@gmail.com">yuriljx@gmail.com</a>
        <a href={profile.orcidUrl} target="_blank" rel="noreferrer">ORCID {profile.orcid} <ArrowOut /></a>
        <a href={profile.scholarUrl} target="_blank" rel="noreferrer">Google Scholar <ArrowOut /></a>
        <a href={profile.researchmapUrl} target="_blank" rel="noreferrer">researchmap <ArrowOut /></a>
        <a href={profile.wosUrl} target="_blank" rel="noreferrer">Web of Science · D-8799-2015 <ArrowOut /></a>
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub · yuriljx <ArrowOut /></a>
      </address>
    </section>
  );
}
