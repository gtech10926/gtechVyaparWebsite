/* Renders GtechVyapar website packages and contact details from window.GTECH_PACKAGES (assets/packages-data.js).
 * The HTML builders below also run in Node (tools/prerender.js) so the same markup is written into the pages. */
(function () {
  "use strict";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Builds every piece of package markup from the data. Pure: no DOM access.
  function build(D) {
    const C = D.contact, M = D.maintenance;
    const money = n => `${M.currency}${n.toLocaleString("en-IN")}`;
    const plus = p => (p.pricePlus ? "+" : "");
    const excl = D.notIncluded || [];
    const fee = p => `${money(p.maintenanceFee)}/${M.period}`;
    const months = n => `${n} month${n === 1 ? "" : "s"}`;
    const free = p => months(p.freeMonths);
    // An offer shows only while percent > 0 and its end date has not passed.
    const today = new Date().toISOString().slice(0, 10);
    const O = D.offer && D.offer.percent > 0 && (!D.offer.endsOn || today <= D.offer.endsOn) ? D.offer : null;
    const endText = O && O.endsOn ? new Date(O.endsOn + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "";
    // The price charged is always p.price; during an offer a higher "was" price is shown crossed out,
    // so that p.price is O.percent off it (rounded up to end in 999, e.g. 9,999 -> 19,999).
    const wasPrice = p => Math.ceil((p.price * 100 / (100 - O.percent) + 1) / 1000) * 1000 - 1;
    const offerTag = O ? `${O.label}: ${O.percent}% off${endText ? ` until ${endText}` : ""}` : "";
    const maxFree = Math.max(...D.packages.map(p => p.freeMonths));
    const freeAll = D.packages.every(p => p.freeMonths === maxFree) ? months(maxFree) : `up to ${months(maxFree)}`;
    const minPrice = Math.min(...D.packages.map(p => p.price));
    const minFee = Math.min(...D.packages.map(p => p.maintenanceFee));

    // "Get this package": links to the enquiry form with the package prefilled. When a WhatsApp number is set,
    // a click opens WhatsApp instead (data-wa); the number itself is never written into the HTML.
    const pkgMsg = p => `Hi ${C.brand}! I'm interested in ${p.code} · ${p.name}.`;
    const pkgHref = p => `/?pkg=${encodeURIComponent(p.id)}#contact`;

    const cards = D.packages.map(p => `
      <article class="pkg${p.featured ? " featured" : ""} reveal" id="pkg-${esc(p.id)}" aria-labelledby="pkg-${esc(p.id)}-name">
        ${p.ribbon ? `<span class="pkg-ribbon${p.featured ? "" : " alt"}">${esc(p.ribbon)}</span>` : ""}
        <span class="pkg-code">${esc(p.code)}</span>
        <h3 id="pkg-${esc(p.id)}-name">${esc(p.name)}</h3>
        <p class="pkg-aud">${esc(p.audience)}</p>
        ${O ? `<span class="pkg-offer">${esc(offerTag)}</span>` : ""}
        <p class="pkg-price"><b>${esc(money(p.price) + plus(p))}</b>${O ? `<s aria-label="Regular price ${esc(money(wasPrice(p)))}">${esc(money(wasPrice(p)))}</s>` : ""}<span>one-time</span></p>
        ${p.priceNote ? `<p class="pkg-note">${esc(p.priceNote)}</p>` : ""}
        ${p.everythingIn ? `<p class="pkg-all">Everything in ${esc(p.everythingIn)}, plus:</p>` : ""}
        <ul class="pkg-list">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        ${excl.length ? `<ul class="pkg-excl">${excl.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <div class="pkg-maint">
          <strong>${esc(free(p))} free maintenance</strong>
          <span>Then ${esc(fee(p))} care plan (optional)</span>
          <a href="#maintenance">What's covered →</a>
        </div>
        <div class="pkg-actions">
          <a class="btn ${p.featured ? "btn-primary" : "btn-dark"}" href="${esc(pkgHref(p))}" data-wa="${esc(pkgMsg(p))}" aria-label="Get ${esc(p.name)}">Get this package</a>
        </div>
      </article>`).join("");

    const fi = D.packages.findIndex(p => p.featured);
    const cls = i => (i === fi ? ' class="hl"' : "");
    const cell = v => v === true ? '<span class="yes" role="img" aria-label="Included">✓</span>'
      : v === false ? '<span class="no" role="img" aria-label="Not included">–</span>'
      : esc(v);
    const rows = [{ feature: "Price (one-time)", values: D.packages.map(p => O ? `${money(p.price)}${plus(p)} (was ${money(wasPrice(p))})` : money(p.price) + plus(p)) }].concat(D.comparison, [
      { feature: "Free maintenance", values: D.packages.map(free) },
      { feature: "Care plan after free period (optional)", values: D.packages.map(fee) }
    ]);
    const table = `
      <caption class="sr-only">Website package comparison</caption>
      <thead><tr><th scope="col">Feature</th>${D.packages.map((p, i) => `<th scope="col"${cls(i)}><small>${esc(p.code)}</small>${esc(p.short)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr><th scope="row">${esc(r.feature)}</th>${r.values.map((v, i) => `<td${cls(i)}>${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody>`;

    const maint = D.packages.map(p => `
      <div class="mcard reveal${p.featured ? " featured" : ""}">
        <small>${esc(p.code)}</small>
        <h3>${esc(p.name)}</h3>
        <p><b>${esc(free(p))} free</b> <span aria-hidden="true">→</span><span class="sr-only">, </span> then <b>${esc(fee(p))}</b></p>
      </div>`).join("");

    const maintList = key => (M[key] || []).map(t => `<li>${esc(t)}</li>`).join("");

    const teaser = base => D.packages.map(p => `
      <article class="pk-mini reveal${p.featured ? " featured" : ""}">
        ${p.ribbon ? `<span class="pk-ribbon${p.featured ? "" : " alt"}">${esc(p.ribbon)}</span>` : ""}
        <small>${esc(p.code)}</small>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.audience)}</p>
        ${O ? `<span class="pk-offer">${esc(offerTag)}</span>` : ""}
        <p class="pk-price"><b>${esc(money(p.price) + plus(p))}</b>${O ? `<s>${esc(money(wasPrice(p)))}</s> ` : ""}one-time</p>
        ${p.priceNote ? `<p class="pk-note">${esc(p.priceNote)}</p>` : ""}
        <ul>${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
        <p class="pk-note">${esc(free(p))} free maintenance. After that, a ${esc(fee(p))} care plan is <b>optional</b>, only if you want it.</p>
        ${excl.length ? `<p class="pk-excl">${excl.map(esc).join(" · ")}</p>` : ""}
        <a href="${esc(base)}#pkg-${esc(p.id)}" aria-label="View details of ${esc(p.name)}">View details →</a>
      </article>`).join("");

    return { O, offerTag, money, fee, freeAll, minPrice, minFee, cards, table, maint, maintList, teaser };
  }

  if (typeof module === "object" && module.exports) { module.exports = { build, esc }; return; }

  const D = window.GTECH_PACKAGES;
  if (!D) return;
  const C = D.contact, M = D.maintenance;
  const B = build(D);

  /* ---------- Contact details ---------- */
  // WhatsApp links: <a href="(enquiry form)" data-wa="message">. The number is decoded only when a link is clicked,
  // so it never shows in the page, in the link's hover address or in the HTML. Without a number, links keep their own href.
  const hasWa = !!C.whatsappCode;
  if (hasWa) document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("[data-wa]");
    if (!a) return;
    e.preventDefault();
    const msg = a.dataset.wa || `Hi ${C.brand}! I'd like to know more about your services.`;
    window.open(`https://wa.me/${atob(C.whatsappCode)}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
  // Elements that only make sense once a WhatsApp number is set
  document.querySelectorAll("[data-wa-only]").forEach(el => { el.hidden = !hasWa; });
  document.querySelectorAll("[data-email]").forEach(a => { a.href = `mailto:${C.email}`; if (!a.textContent.trim()) a.textContent = C.email; });
  document.querySelectorAll("[data-phone]").forEach(a => {
    if (!C.phone) return;
    a.href = `tel:${C.phone.replace(/[^\d+]/g, "")}`;
    const t = a.querySelector("[data-phone-text]") || a; t.textContent = C.phone;
    a.hidden = false;
  });
  document.querySelectorAll("[data-city]").forEach(el => {
    if (!C.city) return;
    const t = el.querySelector("[data-city-text]") || el; t.textContent = C.city;
    el.hidden = false;
  });
  document.querySelectorAll("[data-social]").forEach(a => {
    const url = C[a.dataset.social];
    if (!url) return;
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer me"; a.hidden = false;
  });
  // Floating WhatsApp button on every page
  if (hasWa && !document.querySelector(".wa-float")) {
    const a = document.createElement("a");
    a.className = "wa-float";
    a.href = C.enquiryUrl;
    a.dataset.wa = `Hi ${C.brand}! I found you on your website and would like to talk about a project.`;
    a.setAttribute("aria-label", "Chat with us on WhatsApp");
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.96 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.87 2.06 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.22 3.73c1.57.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z"/></svg><span>Chat on WhatsApp</span>';
    document.body.appendChild(a);
  }

  /* ---------- Package text placeholders ---------- */
  document.querySelectorAll("[data-offer-banner]").forEach(el => {
    if (!B.O) { el.hidden = true; return; }
    el.textContent = `🎉 ${B.offerTag} on every website package`;
    el.hidden = false;
  });
  document.querySelectorAll("[data-min-price]").forEach(el => { el.textContent = B.money(B.minPrice); });
  document.querySelectorAll("[data-min-fee]").forEach(el => { el.textContent = `${B.money(B.minFee)}/${M.period}`; });
  document.querySelectorAll("[data-free]").forEach(el => { el.textContent = B.freeAll; });
  document.querySelectorAll("[data-period]").forEach(el => { el.textContent = M.period; });
  document.querySelectorAll("[data-text]").forEach(el => { const v = D[el.dataset.text] ?? M[el.dataset.text]; if (v) el.textContent = v; });

  /* ---------- Package blocks (already in the HTML from tools/prerender.js; refreshed here from the live data) ---------- */
  const cards = document.querySelector("[data-pkg-cards]");
  if (cards) cards.innerHTML = B.cards;
  const table = document.querySelector("[data-pkg-table]");
  if (table) table.innerHTML = B.table;
  const maint = document.querySelector("[data-pkg-maint]");
  if (maint) maint.innerHTML = B.maint;
  document.querySelectorAll("[data-maint-list]").forEach(ul => { ul.innerHTML = B.maintList(ul.dataset.maintList); });
  const teaser = document.querySelector("[data-pkg-teaser]");
  if (teaser) teaser.innerHTML = B.teaser(teaser.dataset.pkgTeaser || "packages/");

  /* ---------- Structured data for Google ---------- */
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
