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
    const start = Number.isInteger(block.start) && block.start > 0 ? block.start : 0;
    const params = new URLSearchParams();
    if (start) params.set("start", String(start));
    const embed = "https://www.youtube-nocookie.com/embed/" + block.videoId;
    player.src = embed + (start ? "?" + params : "");
    player.title = block.title || labels.video;
    player.loading = "lazy";
    player.width = "560";
    player.height = "315";
    player.allow = "encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    const poster = safeURL(block.poster);
    if (poster) {
      const button = element("button", "film-poster");
      button.type = "button";
      const thumbnail = element("img");
      thumbnail.src = poster;
      thumbnail.alt = "";
      button.setAttribute("aria-label", labels.play + " — " + player.title);
      button.append(thumbnail, element("span", "play-disc", "▶"));
      button.addEventListener("click", () => {
        player.loading = "eager";
        player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        params.set("autoplay", "1");
        player.src = embed + "?" + params;
        button.replaceWith(player);
        player.focus();
      });
      frame.append(button);
    } else frame.append(player);
    const caption = element("figcaption", "chapter-caption");
    if (block.caption) caption.append(element("p", "", block.caption));
    const watch = element("a", "chapter-external", labels.externalVideo);
    watch.href = "https://www.youtube.com/watch?v=" + block.videoId + (start ? "&t=" + start + "s" : "");
    caption.append(watch);
    const source = safeURL(block.source);
    if (source) {
      const link = element("a", "chapter-external", block.sourceLabel || labels.resource);
      link.href = source;
      caption.append(" · ", link);
    }
    frame.append(caption);
    return frame;
  }

  function chapterNotebook(chapter, labels, selected) {
    const section = element("section", "chapter-notebook");
    const heading = element("h2", "eyebrow", labels.notebook);
    heading.id = "chapter-media-heading";
    section.setAttribute("aria-labelledby", heading.id);
    const toolbar = element("div", "notebook-toolbar");
    toolbar.append(heading);
    const panel = element("div", "notebook-panel");
    panel.id = "chapter-media-panel";
    const items = [
      { id: "photo", type: "image", label: chapter.coverLabel || labels.photo, src: chapter.image,
        alt: chapter.alt, caption: chapter.caption, credit: labels.imageCredit },
      ...(chapter.media || [])
    ];
    const controls = element("div", "media-controls");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-labelledby", heading.id);

    function display(item) {
      panel.replaceChildren();
      section.dataset.selection = item.id;
      for (const button of controls.children) {
        button.setAttribute("aria-pressed", String(button.dataset.chapterMedia === item.id));
      }
      if (item.type === "youtube") {
        if (item.title) panel.append(element("h3", "notebook-item-title", item.title));
        const frame = video(item, labels);
        if (frame) panel.append(frame);
      } else if (item.type === "image") {
        const caption = [item.caption, item.credit].filter(Boolean).join(" · ");
        const frame = figure(item.src, item.alt, caption, "chapter-cover", "eager");
        if (frame) {
          const image = frame.querySelector("img");
          const zoom = element("button", "chapter-photo");
          zoom.type = "button";
          zoom.setAttribute("aria-label", labels.enlarge + " — " + item.caption);
          zoom.dataset.enlarge = "";
          zoom.dataset.title = item.caption;
          zoom.dataset.credit = item.credit || "";
          image.replaceWith(zoom);
          zoom.append(image);
          panel.append(frame);
        }
      }
      for (const note of item.notes || []) panel.append(element("p", "chapter-text", note));
    }

    if (items.length > 1) {
      for (const item of items) {
        const button = element("button", "", item.label);
        button.type = "button";
        button.dataset.chapterMedia = item.id;
        button.setAttribute("aria-controls", panel.id);
        button.addEventListener("click", () => display(item));
        controls.append(button);
      }
      toolbar.append(controls);
    }
    section.append(toolbar, panel);
    display(items.find(item => item.id === selected) || items[0]);
    return section;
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

  window.renderChapter = function renderChapter(slug, locale = "en", ui = {}, selectedMedia = "photo") {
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
    header.append(chapterNotebook(chapter, labels, selectedMedia));
    article.append(header);

    const body = element("div", "chapter-body");
    const essay = element("section", "chapter-essay");
    essay.append(element("h2", "chapter-subheading", chapter.essayTitle));
    for (const paragraph of chapter.essay) essay.append(element("p", "chapter-text", paragraph));
    body.append(essay);
    const records = element("section", "chapter-records");
    const groups = chapter.groups || [{ title: chapter.recordsTitle, empty: chapter.empty, fields: chapter.fields, records: chapter.records }];
    for (const group of groups) {
      const block = element("div", "chapter-group");
      block.append(element("h2", "chapter-subheading", group.title));
      if (group.records.length) {
        for (const record of group.records) block.append(recordArticle(record, group, labels));
      } else {
        block.append(element("p", "chapter-empty", group.empty));
      }
      records.append(block);
    }
    body.append(records);
    article.append(body);
    result.append(article);
    return result;
  };
})();
