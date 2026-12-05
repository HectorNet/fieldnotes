"use strict";

(() => {
  const editions = window.fieldnotesEditions;
  const chapters = window.fieldnotesChapters;
  const query = new URLSearchParams(location.search);
  const requestedLang = query.get("lang") || "en";
  const available = key => Object.hasOwn(editions, key) && Object.hasOwn(chapters, key);
  const locale = available(requestedLang) ? requestedLang : "en";
  const ui = editions[locale];
  const themes = chapters[locale];
  document.documentElement.lang = locale;

  const icons = {
    book: '<path d="M3 4.5c3.6-.7 6.4.2 9 2.2 2.6-2 5.4-2.9 9-2.2v14c-3.5-.6-6.4.2-9 2.3-2.6-2.1-5.5-2.9-9-2.3z"/><path d="M12 6.7v14M6 8c1.2 0 2.3.4 3.5 1m-3.5 2.2c1.2 0 2.3.3 3.5 1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.1" ry="9"/><path d="M3 12h18"/>',
    down: '<path d="m7 10 5 5 5-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r=".8"/><circle cx="4" cy="12" r=".8"/><circle cx="4" cy="18" r=".8"/>',
    camera: '<path d="m8 6 1.5-2h5L16 6h4a1 1 0 0 1 1 1v12H3V7a1 1 0 0 1 1-1z"/><circle cx="12" cy="12" r="3.5"/>',
    expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
    education: '<path d="m2 9 10-5 10 5-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5M21 10v6"/>',
    research: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7"/>',
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12c6 3 12 3 18 0M10 13v3h4v-3"/>',
    volunteering: '<path d="M12 21V11m0 5C5 16 3 12 3 7c5 0 9 2 9 9zm0-5C12 5 16 3 21 3c0 5-3 9-9 9"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    play: '<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
    check: '<path d="m4 12 5 5L20 6"/>'
  };
  const icon = name => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
  const esc = value => String(value).replace(/[&<>"']/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[character]);
  const main = document.getElementById("main");
  const viewer = document.getElementById("viewer");
  let layout = query.get("view") === "list" ? "list" : "grid";
  let currentMedia = query.get("media") === "film" ? "film" : "photo";
  let atHome = false;
  const navItems = [["overview", ui.home], ["collection", ui.collection], ["media", ui.media]];
  const brand = '<span class="brand-icon">' + icon("book") + '</span><span>' + esc(ui.brand) + '</span>';

  function editionURL(key) {
    const url = new URL(location.href);
    url.searchParams.set("lang", key);
    if (layout === "list") url.searchParams.set("view", layout);
    else url.searchParams.delete("view");
    if (currentMedia === "film") url.searchParams.set("media", currentMedia);
    else url.searchParams.delete("media");
    return url.href;
  }
  const languageRows = window.fieldnotesLanguages.filter(language => available(language.key)).map(language => {
    const key = esc(language.key);
    return '<a class="lang-option" href="' + esc(editionURL(language.key)) + '" hreflang="' + key + '" data-edition="' + key + '"' + (language.key === locale ? ' aria-current="true"' : '') + '><span lang="' + key + '">' + esc(language.name) + '</span>' + (language.key === locale ? icon("check") : '') + '</a>';
  }).join("");
  document.getElementById("skip").textContent = ui.skip;
  document.getElementById("masthead").innerHTML = '<div class="shell mast-inner"><a class="brand" href="#overview">' + brand + '</a><nav class="primary-nav" aria-label="' + esc(ui.navigation) + '">' + navItems.map(([id, name]) => '<a href="#' + id + '" data-nav="' + id + '">' + esc(name) + '</a>').join("") + '</nav><details class="language"><summary aria-label="' + esc(ui.languageMenu) + '"><span>' + icon("globe") + esc(ui.short) + icon("down") + '</span></summary><div class="language-options">' + languageRows + '</div></details></div>';
  document.getElementById("footer").innerHTML = '<div class="shell footer-inner"><a class="brand" href="#overview">' + brand + '</a><span>' + esc(ui.footer) + '</span><a href="#overview">' + esc(ui.restart) + '</a></div>';
  function refreshEditionLinks() {
    document.querySelectorAll("[data-edition]").forEach(link => {
      link.href = editionURL(link.dataset.edition);
    });
  }
  document.addEventListener("click", event => {
    if (!event.target.closest(".language")) document.querySelector(".language").open = false;
  });
  document.addEventListener("keydown", event => {
    const menu = document.querySelector(".language");
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });

  function showPhoto() {
    viewer.innerHTML = '<div class="viewer-inner"><button class="icon-button viewer-close" aria-label="' + esc(ui.close) + '">' + icon("close") + '</button><img src="media/hero.jpg" alt="' + esc(ui.photoAlt) + '"><div class="viewer-caption"><h2 id="viewer-title">' + esc(ui.photoTitle) + '</h2><p>' + esc(ui.photoCredit) + '</p></div></div>';
    viewer.querySelector("button").onclick = () => viewer.close();
    viewer.showModal();
  }
  viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener("close", () => viewer.replaceChildren());

  function renderCards() {
    const cards = document.getElementById("theme-cards");
    cards.className = "theme-cards " + layout;
    cards.innerHTML = Object.entries(themes).map(([slug, chapter]) => '<a class="theme-card" href="#chapter/' + esc(slug) + '"><div class="card-photo"><img src="' + esc(chapter.image) + '" alt="' + esc(chapter.alt) + '"></div><div class="card-text"><span class="theme-icon">' + icon(slug) + '</span><h3>' + esc(chapter.title) + '</h3><p>' + esc(chapter.summary) + '</p></div></a>').join("");
    document.querySelectorAll("[data-layout]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.layout === layout)));
  }

  function renderMedia() {
    document.querySelectorAll("[data-media]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.media === currentMedia)));
    const panel = document.getElementById("notebook-entry");
    if (currentMedia === "photo") {
      panel.innerHTML = '<button class="notebook-photo" data-enlarge aria-label="' + esc(ui.enlarge) + '"><img loading="lazy" src="media/hero.jpg" alt="' + esc(ui.photoAlt) + '"><span class="round-action">' + icon("expand") + '</span></button><div class="notebook-copy"><p class="metadata">' + esc(ui.photoCredit) + '</p><h3>' + esc(ui.photoTitle) + '</h3>' + ui.photoText.map(p => '<p>' + esc(p) + '</p>').join("") + '</div>';
    } else {
      panel.innerHTML = '<div class="video-frame"><button class="film-poster" data-play aria-label="' + esc(ui.play + " — " + ui.filmTitle) + '"><img loading="lazy" src="media/oceans-video.jpg" alt=""><span class="play-disc">' + icon("play") + '</span></button></div><div class="notebook-copy"><p class="metadata">' + esc(ui.filmCredit) + '</p><h3>' + esc(ui.filmTitle) + '</h3><p>' + esc(ui.filmText) + '</p><div class="source-links"><a href="https://www.youtube.com/watch?v=' + esc(ui.film.id) + '">' + esc(ui.watch) + '</a><a href="' + esc(ui.film.source) + '">' + esc(ui.source) + '</a></div></div>';
    }
  }

  function home() {
    main.className = "";
    main.innerHTML = '<section class="hero shell" id="overview" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow"><span class="blue-line"></span>' + esc(ui.tagline) + '</p><h1 id="hero-title">' + esc(ui.heroTitle) + '<br><em>' + esc(ui.heroEmphasis) + '</em></h1><p class="intro">' + esc(ui.intro) + '</p><a href="#collection" class="browse-button">' + icon("grid") + esc(ui.browse) + '</a></div><div class="photo-mount"><div class="graph-paper" aria-hidden="true"></div><figure class="hero-print"><span class="tape" aria-hidden="true"></span><button data-enlarge class="hero-photo" aria-label="' + esc(ui.enlarge) + '"><img src="media/hero.jpg" fetchpriority="high" width="1536" height="1024" alt="' + esc(ui.photoAlt) + '"></button><figcaption><span>' + icon("camera") + esc(ui.photoTitle) + '</span><button class="expand-photo" data-enlarge aria-label="' + esc(ui.enlarge) + '">' + icon("expand") + '</button></figcaption></figure></div></section>' +
    '<section class="collection framed" id="collection" aria-labelledby="collection-title"><div class="shell"><div class="section-heading"><div><p class="eyebrow">' + esc(ui.collectionLabel) + '</p><h2 id="collection-title">' + esc(ui.collectionTitle) + '</h2></div><div class="layout-switch" role="group" aria-label="' + esc(ui.layout) + '">' + ["grid","list"].map(key => '<button class="icon-button" data-layout="' + key + '" title="' + esc(ui[key]) + '" aria-label="' + esc(ui[key]) + '">' + icon(key) + '</button>').join("") + '</div></div><div id="theme-cards"></div></div></section>' +
    '<section class="notebook shell" id="media" aria-labelledby="notebook-title"><div class="section-heading"><div><p class="eyebrow">' + esc(ui.mediaLabel) + '</p><h2 id="notebook-title">' + esc(ui.mediaTitle) + '</h2></div><div class="media-controls" role="group" aria-labelledby="notebook-title"><button data-media="photo">' + icon("camera") + esc(ui.photoTab) + '</button><button data-media="film">' + icon("play") + esc(ui.filmTab) + '</button></div></div><div id="notebook-entry" class="notebook-entry"></div></section>';
    renderCards();
    renderMedia();
    atHome = true;
  }

  main.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-enlarge")) showPhoto();
    if (button.dataset.layout) { layout = button.dataset.layout; renderCards(); refreshEditionLinks(); }
    if (button.dataset.media) { currentMedia = button.dataset.media; renderMedia(); refreshEditionLinks(); }
    if (button.hasAttribute("data-play")) {
      const player = document.createElement("iframe");
      player.src = "https://www.youtube-nocookie.com/embed/" + ui.film.id + "?autoplay=1";
      player.title = ui.filmTitle;
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.allowFullscreen = true;
      button.replaceWith(player);
      player.focus();
    }
  });

  function markNav(active) {
    document.querySelectorAll("[data-nav]").forEach(link => {
      if (link.dataset.nav === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function route(initial) {
    refreshEditionLinks();
    const hash = location.hash.slice(1);
    const slug = hash.startsWith("chapter/") && hash.slice(8);
    if (slug && Object.hasOwn(themes, slug)) {
      main.className = "chapter-page shell";
      main.replaceChildren(window.renderChapter(slug, locale, ui));
      atHome = false;
      markNav("collection");
      document.title = themes[slug].title + " — " + ui.brand;
      document.querySelector('meta[name="description"]').content = themes[slug].intro;
      window.scrollTo(0, 0);
      if (!initial) main.querySelector("h1").focus({preventScroll:true});
      return;
    }
    if (!atHome) home();
    document.title = ui.siteTitle;
    document.querySelector('meta[name="description"]').content = ui.description;
    const target = ["overview", "collection", "media", "main"].includes(hash) ? hash : "overview";
    markNav(target === "main" ? "overview" : target);
    const section = document.getElementById(target);
    if (target === "overview" || target === "main") window.scrollTo(0, 0);
    else section.scrollIntoView();
    if (!initial) {
      const heading = section.querySelector("h1, h2") || section;
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
  }
  window.addEventListener("hashchange", () => route(false));
  route(true);
})();
