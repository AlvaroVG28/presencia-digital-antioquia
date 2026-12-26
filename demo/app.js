(function () {
  const cfg = window.BUSINESS_CONFIG;
  if (!cfg) return;

  // Helpers
  const formatCOP = (value) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(Number(value) || 0);

  const buildWaUrl = (message) => {
    const cleanPhone = String(cfg.whatsapp || "").replace(/\D/g, "");
    const text = encodeURIComponent(
      message || cfg.defaultWhatsappMessage || "Hola, quiero más información."
    );
    return `https://wa.me/${cleanPhone}?text=${text}`;
  };

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Apply theme CSS custom properties
  if (cfg.theme) {
    const root = document.documentElement.style;
    if (cfg.theme.primary) root.setProperty("--primary", cfg.theme.primary);
    if (cfg.theme.primaryDark) root.setProperty("--primary-dark", cfg.theme.primaryDark);
    if (cfg.theme.accent) root.setProperty("--accent", cfg.theme.accent);
    if (cfg.theme.surface) root.setProperty("--surface", cfg.theme.surface);
    if (cfg.theme.card) root.setProperty("--card", cfg.theme.card);
    if (cfg.theme.text) root.setProperty("--text", cfg.theme.text);
  }

  // Document title & meta
  document.title = `${cfg.name} · ${cfg.municipality}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", `${cfg.name} en ${cfg.municipality}. ${cfg.tagline}`);
  }

  // Inject LocalBusiness JSON-LD for Google SEO
  const ldJson = {
    "@context": "https://schema.org",
    "@type": cfg.category || "LocalBusiness",
    name: cfg.name,
    description: cfg.tagline,
    telephone: cfg.phoneDisplay,
    priceRange: cfg.priceRange || "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: cfg.address,
      addressLocality: cfg.municipality,
      addressRegion: "Antioquia",
      addressCountry: "CO"
    },
    sameAs: cfg.instagramUrl ? [cfg.instagramUrl] : []
  };
  const ldScript = document.createElement("script");
  ldScript.type = "application/ld+json";
  ldScript.textContent = JSON.stringify(ldJson);
  document.head.appendChild(ldScript);

  // Scroll-aware header & progress bar
  const siteHeader = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  function handleScroll() {
    const y = window.scrollY || 0;
    siteHeader.classList.toggle("scrolled", y > 40);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Header & Hero
  const generalWa = buildWaUrl(cfg.defaultWhatsappMessage);
  document.getElementById("header-brand").textContent = cfg.name;
  document.getElementById("header-wa").href = generalWa;

  document.getElementById("hero-badge").textContent =
    cfg.availabilityBadge || cfg.shortBadge || `${cfg.categoryLabel} · ${cfg.municipality}`;
  document.getElementById("hero-title").textContent = cfg.hero.title;
  document.getElementById("hero-subtitle").textContent = cfg.hero.subtitle;
  document.getElementById("hero-cta-primary").textContent =
    cfg.hero.ctaPrimary || "Escribir por WhatsApp";
  document.getElementById("hero-cta-primary").href = generalWa;
  document.getElementById("hero-cta-secondary").textContent =
    cfg.hero.ctaSecondary || "Ver catálogo";

  const heroImg = document.getElementById("hero-image");
  heroImg.src = cfg.hero.imageUrl;
  heroImg.alt = cfg.hero.imageAlt || cfg.name;
  heroImg.onerror = function () {
    this.style.display = "none";
  };

  // Hero Quickbar
  const quickbar = document.getElementById("hero-quickbar");
  quickbar.innerHTML = (cfg.quickInfo || [])
    .map(
      (q) => `
      <div class="quick-cell">
        <span class="quick-label">${escapeHtml(q.label)}</span>
        <span class="quick-value">${escapeHtml(q.value)}</span>
      </div>`
    )
    .join("");

  // Stats Strip
  const statsGrid = document.getElementById("stats-grid");
  statsGrid.innerHTML = (cfg.stats || [])
    .map(
      (s) => `
      <div class="reveal">
        <div class="stat-value">${escapeHtml(s.value)}</div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");

  // Highlights
  const highlightsGrid = document.getElementById("highlights-grid");
  highlightsGrid.innerHTML = (cfg.highlights || [])
    .map(
      (h) => `
      <article class="highlight-card reveal">
        <div class="highlight-icon" aria-hidden="true">${escapeHtml(h.icon)}</div>
        <h3>${escapeHtml(h.title)}</h3>
        <p>${escapeHtml(h.text)}</p>
      </article>`
    )
    .join("");

  // Interactive Quote Cart State
  const items = (cfg.items || []).map((item, idx) => ({
    ...item,
    id: item.id || `item-${idx}`
  }));
  const cart = new Map(); // id -> { item, qty }

  function updateCartBadges() {
    let count = 0;
    cart.forEach((entry) => { count += entry.qty; });
    document.getElementById("header-cart-count").textContent = count;
    document.getElementById("floating-cart-count").textContent = count;
  }

  function renderDrawer() {
    const body = document.getElementById("drawer-items");
    const totalEl = document.getElementById("drawer-total");

    if (cart.size === 0) {
      body.innerHTML = `<div class="drawer-empty">Todavía no has agregado planes o productos.<br/>Usa el botón <strong>"Agregar a cotización"</strong> en el catálogo.</div>`;
      totalEl.textContent = formatCOP(0);
      return;
    }

    let total = 0;
    const rows = [];
    cart.forEach(({ item, qty }) => {
      const subtotal = item.price * qty;
      total += subtotal;
      rows.push(`
        <div class="cart-row" data-id="${escapeHtml(item.id)}">
          <div>
            <div class="cart-row-title">${escapeHtml(item.name)}</div>
            <div class="cart-row-price">${formatCOP(item.price)} c/u · Subtotal: ${formatCOP(subtotal)}</div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn js-qty-dec" aria-label="Quitar uno">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn js-qty-inc" aria-label="Agregar uno">+</button>
          </div>
        </div>`);
    });

    body.innerHTML = rows.join("");
    totalEl.textContent = formatCOP(total);

    body.querySelectorAll(".cart-row").forEach((row) => {
      const id = row.dataset.id;
      const entry = cart.get(id);
      if (!entry) return;

      row.querySelector(".js-qty-dec").addEventListener("click", () => {
        entry.qty -= 1;
        if (entry.qty <= 0) cart.delete(id);
        updateCartBadges();
        renderDrawer();
      });

      row.querySelector(".js-qty-inc").addEventListener("click", () => {
        entry.qty += 1;
        updateCartBadges();
        renderDrawer();
      });
    });
  }

  function addToCart(id) {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    if (cart.has(id)) {
      cart.get(id).qty += 1;
    } else {
      cart.set(id, { item, qty: 1 });
    }
    updateCartBadges();
    renderDrawer();
    showToast(`Agregado: ${item.name}`);
  }

  const drawer = document.getElementById("quote-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  function openDrawer() {
    renderDrawer();
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
  }
  function closeDrawer() {
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
  }

  document.getElementById("header-cart-btn").addEventListener("click", openDrawer);
  document.getElementById("floating-cart-btn").addEventListener("click", openDrawer);
  document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  document.getElementById("btn-clear-cart").addEventListener("click", () => {
    cart.clear();
    updateCartBadges();
    renderDrawer();
  });

  document.getElementById("btn-send-quote-wa").addEventListener("click", () => {
    if (cart.size === 0) {
      showToast("Agrega al menos un ítem primero");
      return;
    }
    const note = document.getElementById("drawer-note").value.trim();
    const lines = [`Hola *${cfg.name}*, quiero cotizar/reservar lo siguiente:`];
    let total = 0;
    cart.forEach(({ item, qty }) => {
      const subtotal = item.price * qty;
      total += subtotal;
      lines.push(`• ${qty}x ${item.name} — ${formatCOP(subtotal)}`);
    });
    lines.push(`\n*Total estimado:* ${formatCOP(total)}`);
    if (note) lines.push(`*Fecha / nota:* ${note}`);
    lines.push("\n¿Me confirman disponibilidad por favor?");

    window.open(buildWaUrl(lines.join("\n")), "_blank", "noopener");
  });

  // Catalog + Filter Pills
  document.getElementById("catalog-title").textContent = cfg.catalogTitle || "Catálogo";
  document.getElementById("catalog-subtitle").textContent = cfg.catalogSubtitle || "";

  const categories = ["Todos", ...new Set(items.map((item) => item.category))];
  const filterBar = document.getElementById("filter-bar");
  const catalogGrid = document.getElementById("catalog-grid");

  let activeCategory = "Todos";

  function renderCatalog() {
    const visible =
      activeCategory === "Todos"
        ? items
        : items.filter((item) => item.category === activeCategory);

    catalogGrid.innerHTML = visible
      .map((item) => {
        const waMsg = `Hola, vi "${item.name}" (${formatCOP(item.price)}) en su página web y quiero más información o disponibilidad.`;
        return `
        <article class="item-card">
          <div class="item-media">
            ${
              item.imageUrl
                ? `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.style.display='none';" />`
                : ""
            }
            ${item.badge ? `<span class="item-badge">${escapeHtml(item.badge)}</span>` : ""}
          </div>
          <div class="item-body">
            <span class="item-cat">${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.name)}</h3>
            <p class="item-desc">${escapeHtml(item.description)}</p>
            <div class="item-price-row">
              <span class="item-price">${formatCOP(item.price)}</span>
              ${item.unit ? `<span class="item-unit">${escapeHtml(item.unit)}</span>` : ""}
            </div>
            <div class="item-actions">
              <button type="button" class="btn btn-primary btn-sm js-add-cart" data-id="${escapeHtml(item.id)}">
                + Agregar a cotización
              </button>
              <a class="btn btn-outline btn-sm" href="${buildWaUrl(waMsg)}" target="_blank" rel="noopener noreferrer">
                Consultar
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    catalogGrid.querySelectorAll(".js-add-cart").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.id));
    });
  }

  function renderFilters() {
    filterBar.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat === activeCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}" role="tab" aria-selected="${cat === activeCategory}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    filterBar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderCatalog();
      });
    });
  }

  renderFilters();
  renderCatalog();
  updateCartBadges();

  // Bento Gallery + Lightbox
  const gallery = cfg.gallery || [];
  document.getElementById("gallery-title").textContent = cfg.galleryTitle || "Galería";
  document.getElementById("gallery-subtitle").textContent = cfg.gallerySubtitle || "";
  const bentoGrid = document.getElementById("bento-grid");

  let lightboxIndex = 0;
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function openLightbox(idx) {
    if (gallery.length === 0) return;
    lightboxIndex = (idx + gallery.length) % gallery.length;
    const g = gallery[lightboxIndex];
    lightboxImg.src = g.imageUrl;
    lightboxImg.alt = g.caption || cfg.name;
    lightboxCaption.textContent = g.caption || "";
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  bentoGrid.innerHTML = gallery
    .map(
      (g, idx) => `
      <button type="button" class="bento-tile reveal" data-idx="${idx}" aria-label="Ver foto: ${escapeHtml(g.caption)}">
        <img src="${escapeHtml(g.imageUrl)}" alt="${escapeHtml(g.caption)}" loading="lazy" onerror="this.style.display='none';" />
        <span class="bento-caption">${escapeHtml(g.caption)}</span>
      </button>`
    )
    .join("");

  bentoGrid.querySelectorAll(".bento-tile").forEach((tile) => {
    tile.addEventListener("click", () => openLightbox(Number(tile.dataset.idx)));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(lightboxIndex - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(lightboxIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeDrawer();
    } else if (!lightbox.hidden && e.key === "ArrowLeft") {
      openLightbox(lightboxIndex - 1);
    } else if (!lightbox.hidden && e.key === "ArrowRight") {
      openLightbox(lightboxIndex + 1);
    }
  });

  // Testimonials
  const testimonialsGrid = document.getElementById("testimonials-grid");
  testimonialsGrid.innerHTML = (cfg.testimonials || [])
    .map(
      (t) => `
      <article class="testimonial-card reveal">
        <div class="stars" aria-label="5 estrellas">★★★★★</div>
        <p class="testimonial-text">"${escapeHtml(t.text)}"</p>
        <div class="testimonial-author">${escapeHtml(t.author)}</div>
        <div class="testimonial-origin">${escapeHtml(t.origin)}</div>
      </article>`
    )
    .join("");

  // Location & Contact
  document.getElementById("info-municipality").textContent = cfg.municipality;
  document.getElementById("info-address").textContent = cfg.address;
  document.getElementById("info-schedule").textContent = cfg.schedule;
  document.getElementById("info-phone").textContent = cfg.phoneDisplay;
  document.getElementById("location-maps-btn").href = cfg.mapsUrl;
  document.getElementById("location-ig-btn").href = cfg.instagramUrl || "#";

  // FAQ
  const faqList = document.getElementById("faq-list");
  faqList.innerHTML = (cfg.faqs || [])
    .map(
      (f, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`
    )
    .join("");

  // Banner & Footer & Floating WA
  document.getElementById("cta-subtitle").textContent = `Atención directa de ${cfg.name} en ${cfg.municipality}.`;
  document.getElementById("banner-wa-btn").href = generalWa;
  document.getElementById("footer-brand").textContent = cfg.name;
  document.getElementById("footer-municipality").textContent = cfg.municipality;
  document.getElementById("floating-wa").href = generalWa;

  // Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
