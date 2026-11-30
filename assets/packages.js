/* Renders G-Tech website packages from window.GTECH_PACKAGES (assets/packages-data.js). */
(function () {
  "use strict";
  const D = window.GTECH_PACKAGES;
  if (!D) return;
  const C = D.contact, M = D.maintenance;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fee = p => `${M.currency}${p.maintenanceFee.toLocaleString("en-IN")}/${M.period}`;
  const free = `${M.freeMonths} month${M.freeMonths === 1 ? "" : "s"}`;

  // WhatsApp link (falls back to email while no number is configured)
  const contactHref = msg => C.whatsapp
    ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`
    : `mailto:${C.email}?subject=${encodeURIComponent("Website package enquiry")}&body=${encodeURIComponent(msg)}`;
  const pkgMsg = p => `Hi ${C.brand}! I'm interested in ${p.code} · ${p.name}.`;
  const extAttrs = C.whatsapp ? ' target="_blank" rel="noopener noreferrer"' : "";

  // Generic contact links: <a data-wa="message">
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = contactHref(a.dataset.wa || `Hi ${C.brand}! I'd like to know more about your website packages.`);
    if (C.whatsapp) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });
  document.querySelectorAll("[data-email]").forEach(a => { a.href = `mailto:${C.email}`; if (!a.textContent.trim()) a.textContent = C.email; });

  // Maintenance wording placeholders
  document.querySelectorAll("[data-free]").forEach(el => { el.textContent = free; });
  document.querySelectorAll("[data-period]").forEach(el => { el.textContent = M.period; });
  document.querySelectorAll("[data-text]").forEach(el => { const v = D[el.dataset.text] ?? M[el.dataset.text]; if (v) el.textContent = v; });

  // Package cards
  const cards = document.querySelector("[data-pkg-cards]");
  if (cards) {
    cards.innerHTML = D.packages.map(p => `
      <article class="pkg${p.featured ? " featured" : ""} reveal" id="pkg-${esc(p.id)}" aria-labelledby="pkg-${esc(p.id)}-name">
        ${p.ribbon ? `<span class="pkg-ribbon${p.featured ? "" : " alt"}">${esc(p.ribbon)}</span>` : ""}
        <span class="pkg-code">${esc(p.code)}</span>
        <h3 id="pkg-${esc(p.id)}-name">${esc(p.name)}</h3>
        <p class="pkg-aud">${esc(p.audience)}</p>
        ${p.everythingIn ? `<p class="pkg-all">Everything in ${esc(p.everythingIn)}, plus:</p>` : ""}
        <ul class="pkg-list">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="pkg-maint">
          <strong>${free} free maintenance</strong>
          <span>Then ${esc(fee(p))}</span>
          <a href="#maintenance">What's covered →</a>
        </div>
        <div class="pkg-actions">
          <a class="btn ${p.featured ? "btn-primary" : "btn-dark"}" href="${esc(contactHref(pkgMsg(p)))}"${extAttrs} aria-label="Get ${esc(p.name)}">Get this package</a>
        </div>
      </article>`).join("");
  }

  // Comparison table
  const table = document.querySelector("[data-pkg-table]");
  if (table) {
    const fi = D.packages.findIndex(p => p.featured);
    const cls = i => (i === fi ? ' class="hl"' : "");
    const cell = v => v === true ? '<span class="yes" role="img" aria-label="Included">✓</span>'
      : v === false ? '<span class="no" role="img" aria-label="Not included">–</span>'
      : esc(v);
    const rows = D.comparison.concat([
      { feature: "Free maintenance", values: D.packages.map(() => free) },
      { feature: "Maintenance after free period", values: D.packages.map(fee) }
    ]);
    table.innerHTML = `
      <caption class="sr-only">Website package comparison</caption>
      <thead><tr><th scope="col">Feature</th>${D.packages.map((p, i) => `<th scope="col"${cls(i)}><small>${esc(p.code)}</small>${esc(p.short)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr><th scope="row">${esc(r.feature)}</th>${r.values.map((v, i) => `<td${cls(i)}>${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody>`;
  }

  // Maintenance: per-package cards and terms lists
  const maint = document.querySelector("[data-pkg-maint]");
  if (maint) {
    maint.innerHTML = D.packages.map(p => `
      <div class="mcard reveal${p.featured ? " featured" : ""}">
        <small>${esc(p.code)}</small>
        <h3>${esc(p.name)}</h3>
        <p><b>${free} free</b> <span aria-hidden="true">→</span><span class="sr-only">, </span> then <b>${esc(fee(p))}</b></p>
      </div>`).join("");
  }
  document.querySelectorAll("[data-maint-list]").forEach(ul => {
    ul.innerHTML = (M[ul.dataset.maintList] || []).map(t => `<li>${esc(t)}</li>`).join("");
  });

  // Homepage teaser cards
  const teaser = document.querySelector("[data-pkg-teaser]");
  if (teaser) {
    const base = teaser.dataset.pkgTeaser || "packages/";
    teaser.innerHTML = D.packages.map(p => `
      <article class="pk-mini reveal${p.featured ? " featured" : ""}">
        ${p.ribbon ? `<span class="pk-ribbon${p.featured ? "" : " alt"}">${esc(p.ribbon)}</span>` : ""}
        <small>${esc(p.code)}</small>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.audience)}</p>
        <ul>${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
        <a href="${esc(base)}#pkg-${esc(p.id)}" aria-label="View details of ${esc(p.name)}">View details →</a>
      </article>`).join("");
  }
})();
