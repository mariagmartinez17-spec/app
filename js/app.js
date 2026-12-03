/* Cabañas El Puente — lógica de la app */
(() => {
  "use strict";
  const S = window.SITE;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const money = (n) =>
    new Intl.NumberFormat(S.locale || "es-MX", { style: "currency", currency: S.moneda || "MXN", maximumFractionDigits: 0 }).format(n);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------- Fechas ---------- */
  const DAY = 864e5;
  const iso = (d) => { const z = new Date(d); z.setMinutes(z.getMinutes() - z.getTimezoneOffset()); return z.toISOString().slice(0, 10); };
  const parse = (s) => (s ? new Date(s + "T12:00:00") : null);
  const todayISO = iso(new Date());
  const fmtDate = (s) => parse(s).toLocaleDateString(S.locale || "es-MX", { weekday: "short", day: "numeric", month: "short" });

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3800);
  }

  /* ---------- WhatsApp ---------- */
  const waNumber = String(S.whatsapp || "").replace(/\D/g, "");
  const waLink = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  function openWhatsApp(text) {
    if (!waNumber) {
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      toast("El número de WhatsApp aún no está configurado. Copiamos tu mensaje al portapapeles.");
      return;
    }
    window.open(waLink(text), "_blank", "noopener");
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-wa]");
    if (!a) return;
    e.preventDefault();
    openWhatsApp(a.dataset.wa);
  });
  if (waNumber) $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

  /* ---------- Textos globales ---------- */
  $$("[data-site]").forEach((el) => { const v = S[el.dataset.site]; if (v) el.textContent = v; });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");
  const sysDark = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : sysDark.matches;
  function syncThemeIcon() { themeBtn.innerHTML = icon(isDark() ? "sun" : "moon"); }
  const savedTheme = store.get("ep-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  syncThemeIcon();
  sysDark.addEventListener?.("change", syncThemeIcon);
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    store.set("ep-theme", root.dataset.theme); syncThemeIcon();
  });

  /* ---------- Header ---------- */
  const header = $(".site-header");
  const menuBtn = $("#menu-btn");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menuBtn.innerHTML = icon(open ? "x" : "menu");
  }
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  $$("#main-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Enlace activo según la sección visible
  const navLinks = $$("#main-nav a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });

  /* ---------- Cabañas ---------- */
  const cabins = S.cabanas;
  const maxCap = Math.max(...cabins.map((c) => c.capacidad));
  const byId = (id) => cabins.find((c) => c.id === id);
  const fullName = (c) => (c.tipo ? `${c.nombre} (${c.tipo})` : c.nombre);
  let minGuests = 0;

  /* ---------- Tarifas: entre semana y fin de semana ---------- */
  const FDS = S.diasFinDeSemana || [5, 6, 0];
  const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const hasFds = (c) => c.precioFinDeSemana && c.precioFinDeSemana !== c.precio;
  const nightPrice = (c, d) => (hasFds(c) && FDS.includes(d.getDay()) ? c.precioFinDeSemana : c.precio);
  const minPrice = (c) => Math.min(c.precio, c.precioFinDeSemana || c.precio);
  const maxPrice = (c) => Math.max(c.precio, c.precioFinDeSemana || c.precio);
  // Etiquetas legibles: "Lun – Jue" y "Vie · Sáb · Dom"
  const weekDays = [1, 2, 3, 4, 5, 6, 0].filter((d) => !FDS.includes(d));
  const labelRange = (ds) => (ds.length > 2 ? `${DIAS[ds[0]]} – ${DIAS[ds[ds.length - 1]]}` : ds.map((d) => DIAS[d]).join(" · "));
  const LBL_SEMANA = labelRange(weekDays);
  const LBL_FDS = [5, 6, 0, 1, 2, 3, 4].filter((d) => FDS.includes(d)).map((d) => DIAS[d]).join(" · ");
  function ratesHTML(c, big = false) {
    if (!hasFds(c)) return `<div class="price">${money(c.precio)} <small>/ noche</small></div>`;
    return `<div class="rates${big ? " rates-lg" : ""}" aria-label="Tarifas por noche">
      <div class="rate"><span class="rate-days">${LBL_SEMANA}</span><span class="rate-amt">${money(c.precio)}</span><small>por noche</small></div>
      <div class="rate rate-hot"><span class="rate-days">${LBL_FDS}</span><span class="rate-amt">${money(c.precioFinDeSemana)}</span><small>por noche</small></div>
    </div>`;
  }
  if (cabins.some(hasFds)) $("#weekend-note").textContent = `Tarifa de fin de semana: ${LBL_FDS.replace(/ · /g, ", ")}.`;

  function renderCabins() {
    const grid = $("#cabin-grid");
    const list = cabins.filter((c) => c.capacidad >= minGuests);
    $("#cabin-empty").hidden = list.length > 0;
    grid.innerHTML = list.map((c, i) => `
      <article class="cabin" style="animation-delay:${i * 70}ms">
        <button class="cabin-media" type="button" data-open="${esc(c.id)}" aria-label="Ver fotos y detalles de ${esc(c.nombre)}">
          <img src="${esc(c.fotos[0])}" alt="${esc(c.nombre)}" loading="lazy" width="640" height="480">
          ${c.etiqueta ? `<span class="badge">${esc(c.etiqueta)}</span>` : ""}
          <span class="photo-count">${c.fotos.length} fotos</span>
        </button>
        <div class="cabin-body">
          <h3>${esc(c.nombre)}</h3>
          <ul class="specs">
            <li>${icon("users")} ${c.capacidad} huéspedes</li>
            <li>${icon("door")} ${c.recamaras} rec.</li>
            <li>${icon("bath")} ${c.banos} baño${c.banos > 1 ? "s" : ""}</li>
          </ul>
          <p>${esc(c.descripcion)}</p>
          <div class="tags">${c.destacados.map((d) => `<span>${esc(d)}</span>`).join("")}</div>
          <div class="cabin-foot${hasFds(c) ? " stacked" : ""}">
            ${ratesHTML(c)}
            <button class="btn btn-primary${hasFds(c) ? " btn-block" : " btn-sm"}" type="button" data-book="${esc(c.id)}">Reservar</button>
          </div>
        </div>
      </article>`).join("");
  }

  $$(".filters .chip").forEach((chip) =>
    chip.addEventListener("click", () => setFilter(+chip.dataset.filter)));
  function setFilter(n) {
    minGuests = n;
    $$(".filters .chip").forEach((c) => {
      const on = +c.dataset.filter === nearestFilter(n);
      c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on));
    });
    renderCabins();
  }
  const nearestFilter = (n) => { const opts = $$(".filters .chip").map((c) => +c.dataset.filter); return opts.filter((o) => o <= n).pop() ?? 0; };

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]"); if (o) return openCabin(o.dataset.open);
    const b = e.target.closest("[data-book]"); if (b && byId(b.dataset.book)) return bookCabin(b.dataset.book);
  });

  /* ---------- Modal de cabaña ---------- */
  const modal = $("#cabin-modal");
  function openCabin(id) {
    const c = byId(id); if (!c) return;
    $("#m-carousel").innerHTML = `
      <div class="track" tabindex="0" aria-label="Fotos de ${esc(c.nombre)}">
        ${c.fotos.map((f, i) => `<img src="${esc(f)}" alt="${esc(c.nombre)}, foto ${i + 1} de ${c.fotos.length}" loading="lazy">`).join("")}
      </div>
      <button class="icon-btn nav prev" type="button" aria-label="Foto anterior">${icon("left")}</button>
      <button class="icon-btn nav next" type="button" aria-label="Foto siguiente">${icon("right")}</button>
      <div class="dots" aria-hidden="true">${c.fotos.map((_, i) => `<span class="${i ? "" : "on"}"></span>`).join("")}</div>`;
    $("#m-body").innerHTML = `
      ${c.etiqueta ? `<p class="eyebrow">${esc(c.etiqueta)}</p>` : ""}
      <h3 id="m-title">${esc(c.nombre)}</h3>
      <ul class="specs">
        <li>${icon("users")} Hasta ${c.capacidad} huéspedes</li>
        <li>${icon("bed")} ${esc(c.camas)}</li>
        <li>${icon("door")} ${c.recamaras} recámara${c.recamaras > 1 ? "s" : ""}</li>
        <li>${icon("bath")} ${c.banos} baño${c.banos > 1 ? "s" : ""}</li>
        ${c.m2 ? `<li>${icon("ruler")} ${c.m2} m²</li>` : ""}
      </ul>
      <p class="muted">${esc(c.descripcion)}</p>
      <ul class="feature-list">${c.destacados.concat(S.servicios.slice(0, 4).map((s) => s.titulo)).filter((v, i, a) => a.indexOf(v) === i).map((d) => `<li>${icon("check")} ${esc(d)}</li>`).join("")}</ul>
      <div class="cabin-foot${hasFds(c) ? " stacked" : ""}">
        ${ratesHTML(c, true)}
        <button class="btn btn-accent${hasFds(c) ? " btn-block" : ""}" type="button" data-book-modal="${esc(c.id)}">Reservar esta cabaña</button>
      </div>`;
    const track = $(".track", modal), dots = $$(".dots span", modal);
    const step = (d) => track.scrollBy({ left: d * track.clientWidth, behavior: "smooth" });
    $(".prev", modal).onclick = () => step(-1);
    $(".next", modal).onclick = () => step(1);
    track.onscroll = () => { const i = Math.round(track.scrollLeft / track.clientWidth); dots.forEach((d, j) => d.classList.toggle("on", i === j)); };
    track.onkeydown = (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    $("[data-book-modal]", modal).onclick = () => { modal.close(); bookCabin(c.id); };
    modal.showModal();
  }
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); });

  /* ---------- Servicios / experiencias / políticas / FAQ ---------- */
  $("#service-grid").innerHTML = S.servicios.map((s) => `
    <li class="reveal"><span class="v-ico">${icon(s.icono)}</span><b>${esc(s.titulo)}</b><p>${esc(s.texto)}</p></li>`).join("");
  const EXP_ICONS = ["fire", "tree", "moon", "water"];
  $("#exp-grid").innerHTML = S.experiencias.map((x, i) => x.foto
    ? `<article class="exp reveal"><img src="${esc(x.foto)}" alt="" loading="lazy"><div><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></div></article>`
    : `<article class="exp no-photo reveal"><div><span class="v-ico">${icon(x.icono || EXP_ICONS[i % EXP_ICONS.length])}</span><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></div></article>`).join("");
  $("#policies").innerHTML = S.politicas.map(([t, d]) => `<div><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join("");
  $("#faq-list").innerHTML = S.faq.map(([q, a], i) => `<details class="reveal"${i ? "" : " open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  /* ---------- Galería + lightbox ---------- */
  const gal = S.galeria;
  $("#gallery").innerHTML = gal.map((g, i) => `
    <button type="button" class="reveal" data-lb="${i}" aria-label="Ampliar foto ${i + 1}"><img src="${esc(g.replace(/w=\d+/, "w=800"))}" alt="Foto ${i + 1} de Cabañas El Puente" loading="lazy"></button>`).join("");
  const lb = $("#lightbox"), lbImg = $("#lb-img"); let lbI = 0;
  const lbShow = (i) => { lbI = (i + gal.length) % gal.length; lbImg.src = gal[lbI].replace(/w=\d+/, "w=1800"); lbImg.alt = `Foto ${lbI + 1} de ${gal.length}`; };
  $("#gallery").addEventListener("click", (e) => { const b = e.target.closest("[data-lb]"); if (!b) return; lbShow(+b.dataset.lb); lb.showModal(); });
  $(".lb-prev").onclick = () => lbShow(lbI - 1);
  $(".lb-next").onclick = () => lbShow(lbI + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest("[data-close]")) lb.close(); });
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") lbShow(lbI + 1); if (e.key === "ArrowLeft") lbShow(lbI - 1); });

  /* ---------- Pueblo (Mazamitla) ---------- */
  const P = S.pueblo;
  if (P) {
    $("#town-title").textContent = P.titulo;
    $("#town-intro").textContent = P.intro;
    $("#town-facts").innerHTML = P.datos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
    $("#town-grid").innerHTML = P.lugares.map((l) => `
      <li class="reveal"><span class="v-ico">${icon(l.icono)}</span><b>${esc(l.titulo)}</b><p>${esc(l.texto)}</p></li>`).join("");
  } else $("#mazamitla").remove();

  /* ---------- Ubicación ---------- */
  const U = S.ubicacion || {};
  $("#loc-address").textContent = U.direccion || "Te compartimos la ubicación exacta al confirmar tu reserva.";
  $("#loc-ref").textContent = U.referencia || "Pídenos indicaciones por WhatsApp y te enviamos el pin de ubicación.";
  $("#loc-hours").textContent = `Entrada a partir de la ${S.horarios.checkInTexto || S.horarios.checkIn} · Salida a las ${S.horarios.checkOutTexto || S.horarios.checkOut}`;
  const mapQ = U.mapa || U.direccion;
  const mapsBtn = $("#loc-maps");
  // Dentro de un visor que bloquea mapas incrustados, mostramos una tarjeta con enlace.
  let embedded = false; try { embedded = window.self !== window.top; } catch { embedded = true; }
  if (mapQ) mapsBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQ)}`;
  else mapsBtn.remove();
  if (mapQ && !embedded) {
    $("#map-wrap").innerHTML = `<iframe title="Mapa de ubicación" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(mapQ)}&z=14&output=embed"></iframe>`;
  } else {
    const where = U.pueblo ? `${esc(U.pueblo)}, ${esc(U.estado || "")}` : "Rodeados de naturaleza";
    $("#map-wrap").innerHTML = `<div class="map-placeholder"><img src="assets/img/rustica-patio.jpg" alt="" loading="lazy"><div>${icon("pin")}<p><b>${where}</b><br>${mapQ ? "Usa «Abrir en Google Maps» para ver la ruta." : "Escríbenos y te enviamos la ubicación."}</p></div></div>`;
  }
  const askBtn = $("#loc-ask"); askBtn.dataset.wa = "Hola, ¿me pueden compartir la ubicación y cómo llegar a las cabañas?";

  /* ---------- Footer contacto ---------- */
  const fc = $("#footer-contact");
  const links = [];
  links.push(`<a href="#" data-wa="Hola, quiero información sobre las cabañas.">${icon("whatsapp")} WhatsApp</a>`);
  if (S.correo) links.push(`<a href="mailto:${esc(S.correo)}">${icon("mail")} ${esc(S.correo)}</a>`);
  if (S.instagram) links.push(`<a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">${icon("insta")} @${esc(S.instagram)}</a>`);
  if (U.direccion) links.push(`<span class="muted">${esc(U.direccion)}</span>`);
  fc.insertAdjacentHTML("beforeend", links.join(""));

  /* ---------- Búsqueda (hero) ---------- */
  const sIn = $("#s-in"), sOut = $("#s-out"), sG = $("#s-guests");
  sG.innerHTML = Array.from({ length: maxCap }, (_, i) => `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${i + 1} ${i ? "personas" : "persona"}</option>`).join("");
  [sIn, $("#b-in")].forEach((el) => (el.min = todayISO));
  function linkDates(inEl, outEl) {
    inEl.addEventListener("change", () => {
      const next = iso(parse(inEl.value).getTime() + DAY * Math.max(1, S.minNoches));
      outEl.min = next;
      if (!outEl.value || outEl.value <= inEl.value) outEl.value = next;
      outEl.dispatchEvent(new Event("change"));
    });
  }
  sOut.min = iso(Date.now() + DAY); $("#b-out").min = sOut.min;
  linkDates(sIn, sOut);
  $("#search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const g = +sG.value;
    setFilter(g);
    $("#b-in").value = sIn.value; $("#b-out").value = sOut.value;
    $("#b-adults").value = g; $("#b-kids").value = 0;
    const fit = cabins.filter((c) => c.capacidad >= g).sort((a, b) => minPrice(a) - minPrice(b))[0];
    if (fit) bCabin.value = fit.id;
    calc();
    $("#cabanas").scrollIntoView();
    toast(`${cabins.filter((c) => c.capacidad >= g).length} cabaña(s) disponibles para ${g} ${g > 1 ? "personas" : "persona"}.`);
  });

  /* ---------- Reserva ---------- */
  const form = $("#booking-form");
  const bCabin = $("#b-cabin"), bIn = $("#b-in"), bOut = $("#b-out"), bA = $("#b-adults"), bK = $("#b-kids"), bName = $("#b-name");
  bCabin.innerHTML = cabins.map((c) => `<option value="${esc(c.id)}">${esc(fullName(c))} · hasta ${c.capacidad} · ${hasFds(c) ? "desde " : ""}${money(minPrice(c))}/noche</option>`).join("");
  linkDates(bIn, bOut);

  function quote() {
    const c = byId(bCabin.value);
    const a = parse(bIn.value), b = parse(bOut.value);
    if (!c || !a || !b || b <= a) return { c, nights: 0 };
    let nights = 0, weekend = 0, total = 0;
    for (let d = new Date(a); d < b; d = new Date(d.getTime() + DAY)) {
      nights++; total += nightPrice(c, d);
      if (hasFds(c) && FDS.includes(d.getDay())) weekend++;
    }
    const weekday = nights - weekend;
    return { c, nights, weekend, weekday, total };
  }
  function calc() {
    const q = quote(), box = $("#summary");
    const guests = (+bA.value || 0) + (+bK.value || 0);
    if (!q.nights) { box.innerHTML = `<p class="muted">Selecciona fechas para ver el total.</p>`; return q; }
    box.innerHTML = `<dl>
      <div><dt>${fmtDate(bIn.value)} → ${fmtDate(bOut.value)}</dt><dd>${q.nights} noche${q.nights > 1 ? "s" : ""}</dd></div>
      ${hasFds(q.c)
        ? `${q.weekday ? `<div><dt>${LBL_SEMANA}: ${money(q.c.precio)} × ${q.weekday}</dt><dd>${money(q.weekday * q.c.precio)}</dd></div>` : ""}
           ${q.weekend ? `<div><dt>${LBL_FDS}: ${money(q.c.precioFinDeSemana)} × ${q.weekend}</dt><dd>${money(q.weekend * q.c.precioFinDeSemana)}</dd></div>` : ""}`
        : `<div><dt>${money(q.c.precio)} × ${q.nights}</dt><dd>${money(q.total)}</dd></div>`}
      <div class="total"><dt>Total estimado</dt><dd>${money(q.total)}</dd></div>
      ${S.politicas.some(([t]) => /anticipo/i.test(t)) ? `<div><dt>Anticipo (50 %)</dt><dd>${money(Math.ceil(q.total / 2))}</dd></div>` : ""}
    </dl>${guests > q.c.capacidad ? `<p class="form-error" style="margin:10px 0 0">Esta cabaña es para máximo ${q.c.capacidad} personas.</p>` : ""}`;
    return q;
  }
  [bCabin, bIn, bOut, bA, bK].forEach((el) => el.addEventListener("change", calc));
  [bA, bK].forEach((el) => el.addEventListener("input", calc));

  function bookCabin(id) {
    bCabin.value = id; calc();
    $("#reservar").scrollIntoView();
    setTimeout(() => (bIn.value ? bName : bIn).focus({ preventScroll: true }), 500);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#form-error");
    const q = calc();
    const guests = (+bA.value || 0) + (+bK.value || 0);
    let msg = "";
    [bIn, bOut, bName].forEach((el) => el.removeAttribute("aria-invalid"));
    if (!bIn.value) { msg = "Elige tu fecha de llegada."; bIn.setAttribute("aria-invalid", "true"); bIn.focus(); }
    else if (!q.nights) { msg = "La salida debe ser después de la llegada."; bOut.setAttribute("aria-invalid", "true"); bOut.focus(); }
    else if (q.nights < S.minNoches) { msg = `La estancia mínima es de ${S.minNoches} noches.`; bOut.focus(); }
    else if (guests > q.c.capacidad) { msg = `${fullName(q.c)} es para máximo ${q.c.capacidad} personas. Elige otra cabaña o escríbenos.`; bCabin.focus(); }
    else if (!bName.value.trim()) { msg = "Escribe tu nombre para la reserva."; bName.setAttribute("aria-invalid", "true"); bName.focus(); }
    err.hidden = !msg; err.textContent = msg;
    if (msg) return;

    const notes = $("#b-notes").value.trim();
    const text = [
      `¡Hola! Quiero reservar en ${S.nombre} 🌲`,
      ``,
      `• Cabaña: ${fullName(q.c)}`,
      `• Llegada: ${fmtDate(bIn.value)}`,
      `• Salida: ${fmtDate(bOut.value)} (${q.nights} noche${q.nights > 1 ? "s" : ""})`,
      `• Huéspedes: ${bA.value} adulto(s)${+bK.value ? `, ${bK.value} niño(s)` : ""}`,
      `• Total estimado: ${money(q.total)}`,
      notes ? `• Comentarios: ${notes}` : "",
      ``,
      `Mi nombre es ${bName.value.trim()}. ¿Tienen disponibilidad?`,
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    openWhatsApp(text);
  });

  /* ---------- Parámetros de URL (?cabana=roble) ---------- */
  const qp = new URLSearchParams(location.search);
  if (qp.get("cabana") && byId(qp.get("cabana"))) bCabin.value = qp.get("cabana");

  /* ---------- Animaciones al hacer scroll ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
  const observeReveals = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));

  /* ---------- Datos estructurados (SEO) ---------- */
  const ld = {
    "@context": "https://schema.org", "@type": "LodgingBusiness", name: S.nombre, description: S.eslogan,
    url: location.origin + location.pathname, image: cabins.map((c) => c.fotos[0]),
    checkinTime: S.horarios.checkIn, checkoutTime: S.horarios.checkOut,
    priceRange: `${money(Math.min(...cabins.map(minPrice)))} – ${money(Math.max(...cabins.map(maxPrice)))}`,
    amenityFeature: S.servicios.map((s) => ({ "@type": "LocationFeatureSpecification", name: s.titulo, value: true })),
  };
  if (waNumber) ld.telephone = "+" + waNumber;
  ld.address = { "@type": "PostalAddress", addressLocality: U.pueblo, addressRegion: U.estado, addressCountry: U.pais };
  if (U.direccion) ld.address.streetAddress = U.direccion;
  ld.description = `${S.eslogan} en ${U.pueblo}, ${U.estado}.`;
  $("#ld-json").textContent = JSON.stringify(ld);

  /* ---------- Init ---------- */
  renderCabins(); calc(); observeReveals();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
