/* Renders the pages from data.js. No build step, no dependencies. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const visible = PROJECTS.filter((p) => SHOW_ZHA || !p.zha);
  const page = document.body.dataset.page;

  /* ---------- shared header + footer ---------- */
  function header(active) {
    const link = (href, label, key, opt) =>
      `<a class="mono${active === key ? " on" : ""}${opt ? " opt" : ""}" href="${href}">${label}</a>`;
    const sep = (opt) => `<span class="mono${opt ? " opt" : ""}">/</span>`;
    $("#head").innerHTML = `
      <a class="brand" href="index.html">${esc(PERSON.name)}</a>
      <nav class="nav">
        ${link("index.html#work", "Work", "work")}${sep()}
        ${link("index.html#index", "Index", "index", true)}${sep(true)}
        ${link("index.html#about", "About", "about")}${sep()}
        ${link("cv.html", "CV", "cv")}
      </nav>
      <div class="rule"></div>`;
  }
  function footer() {
    const el = $("#foot");
    if (!el) return;
    el.innerHTML = `
      <div class="rule"></div>
      <div class="row">
        <div class="contact"><span class="mono grey">Contact</span><a class="big" href="mailto:${esc(PERSON.email)}">${esc(PERSON.email)}</a></div>
        <div class="links mono">
          <a href="${esc(PERSON.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
          <a href="${esc(PERSON.github)}" target="_blank" rel="noopener">GitHub</a>
          <a href="cv.html">CV</a>
          <span class="grey">${esc(PERSON.city)} · ${new Date().getFullYear()}</span>
        </div>
      </div>`;
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px 120px 0px", threshold: 0 });
    els.forEach((e) => io.observe(e));
    // fail-safe: never leave anything hidden (e.g. inside embedded viewers)
    setTimeout(() => els.forEach((e) => e.classList.add("in")), 1800);
  }

  const metaLine = (p) => [p.office, p.location !== "—" ? p.location : null].filter(Boolean).join(", ");

  /* ================================================== HOME */
  function home() {
    header("");
    // hero slideshow
    const heroSet = visible.filter((p) => p.hero || ["enlighten-dubai", "tour-taxis-towers", "refuge", "afterform", "woma"].includes(p.slug)).filter((p) => p.cover);
    const hero = $("#hero");
    hero.innerHTML =
      heroSet.map((p, i) => `<figure class="${i === 0 ? "on" : ""}"><img src="${esc(p.heroImg || p.cover)}" alt="${esc(p.title)}"${p.heroPos ? ` style="object-position:${esc(p.heroPos)}"` : ""}></figure>`).join("") +
      `<div class="hero-tag">${esc(PERSON.role)} —<br>${esc(PERSON.tagline)}</div>
       <div class="hero-cap mono"></div>
       <div class="hero-count mono"></div>
       <a class="hero-down" href="#intro" aria-label="Scroll"></a>`;
    const figs = hero.querySelectorAll("figure");
    let k = 0;
    const cap = () => {
      const p = heroSet[k];
      hero.querySelector(".hero-cap").innerHTML = `<a href="project.html?p=${p.slug}">${esc(p.title)}</a> &nbsp;/ ${esc(metaLine(p))}`;
      hero.querySelector(".hero-count").textContent = `${String(k + 1).padStart(2, "0")} / ${String(heroSet.length).padStart(2, "0")}`;
    };
    cap();
    if (figs.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(() => { figs[k].classList.remove("on"); k = (k + 1) % figs.length; figs[k].classList.add("on"); cap(); }, 5200);
    }
    // header transparent while over hero
    const onScroll = () => document.body.classList.toggle("over-hero", window.scrollY < hero.offsetHeight - 70);
    onScroll(); addEventListener("scroll", onScroll, { passive: true });

    // intro
    $("#intro-text").innerHTML = `${esc(PERSON.intro.split(" — ")[0])} <span class="grey">— ${esc(PERSON.intro.split(" — ")[1] || "")}</span>`;

    // work grid
    $("#work-grid").innerHTML = visible.map((p) => `
      <a class="card rv" href="project.html?p=${p.slug}" data-cat="${p.category}">
        ${p.cover
          ? `<div class="ph"><img src="${esc(p.cover)}" alt="${esc(p.title)}"${p.coverPos ? ` style="object-position:${esc(p.coverPos)}"` : ""}></div>`
          : `<div class="ph empty"><b>${esc(p.title)}</b></div>`}
        <div class="meta"><h3>${esc(p.title)}</h3><span class="mono grey">${esc(p.code)}</span></div>
        <div class="sub mono">/ ${esc(metaLine(p))} — ${esc(p.year)}</div>
      </a>`).join("");

    // filters
    document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("on", x === b));
      const f = b.dataset.f;
      document.querySelectorAll(".card").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
    }));

    // index table
    $("#index-body").innerHTML = visible.map((p) => `
      <tr>
        <td class="mono grey">${esc(p.code)}</td>
        <td class="t"><a href="project.html?p=${p.slug}">${esc(p.title)}</a></td>
        <td class="hide-s">${esc(p.subtitle)}</td>
        <td class="mono hide-s">${esc(p.office)}</td>
        <td class="mono hide-s">${esc(p.location)}</td>
        <td class="mono">${esc(p.year)}</td>
      </tr>`).join("");

    // about facts
    const exp = CV.experience.filter((e) => SHOW_ZHA || !e.zha);
    const exh = CV.exhibitions.filter((e) => SHOW_ZHA || !e.zha);
    $("#facts").innerHTML = `
      <dl>
        <div><dt class="mono">Practice</dt>${exp.slice(0, 4).map((e) => `<dd>${esc(e.org)} <span class="grey">— ${esc(e.place)}, ${esc(e.years)}</span></dd>`).join("")}</div>
        ${exh.length ? `<div><dt class="mono">Exhibitions</dt>${exh.map((e) => `<dd>${esc(e.title)} <span class="grey">${esc(e.years)}</span></dd>`).join("")}</div>` : ""}
        <div><dt class="mono">Education</dt>${CV.education.slice(0, 3).map((e) => `<dd>${esc(e.title)}</dd>`).join("")}</div>
        <div><dt class="mono">Tools</dt><dd>${CV.skills.slice(0, 3).map((s) => esc(s[1])).join(", ")}</dd></div>
        <div><a class="btn mono" href="cv.html">Full CV</a></div>
      </dl>`;
    footer();
    reveal();
  }

  /* ================================================== PROJECT */
  function project() {
    header("work");
    const slug = new URLSearchParams(location.search).get("p");
    const i = visible.findIndex((p) => p.slug === slug);
    if (i < 0) { location.replace("index.html#work"); return; }
    const p = visible[i];
    const prev = visible[(i - 1 + visible.length) % visible.length];
    const next = visible[(i + 1) % visible.length];
    document.title = `${p.title} — ${PERSON.name}`;

    const meta = [
      [p.orgLabel || (p.category === "academic" ? "School" : "Office"), p.office], ["Location", p.location], ["Year", p.year], ["Type", p.type],
      ["Client", p.client], ["Team", p.team], ["Tools", p.tools],
    ].filter((m) => m[1] && m[1] !== "—");

    $("#project").innerHTML = `
      <header class="p-head wrap">
        <div class="crumbs mono grey"><a href="index.html#work">← Work</a><span>${esc(p.code)}</span></div>
        <h1 class="p-title">${esc(p.title)}</h1>
        <p class="p-sub">${esc(p.subtitle)}</p>
        <dl class="p-meta grid12">${meta.map((m) => `<div><dt class="mono">${m[0]}</dt><dd>${esc(m[1])}</dd></div>`).join("")}</dl>
        ${p.confidential ? `<p class="p-flag mono">Confidential project — client, site and details anonymised${p.blurred ? "; images blurred" : ""}.</p>` : ""}
        ${p.note ? `<p class="p-flag mono">${esc(p.note)}</p>` : ""}
      </header>
      <section class="p-body wrap">
        <div class="rule"></div>
        <div class="grid12" style="margin-top:clamp(28px,3.5vw,48px)">
          <p class="p-summary">${esc(p.summary)}</p>
          <div class="p-text">
            ${p.sections.map((s) => `<h4 class="mono">${esc(s.h)}</h4>${s.p.map((t) => `<p>${esc(t)}</p>`).join("")}`).join("")}
            ${p.links ? `<p class="links mono">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join(" &nbsp; ")}</p>` : ""}
          </div>
        </div>
      </section>
      ${p.images.length ? `
      <section class="gallery grid12 wrap">
        ${p.images.map((im) => `
          <figure class="rv${im.half ? " half" : ""}${im.third ? " third" : ""}${im.narrow ? " narrow" : ""}${im.pad ? " pad" : ""}">
            <div class="im"><img src="${esc(im.src)}" alt="${esc(im.cap)}" decoding="async"></div>
            <figcaption class="mono"><span>${esc(im.cap)}</span><span class="grey">${esc(im.credit || "")}</span></figcaption>
          </figure>`).join("")}
      </section>` : ""}
      ${p.credit ? `<p class="credit mono wrap">${esc(p.credit)}</p>` : ""}
      <nav class="pager wrap">
        <div class="rule"></div>
        <div class="row mono grey">
          <a href="project.html?p=${prev.slug}">← Previous<b>${esc(prev.title)}</b></a>
          <a class="r" href="project.html?p=${next.slug}">Next →<b>${esc(next.title)}</b></a>
        </div>
      </nav>`;
    footer();
    reveal();
  }

  /* ================================================== CV */
  function cv() {
    header("cv");
    const row = (y, h, sub, d) => `
      <div class="cv-row grid12 rv">
        <div class="y mono">${esc(y)}</div>
        <div class="h">${esc(h)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>
        <div class="d">${esc(d)}</div>
      </div>`;
    const block = (title, rows) => rows.length ? `<section class="cv-block"><div class="mono grey">${title}</div><div class="rule"></div>${rows.join("")}</section>` : "";
    const sel = visible.filter((p) => ["inaura", "tour-taxis-towers", "holt-town", "enlighten-dubai"].includes(p.slug));
    $("#cv").innerHTML = `
      <div class="cv-top grid12">
        <h1>${esc(PERSON.name)}</h1>
        <div class="side">
          <p class="mono">${esc(PERSON.role)} · Architecture and Data Science</p>
          <p class="mono grey">${esc(PERSON.city)} · <a href="mailto:${esc(PERSON.email)}">${esc(PERSON.email)}</a></p>
          <p class="mono grey"><a href="${esc(PERSON.linkedin)}">LinkedIn</a> · <a href="${esc(PERSON.github)}">GitHub</a></p>
          <p class="no-print" style="margin-top:14px"><a class="btn mono" href="assets/Agnieszka_Thiel_CV.pdf" download>Download PDF</a></p>
        </div>
      </div>
      <section class="cv-block"><div class="mono grey">Profile</div><div class="rule"></div>
        <div class="cv-row grid12"><div class="y mono"></div><div class="d" style="grid-column:3 / span 10">${esc(PERSON.intro)} Professional work across Türkiye, Poland, the Netherlands, Spain and the United Kingdom.</div></div>
      </section>
      ${block("Experience", CV.experience.filter((e) => SHOW_ZHA || !e.zha).map((e) => row(e.years, e.role, `${e.org}, ${e.place}`, e.text)))}
      ${block("Selected projects", sel.map((p) => row(p.year, p.title, `${p.office}, ${p.location}`, p.sections[0] ? p.sections[0].p[0] : p.summary)))}
      ${block("Exhibitions", CV.exhibitions.filter((e) => SHOW_ZHA || !e.zha).map((e) => row(e.years, e.title, "", e.text)))}
      ${block("Education & training", CV.education.map((e) => row(e.years, e.title, "", e.text)))}
      ${block("Skills", CV.skills.map((s) => row("", s[0], "", s[1])))}
      ${block("Other", CV.other.map((e) => row(e.years, e.title, "", e.text)))}`;
    footer();
    reveal();
  }

  /* ---------- retry images that fail to load (flaky hosts / previews) ---------- */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const n = +(img.dataset.retry || 0);
    if (n >= 4) return;
    img.dataset.retry = n + 1;
    const base = img.getAttribute("src").split("?")[0];
    setTimeout(() => { img.src = base + "?r=" + (n + 1); }, 600 * (n + 1));
  }, true);

  ({ home, project, cv }[page] || home)();
})();
