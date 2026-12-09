/**
 * 浙江大学 MetaMind 课题组 — v2.0 五栏学术架构渲染与交互逻辑
 * 概览（含动态） · 研究 · 团队与合作（含照片与年级） · 论文（含主图与开源） · 联系（含硕博/博后招生）
 */
(function () {
  "use strict";

  const DATA = window.LAB_DATA || {};
  const META = DATA.meta || {};
  const VALID_ROUTES = ["home", "research", "people", "publications", "join"];
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const NEWS_TABS = [
    { id: "all", label: "全部" },
    { id: "paper", label: "论文" },
    { id: "award", label: "获奖" },
    { id: "release", label: "开源" },
    { id: "recruit", label: "招聘" }
  ];
  const NEWS_TAG = { paper: "论文", award: "获奖", release: "开源", recruit: "招聘" };

  const TEAM_TABS = [
    { id: "all", label: "全部成员" },
    { id: "绿队", label: "绿队" },
    { id: "红队", label: "红队" },
    { id: "蓝队", label: "蓝队" },
    { id: "黄队", label: "黄队" },
    { id: "橙队", label: "橙队" }
  ];
  const TEAM_CLASS = {
    "绿队": "team-green",
    "红队": "team-red",
    "蓝队": "team-blue",
    "黄队": "team-yellow",
    "橙队": "team-orange"
  };

  const PUB_ERA_TABS = [
    { id: "all", label: "全部论文" },
    { id: "recent", label: "近年成果 (2020–2027)" },
    { id: "early", label: "早期论文 (2004–2009)" }
  ];

  const TOP_VENUE_RE = /^(ICML|ICLR|NeurIPS|ACL|EMNLP|NAACL|CVPR|ICCV|ECCV|AAAI|IJCAI|KDD|MICCAI|Nature|ACM MM|IEEE TKDE|IEEE TMM|Med\. Image Anal)/i;

  const VENUE_QUERY_MAP = {
    "Nature Communications": "Nature Comm",
    "ACL / EMNLP": "ACL",
    "IEEE": "IEEE",
    "ACM": "ACM"
  };

  const CORE_AUTHORS = ((DATA.people && DATA.people.faculty) || [])
    .map(function (f) { return f.nameEn; })
    .filter(Boolean);

  const SEARCH_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  let toastTimer = null;
  let teardowns = [];

  const pubFilterState = {
    query: "",
    era: "all",
    year: "all",
    topic: "all",
    onlyCode: false
  };

  let newsCategoryState = "all";
  let peopleTeamState = "all";

  /* ------------------------------------------------------------------ utils */

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url || "");
  }

  function extAttrs(url) {
    return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function highlight(html, query) {
    const q = (query || "").trim();
    if (!q) return html;
    const safe = escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp("(" + safe + ")", "gi");
    return html
      .split(/(<[^>]+>)/)
      .map(function (part) {
        return part.charAt(0) === "<" ? part : part.replace(re, "<mark>$1</mark>");
      })
      .join("");
  }

  function formatAuthors(authors, query) {
    let html = escapeHtml(authors);
    CORE_AUTHORS.forEach(function (name) {
      html = html.split(escapeHtml(name)).join("<b>" + escapeHtml(name) + "</b>");
    });
    return highlight(html, query);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function copyText(text, successMsg, onDone) {
    function done() {
      showToast(successMsg);
      if (onDone) onDone();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      done();
    } catch (e) {
      showToast("复制失败，请手动选中复制");
    }
    document.body.removeChild(textarea);
  }

  function buildBibtex(pub) {
    if (pub.bibtex) return pub.bibtex;
    const cleanAuthors = (pub.authors || "").replace(/[。.]$/, "");
    const rawKeyPart = (pub.id || "paper").replace(/[^a-zA-Z0-9]/g, "");
    const journalKeywords = [
      "Nature", "Journal", "Transactions", "Machine Learning", "Engineering",
      "Medical Image Analysis", "Artificial Intelligence in Medicine",
      "Fundamental Research", "Frontiers", "学报", "研究"
    ];
    const isJournal = journalKeywords.some(function (kw) {
      return (pub.venue || "").indexOf(kw) !== -1;
    });

    if (isJournal) {
      return "@article{" + rawKeyPart + ",\n" +
        "  title   = {" + pub.title + "},\n" +
        "  author  = {" + cleanAuthors + "},\n" +
        "  journal = {" + pub.venue + "},\n" +
        "  year    = {" + pub.year + "},\n" +
        "  url     = {" + (pub.url || "") + "}\n}";
    }

    return "@inproceedings{" + rawKeyPart + ",\n" +
      "  title     = {" + pub.title + "},\n" +
      "  author    = {" + cleanAuthors + "},\n" +
      "  booktitle = {" + pub.venue + "},\n" +
      "  year      = {" + pub.year + "},\n" +
      "  url       = {" + (pub.url || "") + "}\n}";
  }

  function parseRoute() {
    const rawHash = window.location.hash || "#home";
    const cleaned = rawHash.replace(/^#/, "");
    const parts = cleaned.split("?");
    let route = parts[0] || "home";
    let anchor = "";
    // Backwards compatibility for old #news and #resources links
    if (route === "news") {
      route = "home";
      anchor = "home-news";
    } else if (route === "resources") {
      route = "publications";
      anchor = "pub-opensource";
    }
    if (VALID_ROUTES.indexOf(route) === -1) route = "home";
    const params = new URLSearchParams(parts[1] || "");
    return { route: route, params: params, anchor: anchor };
  }

  /* --------------------------------------------------------- shared blocks */

  function renderHeaderAndFooter() {
    const footerEl = document.getElementById("footer-content");
    if (META.nameZh && META.nameEn) {
      document.title = META.nameZh + " | " + META.nameEn;
    }

    if (footerEl) {
      footerEl.innerHTML =
        '<div class="footer-brand">' +
        (META.schoolLogo ? '<img src="' + escapeHtml(META.schoolLogo) + '" alt="浙江大学校徽" class="footer-logo" />' : "") +
        "<span>© " + escapeHtml(META.copyrightYear || "2026") + " " + escapeHtml(META.nameZh) + " · " + escapeHtml(META.address) + "</span>" +
        "</div>" +
        '<div class="inline-links plain" style="margin-top:0;">' +
        (META.email ? '<a href="mailto:' + escapeHtml(META.email) + '">' + escapeHtml(META.email) + "</a>" : "") +
        (META.piHomepage ? '<a href="' + escapeHtml(META.piHomepage) + '"' + extAttrs(META.piHomepage) + ">朱强老师主页</a>" : "") +
        (META.github ? '<a href="' + escapeHtml(META.github) + '"' + extAttrs(META.github) + ">GitHub</a>" : "") +
        "</div>";
    }
  }

  function renderLinkSet(links) {
    if (!links || !links.length) return "";
    return (
      '<div class="inline-links">' +
      links
        .map(function (item) {
          const url = item.url || "";
          const label = item.label || item.title;
          const iconHtml = item.icon ? '<img class="platform-icon" src="' + escapeHtml(item.icon) + '" alt="" aria-hidden="true" />' : "";
          return '<a href="' + escapeHtml(url) + '"' + extAttrs(url) + ">" + iconHtml + escapeHtml(label) + (isExternal(url) ? ' <span class="ext" aria-hidden="true">↗</span>' : "") + "</a>";
        })
        .join("") +
      "</div>"
    );
  }

  function renderVenueStrip(labelText) {
    const venues = DATA.venues || [];
    if (!venues.length) return "";
    return (
      '<div class="venue-strip">' +
      '<span class="venue-strip-label">' + escapeHtml(labelText || "Selected Venues") + "</span>" +
      '<div class="venue-logos">' +
      venues
        .map(function (v) {
          const q = VENUE_QUERY_MAP[v.name] || v.name;
          return (
            '<a class="venue-logo-item' + (v.wide ? " is-wide" : "") + '" href="#publications?q=' + encodeURIComponent(q) + '" title="筛选 ' + escapeHtml(v.name) + ' 论文">' +
            '<img src="' + escapeHtml(v.logo) + '" alt="' + escapeHtml(v.name) + '" />' +
            "</a>"
          );
        })
        .join("") +
      "</div>" +
      "</div>"
    );
  }

  function renderPublicationRow(pub, query, showFigure, idPrefix) {
    const isHonor = pub.venueNote && /Best Paper|Award/i.test(pub.venueNote);
    const bib = buildBibtex(pub);
    const fullVenue = pub.venue + " (" + (pub.yearGroup || pub.year) + ")";
    const shortVenue = pub.venueShort || pub.venue + " " + pub.year;
    const isTop = TOP_VENUE_RE.test(shortVenue);
    const titleHtml = highlight(escapeHtml(pub.title), query);
    const useFigure = Boolean(showFigure && pub.figure);
    const bibId = (idPrefix || "bib-") + pub.id;

    const badgeHtml =
      '<span class="venue-badge' + (isTop ? " is-top" : "") + '" title="' + escapeHtml(fullVenue) + '">' + escapeHtml(shortVenue) + "</span>" +
      (pub.venueNote
        ? '<span class="' + (isHonor ? "pub-honor" : "pub-subnote") + '">' + (isHonor ? "★ " : "") + escapeHtml(pub.venueNote) + "</span>"
        : "");

    const leftCol = useFigure
      ? '<button type="button" class="pub-thumb js-zoom-figure" data-src="' + escapeHtml(pub.figure) + '" data-caption="' + escapeHtml(pub.title + " (" + shortVenue + ")") + '" aria-label="点击放大查看主图：' + escapeHtml(pub.title) + '">' +
        '<img src="' + escapeHtml(pub.figure) + '" alt="' + escapeHtml(pub.title) + ' 主图" />' +
        "</button>"
      : '<div class="pub-venue-col" title="' + escapeHtml(fullVenue) + '">' + badgeHtml + "</div>";

    return (
      '<article class="pub-row' + (useFigure ? " has-figure" : "") + '" data-pub-id="' + escapeHtml(pub.id) + '">' +
      leftCol +
      "<div>" +
      (useFigure ? '<div class="pub-meta-inline">' + badgeHtml + "</div>" : "") +
      '<div class="pub-title">' +
      (pub.url ? '<a href="' + escapeHtml(pub.url) + '"' + extAttrs(pub.url) + ">" + titleHtml + "</a>" : titleHtml) +
      "</div>" +
      '<div class="pub-authors">' + formatAuthors(pub.authors, query) + "</div>" +
      '<div class="pub-ops">' +
      (pub.url ? '<a class="op-link" href="' + escapeHtml(pub.url) + '"' + extAttrs(pub.url) + ">" + escapeHtml(pub.urlLabel || "Paper") + "</a>" : "") +
      (pub.codeUrl ? '<a class="op-link" href="' + escapeHtml(pub.codeUrl) + '"' + extAttrs(pub.codeUrl) + ">Code</a>" : "") +
      (pub.datasetUrl ? '<a class="op-link" href="' + escapeHtml(pub.datasetUrl) + '"' + extAttrs(pub.datasetUrl) + ">Dataset</a>" : "") +
      (!useFigure && pub.figure
        ? '<button type="button" class="op-link js-zoom-figure" data-src="' + escapeHtml(pub.figure) + '" data-caption="' + escapeHtml(pub.title + " (" + shortVenue + ")") + '">主图</button>'
        : "") +
      '<button type="button" class="op-link js-toggle-bib" aria-expanded="false" aria-controls="' + escapeHtml(bibId) + '">BibTeX</button>' +
      '<button type="button" class="op-link js-copy-bib" data-pub-id="' + escapeHtml(pub.id) + '">复制引用</button>' +
      "</div>" +
      '<div class="bib-wrap" id="' + escapeHtml(bibId) + '"><div>' +
      '<div class="bib-panel"><pre>' + escapeHtml(bib) + '</pre><button type="button" class="op-link bib-copy js-copy-bib" data-pub-id="' + escapeHtml(pub.id) + '">复制</button></div>' +
      "</div></div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderNewsRow(item) {
    return (
      '<article class="news-row">' +
      '<div class="news-meta">' +
      '<span class="news-date">' + escapeHtml(item.dateCompact || item.date) + "</span>" +
      (NEWS_TAG[item.category] ? '<span class="tag tag-' + escapeHtml(item.category) + '">' + NEWS_TAG[item.category] + "</span>" : "") +
      "</div>" +
      "<div>" +
      '<h3 class="news-title">' + escapeHtml(item.title) + "</h3>" +
      '<p class="news-summary">' + escapeHtml(item.summary) + "</p>" +
      renderLinkSet(item.links) +
      "</div>" +
      "</article>"
    );
  }

  function renderMetricsBar() {
    const pubs = DATA.publications || [];
    const since2026 = pubs.filter(function (p) { return Number(p.year) >= 2026; }).length;
    const topCount = pubs.filter(function (p) { return TOP_VENUE_RE.test(p.venueShort || ""); }).length;
    const items = [
      { val: pubs.length, label: "收录论文总数" },
      { val: since2026, label: "2026 年以来发表" },
      { val: topCount, label: "主要国际顶会与顶刊" },
      { val: META.studentCount || "30+", label: "在读博士与硕士生" }
    ];
    return (
      '<div class="metrics-bar">' +
      items
        .map(function (it) {
          return '<div class="metric-item"><div class="metric-val">' + escapeHtml(it.val) + '</div><div class="metric-label">' + escapeHtml(it.label) + "</div></div>";
        })
        .join("") +
      "</div>"
    );
  }

  /* --------------------------------------------------------------- 1. HOME */

  function renderHome() {
    const allNews = DATA.news || [];
    const paragraphsHtml = (META.paragraphs || [])
      .map(function (p) { return "<p>" + escapeHtml(p) + "</p>"; })
      .join("");

    const newsTabsHtml = NEWS_TABS.map(function (t) {
      const n = t.id === "all" ? allNews.length : allNews.filter(function (x) { return x.category === t.id; }).length;
      if (t.id !== "all" && !n) return "";
      return (
        '<button type="button" class="' + (newsCategoryState === t.id ? "active" : "") + '" data-news-cat="' + escapeHtml(t.id) + '">' +
        escapeHtml(t.label) + '<span class="count">' + n + "</span></button>"
      );
    }).join("");

    return (
      '<section class="hero">' +
      '<div class="hero-grid">' +
      "<div>" +
      '<div class="hero-kicker">' + escapeHtml(META.affiliation) + "</div>" +
      '<h1 class="hero-title">' + escapeHtml(META.nameZh) + "</h1>" +
      '<div class="hero-en">' + escapeHtml(META.nameEn) + "</div>" +
      '<p class="hero-thesis">' + escapeHtml(META.tagline) + "</p>" +
      '<div class="hero-body">' + paragraphsHtml + "</div>" +
      '<div class="hero-links">' +
      '<a class="btn-primary" href="#research">研究方向 <span class="arrow">→</span></a>' +
      '<a class="btn-link" href="#people">团队与合作 <span class="arrow">→</span></a>' +
      '<a class="btn-link" href="#publications">论文与开源 <span class="arrow">→</span></a>' +
      '<a class="btn-link" href="#join">招生与联系 <span class="arrow">→</span></a>' +
      "</div>" +
      "</div>" +
      (META.heroImage
        ? '<div class="hero-figure"><img src="' + escapeHtml(META.heroImage) + '" alt="MetaMind 课题组研究图谱" /></div>'
        : "") +
      "</div>" +
      "</section>" +
      renderMetricsBar() +
      renderVenueStrip("主要发表会议与期刊") +
      '<section class="section" id="home-news">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">近期动态<span class="section-en">News</span></h2></div>' +
      '<span class="meta-text">持续更新 · 最新进展与公告</span>' +
      "</div>" +
      '<div class="news-toolbar">' +
      '<div class="segmented" id="news-filter-tabs" role="tablist"><span class="seg-thumb" aria-hidden="true"></span>' + newsTabsHtml + "</div>" +
      "</div>" +
      '<div id="news-results-container"></div>' +
      "</section>" +
      '<section class="section">' +
      '<div class="contact-bar">' +
      "<div><strong>联系课题组</strong> · " + escapeHtml(META.address) + "</div>" +
      '<div class="inline-links plain" style="margin-top:0;">' +
      '<a href="mailto:' + escapeHtml(META.email) + '">' + escapeHtml(META.email) + "</a>" +
      '<button type="button" class="op-link js-copy-email">复制邮箱</button>' +
      '<a href="' + escapeHtml(META.piHomepage) + '"' + extAttrs(META.piHomepage) + ">朱强老师主页</a>" +
      '<a href="#join">招生与招聘 <span class="arrow">→</span></a>' +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateNewsResults() {
    const container = document.getElementById("news-results-container");
    if (!container) return;
    const allNews = DATA.news || [];
    const filtered = allNews.filter(function (n) {
      return newsCategoryState === "all" || n.category === newsCategoryState;
    });
    container.innerHTML = filtered.length
      ? filtered.map(renderNewsRow).join("")
      : '<div class="plain-note">该分类下暂无动态。</div>';
  }

  /* ----------------------------------------------------------- 2. RESEARCH */

  function renderResearch() {
    const research = DATA.research || {};
    const topics = research.topics || [];
    const grants = research.grants || [];
    const pubs = DATA.publications || [];

    const countByTopic = {};
    pubs.forEach(function (p) {
      countByTopic[p.topicId] = (countByTopic[p.topicId] || 0) + 1;
    });

    const localLinks = topics
      .map(function (t, i) {
        return '<a href="#research?topic=' + encodeURIComponent(t.id) + '" data-spy="topic-' + escapeHtml(t.id) + '"' + (i === 0 ? ' class="active"' : "") + '><span class="nav-code">' + escapeHtml(t.code) + "</span>" + escapeHtml(t.title) + "</a>";
      })
      .join("");

    const topicsHtml = topics
      .map(function (t) {
        const count = countByTopic[t.id] || 0;
        const subtracksHtml = (t.subtracks || []).length
          ? '<div class="subtrack-list">' +
            t.subtracks
              .map(function (sub) {
                return (
                  '<div class="subtrack-item">' +
                  "<h4>" + escapeHtml(sub.name) + "</h4>" +
                  "<p>" + escapeHtml(sub.description) + "</p>" +
                  renderLinkSet(sub.works) +
                  "</div>"
                );
              })
              .join("") +
            "</div>"
          : "";

        return (
          '<article class="editorial-row" id="topic-' + escapeHtml(t.id) + '">' +
          "<div>" +
          '<span class="row-code">' + escapeHtml(t.code) + "</span>" +
          '<h2 class="row-title">' + escapeHtml(t.title) + "</h2>" +
          '<span class="row-subtitle">' + escapeHtml(t.titleEn) + "</span>" +
          (t.diagram
            ? '<div class="topic-figure-wrap"><img class="topic-figure" src="' + escapeHtml(t.diagram) + '" alt="' + escapeHtml(t.title) + '示意图" loading="lazy" /></div>'
            : "") +
          '<div class="inline-links plain" style="margin-top:12px;">' +
          '<a href="#publications?topic=' + encodeURIComponent(t.id) + '">相关论文（' + count + '） <span class="arrow">→</span></a>' +
          "</div>" +
          "</div>" +
          "<div>" +
          '<p class="prose">' + escapeHtml(t.summary) + "</p>" +
          (t.note ? '<p class="topic-note">' + escapeHtml(t.note) + "</p>" : "") +
          renderLinkSet(t.representativeWorks) +
          subtracksHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const grantsHtml = grants
      .map(function (g) {
        return '<div class="grant-row"><strong>' + escapeHtml(g.title) + '</strong><span class="meta-text">' + escapeHtml(g.source) + "</span></div>";
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">研究方向<span class="section-en">Research</span></h1>' +
      '<p class="page-lead">' + escapeHtml(research.overview) + "</p>" +
      "</div>" +
      '<nav class="local-nav" aria-label="研究方向快速跳转">' + localLinks + "</nav>" +
      '<section class="section">' + topicsHtml + "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">科研项目<small>Grants</small></h2>' +
      "<div>" + grantsHtml + "</div>" +
      "</section>"
    );
  }

  /* ------------------------------------------------------------- 3. PEOPLE */

  function renderCircleAvatar(person, sizeCls) {
    if (person.avatar) {
      return '<div class="avatar-circle ' + sizeCls + '"><img src="' + escapeHtml(person.avatar) + '" alt="' + escapeHtml(person.name) + '" /></div>';
    }
    return '<div class="avatar-circle ' + sizeCls + '" aria-hidden="true">' + escapeHtml((person.name || "?").charAt(0)) + "</div>";
  }

  function renderMemberItem(m) {
    return (
      '<div class="member-item">' +
      renderCircleAvatar(m, "avatar-md") +
      '<div class="member-name">' + escapeHtml(m.name) + "</div>" +
      '<div class="member-cat">' + escapeHtml(m.grade || "") + "</div>" +
      "</div>"
    );
  }

  function renderPeople() {
    const people = DATA.people || {};
    const faculty = people.faculty || [];
    const phds = people.phdStudents || [];
    const masters = people.masterStudents || [];
    const interns = people.interns || [];
    const alumni = people.alumni || [];
    const campusPartners = people.campusPartners || [];
    const industryPartners = people.industryPartners || [];
    const joint = people.jointHighlights || {};

    const facultyHtml = faculty
      .map(function (f) {
        const roleParts = String(f.role || "").split("｜");
        const primaryUrl = f.links && f.links[0] ? f.links[0].url : "";
        const quickLinks = (f.links || []).slice(0, 2);
        const nameHtml = primaryUrl
          ? '<a href="' + escapeHtml(primaryUrl) + '"' + extAttrs(primaryUrl) + ">" + escapeHtml(f.name) + "</a>"
          : escapeHtml(f.name);
        return (
          '<article class="faculty-item">' +
          renderCircleAvatar(f, "avatar-lg") +
          '<h3 class="faculty-name">' + nameHtml + "</h3>" +
          '<div class="faculty-en">' + escapeHtml(f.nameEn) + "</div>" +
          '<div class="faculty-role"><span class="lead-role">' + escapeHtml(roleParts[0]) + "</span>" +
          (roleParts[1] ? "<br />" + escapeHtml(roleParts.slice(1).join(" · ")) : "") +
          "</div>" +
          (f.brief ? '<p class="faculty-brief">' + escapeHtml(f.brief) + "</p>" : "") +
          (quickLinks.length
            ? '<div class="faculty-links">' +
              quickLinks
                .map(function (lk) {
                  return '<a href="' + escapeHtml(lk.url) + '"' + extAttrs(lk.url) + ">" + escapeHtml(lk.label) + "</a>";
                })
                .join("") +
              "</div>"
            : "") +
          "</article>"
        );
      })
      .join("");

    const studentGroups = [
      { title: "博士生", en: "Ph.D. Students", items: phds },
      { title: "硕士生", en: "Master's Students", items: masters },
      { title: "科研实习生与成员", en: "Interns & Members", items: interns }
    ].filter(function (g) { return g.items.length > 0; });

    const studentsHtml = studentGroups
      .map(function (g) {
        return (
          '<div class="student-group">' +
          '<h3 class="student-group-title">' + escapeHtml(g.title) + "<small>" + escapeHtml(g.en) + " · " + g.items.length + "</small></h3>" +
          '<div class="member-grid">' + g.items.map(renderMemberItem).join("") + "</div>" +
          "</div>"
        );
      })
      .join("");

    const alumniHtml = alumni
      .map(function (al) {
        return (
          '<div class="alumni-row">' +
          '<span><span class="alumni-name">' + escapeHtml(al.name) + '</span> <span class="meta-text">· ' + escapeHtml(al.degree) + "</span></span>" +
          '<span class="alumni-dest">' + escapeHtml(al.destination) + "</span>" +
          "</div>"
        );
      })
      .join("");

    const campusHtml = campusPartners
      .map(function (cp) {
        return (
          '<article class="partner-card">' +
          '<div class="partner-head">' +
          (cp.logo ? '<img class="partner-logo" src="' + escapeHtml(cp.logo) + '" alt="" aria-hidden="true" loading="lazy" />' : "") +
          "<h3>" + escapeHtml(cp.name) + "</h3>" +
          "</div>" +
          '<div class="meta-text" style="margin-bottom:8px;">' + escapeHtml(cp.lead) + "</div>" +
          '<p class="prose">' + escapeHtml(cp.description) + "</p>" +
          renderLinkSet(cp.links) +
          "</article>"
        );
      })
      .join("");

    const industryHtml = industryPartners
      .map(function (ip) {
        const cls = "partner-logo-wall-item" + (ip.wordmarkOnly ? " is-wordmark" : "");
        const img = '<img src="' + escapeHtml(ip.logo) + '" alt="' + escapeHtml(ip.name) + '" />';
        return ip.url
          ? '<a class="' + cls + '" href="' + escapeHtml(ip.url) + '"' + extAttrs(ip.url) + ' aria-label="' + escapeHtml(ip.name) + '" title="' + escapeHtml(ip.name) + '">' + img + "</a>"
          : '<span class="' + cls + '" title="' + escapeHtml(ip.name) + '">' + img + "</span>";
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">团队与合作<span class="section-en">People &amp; Partners</span></h1>' +
      "</div>" +
      '<section class="section">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">团队成员<span class="section-en">Team</span></h2></div>' +
      '<span class="meta-text">指导教师 · 博士生 · 硕士生 · 实习生</span>' +
      "</div>" +
      '<div class="faculty-grid">' + facultyHtml + "</div>" +
      studentsHtml +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">毕业成员<small>Alumni · ' + alumni.length + "</small></h2>" +
      '<div class="alumni-grid">' + alumniHtml + "</div>" +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">校内合作<small>Campus Collaborations</small></h2>' +
      '<div class="split-2">' + campusHtml + "</div>" +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">合作企业<small>Industry Partners</small></h2>' +
      '<div class="partner-logo-wall">' + industryHtml + "</div>" +
      "</section>"
    );
  }

  /* ------------------------------------------------------- 4. PUBLICATIONS */

  function renderPublications() {
    const pubs = DATA.publications || [];
    const selectedPubs = pubs.filter(function (p) { return p.selected; });
    const resources = DATA.resources || [];
    const topics = (DATA.research && DATA.research.topics) || [];

    const years = Array.from(new Set(pubs.map(function (p) { return String(p.year); })))
      .sort(function (a, b) { return Number(b) - Number(a); });

    const eraCount = { all: pubs.length, recent: 0, early: 0 };
    pubs.forEach(function (p) { if (eraCount[p.era] !== undefined) eraCount[p.era]++; });

    const eraTabsHtml = PUB_ERA_TABS.map(function (tab) {
      return (
        '<button type="button" class="' + (pubFilterState.era === tab.id ? "active" : "") + '" data-era-tab="' + tab.id + '">' +
        escapeHtml(tab.label) + '<span class="count">' + eraCount[tab.id] + "</span></button>"
      );
    }).join("");

    const yearOptions = ['<option value="all">全部年份</option>']
      .concat(years.map(function (y) {
        const label = y === "2027" ? "AAAI 2027" : y;
        return '<option value="' + escapeHtml(y) + '"' + (pubFilterState.year === y ? " selected" : "") + ">" + escapeHtml(label) + "</option>";
      }))
      .join("");

    const topicOptions = ['<option value="all">全部研究方向</option>']
      .concat(topics.map(function (t) {
        return '<option value="' + escapeHtml(t.id) + '"' + (pubFilterState.topic === t.id ? " selected" : "") + ">" + escapeHtml(t.title) + "</option>";
      }))
      .concat(['<option value="other"' + (pubFilterState.topic === "other" ? " selected" : "") + ">其他 / 早期基础研究</option>"])
      .join("");

    const ossHtml = resources
      .map(function (r) {
        const isTop = TOP_VENUE_RE.test(r.venue.replace(/^Findings of /, ""));
        return (
          '<article class="oss-card">' +
          '<div class="oss-card-top">' +
          '<span class="venue-badge' + (isTop ? " is-top" : "") + '">' + escapeHtml(r.venue) + "</span>" +
          '<span class="meta-text">' + escapeHtml(r.kind) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(r.name) + "</h3>" +
          "<p>" + escapeHtml(r.description) + "</p>" +
          renderLinkSet(r.links) +
          "</article>"
        );
      })
      .join("");

    const hasActiveFilter = !!(pubFilterState.query || pubFilterState.era !== "all" || pubFilterState.year !== "all" || pubFilterState.topic !== "all" || pubFilterState.onlyCode);

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">论文与开源<span class="section-en">Publications &amp; Open Source</span></h1>' +
      '<p class="page-lead">' + escapeHtml(DATA.publicationsNote) +
      ' <a href="' + escapeHtml(META.piHomepage || "#") + '"' + extAttrs(META.piHomepage) + '>朱强老师主页 <span class="arrow">→</span></a></p>' +
      "</div>" +
      renderVenueStrip("主要发表会议与期刊（点击可快速筛选）") +
      '<section class="section" id="pub-opensource">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">开源代码与评测基准<span class="section-en">Open Source</span></h2></div>' +
      (META.github ? '<a class="section-more" href="' + escapeHtml(META.github) + '"' + extAttrs(META.github) + '>GitHub 组织 <span class="arrow">→</span></a>' : "") +
      "</div>" +
      '<div class="oss-grid">' + ossHtml + "</div>" +
      "</section>" +
      '<section class="section" id="pub-selected"' + (hasActiveFilter ? " hidden" : "") + ">" +
      '<div class="section-header">' +
      '<div><h2 class="section-title">近期代表性论文<span class="section-en">Selected Publications</span></h2></div>' +
      '<span class="meta-text">点击左侧主图可放大查看</span>' +
      "</div>" +
      "<div>" + selectedPubs.map(function (p) { return renderPublicationRow(p, "", true, "selbib-"); }).join("") + "</div>" +
      "</section>" +
      '<section class="section" id="pub-catalog">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">完整论文目录<span class="section-en">Full Catalog</span></h2></div>' +
      '<span class="pub-count-label" id="pub-count-label" aria-live="polite"></span>' +
      "</div>" +
      '<div class="pub-toolbar">' +
      '<div class="toolbar-top">' +
      '<div class="segmented" id="pub-era-tabs" role="tablist"><span class="seg-thumb" aria-hidden="true"></span>' + eraTabsHtml + "</div>" +
      '<label class="code-filter-toggle"><input type="checkbox" id="pub-code-only"' + (pubFilterState.onlyCode ? " checked" : "") + " />仅看含开源代码/数据集</label>" +
      "</div>" +
      '<div class="filter-controls">' +
      '<label class="search-field' + (pubFilterState.query ? " has-value" : "") + '" id="search-field">' +
      SEARCH_ICON +
      '<input type="search" id="pub-search-input" class="input" placeholder="检索标题、作者或会议/期刊..." aria-label="检索论文" value="' + escapeHtml(pubFilterState.query) + '" autocomplete="off" />' +
      '<span class="kbd" aria-hidden="true">/</span>' +
      '<button type="button" class="search-clear" id="search-clear" aria-label="清除搜索">×</button>' +
      "</label>" +
      '<select id="pub-topic-select" class="select" aria-label="按研究方向筛选">' + topicOptions + "</select>" +
      '<select id="pub-year-select" class="select" aria-label="按年份筛选">' + yearOptions + "</select>" +
      "</div>" +
      "</div>" +
      '<div id="pub-results-container"></div>' +
      "</section>"
    );
  }

  function syncPubHash() {
    const p = new URLSearchParams();
    if (pubFilterState.query) p.set("q", pubFilterState.query);
    if (pubFilterState.era !== "all") p.set("era", pubFilterState.era);
    if (pubFilterState.year !== "all") p.set("year", pubFilterState.year);
    if (pubFilterState.topic !== "all") p.set("topic", pubFilterState.topic);
    if (pubFilterState.onlyCode) p.set("code", "1");
    const qs = p.toString();
    history.replaceState(null, "", "#publications" + (qs ? "?" + qs : ""));
  }

  function updatePublicationResults() {
    const container = document.getElementById("pub-results-container");
    const countEl = document.getElementById("pub-count-label");
    const selectedEl = document.getElementById("pub-selected");
    if (!container) return;

    const pubs = DATA.publications || [];
    const q = pubFilterState.query.trim().toLowerCase();
    const isFiltering = !!(q || pubFilterState.era !== "all" || pubFilterState.year !== "all" || pubFilterState.topic !== "all" || pubFilterState.onlyCode);
    if (selectedEl) selectedEl.hidden = isFiltering;

    const filtered = pubs.filter(function (p) {
      if (pubFilterState.era !== "all" && p.era !== pubFilterState.era) return false;
      if (pubFilterState.year !== "all" && String(p.year) !== pubFilterState.year) return false;
      if (pubFilterState.topic !== "all" && p.topicId !== pubFilterState.topic) return false;
      if (pubFilterState.onlyCode && !p.codeUrl && !p.datasetUrl) return false;
      if (q) {
        const hay = [p.title, p.authors, p.venue, p.venueShort, p.venueNote, p.yearGroup].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.innerHTML = "显示 <b>" + filtered.length + "</b> / " + pubs.length + " 篇";
    }

    if (!filtered.length) {
      container.innerHTML =
        '<div class="empty-state"><p>未找到匹配的论文记录，请尝试更换关键词或放宽筛选条件。</p><button type="button" class="btn-reset" id="pub-reset">重置筛选</button></div>';
      return;
    }

    const grouped = {};
    filtered.forEach(function (p) {
      const key = p.era === "early" ? "early-" + p.year : String(p.year);
      if (!grouped[key]) {
        grouped[key] = {
          year: p.year,
          heading: p.era === "early" ? "朱强老师早期论文 · " + p.yearGroup : p.yearGroup || String(p.year),
          items: []
        };
      }
      grouped[key].items.push(p);
    });

    const orderedKeys = Object.keys(grouped).sort(function (a, b) {
      return grouped[b].year - grouped[a].year;
    });

    container.innerHTML = orderedKeys
      .map(function (key) {
        const grp = grouped[key];
        return (
          '<div class="pub-year-block">' +
          '<h3 class="pub-year-heading"><span>' + escapeHtml(grp.heading) + "</span><small>" + grp.items.length + " 篇</small></h3>" +
          grp.items.map(function (p) { return renderPublicationRow(p, pubFilterState.query, false, "bib-"); }).join("") +
          "</div>"
        );
      })
      .join("");
  }

  /* --------------------------------------------------------------- 5. JOIN */

  function renderJoin() {
    const join = DATA.join || {};
    const admissions = join.admissions || [];
    const contacts = join.contacts || [];

    const admitCardsHtml = admissions
      .map(function (ad) {
        const actionsHtml = (ad.links || [])
          .map(function (lk) {
            if (lk.primary) {
              return '<a class="btn-primary" href="' + escapeHtml(lk.url) + '"' + extAttrs(lk.url) + ">" + escapeHtml(lk.label) + ' <span class="arrow">→</span></a>';
            }
            return '<a class="btn-link" href="' + escapeHtml(lk.url) + '"' + extAttrs(lk.url) + ">" + escapeHtml(lk.label) + ' <span class="arrow">→</span></a>';
          })
          .join("");
        return (
          '<article class="admit-card">' +
          '<span class="admit-badge">' + escapeHtml(ad.badge) + "</span>" +
          "<h3>" + escapeHtml(ad.title) + "</h3>" +
          '<div class="admit-tracks">' + escapeHtml(ad.tracks) + "</div>" +
          "<p>" + escapeHtml(ad.description) + "</p>" +
          '<div class="admit-actions">' + actionsHtml + "</div>" +
          "</article>"
        );
      })
      .join("");

    const contactRows = contacts
      .map(function (c) {
        const valHtml = c.href
          ? '<a href="' + escapeHtml(c.href) + '"' + extAttrs(c.href) + ">" + escapeHtml(c.value) + "</a>"
          : escapeHtml(c.value);
        const isEmail = /^mailto:/.test(c.href || "");
        const copyBtn = isEmail
          ? ' <button type="button" class="op-link js-copy-value" data-value="' + escapeHtml(c.value) + '" style="margin-left:8px;">复制</button>'
          : "";
        return '<div class="grant-row"><span class="meta-text">' + escapeHtml(c.label) + "</span><span>" + valHtml + copyBtn + "</span></div>";
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">招生与联系<span class="section-en">Join &amp; Contact</span></h1>' +
      '<p class="page-lead">' + escapeHtml(join.intro) + "</p>" +
      "</div>" +
      '<section class="section">' +
      '<h2 class="section-subhead">招生与招聘<small>Admissions &amp; Open Positions</small></h2>' +
      '<div class="admit-grid">' + admitCardsHtml + "</div>" +
      (join.applyTip ? '<div class="plain-note" style="margin-top:18px;"><strong>邮件申请建议：</strong>' + escapeHtml(join.applyTip) + "</div>" : "") +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">直接联系方式<small>Direct Contact</small></h2>' +
      "<div>" + contactRows + "</div>" +
      "</section>"
    );
  }

  /* --------------------------------------------------- interactive helpers */

  function moveSegThumb(wrap, animate) {
    if (!wrap) return;
    const thumb = wrap.querySelector(".seg-thumb");
    const active = wrap.querySelector("button.active");
    if (!thumb || !active) return;
    if (!animate) thumb.style.transition = "none";
    thumb.style.width = active.offsetWidth + "px";
    thumb.style.transform = "translateX(" + active.offsetLeft + "px)";
    if (!animate) {
      thumb.getBoundingClientRect();
      thumb.style.transition = "";
    }
  }

  function setupResearchScrollSpy() {
    const links = document.querySelectorAll(".local-nav [data-spy]");
    if (!links.length) return;

    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        const target = document.getElementById(a.getAttribute("data-spy"));
        if (!target) return;
        e.preventDefault();
        history.replaceState(null, "", a.getAttribute("href"));
        target.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      });
    });

    if (!("IntersectionObserver" in window)) return;
    const map = {};
    links.forEach(function (a) { map[a.getAttribute("data-spy")] = a; });
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            links.forEach(function (a) { a.classList.remove("active"); });
            const active = map[e.target.id];
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    teardowns.push(function () { io.disconnect(); });
  }

  function bindDynamicEvents(route) {
    if (route === "home") {
      const tabsWrap = document.getElementById("news-filter-tabs");
      if (tabsWrap) {
        moveSegThumb(tabsWrap, false);
        tabsWrap.addEventListener("click", function (e) {
          const btn = e.target.closest("[data-news-cat]");
          if (!btn) return;
          newsCategoryState = btn.getAttribute("data-news-cat");
          tabsWrap.querySelectorAll("button").forEach(function (el) {
            el.classList.toggle("active", el === btn);
          });
          moveSegThumb(tabsWrap, true);
          updateNewsResults();
        });
        const onResize = function () { moveSegThumb(tabsWrap, false); };
        window.addEventListener("resize", onResize);
        teardowns.push(function () { window.removeEventListener("resize", onResize); });
      }
      updateNewsResults();
    }

    if (route === "research") {
      setupResearchScrollSpy();
    }

    if (route === "publications") {
      const eraTabsWrap = document.getElementById("pub-era-tabs");
      const searchInput = document.getElementById("pub-search-input");
      const searchField = document.getElementById("search-field");
      const clearBtn = document.getElementById("search-clear");
      const topicSelect = document.getElementById("pub-topic-select");
      const yearSelect = document.getElementById("pub-year-select");
      const codeOnlyEl = document.getElementById("pub-code-only");
      const resultsEl = document.getElementById("pub-results-container");
      let debounce = null;

      function refresh() {
        updatePublicationResults();
        syncPubHash();
      }

      if (eraTabsWrap) {
        moveSegThumb(eraTabsWrap, false);
        eraTabsWrap.addEventListener("click", function (e) {
          const btn = e.target.closest("[data-era-tab]");
          if (!btn) return;
          pubFilterState.era = btn.getAttribute("data-era-tab");
          eraTabsWrap.querySelectorAll("button").forEach(function (el) {
            el.classList.toggle("active", el === btn);
          });
          moveSegThumb(eraTabsWrap, true);
          refresh();
        });
        const onResize = function () { moveSegThumb(eraTabsWrap, false); };
        window.addEventListener("resize", onResize);
        teardowns.push(function () { window.removeEventListener("resize", onResize); });
      }
      if (searchInput) {
        searchInput.addEventListener("input", function (e) {
          pubFilterState.query = e.target.value;
          if (searchField) searchField.classList.toggle("has-value", !!e.target.value);
          clearTimeout(debounce);
          debounce = setTimeout(refresh, 110);
        });
        searchInput.addEventListener("keydown", function (e) {
          if (e.key === "Escape") {
            searchInput.value = "";
            pubFilterState.query = "";
            if (searchField) searchField.classList.remove("has-value");
            refresh();
            searchInput.blur();
          }
        });
      }
      if (clearBtn && searchInput) {
        clearBtn.addEventListener("click", function (e) {
          e.preventDefault();
          searchInput.value = "";
          pubFilterState.query = "";
          if (searchField) searchField.classList.remove("has-value");
          refresh();
          searchInput.focus();
        });
      }
      if (topicSelect) {
        topicSelect.addEventListener("change", function (e) {
          pubFilterState.topic = e.target.value;
          refresh();
        });
      }
      if (yearSelect) {
        yearSelect.addEventListener("change", function (e) {
          pubFilterState.year = e.target.value;
          refresh();
        });
      }
      if (codeOnlyEl) {
        codeOnlyEl.addEventListener("change", function (e) {
          pubFilterState.onlyCode = e.target.checked;
          refresh();
        });
      }
      if (resultsEl) {
        resultsEl.addEventListener("click", function (e) {
          if (!e.target.closest("#pub-reset")) return;
          pubFilterState.query = "";
          pubFilterState.era = "all";
          pubFilterState.year = "all";
          pubFilterState.topic = "all";
          pubFilterState.onlyCode = false;
          history.replaceState(null, "", "#publications");
          renderCurrentRoute();
        });
      }
      updatePublicationResults();
    }
  }

  function renderCurrentRoute() {
    teardowns.forEach(function (fn) { try { fn(); } catch (e) { /* noop */ } });
    teardowns = [];

    const parsed = parseRoute();
    const route = parsed.route;
    const params = parsed.params;

    if (route === "publications") {
      pubFilterState.query = params.get("q") || "";
      pubFilterState.era = params.get("era") || "all";
      pubFilterState.year = params.get("year") || "all";
      pubFilterState.topic = params.get("topic") || "all";
      pubFilterState.onlyCode = params.get("code") === "1";
    }

    const appEl = document.getElementById("app");
    if (!appEl) return;

    const views = {
      home: renderHome,
      research: renderResearch,
      people: renderPeople,
      publications: renderPublications,
      join: renderJoin
    };

    appEl.innerHTML = '<div class="route-enter">' + (views[route] || renderHome)() + "</div>";

    document.querySelectorAll(".nav-link[data-route]").forEach(function (link) {
      const isActive = link.getAttribute("data-route") === route;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const navEl = document.getElementById("site-nav");
    const toggleEl = document.getElementById("nav-toggle");
    if (navEl && navEl.classList.contains("open")) {
      navEl.classList.remove("open");
      if (toggleEl) toggleEl.setAttribute("aria-expanded", "false");
    }

    bindDynamicEvents(route);

    const scrollTargetId = parsed.anchor ||
      (route === "research" && params.get("topic") ? "topic-" + params.get("topic") : "") ||
      (route === "publications" && (pubFilterState.query || pubFilterState.topic !== "all" || pubFilterState.year !== "all") ? "pub-catalog" : "");
    const scrollTarget = scrollTargetId ? document.getElementById(scrollTargetId) : null;
    if (scrollTarget) {
      requestAnimationFrame(function () {
        scrollTarget.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !img || !src) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb && !lb.hidden) lb.hidden = true;
  }

  function setupGlobalEvents() {
    const appEl = document.getElementById("app");
    const toggleEl = document.getElementById("nav-toggle");
    const navEl = document.getElementById("site-nav");
    const headerEl = document.getElementById("site-header");
    const toTopEl = document.getElementById("to-top");

    if (toggleEl && navEl) {
      toggleEl.addEventListener("click", function () {
        const isOpen = navEl.classList.toggle("open");
        toggleEl.setAttribute("aria-expanded", String(isOpen));
      });
    }

    if (toTopEl) {
      toTopEl.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
      });
    }

    function onScroll() {
      const y = window.scrollY;
      if (headerEl) headerEl.classList.toggle("is-scrolled", y > 8);
      if (toTopEl) toTopEl.classList.toggle("show", y > 520);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (appEl) {
      appEl.addEventListener("click", function (e) {
        const toggleBtn = e.target.closest(".js-toggle-bib");
        if (toggleBtn) {
          const targetId = toggleBtn.getAttribute("aria-controls");
          const wrap = document.getElementById(targetId);
          if (wrap) {
            const isOpen = !wrap.classList.contains("open");
            wrap.classList.toggle("open", isOpen);
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
          }
          return;
        }

        const copyBibBtn = e.target.closest(".js-copy-bib");
        if (copyBibBtn) {
          const pubId = copyBibBtn.getAttribute("data-pub-id");
          const pub = (DATA.publications || []).find(function (item) { return item.id === pubId; });
          if (pub) {
            const prevText = copyBibBtn.textContent;
            copyText(buildBibtex(pub), "BibTeX 已复制到剪贴板", function () {
              copyBibBtn.textContent = "已复制";
              copyBibBtn.classList.add("is-done");
              setTimeout(function () {
                copyBibBtn.textContent = prevText;
                copyBibBtn.classList.remove("is-done");
              }, 1600);
            });
          }
          return;
        }

        if (e.target.closest(".js-copy-email") && META.email) {
          copyText(META.email, "邮箱地址已复制到剪贴板");
          return;
        }

        const copyValBtn = e.target.closest(".js-copy-value");
        if (copyValBtn) {
          copyText(copyValBtn.getAttribute("data-value"), "已复制到剪贴板");
          return;
        }

        const zoomBtn = e.target.closest(".js-zoom-figure");
        if (zoomBtn) {
          openLightbox(zoomBtn.getAttribute("data-src"), zoomBtn.getAttribute("data-caption"));
        }
      });
    }

    const lightboxEl = document.getElementById("lightbox");
    if (lightboxEl) {
      lightboxEl.addEventListener("click", function (e) {
        if (e.target.closest("[data-lightbox-close]")) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "/" && !/input|textarea|select/i.test((document.activeElement || {}).tagName || "")) {
        const input = document.getElementById("pub-search-input");
        if (input) {
          e.preventDefault();
          input.focus();
          input.select();
        }
      }
    });

    window.addEventListener("hashchange", renderCurrentRoute);
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeaderAndFooter();
    setupGlobalEvents();
    renderCurrentRoute();
  });
})();
