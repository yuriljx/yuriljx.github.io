import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const exportedPage = new URL("../out/index.html", import.meta.url);

test("exports the CV-aligned academic portfolio", async () => {
  const html = await readFile(exportedPage, "utf8");
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>Jixiao Li, PhD \| Plant Breeding &amp; Non-destructive Phenotyping<\/title>/);
  assert.match(html, /application\/ld\+json/);

  // Identity is aligned with the October 2026 CV.
  assert.match(html, /Experimental Farm, Field Science Center for Northern Biosphere, Hokkaido University/);
  assert.doesNotMatch(html, /Graduate School of Agriculture, Hokkaido University/);
  assert.match(html, /Postdoctoral Researcher/);
  assert.match(html, /href="mailto:jixiao\.li@elms\.hokudai\.ac\.jp"/);
  assert.match(html, /0000-0003-2377-1011/);
  assert.doesNotMatch(html, /tel:|\+\d[\d\s().-]{7,}/i, "phone numbers must stay off the public site");
  assert.doesNotMatch(html, /\b\d+\s+citations\b|h-index/i, "citation counts are not emphasised");

  // Hero and key numbers.
  assert.match(html, /class="hero-title-word/);
  assert.match(html, /<dd><span[^>]*>8<\/span><\/dd><dt>Peer-reviewed articles published<\/dt>/);
  assert.match(html, /First-author articles/);
  assert.match(html, /<dd><span[^>]*>2<\/span><\/dd><dt>Additional articles accepted<\/dt>/);
  assert.match(html, /In 2026, I delivered 13 peer reviews of 12 manuscripts for six journals\. Web of Science verified all 13 reports/);
  assert.match(html, /Smart Agricultural Technology, and The Horticulture Journal/);
  assert.match(html, /Japanese Society of Breeding/);
  assert.match(html, /href="mailto:yuriljx@gmail\.com"/);
  assert.match(html, /<dd><span[^>]*>3<\/span><\/dd><dt>Open software projects<\/dt>/);
  assert.match(html, /class="live-figure"/);
  assert.match(html, /role="tablist"/);
  assert.equal((html.match(/class="hero-gallery /g) ?? []).length, 2);
  assert.match(html, /aria-roledescription="carousel"/);

  // Navigation order.
  assert.match(html, /Research<\/a>.*Publications<\/a>.*Software<\/a>.*Talks &amp; teaching<\/a>.*Background<\/a>.*Contact<\/a>/s);
  assert.match(html, /id="research".*id="publications".*id="software".*id="teaching".*id="background".*id="contact"/s);

  // Research themes.
  assert.match(html, /Rice breeding methods/);
  assert.match(html, /Non-destructive phenotyping in the field/);
  assert.match(html, /Ploidy, phenotype and fruit quality/);
  assert.match(html, /0\.931/);
  assert.match(html, /89 detached berries/);

  // Publications and manuscripts.
  assert.equal((html.match(/class="publication-item/g) ?? []).length, 8);
  assert.equal((html.match(/class="publication-item is-first"/g) ?? []).length, 4);
  assert.match(html, /doi\.org\/10\.2503\/hortj\.SZD-110/);
  assert.match(html, /95\(3\), 378–388/);
  assert.match(html, /Accepted for publication<small>2<\/small>.*Plant, Cell &amp; Environment<\/i><span class="ms-status">Accepted · Dec 2026<\/span>.*Preprints and manuscripts under review<small>2<\/small>/s);
  assert.doesNotMatch(html, /Plant, Cell &amp; Environment<\/i><span class="ms-status">Revised manuscript under review/);
  assert.match(html, /field-grown young blueberries.*The Horticulture Journal<\/i><span class="ms-status">Accepted · Dec 2026<\/span>.*Preprints and manuscripts under review/s);
  assert.match(html, /Preprints and manuscripts under review.*<i>Plant Phenomics<\/i><span class="ms-status">Revised manuscript under review · Nov 2026<\/span>/s);
  assert.match(html, /Phenotyping part of the target family improves within-family genomic prediction in rice nested association mapping families/);
  assert.match(html, /<i>Research Square<\/i><span class="ms-status">Preprint · Oct 2026 · sole author/);
  assert.doesNotMatch(html, /Theoretical and Applied Genetics/);
  assert.match(html, /10\.21203\/rs\.3\.rs-11533831\/v1/);

  // Software: three open packages, four showcase tools, STRIDE-DH retired.
  assert.match(html, /Grape_Length/);
  assert.match(html, /Callus segmentation and review/);
  assert.match(html, /Original callus photograph/);
  assert.match(html, /RESULTS\.json · 41,676 reference checks/);
  assert.match(html, /Yumepirika and Koshihikari/);
  assert.match(html, /ENA and DDBJ search connectors/);
  assert.match(html, /cultivar entry form in Rice DH Record System/);
  assert.match(html, /I built CallusTrack/);
  assert.match(html, /Rice genomic prediction toolkit/);
  assert.match(html, /10\.5281\/zenodo\.23438608/);
  assert.match(html, /https:\/\/github\.com\/yuriljx\/rice-genomic-selection-validation/);
  assert.equal((html.match(/class="open-card"/g) ?? []).length, 3);
  assert.equal((html.match(/class="tool-card"/g) ?? []).length, 4);
  for (const repo of ["rice-dh-record-system-showcase", "callustrack-showcase", "rice-genome-resource-finder-showcase", "rice-trait-evidence-explorer-showcase", "riceperturbnet-showcase"]) {
    assert.match(html, new RegExp(`https://github\\.com/yuriljx/${repo}`));
  }
  assert.doesNotMatch(html, /STRIDE-DH|stride-dh-showcase/);

  // Talks and teaching.
  assert.match(html, /Beyond disciplinary boundaries/);
  assert.match(html, /youtu\.be\/tVO-jczRqH4/);
  assert.match(html, /youtu\.be\/vgzPPp1OPFU/);
  assert.match(html, /youtu\.be\/hOwTLg4ojQg/);
  for (const id of ["XSqU3dVJU50", "WTwphNsX9ks", "EXxXOhhZKSE"]) {
    assert.match(html, new RegExp(`youtube\\.com/watch\\?v=${id}`));
  }
  assert.equal((html.match(/class="course-band\b/g) ?? []).length, 2);
  assert.equal((html.match(/class="video-card\b/g) ?? []).length, 6);
  assert.match(html, /youtube\.com\/playlist\?list=PLSVeszjLI4ZQ/);
  assert.match(html, /doi\.org\/10\.5281\/zenodo\.24011041/);
  assert.match(html, /I designed and taught three online classes in English/);
  assert.match(html, /I wrote, produced and edited three Japanese video lectures/);
  assert.match(html, /Graduate mentoring at Hoshino Laboratory/);
  assert.match(html, /Graduate teaching assistant, University of Denver/);
  assert.match(html, /Show earlier presentations/);
  assert.doesNotMatch(html, /Science and Engineering Fair/);

  // Background, patents, language and theme controls.
  assert.match(html, /href="mailto:jixiao\.li@elms\.hokudai\.ac\.jp">Request my CV by email<\/a>/);
  assert.doesNotMatch(html, /CV_Jixiao_Li\.pdf/i);
  assert.match(html, /Hebei Tongbiao Testing Technology/);
  assert.match(html, /1,480/);
  assert.match(html, /class="patent-summary"[^>]*aria-expanded="false"/);
  assert.match(html, /id="patent-list" hidden=""/);
  const patents = ["CN212808065U", "CN109201659A", "CN204460473U", "CN204420843U", "CN203396717U"];
  const patentLinks = [...html.matchAll(/href="https:\/\/patents\.google\.com\/patent\/([^"]+)"/g)];
  assert.deepEqual(patentLinks.map((match) => match[1]), patents);
  assert.match(html.replace(/<!--.*?-->/g, ""), /Patents · 5<\/small>/);
  assert.match(html, /Four granted Chinese utility models and one published invention patent application \(2014–2021\)/);
  assert.doesNotMatch(html, /href="[^"]*(?:cv|resume|curriculum[-_]?vitae)[^"]*\.(?:pdf|docx?)\b/i);
  assert.match(html, /aria-label="Select language"/);
  assert.match(html, /<span>English<\/span>/);
  assert.match(html, /<span>中文<\/span>/);
  assert.match(html, /<span>日本語<\/span>/);
  assert.match(html, /aria-label="Switch to dark theme"/);
  assert.match(html, /<button type="button" class="floating-back-to-top/);
});

test("emits canonical social metadata and ships required assets", async () => {
  const html = await readFile(exportedPage, "utf8");

  assert.doesNotMatch(html, /Starter Project|Your site is taking shape/i);
  assert.match(html, /property="og:image" content="https:\/\/yuriljx\.github\.io\/og\.png"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);

  const requiredAssets = [
    "../out/og.png",
    "../out/brand/li-calligraphy-seal.png",
    "../out/research/anther-culture.webp",
    "../out/research/rice-callus.jpg",
    "../out/research/microspore-fluorescence.webp",
    "../out/research/rice-greenhouse.webp",
    "../out/research/grape-field.webp",
    "../out/research/haskap-field.webp",
    "../out/research/haskap-fruit.webp",
    "../out/software/rice-gs/prediction-results.png",
    "../out/software/grape/growth-curve.webp",
    "../out/software/grape/detection-results.webp",
    "../out/software/grape/mature-stage.webp",
    "../out/software/rice-dh/cultivar-registry.png",
    "../out/software/callustrack/annotation-workspace.webp",
    "../out/software/genome/archive-connectors.png",
    "../out/software/trait/variety-comparison.png",
    "../out/software/riceperturb/pca-qc-public-data.webp",
    "../out/publications/yolo-apple-framework.webp",
    "../out/publications/ice-nuclei-microscopy.webp",
  ];
  await Promise.all(requiredAssets.map((path) => access(new URL(path, import.meta.url))));
  await assert.rejects(access(new URL("../out/CV_Jixiao_Li.pdf", import.meta.url)), { code: "ENOENT" });

  const og = await readFile(new URL("../out/og.png", import.meta.url));
  assert.deepEqual([...og.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(og.readUInt32BE(16), 1200);
  assert.equal(og.readUInt32BE(20), 630);
});
