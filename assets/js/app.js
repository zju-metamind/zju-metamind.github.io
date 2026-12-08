/**
 * 浙江大学 MetaMind 课题组 — 前端视图渲染与交互逻辑
 */
(function () {
  "use strict";

  const DATA = window.LAB_DATA || {};
  const VALID_ROUTES = ["home", "research", "people", "publications", "news", "resources", "join"];

  const NEWS_TABS = [
    { id: "all", label: "全部" },
    { id: "paper", label: "论文" },
    { id: "award", label: "获奖" },
    { id: "release", label: "开源" },
    { id: "recruit", label: "招聘" }
  ];

  const PUB_ERA_TABS = [
    { id: "all", label: "全部论文" },
    { id: "recent", label: "近年成果 (2020–2027)" },
    { id: "early", label: "早期论文 (2004–2009)" }
  ];

  let toastTimer = null;

  const pubFilterState = {
    query: "",
    era: "all",
    year: "all",
    topic: "all"
  };

  let newsCategoryState = "all";

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMsg);
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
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
      "Nature",
      "Journal",
      "Transactions",
      "Machine Learning",
      "Engineering",
      "Medical Image Analysis",
      "Artificial Intelligence in Medicine",
      "Fundamental Research",
      "Frontiers",
      "学报",
      "研究"
    ];
    const isJournal = journalKeywords.some(function (kw) {
      return (pub.venue || "").indexOf(kw) !== -1;
    });

    if (isJournal) {
      return (
        "@article{" +
        rawKeyPart +
        ",\n" +
        "  title   = {" +
        pub.title +
        "},\n" +
        "  author  = {" +
        cleanAuthors +
        "},\n" +
        "  journal = {" +
        pub.venue +
        "},\n" +
        "  year    = {" +
        pub.year +
        "},\n" +
        "  url     = {" +
        (pub.url || "") +
        "}\n" +
        "}"
      );
    }

    return (
      "@inproceedings{" +
      rawKeyPart +
      ",\n" +
      "  title     = {" +
      pub.title +
      "},\n" +
      "  author    = {" +
      cleanAuthors +
      "},\n" +
      "  booktitle = {" +
      pub.venue +
      "},\n" +
      "  year      = {" +
      pub.year +
      "},\n" +
      "  url       = {" +
      (pub.url || "") +
      "}\n" +
      "}"
    );
  }

  function parseRoute() {
    const rawHash = window.location.hash || "#home";
    const cleaned = rawHash.replace(/^#/, "");
    const parts = cleaned.split("?");
    const route = VALID_ROUTES.indexOf(parts[0]) !== -1 ? parts[0] : "home";
    const params = new URLSearchParams(parts[1] || "");
    return { route: route, params: params };
  }

  function renderHeaderAndFooter() {
    const meta = DATA.meta || {};
    const footerEl = document.getElementById("footer-content");

    if (meta.nameZh && meta.nameEn) {
      document.title = meta.nameZh + " | " + meta.nameEn;
    }

    if (footerEl) {
      footerEl.innerHTML =
        '<div class="footer-brand">' +
        (meta.schoolLogo
          ? '<img src="' + escapeHtml(meta.schoolLogo) + '" alt="浙江大学校徽" class="footer-logo" />'
          : "") +
        "<span>© " +
        escapeHtml(meta.copyrightYear || "2026") +
        " " +
        escapeHtml(meta.nameZh) +
        " · " +
        escapeHtml(meta.address) +
        "</span>" +
        "</div>" +
        '<div class="inline-links" style="margin-top:0;">' +
        (meta.email
          ? '<a href="mailto:' + escapeHtml(meta.email) + '">' + escapeHtml(meta.email) + "</a>"
          : "") +
        (meta.piHomepage
          ? '<a href="' +
            escapeHtml(meta.piHomepage) +
            '" target="_blank" rel="noopener noreferrer">朱强老师主页</a>'
          : "") +
        (meta.github
          ? '<a href="' +
            escapeHtml(meta.github) +
            '" target="_blank" rel="noopener noreferrer">GitHub</a>'
          : "") +
        "</div>";
    }
  }

  function renderLinkSet(links) {
    if (!links || !links.length) return "";
    return (
      '<div class="inline-links">' +
      links
        .map(function (item) {
          const isExternal = /^https?:\/\//i.test(item.url || "");
          const iconHtml = item.icon
            ? '<img class="platform-icon" src="' + escapeHtml(item.icon) + '" alt="" aria-hidden="true" />'
            : "";
          return (
            '<a href="' +
            escapeHtml(item.url) +
            '"' +
            (isExternal ? ' target="_blank" rel="noopener noreferrer"' : "") +
            ">" +
            iconHtml +
            escapeHtml(item.label) +
            "</a>"
          );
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
      '<span class="venue-strip-label">' +
      escapeHtml(labelText || "Selected Venues") +
      "</span>" +
      '<div class="venue-logos">' +
      venues
        .map(function (v) {
          return (
            '<span class="venue-logo-item' +
            (v.wide ? " is-wide" : "") +
            '" title="' +
            escapeHtml(v.name) +
            '">' +
            '<img src="' +
            escapeHtml(v.logo) +
            '" alt="' +
            escapeHtml(v.name) +
            '" loading="lazy" />' +
            "</span>"
          );
        })
        .join("") +
      "</div>" +
      "</div>"
    );
  }

  function renderPublicationRow(pub) {
    const isHonor = pub.venueNote && pub.venueNote.indexOf("Best Paper") !== -1;
    const bib = buildBibtex(pub);
    const fullVenue = pub.venue + " (" + (pub.yearGroup || pub.year) + ")";
    const shortVenue = pub.venueShort || pub.venue + " " + pub.year;

    return (
      '<article class="pub-row" data-pub-id="' +
      escapeHtml(pub.id) +
      '">' +
      '<div class="pub-venue-col" title="' +
      escapeHtml(fullVenue) +
      '">' +
      "<span>" +
      escapeHtml(shortVenue) +
      "</span>" +
      (pub.venueNote
        ? '<span class="' +
          (isHonor ? "pub-honor" : "pub-subnote") +
          '">' +
          escapeHtml(pub.venueNote) +
          "</span>"
        : "") +
      "</div>" +
      "<div>" +
      '<div class="pub-title">' +
      (pub.url
        ? '<a href="' +
          escapeHtml(pub.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(pub.title) +
          "</a>"
        : escapeHtml(pub.title)) +
      "</div>" +
      '<div class="pub-authors">' +
      escapeHtml(pub.authors) +
      "</div>" +
      '<div class="pub-ops">' +
      (pub.url
        ? '<a class="op-link" href="' +
          escapeHtml(pub.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(pub.urlLabel || "Paper") +
          "</a>"
        : "") +
      (pub.codeUrl
        ? '<a class="op-link" href="' +
          escapeHtml(pub.codeUrl) +
          '" target="_blank" rel="noopener noreferrer">Code</a>'
        : "") +
      (pub.datasetUrl
        ? '<a class="op-link" href="' +
          escapeHtml(pub.datasetUrl) +
          '" target="_blank" rel="noopener noreferrer">Dataset</a>'
        : "") +
      '<button type="button" class="op-link js-toggle-bib" data-target="bib-' +
      escapeHtml(pub.id) +
      '">BibTeX</button>' +
      '<button type="button" class="op-link js-copy-bib" data-pub-id="' +
      escapeHtml(pub.id) +
      '">复制引用</button>' +
      "</div>" +
      '<div class="bib-panel" id="bib-' +
      escapeHtml(pub.id) +
      '" hidden><pre>' +
      escapeHtml(bib) +
      "</pre></div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderNewsRow(item) {
    return (
      '<article class="news-row">' +
      '<div class="news-date">' +
      escapeHtml(item.dateCompact || item.date) +
      "</div>" +
      "<div>" +
      '<h3 class="news-title">' +
      escapeHtml(item.title) +
      "</h3>" +
      '<p class="news-summary">' +
      escapeHtml(item.summary) +
      "</p>" +
      renderLinkSet(item.links) +
      "</div>" +
      "</article>"
    );
  }

  function renderTopicWorks(works) {
    if (!works || !works.length) return "";
    return (
      '<div class="inline-links">' +
      works
        .map(function (w) {
          return (
            '<a href="' +
            escapeHtml(w.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(w.title) +
            "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderHome() {
    const meta = DATA.meta || {};
    const topics = (DATA.research && DATA.research.topics) || [];
    const newsList = (DATA.news || []).slice(0, 5);
    const pubs = (DATA.publications || []).filter(function (p) {
      return p.selected;
    });
    const campusPartners = (DATA.people && DATA.people.campusPartners) || [];
    const industryPartners = (DATA.people && DATA.people.industryPartners) || [];

    const paragraphsHtml = (meta.paragraphs || [])
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    const researchRows = topics
      .map(function (t) {
        return (
          '<article class="editorial-row">' +
          "<div>" +
          '<span class="row-code">' +
          escapeHtml(t.code) +
          "</span>" +
          '<h3 class="row-title">' +
          escapeHtml(t.title) +
          "</h3>" +
          '<span class="row-subtitle">' +
          escapeHtml(t.titleEn) +
          "</span>" +
          (t.diagram
            ? '<img class="topic-figure" src="' +
              escapeHtml(t.diagram) +
              '" alt="' +
              escapeHtml(t.title) +
              '示意图" loading="lazy" />'
            : "") +
          "</div>" +
          "<div>" +
          '<p class="prose">' +
          escapeHtml(t.summary) +
          "</p>" +
          (t.representativeWorks
            ? renderTopicWorks(t.representativeWorks)
            : '<div class="inline-links"><a href="#research">生命科学 · 虚拟细胞 / 地球科学 · 海岸带数字孪生 →</a></div>') +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const campusListHtml = campusPartners
      .map(function (cp) {
        return (
          '<div class="clean-item">' +
          '<div class="partner-head">' +
          (cp.logo
            ? '<img class="partner-logo" src="' + escapeHtml(cp.logo) + '" alt="" aria-hidden="true" loading="lazy" />'
            : "") +
          "<h3>" +
          escapeHtml(cp.name) +
          "</h3>" +
          "</div>" +
          '<div class="meta-text" style="margin-bottom:6px;">' +
          escapeHtml(cp.lead) +
          "</div>" +
          '<p class="prose">' +
          escapeHtml(cp.description) +
          "</p>" +
          renderLinkSet(cp.links) +
          "</div>"
        );
      })
      .join("");

    const industryListHtml = industryPartners
      .map(function (ip) {
        return (
          '<div class="clean-item">' +
          '<div class="partner-head">' +
          (ip.logo
            ? '<img class="partner-logo" src="' + escapeHtml(ip.logo) + '" alt="' + escapeHtml(ip.name) + ' Logo" loading="lazy" />'
            : "") +
          "<h3>" +
          escapeHtml(ip.name) +
          "</h3>" +
          "</div>" +
          '<p class="prose">' +
          escapeHtml(ip.description) +
          "</p>" +
          renderLinkSet(ip.links) +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="hero">' +
      '<div class="hero-grid">' +
      "<div>" +
      '<div class="hero-kicker">' +
      escapeHtml(meta.affiliation) +
      "</div>" +
      '<h1 class="hero-title">' +
      escapeHtml(meta.nameZh) +
      "</h1>" +
      '<div class="hero-en">' +
      escapeHtml(meta.nameEn) +
      "</div>" +
      '<p class="hero-thesis">' +
      escapeHtml(meta.tagline) +
      "</p>" +
      '<div class="hero-body">' +
      paragraphsHtml +
      "</div>" +
      '<div class="hero-links">' +
      '<a href="#research">研究方向 →</a>' +
      '<a href="#publications">论文目录 →</a>' +
      '<a href="#people">团队与合作 →</a>' +
      "</div>" +
      "</div>" +
      (meta.heroImage
        ? '<div class="hero-figure"><img src="' +
          escapeHtml(meta.heroImage) +
          '" alt="MetaMind 课题组研究图谱" /></div>'
        : "") +
      "</div>" +
      "</section>" +
      renderVenueStrip("主要发表会议与期刊") +
      '<section class="section">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">研究方向<span class="section-en">Research</span></h2></div>' +
      '<a class="section-more" href="#research">研究详情 →</a>' +
      "</div>" +
      "<div>" +
      researchRows +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">近期动态<span class="section-en">News</span></h2></div>' +
      '<a class="section-more" href="#news">全部动态 →</a>' +
      "</div>" +
      "<div>" +
      newsList.map(renderNewsRow).join("") +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">近期代表性论文<span class="section-en">Selected Publications</span></h2></div>' +
      '<a class="section-more" href="#publications">全部论文目录 →</a>' +
      "</div>" +
      "<div>" +
      pubs.map(renderPublicationRow).join("") +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<div class="section-header">' +
      '<div><h2 class="section-title">合作交流<span class="section-en">Collaborations</span></h2></div>' +
      '<a class="section-more" href="#people">团队与合作 →</a>' +
      "</div>" +
      '<div class="split-2">' +
      "<div>" +
      '<h3 class="section-subhead">校内合作团队</h3>' +
      campusListHtml +
      "</div>" +
      "<div>" +
      '<h3 class="section-subhead">企业合作与交流</h3>' +
      industryListHtml +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<div class="contact-bar">' +
      "<div>" +
      "<strong>联系课题组</strong> · " +
      escapeHtml(meta.address) +
      "</div>" +
      '<div class="inline-links" style="margin-top:0;">' +
      '<a href="mailto:' +
      escapeHtml(meta.email) +
      '">' +
      escapeHtml(meta.email) +
      "</a>" +
      '<a href="' +
      escapeHtml(meta.piHomepage) +
      '" target="_blank" rel="noopener noreferrer">朱强老师主页</a>' +
      '<a href="#join">招聘与联系 →</a>' +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderResearch() {
    const research = DATA.research || {};
    const topics = research.topics || [];
    const grants = research.grants || [];
    const pubs = DATA.publications || [];

    const countByTopic = {};
    pubs.forEach(function (p) {
      countByTopic[p.topicId] = (countByTopic[p.topicId] || 0) + 1;
    });

    const topicsHtml = topics
      .map(function (t) {
        const count = countByTopic[t.id] || 0;
        const subtracksHtml = (t.subtracks || []).length
          ? '<div class="subtrack-list">' +
            t.subtracks
              .map(function (sub) {
                return (
                  '<div class="subtrack-item">' +
                  "<h4>" +
                  escapeHtml(sub.name) +
                  "</h4>" +
                  "<p>" +
                  escapeHtml(sub.description) +
                  "</p>" +
                  renderTopicWorks(sub.works) +
                  "</div>"
                );
              })
              .join("") +
            "</div>"
          : "";

        return (
          '<article class="editorial-row">' +
          "<div>" +
          '<span class="row-code">' +
          escapeHtml(t.code) +
          "</span>" +
          '<h2 class="row-title">' +
          escapeHtml(t.title) +
          "</h2>" +
          '<span class="row-subtitle">' +
          escapeHtml(t.titleEn) +
          "</span>" +
          (t.diagram
            ? '<img class="topic-figure" src="' +
              escapeHtml(t.diagram) +
              '" alt="' +
              escapeHtml(t.title) +
              '示意图" loading="lazy" />'
            : "") +
          '<div class="inline-links" style="margin-top:12px;">' +
          '<a href="#publications?topic=' +
          encodeURIComponent(t.id) +
          '">相关论文（' +
          count +
          "） →</a>" +
          "</div>" +
          "</div>" +
          "<div>" +
          '<p class="prose">' +
          escapeHtml(t.summary) +
          "</p>" +
          (t.note ? '<p class="prose">' + escapeHtml(t.note) + "</p>" : "") +
          renderTopicWorks(t.representativeWorks) +
          subtracksHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const grantsHtml = grants
      .map(function (g) {
        return (
          '<div class="grant-row">' +
          "<strong>" +
          escapeHtml(g.title) +
          "</strong>" +
          '<span class="meta-text">' +
          escapeHtml(g.source) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">研究方向<span class="section-en">Research</span></h1>' +
      '<p class="page-lead">' +
      escapeHtml(research.overview) +
      "</p>" +
      "</div>" +
      '<section class="section">' +
      topicsHtml +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">科研项目</h2>' +
      "<div>" +
      grantsHtml +
      "</div>" +
      "</section>"
    );
  }

  function renderPeople() {
    const people = DATA.people || {};
    const faculty = people.faculty || [];
    const students = people.students || [];
    const campusPartners = people.campusPartners || [];
    const industryPartners = people.industryPartners || [];
    const joint = people.jointHighlights || {};

    const facultyHtml = faculty
      .map(function (f) {
        return (
          '<article class="editorial-row">' +
          "<div>" +
          (f.avatar
            ? '<img class="faculty-avatar" src="' +
              escapeHtml(f.avatar) +
              '" alt="' +
              escapeHtml(f.name) +
              '" loading="lazy" />'
            : "") +
          '<h2 class="row-title">' +
          escapeHtml(f.name) +
          "</h2>" +
          '<span class="row-subtitle">' +
          escapeHtml(f.nameEn) +
          "</span>" +
          '<div class="faculty-role">' +
          escapeHtml(f.role) +
          "</div>" +
          "</div>" +
          "<div>" +
          '<p class="prose">' +
          escapeHtml(f.bio) +
          "</p>" +
          (f.projectsNote ? '<p class="prose">' + escapeHtml(f.projectsNote) + "</p>" : "") +
          renderLinkSet(f.links) +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const studentsSection = students.length
      ? '<div class="split-2">' +
        students
          .map(function (s) {
            return (
              '<div class="clean-item">' +
              "<strong>" +
              escapeHtml(s.name) +
              "</strong>" +
              '<div class="meta-text">' +
              escapeHtml(s.role || "") +
              (s.year ? " · " + escapeHtml(s.year) : "") +
              "</div>" +
              (s.topic ? '<p class="prose" style="margin-top:4px;">' + escapeHtml(s.topic) + "</p>" : "") +
              "</div>"
            );
          })
          .join("") +
        "</div>"
      : '<p class="prose">' + escapeHtml(people.teamSummary) + "</p>";

    const campusHtml = campusPartners
      .map(function (cp) {
        return (
          '<article class="clean-item">' +
          '<div class="partner-head">' +
          (cp.logo
            ? '<img class="partner-logo" src="' + escapeHtml(cp.logo) + '" alt="" aria-hidden="true" loading="lazy" />'
            : "") +
          "<h3>" +
          escapeHtml(cp.name) +
          "</h3>" +
          "</div>" +
          '<div class="meta-text" style="margin-bottom:8px;">' +
          escapeHtml(cp.lead) +
          "</div>" +
          '<p class="prose">' +
          escapeHtml(cp.description) +
          "</p>" +
          renderLinkSet(cp.links) +
          "</article>"
        );
      })
      .join("");

    const industryHtml = industryPartners
      .map(function (ip) {
        return (
          '<article class="clean-item">' +
          '<div class="partner-head">' +
          (ip.logo
            ? '<img class="partner-logo" src="' + escapeHtml(ip.logo) + '" alt="' + escapeHtml(ip.name) + ' Logo" loading="lazy" />'
            : "") +
          "<h3>" +
          escapeHtml(ip.name) +
          "</h3>" +
          "</div>" +
          '<p class="prose">' +
          escapeHtml(ip.description) +
          "</p>" +
          renderLinkSet(ip.links) +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">团队与合作<span class="section-en">People &amp; Partners</span></h1>' +
      "</div>" +
      '<section class="section">' +
      '<h2 class="section-subhead">团队教师 · Faculty</h2>' +
      "<div>" +
      facultyHtml +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">团队成员 · Members</h2>' +
      studentsSection +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">校内合作团队 · Campus Collaborations</h2>' +
      '<div class="split-2">' +
      campusHtml +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">企业合作与交流 · Industry Partners</h2>' +
      '<div class="split-2">' +
      industryHtml +
      "</div>" +
      '<div class="plain-note" style="margin-top:8px;">' +
      "<strong>校企合著成果：</strong>" +
      escapeHtml(joint.description) +
      renderLinkSet(joint.links) +
      "</div>" +
      "</section>"
    );
  }

  function renderPublications() {
    const pubs = DATA.publications || [];
    const topics = (DATA.research && DATA.research.topics) || [];

    const years = Array.from(
      new Set(
        pubs.map(function (p) {
          return String(p.year);
        })
      )
    ).sort(function (a, b) {
      return Number(b) - Number(a);
    });

    const eraTabsHtml = PUB_ERA_TABS.map(function (tab) {
      return (
        '<button type="button" class="tab-btn' +
        (pubFilterState.era === tab.id ? " active" : "") +
        '" data-era-tab="' +
        tab.id +
        '">' +
        escapeHtml(tab.label) +
        "</button>"
      );
    }).join("");

    const yearOptions = ['<option value="all">全部年份</option>']
      .concat(
        years.map(function (y) {
          const label = y === "2027" ? "AAAI 2027" : y;
          return (
            '<option value="' +
            escapeHtml(y) +
            '"' +
            (pubFilterState.year === y ? " selected" : "") +
            ">" +
            escapeHtml(label) +
            "</option>"
          );
        })
      )
      .join("");

    const topicOptions = ['<option value="all">全部研究方向</option>']
      .concat(
        topics.map(function (t) {
          return (
            '<option value="' +
            escapeHtml(t.id) +
            '"' +
            (pubFilterState.topic === t.id ? " selected" : "") +
            ">" +
            escapeHtml(t.title) +
            "</option>"
          );
        })
      )
      .concat([
        '<option value="other"' +
          (pubFilterState.topic === "other" ? " selected" : "") +
          ">其他 / 早期基础研究</option>"
      ])
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">论文目录<span class="section-en">Publications</span></h1>' +
      '<p class="page-lead">' +
      escapeHtml(DATA.publicationsNote) +
      ' <a href="' +
      escapeHtml((DATA.meta && DATA.meta.piHomepage) || "#") +
      '" target="_blank" rel="noopener noreferrer">朱强老师主页 →</a></p>' +
      "</div>" +
      renderVenueStrip("主要发表会议与期刊") +
      '<div class="pub-toolbar">' +
      '<div class="tab-bar" id="pub-era-tabs">' +
      eraTabsHtml +
      "</div>" +
      '<div class="filter-controls">' +
      '<input type="search" id="pub-search-input" class="input" placeholder="检索标题、作者或会议/期刊..." value="' +
      escapeHtml(pubFilterState.query) +
      '" />' +
      '<select id="pub-topic-select" class="select" aria-label="按研究方向筛选">' +
      topicOptions +
      "</select>" +
      '<select id="pub-year-select" class="select" aria-label="按年份筛选">' +
      yearOptions +
      "</select>" +
      '<span class="meta-text" id="pub-count-label" style="white-space:nowrap;"></span>' +
      "</div>" +
      "</div>" +
      '<div id="pub-results-container"></div>'
    );
  }

  function updatePublicationResults() {
    const container = document.getElementById("pub-results-container");
    const countEl = document.getElementById("pub-count-label");
    if (!container) return;

    const pubs = DATA.publications || [];
    const q = pubFilterState.query.trim().toLowerCase();

    const filtered = pubs.filter(function (p) {
      if (pubFilterState.era !== "all" && p.era !== pubFilterState.era) return false;
      if (pubFilterState.year !== "all" && String(p.year) !== pubFilterState.year) return false;
      if (pubFilterState.topic !== "all" && p.topicId !== pubFilterState.topic) return false;
      if (q) {
        const hay = [p.title, p.authors, p.venue, p.venueShort, p.venueNote, p.yearGroup]
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = "显示 " + filtered.length + " 篇";
    }

    if (!filtered.length) {
      container.innerHTML = '<div class="plain-note">未找到匹配的论文记录。</div>';
      return;
    }

    const grouped = {};
    filtered.forEach(function (p) {
      const key = p.era === "early" ? "early-" + p.year : String(p.year);
      if (!grouped[key]) {
        grouped[key] = {
          year: p.year,
          heading:
            p.era === "early"
              ? "朱强老师早期论文 · " + p.yearGroup
              : p.yearGroup || String(p.year),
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
          '<h2 class="pub-year-heading">' +
          escapeHtml(grp.heading) +
          "</h2>" +
          grp.items.map(renderPublicationRow).join("") +
          "</div>"
        );
      })
      .join("");
  }

  function renderNews() {
    const tabsHtml = NEWS_TABS.map(function (t) {
      return (
        '<button type="button" class="tab-btn' +
        (newsCategoryState === t.id ? " active" : "") +
        '" data-news-cat="' +
        escapeHtml(t.id) +
        '">' +
        escapeHtml(t.label) +
        "</button>"
      );
    }).join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">新闻动态<span class="section-en">News</span></h1>' +
      "</div>" +
      '<div class="tab-bar" id="news-filter-tabs">' +
      tabsHtml +
      "</div>" +
      '<div id="news-results-container"></div>'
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

  function renderResources() {
    const resources = DATA.resources || [];
    const rows = resources
      .map(function (r) {
        return (
          '<article class="editorial-row">' +
          "<div>" +
          '<span class="row-code">' +
          escapeHtml(r.venue) +
          "</span>" +
          '<h2 class="row-title">' +
          escapeHtml(r.name) +
          "</h2>" +
          '<span class="row-subtitle">' +
          escapeHtml(r.kind) +
          "</span>" +
          "</div>" +
          "<div>" +
          '<p class="prose">' +
          escapeHtml(r.description) +
          "</p>" +
          renderLinkSet(r.links) +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">开源与评测资源<span class="section-en">Open Source</span></h1>' +
      '<p class="page-lead">' +
      escapeHtml(DATA.resourcesNote) +
      "</p>" +
      "</div>" +
      "<div>" +
      rows +
      "</div>"
    );
  }

  function renderJoin() {
    const meta = DATA.meta || {};
    const join = DATA.join || {};
    const recruit = join.recruitNotice || {};
    const contacts = join.contacts || [];

    const contactRows = contacts
      .map(function (c) {
        const valHtml = c.href
          ? '<a href="' +
            escapeHtml(c.href) +
            '"' +
            (/^https?:\/\//i.test(c.href) ? ' target="_blank" rel="noopener noreferrer"' : "") +
            ">" +
            escapeHtml(c.value) +
            "</a>"
          : escapeHtml(c.value);
        const copyBtn =
          c.value === meta.email
            ? ' <button type="button" class="op-link js-copy-email" style="margin-left:10px;">[复制]</button>'
            : "";
        return (
          '<div class="grant-row">' +
          '<span class="meta-text">' +
          escapeHtml(c.label) +
          "</span>" +
          "<span>" +
          valHtml +
          copyBtn +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="page-header">' +
      '<h1 class="page-title">联系我们<span class="section-en">Contact</span></h1>' +
      '<p class="page-lead">' +
      escapeHtml(join.intro) +
      "</p>" +
      "</div>" +
      '<section class="section">' +
      '<h2 class="section-subhead">联系方式</h2>' +
      "<div>" +
      contactRows +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<h2 class="section-subhead">招聘信息</h2>' +
      '<div class="recruit-box">' +
      '<div class="meta-text" style="margin-bottom:4px;">' +
      escapeHtml(recruit.date || "") +
      "</div>" +
      '<h3 style="font-size:17px;margin-bottom:6px;">' +
      escapeHtml(recruit.title || "") +
      "</h3>" +
      '<p class="prose" style="margin-bottom:10px;">' +
      escapeHtml(recruit.description || "") +
      "</p>" +
      (recruit.url
        ? '<a href="' +
          escapeHtml(recruit.url) +
          '" target="_blank" rel="noopener noreferrer">查看浙江大学人才招聘系统公告 →</a>'
        : "") +
      "</div>" +
      "</section>"
    );
  }

  function bindDynamicEvents(route) {
    if (route === "publications") {
      const eraTabsWrap = document.getElementById("pub-era-tabs");
      const searchInput = document.getElementById("pub-search-input");
      const topicSelect = document.getElementById("pub-topic-select");
      const yearSelect = document.getElementById("pub-year-select");

      if (eraTabsWrap) {
        eraTabsWrap.addEventListener("click", function (e) {
          const btn = e.target.closest("[data-era-tab]");
          if (!btn) return;
          pubFilterState.era = btn.getAttribute("data-era-tab");
          eraTabsWrap.querySelectorAll(".tab-btn").forEach(function (el) {
            el.classList.toggle("active", el === btn);
          });
          updatePublicationResults();
        });
      }
      if (searchInput) {
        searchInput.addEventListener("input", function (e) {
          pubFilterState.query = e.target.value;
          updatePublicationResults();
        });
      }
      if (topicSelect) {
        topicSelect.addEventListener("change", function (e) {
          pubFilterState.topic = e.target.value;
          updatePublicationResults();
        });
      }
      if (yearSelect) {
        yearSelect.addEventListener("change", function (e) {
          pubFilterState.year = e.target.value;
          updatePublicationResults();
        });
      }
      updatePublicationResults();
    }

    if (route === "news") {
      const tabsWrap = document.getElementById("news-filter-tabs");
      if (tabsWrap) {
        tabsWrap.addEventListener("click", function (e) {
          const btn = e.target.closest("[data-news-cat]");
          if (!btn) return;
          newsCategoryState = btn.getAttribute("data-news-cat");
          tabsWrap.querySelectorAll(".tab-btn").forEach(function (el) {
            el.classList.toggle("active", el === btn);
          });
          updateNewsResults();
        });
      }
      updateNewsResults();
    }
  }

  function renderCurrentRoute() {
    const parsed = parseRoute();
    const route = parsed.route;
    const params = parsed.params;

    if (route === "publications" && params.has("topic")) {
      pubFilterState.topic = params.get("topic") || "all";
    }

    const appEl = document.getElementById("app");
    if (!appEl) return;

    let html = "";
    switch (route) {
      case "research":
        html = renderResearch();
        break;
      case "people":
        html = renderPeople();
        break;
      case "publications":
        html = renderPublications();
        break;
      case "news":
        html = renderNews();
        break;
      case "resources":
        html = renderResources();
        break;
      case "join":
        html = renderJoin();
        break;
      case "home":
      default:
        html = renderHome();
        break;
    }

    appEl.innerHTML = html;

    document.querySelectorAll(".nav-link[data-route]").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-route") === route);
    });

    const navEl = document.getElementById("site-nav");
    const toggleEl = document.getElementById("nav-toggle");
    if (navEl && navEl.classList.contains("open")) {
      navEl.classList.remove("open");
      if (toggleEl) toggleEl.setAttribute("aria-expanded", "false");
    }

    bindDynamicEvents(route);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function setupGlobalEvents() {
    const appEl = document.getElementById("app");
    const toggleEl = document.getElementById("nav-toggle");
    const navEl = document.getElementById("site-nav");

    if (toggleEl && navEl) {
      toggleEl.addEventListener("click", function () {
        const isOpen = navEl.classList.toggle("open");
        toggleEl.setAttribute("aria-expanded", String(isOpen));
      });
    }

    if (appEl) {
      appEl.addEventListener("click", function (e) {
        const toggleBtn = e.target.closest(".js-toggle-bib");
        if (toggleBtn) {
          const targetId = toggleBtn.getAttribute("data-target");
          const panel = document.getElementById(targetId);
          if (panel) panel.hidden = !panel.hidden;
          return;
        }

        const copyBibBtn = e.target.closest(".js-copy-bib");
        if (copyBibBtn) {
          const pubId = copyBibBtn.getAttribute("data-pub-id");
          const pub = (DATA.publications || []).find(function (item) {
            return item.id === pubId;
          });
          if (pub) {
            copyText(buildBibtex(pub), "BibTeX 已复制到剪贴板");
          }
          return;
        }

        const copyEmailBtn = e.target.closest(".js-copy-email");
        if (copyEmailBtn && DATA.meta && DATA.meta.email) {
          copyText(DATA.meta.email, "邮箱地址已复制到剪贴板");
        }
      });
    }

    window.addEventListener("hashchange", renderCurrentRoute);
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeaderAndFooter();
    setupGlobalEvents();
    renderCurrentRoute();
  });
})();
