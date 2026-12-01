/* Renders GtechVyapar website packages from window.GTECH_PACKAGES (assets/packages-data.js). */
(function () {
  "use strict";
  const D = window.GTECH_PACKAGES;
  if (!D) return;
  const C = D.contact, M = D.maintenance;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = n => `${M.currency}${n.toLocaleString("en-IN")}`;
  const plus = p => (p.pricePlus ? "+" : "");
  const excl = D.notIncluded || [];
  const fee = p => `${money(p.maintenanceFee)}/${M.period}`;
  const months = n => `${n} month${n === 1 ? "" : "s"}`;
  const free = p => months(p.freeMonths);
  const O = D.offer && D.offer.percent > 0 ? D.offer : null;
  // The price charged is always p.price; during an offer a higher "was" price is shown crossed out,
  // so that p.price is O.percent off it (rounded up to end in 999, e.g. 9,999 -> 19,999).
  const offerPrice = p => p.price;
  const wasPrice = p => Math.ceil((p.price * 100 / (100 - O.percent) + 1) / 1000) * 1000 - 1;
  const offerTag = O ? `${O.label}: ${O.percent}% off` : "";
  const maxFree = Math.max(...D.packages.map(p => p.freeMonths));
  const freeAll = D.packages.every(p => p.freeMonths === maxFree) ? months(maxFree) : `up to ${months(maxFree)}`;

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

  // Offer banners: <p data-offer-banner hidden> shows only while an offer is running
  document.querySelectorAll("[data-offer-banner]").forEach(el => {
    if (!O) return;
    el.textContent = `🎉 ${O.label}: ${O.percent}% off every website package`;
    el.hidden = false;
  });

  // Lowest package price, e.g. "₹7,999" in the homepage FAQ and offer line
  const minPrice = Math.min(...D.packages.map(p => p.price));
  document.querySelectorAll("[data-min-price]").forEach(el => { el.textContent = money(minPrice); });

  // Maintenance wording placeholders
  document.querySelectorAll("[data-free]").forEach(el => { el.textContent = freeAll; });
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
        ${O ? `<span class="pkg-offer">${esc(offerTag)}</span>` : ""}
        <p class="pkg-price"><b>${esc(money(offerPrice(p)) + plus(p))}</b>${O ? `<s aria-label="Regular price ${esc(money(wasPrice(p)))}">${esc(money(wasPrice(p)))}</s>` : ""}<span>one-time</span></p>
        ${p.priceNote ? `<p class="pkg-note">${esc(p.priceNote)}</p>` : ""}
        ${p.everythingIn ? `<p class="pkg-all">Everything in ${esc(p.everythingIn)}, plus:</p>` : ""}
        <ul class="pkg-list">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        ${excl.length ? `<ul class="pkg-excl">${excl.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <div class="pkg-maint">
          <strong>${esc(free(p))} free maintenance</strong>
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
    const rows = [{ feature: "Price (one-time)", values: D.packages.map(p => O ? `${money(offerPrice(p))}${plus(p)} (was ${money(wasPrice(p))})` : money(p.price) + plus(p)) }].concat(D.comparison, [
      { feature: "Free maintenance", values: D.packages.map(free) },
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
        <p><b>${esc(free(p))} free</b> <span aria-hidden="true">→</span><span class="sr-only">, </span> then <b>${esc(fee(p))}</b></p>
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
        ${O ? `<span class="pk-offer">${esc(offerTag)}</span>` : ""}
        <p class="pk-price"><b>${esc(money(offerPrice(p)) + plus(p))}</b>${O ? `<s>${esc(money(wasPrice(p)))}</s> ` : ""}one-time</p>
        ${p.priceNote ? `<p class="pk-note">${esc(p.priceNote)}</p>` : ""}
        <ul>${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
        ${excl.length ? `<p class="pk-excl">${excl.map(esc).join(" · ")}</p>` : ""}
        <a href="${esc(base)}#pkg-${esc(p.id)}" aria-label="View details of ${esc(p.name)}">View details →</a>
      </article>`).join("");
  }

  // Structured data for Google, built from what is on the page so it never goes out of date:
  // FAQPage from the visible FAQ, and an offer catalogue from the package data (packages page only).
  const addJsonLd = obj => {
    const s = document.createElement("script");
    s.type = "application/ld+json"; s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  };
  const faqs = [...document.querySelectorAll(".faq details")].map(d => ({
    "@type": "Question",
    name: d.querySelector("summary").textContent.trim(),
    acceptedAnswer: { "@type": "Answer", text: d.querySelector("p").textContent.trim() }
  }));
  if (faqs.length) addJsonLd({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs });
  if (cards) addJsonLd({
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Website packages",
    url: "https://gtechvyapar.in/packages/",
    itemListElement: D.packages.map(p => ({
      "@type": "Offer",
      name: p.name,
      description: p.audience,
      price: p.price,
      priceCurrency: "INR",
      url: `https://gtechvyapar.in/packages/#pkg-${p.id}`,
      seller: { "@type": "Organization", name: "GtechVyapar", url: "https://gtechvyapar.in/" },
      itemOffered: { "@type": "Service", name: p.name, serviceType: "Website design and development" }
    }))
  });
})();
