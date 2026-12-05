"use strict";

(() => {
  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function safeURL(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      const localFile = location.protocol === "file:" && url.protocol === "file:";
      return ["https:", "http:"].includes(url.protocol) || localFile ? url.href : null;
    } catch {
      return null;
    }
  }

  function figure(src, alt, caption, className, loading = "lazy") {
    const url = safeURL(src);
    if (!url) return null;
    const frame = element("figure", className);
    const img = element("img");
    img.src = url;
    img.alt = alt || "";
    img.loading = loading;
    img.decoding = "async";
    frame.append(img);
    if (caption) frame.append(element("figcaption", "chapter-caption", caption));
    return frame;
  }

  function video(block, labels) {
    if (!/^[a-zA-Z0-9_-]{11}$/.test(block.videoId || "")) return null;
    const frame = element("figure", "chapter-video");
    const player = element("iframe", "chapter-player");
    player.src = "https://www.youtube-nocookie.com/embed/" + block.videoId;
    player.title = block.title || labels.video;
    player.loading = "lazy";
    player.width = "560";
    player.height = "315";
    player.allow = "encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    frame.append(player);
    const caption = element("figcaption", "chapter-caption");
    if (block.caption) caption.append(element("p", "", block.caption));
    const watch = element("a", "chapter-external", labels.externalVideo);
    watch.href = "https://www.youtube.com/watch?v=" + block.videoId;
    caption.append(watch);
    frame.append(caption);
    return frame;
  }

  function recordArticle(record, chapter, labels) {
    const article = element("article", "chapter-record");
    article.append(element("h3", "chapter-record-title", record.title));
    const details = element("dl", "chapter-meta");
    for (const [key, label] of Object.entries(chapter.fields)) {
      if (!record[key]) continue;
      const pair = element("div", "chapter-meta-pair");
      const value = element("dd");
      if (key === "doi" && /^10\.\d{4,9}\/\S+$/i.test(record[key])) {
        const link = element("a", "chapter-external", record[key]);
        link.href = "https://doi.org/" + record[key];
        value.append(link);
      } else {
        value.textContent = record[key];
      }
      pair.append(element("dt", "", label), value);
      details.append(pair);
    }
    if (details.childElementCount) article.append(details);
    if (record.summary) article.append(element("p", "chapter-record-summary", record.summary));
    for (const block of record.blocks || []) {
      if (!block) continue;
      let content;
      if (block.type === "text") content = element("p", "chapter-text", block.text);
      if (block.type === "image") content = figure(block.src, block.alt, block.caption, "chapter-media");
      if (block.type === "youtube") content = video(block, labels);
      if (content) article.append(content);
    }
    for (const resource of record.links || []) {
      const url = safeURL(resource.href);
      if (!url) continue;
      const link = element("a", "chapter-resource", resource.label || labels.resource);
      link.href = url;
      article.append(link);
    }
    return article;
  }

  window.renderChapter = function renderChapter(slug, locale = "en", ui = {}) {
    const result = document.createDocumentFragment();
    const edition = window.fieldnotesChapters[locale] || window.fieldnotesChapters.en;
    const labels = ui.chapter || window.fieldnotesChapterLabels[locale] || window.fieldnotesChapterLabels.en;
    const back = element("a", "chapter-back", labels.back);
    back.href = "#collection";
    result.append(back);
    if (!Object.hasOwn(edition, slug)) return result;
    const chapter = edition[slug];
    const article = element("article", "chapter");
    const header = element("header", "chapter-header");
    const title = element("h1", "chapter-title", chapter.title);
    title.tabIndex = -1;
    header.append(title, element("p", "chapter-intro", chapter.intro));
    const cover = figure(chapter.image, chapter.alt, chapter.caption + " · " + labels.imageCredit, "chapter-cover", "eager");
    if (cover) header.append(cover);
    article.append(header);

    const body = element("div", "chapter-body");
    const essay = element("section", "chapter-essay");
    essay.append(element("h2", "chapter-subheading", chapter.essayTitle));
    for (const paragraph of chapter.essay) essay.append(element("p", "chapter-text", paragraph));
    body.append(essay);
    const records = element("section", "chapter-records");
    records.append(element("h2", "chapter-subheading", chapter.recordsTitle));
    if (chapter.records.length) {
      for (const record of chapter.records) records.append(recordArticle(record, chapter, labels));
    } else {
      records.append(element("p", "chapter-empty", chapter.empty));
    }
    body.append(records);
    article.append(body);
    result.append(article);
    return result;
  };
})();
