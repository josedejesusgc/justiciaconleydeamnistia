/* Justicia con Ley de Amnistía — lógica del sitio (datos abiertos en datos/json) */
(() => {
"use strict";
const REPO = "https://github.com/josedejesusgc/justiciaconleydeamnistia";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (v) => v === null || v === undefined ? "" : String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (n) => n === null || n === undefined || n === "" ? "—" : Number(n).toLocaleString("es-MX");
const norm = (s) => (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const fecha = (iso) => { if (!iso) return "—"; const [y, m, d] = iso.split("-"); return d + "/" + m + "/" + y; };
const link = (url, txt) => url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(txt || url) + "</a>" : "—";

const CAT = { calificada_de_legal: "De legal", no_calificada_de_legal: "No de legal", sin_materia: "Sin materia" };
const EST = { con_ley: "Con ley publicada", con_iniciativa: "Iniciativa en proceso", sin_proyecto: "Sin iniciativa", iniciativa_desechada: "Iniciativa desechada" };
const EST_CORTO = { con_ley: "Con ley", con_iniciativa: "Con iniciativa", sin_proyecto: "Sin iniciativa", iniciativa_desechada: "Iniciativa desechada" };
const COL_SIL = { con_ley: "#55007a", con_iniciativa: "#e0b93c", sin_proyecto: "#cfcfd6", iniciativa_desechada: "#c4453c" };
const RAMPA = ["#efe6f6", "#d9c2ea", "#bd97db", "#9d4edd", "#7b2cbf", "#55007a"];

const DATA_VER = "20261230z202";
const DB = {};
async function cargar(nombre) {
  const r = await fetch("datos/json/" + nombre + "?v=" + DATA_VER);
  if (!r.ok) throw new Error("No se pudo cargar " + nombre + " (HTTP " + r.status + ")");
  return r.json();
}

/* ---------------- CSV ---------------- */
function parseCSV(txt) {
  if (txt.charCodeAt(0) === 0xfeff) txt = txt.slice(1);
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += c;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  const head = rows.shift();
  return rows.filter((r) => r.length > 1 || r[0] !== "").map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}
async function cargarCSV(ruta) { const r = await fetch(ruta + "?v=" + DATA_VER); if (!r.ok) throw new Error(ruta); return parseCSV(await r.text()); }
function descargarCSV(nombre, cols, filas) {
  const q = (v) => { v = v === null || v === undefined ? "" : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const txt = "\ufeff" + [cols.join(","), ...filas.map((f) => cols.map((c) => q(f[c])).join(","))].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv;charset=utf-8" }));
  a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------------- Conteo progresivo en KPIs ---------------- */
const conteosActivos = new Set();
function sinMovimientoConteo() {
  return Boolean((window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || document.documentElement.classList.contains("acc-estatico"));
}
function finalizarConteo(el) {
  const c = el && el._conteo;
  if (!c) return;
  if (el._rafConteo) cancelAnimationFrame(el._rafConteo);
  if (c.nodo.nodeValue === c.ultimo) c.nodo.nodeValue = c.final;
  el._rafConteo = 0;
  el._conteo = null;
  conteosActivos.delete(el);
}
function nodoCifraEvaluacion(el) {
  for (const n of el.childNodes) {
    if (n.nodeType !== Node.TEXT_NODE) continue;
    const t = n.nodeValue.trim();
    if (!t) continue;
    if (/^\(?\d+(?:,\d{3})*(?:\.\d+)?(?:\s*%|\s*kg|\s*g)?\)?$/.test(t)) return n;
    if (el.classList.contains("count-pill") && /^\d/.test(t) && /registros|personas|entidades/.test(t)) return n;
  }
  return null;
}
function iniciarConteo(el, nodo, final, duracion, formato, cero) {
  if (sinMovimientoConteo() || cero || !nodo) {
    if (nodo) nodo.nodeValue = final;
    return;
  }
  const c = { nodo, final, ultimo: formato(0) };
  const inicio = performance.now();
  el._conteo = c;
  conteosActivos.add(el);
  nodo.nodeValue = c.ultimo;
  const paso = (ahora) => {
    if (el._conteo !== c) return;
    const t = Math.min(1, Math.max(0, (ahora - inicio) / duracion));
    if (t >= 1 || sinMovimientoConteo() || !el.isConnected || nodo.nodeValue !== c.ultimo) {
      finalizarConteo(el);
      return;
    }
    const ease = 1 - Math.pow(1 - t, 3);
    c.ultimo = formato(ease);
    nodo.nodeValue = c.ultimo;
    el._rafConteo = requestAnimationFrame(paso);
  };
  el._rafConteo = requestAnimationFrame(paso);
}
function animarConteo(raiz, duracion = 950, textoFormateado = false) {
  if (!raiz) return;
  if (textoFormateado) {
    const el = raiz;
    finalizarConteo(el);
    const nodo = nodoCifraEvaluacion(el);
    if (!nodo) return;
    const original = nodo.nodeValue;
    const partes = original.split(/(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)/);
    const valores = partes.filter((_, i) => i % 2 === 1).map((v) => Number(v.replace(/,/g, "")));
    const formato = (ease) => partes.map((v, i) => {
      if (i % 2 === 0) return v;
      const decimales = v.includes(".") ? v.split(".")[1].length : 0;
      return (Number(v.replace(/,/g, "")) * ease).toLocaleString("es-MX", {
        useGrouping: v.includes(","), minimumFractionDigits: decimales, maximumFractionDigits: decimales
      });
    }).join("");
    iniciarConteo(el, nodo, original, duracion, formato, valores.every((v) => v === 0));
    return;
  }
  raiz.querySelectorAll(".kpi .v[data-meta], .sil-akpi-v[data-meta]").forEach((el) => {
    if (el.closest("#fed-desagregar") && "IntersectionObserver" in window) return;
    finalizarConteo(el);
    const meta = Number(el.dataset.meta);
    const suf = el.dataset.sufijo || "";
    if (!isFinite(meta)) return;
    if (el._rafConteo) cancelAnimationFrame(el._rafConteo);
    el._rafConteo = 0;
    const final = el.closest("#fed-determinaciones-comision") ? el.textContent : fmt(meta) + suf;
    el.textContent = final;
    iniciarConteo(el, el.firstChild, final, duracion, (ease) => fmt(Math.round(meta * ease)) + suf, meta === 0);
  });
}

/* Conteo progresivo del Acumulado de Calificaciones judiciales cuando entra en pantalla */
function prepararConteoCalificaciones() {
  const bloque = document.querySelector(".kpis-cal-2026");
  if (!bloque) return;
  observarConteoCalificaciones();
  /* Si el bloque aún no está en pantalla, reinicia el conteo para que se anime al bajar hasta él. */
  const r = bloque.getBoundingClientRect();
  const visible = r.top < window.innerHeight && r.bottom > 0;
  if (!visible && "IntersectionObserver" in window) {
    bloque.querySelectorAll(".kpi .v[data-meta]").forEach((el) => { finalizarConteo(el); if (el._rafConteo) cancelAnimationFrame(el._rafConteo); el._rafConteo = 0; el.textContent = sinMovimientoConteo() ? fmt(Number(el.dataset.meta)) + (el.dataset.sufijo || "") : "0"; });
  }
}

function observarConteoCalificaciones() {
  const bloque = document.querySelector(".kpis-cal-2026");
  if (!bloque || bloque._obsConteo || !("IntersectionObserver" in window)) return;
  bloque._obsConteo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        bloque._vistoConteo = true;
        animarConteo(bloque, 950);
      }
    });
  }, { threshold: 0.3 });
  bloque._obsConteo.observe(bloque);
}

/* ---------------- Pestañas ---------------- */
const TABS = ["que-es-la-ley-de-amnistia", "amnistia-federal", "amnistia-estatal", "resultados", "acerca-del-sitio"];
/* Alias de rutas anteriores o alternativas: la antigua pestaña “Calificaciones de Amnistía” quedó fusionada en “Comisión de Amnistía (Federal)”. */
const TAB_ALIAS = { "acerca-resultados": "resultados",  calificaciones: "amnistia-federal", comision: "amnistia-federal", "comision-federal": "amnistia-federal", "calificaciones-de-amnistia": "amnistia-federal", descargas: "acerca-del-sitio", blog: "acerca-del-sitio", "datos-abiertos": "acerca-del-sitio", "blog-y-datos-abiertos": "acerca-del-sitio" };
/* Nombres anteriores de apartados y cajones: siguen funcionando y se redirigen al nombre actual. */
Object.assign(TAB_ALIAS, { amnistia: "que-es-la-ley-de-amnistia", inicio: "que-es-la-ley-de-amnistia", seguimiento: "amnistia-federal", silalerm: "amnistia-estatal", acerca: "acerca-del-sitio" });
const ANCLA_ALIAS = { "fed-seguimiento": "fed-determinaciones-comision", "fed-determinaciones": "fed-operatividad", "sil-analisis": "estatal-analisis", "sil-fuentes": "estatal-fuentes", "acerca-metodologia": "metodologia" };
const ANCLAS_FUSION = { calificaciones: "bloque-calificaciones", "calificaciones-de-amnistia": "bloque-calificaciones", descargas: "datos-abiertos", blog: "datos-abiertos", "datos-abiertos": "datos-abiertos", "blog-y-datos-abiertos": "datos-abiertos" };
/* Rutas reales de cada apartado (GitHub Pages sirve la carpeta correspondiente). */
const RUTAS = { "que-es-la-ley-de-amnistia": "antecedentes", "amnistia-federal": "federal", "amnistia-estatal": "estatal", "resultados": "resultados", "acerca-del-sitio": "acerca" };
Object.assign(TAB_ALIAS, { antecedentes: "que-es-la-ley-de-amnistia", federal: "amnistia-federal", estatal: "amnistia-estatal" });
const BASE_SITIO = window.SITIO_BASE || new URL("./", location.href).pathname;
function tabDesdeRuta() {
  const resto = location.pathname.indexOf(BASE_SITIO) === 0 ? location.pathname.slice(BASE_SITIO.length).split("/")[0] : "";
  return Object.keys(RUTAS).find((k) => RUTAS[k] === resto) || "que-es-la-ley-de-amnistia";
}
function escribirRuta(url, agregar) {
  if (url === location.pathname + location.search + location.hash) return;
  if (agregar) history.pushState(null, "", url); else history.replaceState(null, "", url);
}
function leerRuta() {
  const h = location.hash.slice(1);
  if (h === "contenido") return;
  activarTab(h || tabDesdeRuta(), false);
}
function activarTab(nombre, actualizarHash = true) {
  nombre = String(nombre || "").trim();
  try { nombre = decodeURIComponent(nombre); } catch (e) {}
  const alias = Object.prototype.hasOwnProperty.call(TAB_ALIAS, nombre) ? nombre : null;
  if (alias) nombre = TAB_ALIAS[alias];
  /* Anclas de cajones o subapartados (#fed-hallazgos, #metodologia, #res-conclusiones…): abre el apartado que las contiene. */
  let ancla = null;
  const pedida = Object.prototype.hasOwnProperty.call(ANCLA_ALIAS, nombre) ? ANCLA_ALIAS[nombre] : nombre;
  if (!TABS.includes(nombre) && pedida && pedida !== "contenido") {
    const el = document.getElementById(pedida);
    const panel = el && el.closest ? el.closest("section.panel") : null;
    if (panel) { ancla = el; nombre = panel.id; }
  }
  if (!TABS.includes(nombre)) nombre = "que-es-la-ley-de-amnistia"; /* inicio (sin hash o #inicio): ¿Qué es la Ley de Amnistía? */
  $$(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === nombre ? "true" : "false"));
  $$(".panel").forEach((p) => { p.hidden = p.id !== nombre; });
  const pan = $("#" + nombre); if (pan) { animarConteo(pan, 900); if (nombre === "amnistia-federal") prepararConteoCalificaciones(); if (window._refrescarRevelado) window._refrescarRevelado(pan); } if (window._actualizarBarraLectura) window._actualizarBarraLectura();
  if (actualizarHash || location.hash.replace("#", "")) {
    const fragmento = ancla ? ancla.id : (alias && ANCLAS_FUSION[alias] ? ANCLAS_FUSION[alias] : "");
    escribirRuta(BASE_SITIO + RUTAS[nombre] + "/" + location.search + (fragmento ? "#" + fragmento : ""), actualizarHash);
  } else if (!location.hash) {
    const actual = location.pathname;
    const sinBarra = BASE_SITIO + RUTAS[nombre];
    if (actual === sinBarra || actual === sinBarra + "/index.html") escribirRuta(sinBarra + "/" + location.search, false);
  }
  if (nombre === "amnistia-estatal" && !actualizarHash && !ancla) { const d = $("#estatal-analisis"); if (d && location.hash === "") d.open = true; }
  if (ancla) {
    if (ancla instanceof HTMLDetailsElement) ancla.open = true;
    for (let padre = ancla.parentElement; padre && padre !== pan; padre = padre.parentElement) {
      if (padre instanceof HTMLDetailsElement) padre.open = true;
      if (padre.classList && padre.classList.contains("subpanel") && padre.hidden) {
        const sub = $$(".subtab").find((x) => "sub-" + x.dataset.sub === padre.id);
        if (sub) sub.click();
      }
    }
    if (nombre === "amnistia-estatal" && (ancla.id === "estatal-analisis" || ancla.closest("#estatal-analisis"))) { const d = $("#estatal-analisis"); if (d) d.open = true; }
    requestAnimationFrame(() => ancla.scrollIntoView({ block: "start", behavior: "instant" }));
    setTimeout(() => ancla.scrollIntoView({ block: "start", behavior: "instant" }), 350);
  }
  window.dispatchEvent(new Event("resize"));
  const franja = $("#tabs-in"), activa = $$(".tab").find((t) => t.dataset.tab === nombre);
  if (franja && activa && franja.scrollWidth > franja.clientWidth + 1) {
    const mostrarActiva = () => {
      if (!activa.classList.contains("tab") || activa.getAttribute("aria-selected") !== "true") return;
      const f = franja.getBoundingClientRect(), t = activa.getBoundingClientRect();
      if (t.left < f.left || t.right > f.right) {
        const pad = parseFloat(getComputedStyle(franja).paddingLeft) || 0;
        franja.scrollTo({ left: franja.scrollLeft + t.left - f.left - pad, behavior: "instant" });
      }
    };
    requestAnimationFrame(mostrarActiva);
    setTimeout(mostrarActiva, 350);
  }
  if (alias && ANCLAS_FUSION[alias]) {
    const destino = document.getElementById(ANCLAS_FUSION[alias]);
    if (destino) {
      /* “Datos abiertos” (antes Centro de Descargas) está contraído: abrirlo al llegar por #datos-abiertos, #blog, etc. */
      if (destino instanceof HTMLDetailsElement) destino.open = true;
      for (let padre = destino.parentElement; padre; padre = padre.parentElement) {
        if (padre instanceof HTMLDetailsElement) padre.open = true;
      }
      requestAnimationFrame(() => destino.scrollIntoView({ block: "start" }));
    }
  }
}
function clicInterno(e) { return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey; }
$$(".tab").forEach((t) => {
  t.addEventListener("click", (e) => {
    if (!clicInterno(e)) return;
    e.preventDefault();
    activarTab(t.dataset.tab); window.scrollTo({ top: 0 });
  });
  t.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); t.click(); } });
});
$$("[data-ir-cotejo]").forEach((b) => b.addEventListener("click", () => {
  setTimeout(() => { const d = document.getElementById(b.dataset.irCotejo); if (!d) return; for (let a = d.parentElement; a; a = a.parentElement) { if (a.tagName === "DETAILS") a.open = true; } d.scrollIntoView({ block: "start", behavior: "instant" }); }, 100);
}));
$$("[data-ir-cotejo]").forEach((b) => b.addEventListener("click", () => {
  const d = document.getElementById(b.dataset.irCotejo);
  if (d && d.tagName === "DETAILS") d.open = true;
}));
$$("[data-res-ir]").forEach((b) => b.addEventListener("click", () => {
  const d = document.getElementById(b.dataset.resIr);
  if (d) { if (d.tagName === "DETAILS") d.open = true; for (let a = d.parentElement; a; a = a.parentElement) { if (a.tagName === "DETAILS") a.open = true; } d.scrollIntoView({ block: "start", behavior: "instant" }); }
}));
window.addEventListener("hashchange", leerRuta);
window.addEventListener("popstate", () => { leerRuta(); window.dispatchEvent(new Event("resize")); });
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[data-ir-cotejo], a[href^='#']");
  if (!a || !clicInterno(e)) return;
  const href = a.getAttribute("href") || "";
  if (a.hasAttribute("data-ir-cotejo")) {
    e.preventDefault();
    const destino = a.dataset.irCotejo;
    escribirRuta(BASE_SITIO + RUTAS.resultados + "/" + location.search + "#" + destino, true);
    activarTab(destino, false);
  } else if (href === "#contenido") {
    e.preventDefault();
    const c = document.getElementById("contenido");
    if (c) { c.scrollIntoView({ block: "start" }); if (!c.hasAttribute("tabindex")) c.setAttribute("tabindex", "-1"); c.focus({ preventScroll: true }); }
  } else if (href.startsWith("#") && a.tagName.toLowerCase() === "a" && !a.classList.contains("brand")) {
    e.preventDefault();
    activarTab(href.slice(1), true);
  }
}, false);
$$(".brand").forEach((b) => b.addEventListener("click", (e) => {
  if (!clicInterno(e)) return;
  e.preventDefault();
  const raiz = new URL(BASE_SITIO, location.origin);
  raiz.search = "";
  raiz.hash = "";
  try {
    sessionStorage.setItem("justicia-amnistia-reinicio", "1");
    sessionStorage.removeItem("justicia-amnistia-reabrir-traductor");
  } catch (_) {}
  if (location.pathname === raiz.pathname && !location.search) {
    if (location.hash) history.replaceState(null, "", raiz.pathname);
    location.reload();
  } else {
    location.assign(raiz.href);
  }
}));
$$(".subtab").forEach((b) => b.addEventListener("click", () => {
  $$(".subtab").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
  $$("#fed-documentos .subpanel").forEach((p) => { p.hidden = p.id !== "sub-" + b.dataset.sub; });
}));

/* ---------------- Tooltip ---------------- */
const tip = $("#tooltip");
let tipTactil = false, tipAncla = null, tipDx = 0, tipDy = 0;
function tipShow(e, html, ancla) {
  if (tip._html !== html) { tip.innerHTML = html; tip._html = html; }
  tip.hidden = false; tipAncla = ancla || null;
  if (tipAncla) { const r = tipAncla.getBoundingClientRect(); tipDx = e.clientX - r.left; tipDy = e.clientY - r.top; }
  tipMove(e);
}
function tipMove(e) { tip.style.left = Math.max(4, Math.min(e.clientX + 14, window.innerWidth - 270)) + "px"; tip.style.top = (e.clientY + 14) + "px"; }
function tipHide() { tip.hidden = true; tipAncla = null; }
document.addEventListener("pointerdown", (e) => { tipTactil = e.pointerType !== "mouse"; if (tipTactil) tipHide(); }, { capture: true, passive: true });
document.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") tipTactil = false; }, { capture: true, passive: true });
let tipScroll = 0;
window.addEventListener("wheel", () => { tipScroll = Date.now(); }, { passive: true });
window.addEventListener("scroll", () => {
  tipScroll = Date.now();
  if (tip.hidden || !tipAncla) return;
  const mapa = tipAncla.ownerSVGElement || tipAncla;
  const m = mapa.getBoundingClientRect();
  if (!m.height || m.bottom <= 0 || m.top >= window.innerHeight) { tipHide(); return; }
  const r = tipAncla.getBoundingClientRect();
  const alto = tip.offsetHeight || 60;
  const y = Math.max(70, Math.min(r.top + tipDy, window.innerHeight - alto - 24));
  tipMove({ clientX: r.left + tipDx, clientY: y });
}, { passive: true });

/* ---------------- Mapas SVG ---------------- */
function proyectar(geo, W = 960, H = 600, pad = 12) {
  let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  const pts = [];
  const walk = (c, fn) => { if (typeof c[0] === "number") fn(c); else c.forEach((x) => walk(x, fn)); };
  geo.features.forEach((f) => walk(f.geometry.coordinates, (c) => pts.push(c)));
  const kx = Math.cos(23.5 * Math.PI / 180);
  pts.forEach(([x, y]) => { const X = x * kx, Y = -y; minX = Math.min(minX, X); maxX = Math.max(maxX, X); minY = Math.min(minY, Y); maxY = Math.max(maxY, Y); });
  const s = Math.min((W - 2 * pad) / (maxX - minX), (H - 2 * pad) / (maxY - minY));
  const ox = (W - s * (maxX - minX)) / 2, oy = (H - s * (maxY - minY)) / 2;
  const P = ([x, y]) => [ox + (x * kx - minX) * s, oy + (-y - minY) * s];
  const ring = (r) => r.map((c, i) => { const [x, y] = P(c); return (i ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1); }).join("") + "Z";
  const path = (g) => g.type === "Polygon" ? g.coordinates.map(ring).join("") : g.coordinates.map((p) => p.map(ring).join("")).join("");
  const centro = (g) => {
    const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    let best = null, bestA = -1;
    polys.forEach((p) => { const r = p[0]; let a = 0; for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; a = Math.abs(a / 2); if (a > bestA) { bestA = a; best = r; } });
    let cx = 0, cy = 0, A = 0;
    for (let i = 0; i < best.length - 1; i++) { const [x0, y0] = best[i], [x1, y1] = best[i + 1]; const cr = x0 * y1 - x1 * y0; A += cr; cx += (x0 + x1) * cr; cy += (y0 + y1) * cr; }
    if (Math.abs(A) < 1e-12) { best.forEach((c) => { cx += c[0]; cy += c[1]; }); return P([cx / best.length, cy / best.length]); }
    return P([cx / (3 * A), cy / (3 * A)]);
  };
  return { path, centro };
}

function dibujarMapa(svg, geo, opts) {
  const pr = proyectar(geo);
  svg.innerHTML = "";
  const NS = "http://www.w3.org/2000/svg";
  geo.features.forEach((f) => {
    const cve = f.properties.cve_ent;
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", pr.path(f.geometry));
    p.setAttribute("class", "estado");
    p.setAttribute("data-cve", cve);
    p.setAttribute("tabindex", "0");
    p.setAttribute("role", "button");
    p.setAttribute("aria-label", f.properties.nombre);
    p.addEventListener("click", (e) => { opts.onClick(cve); if (tipTactil) tipShow(e, opts.tooltip(cve), p); });
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opts.onClick(cve); } });
    p.addEventListener("mousemove", (e) => tipShow(e, opts.tooltip(cve), p));
    p.addEventListener("mouseleave", () => { if (!tipTactil && Date.now() - tipScroll > 200) tipHide(); });
    svg.appendChild(p);
    if (opts.etiqueta) {
      const t = opts.etiqueta(cve);
      if (t) { const [x, y] = pr.centro(f.geometry); const tx = document.createElementNS(NS, "text"); tx.setAttribute("x", x.toFixed(1)); tx.setAttribute("y", (y + 3).toFixed(1)); tx.setAttribute("class", "lbl"); tx.setAttribute("data-cve", cve); tx.textContent = t; svg.appendChild(tx); }
    }
  });
}

let observarBrilloMapas;
function colorearMapa(svg, colorFn, sel) {
  $$("path.estado", svg).forEach((p) => {
    const color = colorFn(p.dataset.cve);
    p.setAttribute("fill", color);
    p.classList.toggle("sel", p.dataset.cve === sel);
    p.classList.toggle("mapa-luz", (svg.id === "mapa-sil" || svg.id === "mapa-cal") && color === COL_SIL.con_ley);
  });
  if ((svg.id === "mapa-sil" || svg.id === "mapa-cal") && "IntersectionObserver" in window && !svg.dataset.brilloObservado) {
    svg.dataset.brilloObservado = "1";
    if (!observarBrilloMapas) observarBrilloMapas = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => e.target.classList.toggle("mapa-brillo-pausa", !e.isIntersecting));
    });
    observarBrilloMapas.observe(svg);
    const pie = svg.closest(".map-canvas-box")?.querySelector(".map-pie");
    if (pie) observarBrilloMapas.observe(pie);
  }
  if (svg.id === "mapa-cal") {
    $$("text.lbl", svg).forEach((t) => {
      const n = conteoCalMapa(t.dataset.cve);
      t.textContent = n ? String(n) : "";
      t.classList.toggle("lbl-claro", [COL_CAL_MAPA.legal, COL_CAL_MAPA.no_calificada_de_legal, COL_CAL_MAPA.sin_materia].includes(colorCal(t.dataset.cve)));
    });
    renderLeyendaCal();
  }
}
const titulo = (s) => (s || "").toLowerCase().replace(/(^|\s)(\S)/g, (m) => m.toUpperCase()).replace(/\b(De|Del|La|Las)\b/g, (m) => m.toLowerCase());
function nombreEnt(cve) { const e = DB.sil.find((x) => x.cve_ent === cve); return e ? e.entidad_federativa : cve; }

/* ======================= 1. SEGUIMIENTO ======================= */
const ANEXO_NOMBRES = { lista_procedentes_retirados_5ta_reconsideracion: "Procedentes retirados de la 5ª (reconsideración)", lista_procedentes: "Lista de procedentes", lista_improcedentes: "Lista de improcedentes", lista_expedientes_concluidos: "Lista de expedientes (anexo)", lista_expedientes_reserva_inactividad: "Expedientes en reserva por inactividad", lista_expedientes_reserva: "Expedientes en reserva", lista_solicitudes_desechadas: "Solicitudes desechadas", acuerdo_modificacion_lineamientos: "Acuerdo de modificación de lineamientos" };
function nombreAnexo(ruta) { const k = ruta.replace(/^.*\/S\d\d_/, "").replace(/\.pdf$/, ""); return ANEXO_NOMBRES[k] || k.replace(/_/g, " "); }
/* Acento semántico superior de los indicadores (KPI) */
function claseKpi(l) {
  const t = String(l || "").toLowerCase();
  if (/sin materia|sin iniciativa/.test(t)) return " kpi kpi-neutro";
  if (/improcedentes|no de legal|desechada/.test(t)) return " kpi kpi-alerta";
  if (/procedentes|de legal|con ley/.test(t)) return " kpi kpi-ok";
  return " kpi";
}

function renderSeguimiento() {
  const S = DB.sesiones, E = DB.estatus;
  // Comparación sin distinguir mayúsculas ni acentos: el concepto en los datos es “Solicitudes de amnistía recibidas (acumulado)”.
  const g = (c) => (E.find((r) => norm(r.concepto) === norm(c) && r.fecha_corte === "2026-08-31") || {}).valor_numerico;
  const conDatos = S.filter((s) => s.total_sesion_informe !== null);
  const suma = (fn) => conDatos.reduce((a, s) => a + fn(s), 0);
  const kpis = [
    [g("Solicitudes de Amnistía recibidas (acumulado)"), "Solicitudes recibidas"],
    [g("Solicitudes analizadas y determinadas por la Comisión (acumulado, 17 sesiones)"), "Determinadas por la Comisión"],
    [suma((s) => s.personas_procedentes), "Procedentes"],
    [suma((s) => s.total_sesion_informe - s.personas_procedentes - s.concluidas_stca), "Improcedentes"],
    [S.length, "Sesiones (" + S.filter((s) => s.tipo_sesion === "ordinaria").length + " ordinarias y " + S.filter((s) => s.tipo_sesion === "extraordinaria").length + " extraordinarias)"],
  ];
  $("#kpis-federal").innerHTML = kpis.map(([v, l]) => '<div class="' + claseKpi(l).trim() + '"><div class="v" data-meta="' + Number(v) + '">' + fmt(v) + '</div><div class="l">' + l + "</div></div>").join("") +
    '<p class="muted small" style="grid-column:1/-1;margin:0">Corte al 31 de agosto de 2026, de conformidad con el Informe Anual 2026, complementado con el registro de la Décima Quinta Sesión Ordinaria del 16 de diciembre de 2026 (sin cifras públicas de determinaciones).</p>'+
    '<p class="muted small nota-personas" style="grid-column:1/-1;margin:0">Los totales cuentan determinaciones. <strong>491 determinaciones procedentes = 486 personas</strong>. No está disponible el número de personas de las 1,353 determinaciones improcedentes ni del total de 1,844. Las 2,062 determinadas incluyen 218 expedientes cerrados.</p>';
  animarConteo($("#kpis-federal"), 1050);

  const sesionPorId = new Map(S.map((s) => [s.id_sesion, s]));
  $$("[data-abrir-sesion]").forEach((b) => b.addEventListener("click", () => abrirFichaSesion(sesionPorId.get(b.dataset.abrirSesion))));
  // Sesiones que se grafican: las 17, incluida la Sesión de Instalación (S01), que no tuvo determinaciones de fondo.
  const sesionesGrafica = S.slice();
  const esInstalacion = (s) => s.id_sesion === "S01";
  const esSinCifras = (s) => !esInstalacion(s) && (s.total_sesion_informe === null || s.total_sesion_informe === undefined);
  const cifrasSesion = (s) => {
    const tot = s.total_sesion_informe;
    if (tot === null || tot === undefined) return null;
    const proc = s.personas_procedentes || 0;
    const impr = tot - proc - (s.concluidas_stca || 0);
    return { proc, impr, total: proc + impr };
  };
  const fechaLarga = (iso) => { if (!iso) return "—"; const [y, m, d] = iso.split("-").map(Number); return d + " de " + ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][m - 1] + " de " + y; };
  const docTarjeta = (href, tipo, titulo, externo) => '<a class="ses-doc" href="' + esc(href) + '" target="_blank" rel="noopener"><span class="ses-doc-kind">' + esc(tipo) + '</span><span class="ses-doc-title">' + esc(titulo) + '</span><span class="ses-doc-cta" aria-hidden="true">' + (externo ? "Consultar ↗" : "Abrir PDF ↗") + "</span></a>";

  // Integrantes que constan en la minuta de Instalación y Primera Sesión (23 de junio de 2020), alojada en actas/S01_minuta.pdf.
  const INTEGRANTES_INSTALACION = [
    ["Dra. Olga María del Carmen Sánchez Cordero Dávila", "Secretaria de Gobernación · Presidenta de la Comisión de Amnistía"],
    ["Dr. Francisco Alfonso Durazo Montaño", "Secretario de Seguridad y Protección Ciudadana"],
    ["Ing. María Luisa Albores González", "Secretaria del Bienestar"],
    ["Dra. Nadine Flora Gasman Zylbermann", "Presidenta del Instituto Nacional de las Mujeres"],
    ["Lic. Adelfo Regino Montes", "Director General del Instituto Nacional de los Pueblos Indígenas"],
    ["Lic. Paulina Téllez Martínez", "Secretaría Técnica de la Comisión de Amnistía (con voz)"],
  ];

  function abrirFichaSesion(s) {
    const dlg = $("#dialogo-sesion");
    if (!s || !dlg) return;
    const inst = esInstalacion(s);
    const sinCifras = esSinCifras(s);
    const c = cifrasSesion(s);
    const anexos = (s.anexos_actas_github || "").split("|").filter(Boolean);
    const tipoTxt = inst ? "Instalación y Primera Sesión" : (s.tipo_sesion === "extraordinaria" ? "Sesión extraordinaria" : "Sesión ordinaria");
    const tituloTxt = inst ? "Sesión de Instalación de la Comisión de Amnistía" : s.nombre_sesion;

    // 1. Resumen de datos
    let cifrasHtml;
    if (inst) {
      cifrasHtml = '<div class="ses-ed-instalacion"><span class="ses-ed-inst-badge">Sesión de Instalación · Sin determinaciones de fondo</span>' +
        '<p class="ses-ed-prose">El 23 de junio de 2020, cinco días después de la publicación del Acuerdo por el que se crea la Comisión de Amnistía (18 de junio de 2020), se reunieron por medios remotos de comunicación audiovisual las personas titulares de las dependencias e instituciones que la integran para llevar a cabo la Instalación y Primera Sesión de la Comisión de Amnistía. En esta sesión se declaró el quórum legal y se instaló la Comisión; se designó a la persona titular de la Secretaría Técnica, se aprobaron los Lineamientos para el procedimiento de atención de las solicitudes de Amnistía, se nombraron suplentes y se aprobó invitar a la Comisión Nacional de los Derechos Humanos, al Instituto Federal de la Defensoría Pública y a la Fiscalía General de la República. La sesión se clausuró a las 17:40 horas y en ella no se determinaron solicitudes.</p></div>';
    } else if (c) {
      cifrasHtml = '<div class="ses-ed-cifras" role="group" aria-label="Resumen de determinaciones de la sesión">' +
        '<div class="ses-ed-cifra proc"><div class="n">' + fmt(c.proc) + '</div><div class="t">Procedentes</div></div>' +
        '<div class="ses-ed-cifra impr"><div class="n">' + fmt(c.impr) + '</div><div class="t">Improcedentes</div></div>' +
        '<div class="ses-ed-cifra tot"><div class="n">' + fmt(c.total) + '</div><div class="t">Determinaciones</div></div></div>' +
        '<p class="ses-ed-prose small nota-personas">' + esc(s.nota_determinaciones_personas || "Las cifras cuentan determinaciones; no está disponible el número de personas de esta sesión.") + '</p>';
    } else if (sinCifras) {
      cifrasHtml = '<div class="ses-ed-instalacion"><span class="ses-ed-inst-badge">Sin cifras públicas de determinaciones</span>' +
        '<p class="ses-ed-prose">' + esc(s.observaciones_metodologicas || "Sesión celebrada sin reporte público de casos ni determinaciones.") + '</p></div>';
    } else {
      cifrasHtml = "";
    }

    const obsHtml = (!inst && !sinCifras && s.observaciones_metodologicas)
      ? '<section class="ses-ed-block"><h5>Observaciones' + (s.inconsistencia_detectada === "si" ? " e inconsistencias" : "") + '</h5><p class="ses-ed-prose">' + (s.inconsistencia_detectada === "si" ? '<span class="badge warn">Inconsistencia</span> ' : "") + esc(s.observaciones_metodologicas) + "</p></section>"
      : "";

    const cotejoHtml = [["Determinaciones de la Comisión: procedentes e improcedentes", s.cotejo_determinaciones], ["Calificaciones judiciales", s.cotejo_calificaciones_judiciales], ["Acuerdos, contexto y difusión", s.acuerdos_y_difusion]]
      .filter((x) => x[1]).map((x) => '<section class="ses-ed-block"><h5>' + x[0] + '</h5><p class="ses-ed-prose">' + esc(x[1]) + "</p></section>").join("");

    // 2. Identificadores
    const esComSegob = !!(s.url_comunicado_prensa && !/x\.com\/|twitter\.com\//i.test(s.url_comunicado_prensa));
    const xPosts = Array.isArray(s.comunicados_x) ? s.comunicados_x : [];
    const difusionTxt = esComSegob && xPosts.length
      ? "Comunicado oficial de SEGOB y difusión en X"
      : esComSegob
        ? (s.tipo_difusion_publica || "Comunicado oficial de SEGOB")
        : xPosts.length
          ? "Publicaciones oficiales en X (sin comunicado de prensa en gob.mx)"
          : "No se localizó comunicado oficial";
    const meta = [
      ["Identificador", s.id_sesion],
      ["Fecha", fechaLarga(s.fecha_iso)],
      ["Tipo de sesión", tipoTxt],
      ["Difusión pública", difusionTxt],
    ];
    if (s.folio_pnt_fuente) meta.push(["Folio PNT fuente", s.folio_pnt_fuente]);
    const metaHtml = '<section class="ses-ed-block"><h5>Identificadores</h5><dl class="ses-ed-meta">' + meta.map(([k, v]) => "<div><dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd></div>").join("") + "</dl></section>";

    // 3. Participantes
    const parts = Array.isArray(s.participantes) && s.participantes.length ? s.participantes : (inst ? INTEGRANTES_INSTALACION : []);
    const partFuente = s.participantes_fuente || (inst ? "Según la minuta de Instalación y Primera Sesión de la Comisión de Amnistía." : "Este sitio no cuenta con la minuta ni con un listado de participantes.");
    const integrantesHtml = '<section class="ses-ed-block"><h5>Participantes</h5>' +
      (parts.length
        ? '<ul class="ses-ed-integrantes">' + parts.map(([n, cargo]) => '<li><span class="ses-ed-int-n">' + esc(n) + '</span><span class="ses-ed-int-c">' + esc(cargo) + "</span></li>").join("") + "</ul>"
        : '<p class="ses-ed-vacio">No se localizó relación pública de participantes para esta sesión.</p>') +
      '<p class="ses-ed-fuente">' + esc(partFuente) + "</p></section>";

    // 4. Fuentes documentales (Minuta/Acta, Anexos, Comunicado oficial SEGOB y Comunicados en X)
    const docsInst = [];
    if (s.archivo_acta_github) {
      const esActa = s.id_sesion === "S06" || !/minuta/.test(s.archivo_acta_github);
      docsInst.push(docTarjeta(s.archivo_acta_github, esActa ? "Acta" : "Minuta", inst ? "Minuta de Instalación y Primera Sesión" : (esActa ? "Acta de la sesión" : "Minuta de la sesión"), false));
    }
    anexos.forEach((an) => docsInst.push(docTarjeta(an, "Anexo", nombreAnexo(an), false)));
    if (esComSegob) {
      docsInst.push(docTarjeta(s.url_comunicado_prensa, "Comunicado SEGOB", s.tipo_difusion_publica || "Comunicado oficial de SEGOB", true));
    }

    const docsX = xPosts.map((xp) => docTarjeta(xp.url, "X · " + xp.cuenta + " · " + fecha(xp.fecha), xp.resumen || ("Publicación oficial en X de " + xp.cuenta), true));

    const docsHtml = '<section class="ses-ed-block"><h5>Fuentes documentales</h5>' +
      (s.archivo_acta_github ? '<p class="ses-ed-fuente">Documento obtenido mediante la solicitud de acceso a la información PNT 330026222000896.</p>' : "") +
      (docsInst.length ? '<div class="ses-ed-docs">' + docsInst.join("") + "</div>" : "") +
      (s.archivo_acta_github ? "" : '<p class="ses-ed-vacio">Minuta o acta: no se puede consultar públicamente; este sitio no cuenta con este documento.</p>') +
      (esComSegob ? "" : '<p class="ses-ed-vacio">Comunicado oficial de SEGOB: no se localizó.</p>') +
      '<p class="ses-ed-subt">Comunicados en X</p>' +
      (docsX.length ? '<div class="ses-ed-docs ses-ed-docs-x">' + docsX.join("") + "</div>" : '<p class="ses-ed-vacio">No se localizó publicación oficial en X para esta sesión.</p>') +
      "</section>";

    $("#dialogo-sesion-body").innerHTML =
      '<header class="ses-ed-head"><p class="ses-ed-eyebrow">Comisión de Amnistía · ' + esc(s.id_sesion) + " · " + esc(fecha(s.fecha_iso)) + "</p>" +
      '<h3 id="dialogo-sesion-t">' + esc(tituloTxt) + "</h3>" +
      '<div class="ses-ed-badges"><span class="ses-ed-pill' + (inst || sinCifras ? " inst" : "") + '">' + esc(tipoTxt) + "</span>" + (inst ? '<span class="ses-ed-pill inst">Sin determinaciones de fondo</span>' : (sinCifras ? '<span class="ses-ed-pill inst">Sin cifras públicas</span>' : "")) + "</div></header>" +
      cifrasHtml + obsHtml + cotejoHtml + metaHtml + integrantesHtml + docsHtml;
    dlg.classList.toggle("es-instalacion", inst);
    if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
    document.body.classList.add("modal-abierto");
    dlg.scrollTop = 0;
  }

  if ($("#tabla-estatus tbody")) $("#tabla-estatus tbody").innerHTML = E.map((r) => "<tr><td>" + fecha(r.fecha_corte) + "</td><td>" + esc(r.concepto) + '</td><td class="num">' + (r.valor_numerico !== null ? fmt(r.valor_numerico) : (esc(r.valor_texto) || "—")) + "</td><td>" + esc(r.estatus_dato) + '</td><td class="small">' + esc(r.fuente_dato) + '</td><td class="obs small">' + esc(r.observaciones) + "</td></tr>").join("");

  $("#tabla-marco tbody").innerHTML = DB.marco.map((r) => "<tr><td>" + esc(r.no) + "</td><td>" + esc(r.marco_normativo) + "</td><td>" + esc(r.tipo_norma) + "</td><td>" + fecha(r.fecha_dof) + "</td><td>" + link(r.url_acceso, "Consultar") + "</td></tr>").join("");
  $("#tabla-informes tbody").innerHTML = DB.informes.map((r) => "<tr><td>" + esc(r.no) + "</td><td>" + esc(r.denominacion) + "</td><td>" + (esc(r.anio) || "—") + '</td><td class="small">' + (esc(r.institucion_emisora) || "—") + "</td><td>" + (r.archivo_github ? '<a href="' + esc(r.archivo_github) + '" target="_blank">Descargar PDF</a>' : (r.url_externa ? link(r.url_externa, "Consultar") : "—")) + "</td></tr>").join("");
  // Traducciones (separadas de Marco normativo)
  const TRADUCCIONES = [
    { no: 1, recurso: "Traducciones de la Ley de Amnistía", desc: "Lista de reproducción oficial de la Secretaría de Gobernación con traducciones de la Ley de Amnistía a lenguas indígenas.", url: "https://www.youtube.com/playlist?list=PLWieoB2Q0MGl2WDJbWq8b48aot2MiAsdl" }
  ];
  if ($("#tabla-traducciones tbody")) {
    $("#tabla-traducciones tbody").innerHTML = TRADUCCIONES.map((r) => "<tr><td>" + r.no + "</td><td>" + esc(r.recurso) + '</td><td class="small">' + esc(r.desc) + "</td><td>" + link(r.url, "Consultar") + "</td></tr>").join("");
  }
  // Comunicados de prensa: sesiones con comunicado oficial o con publicaciones en X, en orden de sesión
  if ($("#tabla-comunicados tbody")) {
    const esX = (u) => /x\.com\/|twitter\.com\//i.test(u || "");
    const coms = S.filter((s) => (s.url_comunicado_prensa && !esX(s.url_comunicado_prensa)) || (Array.isArray(s.comunicados_x) && s.comunicados_x.length));
    $("#tabla-comunicados tbody").innerHTML = coms.map((s, idx) => {
      const oficial = s.url_comunicado_prensa && !esX(s.url_comunicado_prensa);
      const xs = Array.isArray(s.comunicados_x) ? s.comunicados_x.filter((xp) => xp && xp.url) : [];
      const dif = oficial
        ? esc(s.tipo_difusion_publica || "Comunicado oficial de SEGOB") + (xs.length ? '<br><span class="muted">Con difusión en X</span>' : "")
        : "X";
      const accesos = [];
      if (oficial) accesos.push('<div class="com-acc"><span class="com-acc-k">Comunicado:</span> ' + link(s.url_comunicado_prensa, "Consultar") + "</div>");
      if (xs.length) accesos.push('<div class="com-acc"><span class="com-acc-k">X:</span> ' + xs.map((xp) => link(xp.url, esc(xp.cuenta || "Ver en X"))).join(" · ") + "</div>");
      return "<tr><td>" + (idx + 1) + "</td><td>" + esc(s.id_sesion + " · " + s.nombre_sesion) + "</td><td>" + fecha(s.fecha_iso) + '</td><td class="small">' + dif + '</td><td class="small com-accesos">' + accesos.join("") + "</td></tr>";
    }).join("");
  }
  // Redes sociales (únicamente X)
  if ($("#tabla-redes tbody")) {
    const reds = [];
    const seenX = new Set();
    S.forEach((s) => {
      (Array.isArray(s.comunicados_x) ? s.comunicados_x : []).forEach((xp) => {
        if (xp && xp.url && !seenX.has(xp.url)) {
          seenX.add(xp.url);
          reds.push({ sesion: s.id_sesion + " · " + s.nombre_sesion, fecha: xp.fecha, cuenta: xp.cuenta, resumen: xp.resumen, url: xp.url });
        }
      });
    });
    $("#tabla-redes tbody").innerHTML = reds.map((r, idx) => "<tr><td>" + (idx + 1) + "</td><td>" + esc(r.sesion) + "</td><td>" + fecha(r.fecha) + "</td><td><strong>" + esc(r.cuenta) + '</strong></td><td class="small">' + esc(r.resumen || "Publicación oficial en X") + "</td><td>" + link(r.url, "Ver en X") + "</td></tr>").join("");
  }
  // Minutas y anexos archivados de las sesiones de la Comisión
  if ($("#tabla-minutas tbody")) {
    const mins = [];
    const seenM = new Set();
    S.forEach((s) => {
      if (s.archivo_acta_github && !seenM.has(s.archivo_acta_github)) {
        seenM.add(s.archivo_acta_github);
        const esActa = s.id_sesion === "S06" || !/minuta/.test(s.archivo_acta_github);
        mins.push({ sesion: s.id_sesion + " · " + s.nombre_sesion, fecha: s.fecha_iso, doc: s.id_sesion === "S01" ? "Minuta de Instalación y Primera Sesión" : (esActa ? "Acta de la sesión" : "Minuta de la sesión"), tipo: esActa ? "Acta" : "Minuta", href: s.archivo_acta_github });
      }
      (s.anexos_actas_github || "").split("|").filter(Boolean).forEach((an) => {
        if (!seenM.has(an)) {
          seenM.add(an);
          mins.push({ sesion: s.id_sesion + " · " + s.nombre_sesion, fecha: s.fecha_iso, doc: nombreAnexo(an), tipo: "Anexo", href: an });
        }
      });
    });
    $("#tabla-minutas tbody").innerHTML = mins.map((m, idx) => "<tr><td>" + (idx + 1) + "</td><td>" + esc(m.sesion) + "</td><td>" + fecha(m.fecha) + "</td><td>" + esc(m.doc) + '</td><td><span class="badge">' + esc(m.tipo) + '</span></td><td><a href="' + esc(m.href) + '" target="_blank" rel="noopener">Abrir PDF</a></td></tr>').join("");
  }
  renderPnt();

  // Periodos anuales bajo el eje X de la gráfica de sesiones: corchetes con el año y divisores sutiles entre años
  const periodosAnuales = {
    id: "periodosAnuales",
    afterDraw(chart) {
      const x = chart.scales.x;
      if (!x || !sesionesGrafica.length) return;
      const { ctx, chartArea } = chart;
      const grupos = [];
      sesionesGrafica.forEach((s, i) => {
        const anio = String(s.fecha_iso || "").slice(0, 4);
        const g = grupos[grupos.length - 1];
        if (g && g.anio === anio) g.fin = i; else grupos.push({ anio, ini: i, fin: i });
      });
      const paso = x.getPixelForValue(Math.min(1, sesionesGrafica.length - 1)) - x.getPixelForValue(0) || (chartArea.right - chartArea.left);
      const medio = Math.abs(paso) / 2;
      const yLinea = x.bottom - 31;
      ctx.save();
      const tramos = [];
      grupos.forEach((g, k) => {
        const xi = x.getPixelForValue(g.ini);
        const xf = x.getPixelForValue(g.fin);
        const izq = Math.max(chartArea.left, Math.min(xi, xf) - medio) + 3;
        const der = Math.min(chartArea.right + medio, Math.max(xi, xf) + medio) - 3;
        // divisor vertical sutil entre años dentro del área de la gráfica
        if (k > 0) {
          const xd = (x.getPixelForValue(g.ini - 1) + xi) / 2;
          ctx.save();
          ctx.beginPath();
          ctx.setLineDash([3, 4]);
          ctx.strokeStyle = "rgba(92, 13, 158, 0.14)";
          ctx.lineWidth = 1;
          ctx.moveTo(xd, chartArea.top);
          ctx.lineTo(xd, chartArea.bottom);
          ctx.stroke();
          ctx.restore();
        }
        // corchete horizontal con pequeñas marcas verticales en los extremos
        ctx.strokeStyle = "rgba(92, 13, 158, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(izq, yLinea - 4);
        ctx.lineTo(izq, yLinea);
        ctx.lineTo(der, yLinea);
        ctx.lineTo(der, yLinea - 4);
        ctx.stroke();
        tramos.push({ anio: g.anio, izq, der });
      });
        // año centrado bajo el corchete; si no cabe en su tramo, baja a un segundo renglón y, si aun así no cabe, se abrevia ('25)
      ctx.font = "700 11px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const limiteDer = chart.width - 2;
      // 1) asignar renglón: si choca con la etiqueta previa del mismo renglón, baja al siguiente (máx. 2)
      const colocar = (lado) => {
        const fin = [-Infinity, -Infinity];
        return tramos.map((t) => {
          const w = ctx.measureText(t.anio).width;
          let cx = (t.izq + t.der) / 2;
          if (lado) cx = Math.min(Math.max(cx, w / 2 + 2), limiteDer - w / 2);
          let renglon = 0;
          if (cx - w / 2 < fin[0] + 4) renglon = 1;
          if (renglon === 1 && cx - w / 2 < fin[1] + 4) renglon = 2;
          if (renglon < 2) fin[renglon] = cx + w / 2;
          return { texto: t.anio, cx, renglon };
        });
      };
      const puestos = colocar(true);
      puestos.forEach((p) => {
        ctx.fillStyle = "rgba(74, 0, 112, 0.95)";
        ctx.fillText(p.texto, p.cx, yLinea + 3 + Math.min(p.renglon, 1) * 13);
      });
      ctx.restore();
    },
  };

  if (window.Chart) {
    const wrap = $("#chart-sesiones-wrap");
    let arrastro = false;
    const etiquetaSesion = (s) => esInstalacion(s) ? "S01 · Instalación" : s.id_sesion + " · " + s.nombre_sesion.replace(" Sesión", "").replace(" Ordinaria", " Ord.").replace(" Extraordinaria", " Ext.");
    const indicesMarca = sesionesGrafica
      .map((s, idx) => (esInstalacion(s) ? { idx, texto: "Instalación", color: "#55007a" } : (esSinCifras(s) ? { idx, texto: "Sin cifras", color: "#7b2cbf" } : null)))
      .filter(Boolean);
    // Marcas visibles y clicables sobre el eje para sesiones sin barra (Instalación y sesiones sin cifras públicas)
    const marcaInstalacion = {
      id: "marcaInstalacion",
      afterDatasetsDraw(chart) {
        chart.$marcas = [];
        if (!indicesMarca.length) return;
        const meta = chart.getDatasetMeta(0);
        const { ctx, chartArea } = chart;
        const base = chart.scales.y.getPixelForValue(0);
        const movil = ((wrap && wrap.clientWidth) || chart.width) < 640;
        indicesMarca.forEach(({ idx, texto, color }) => {
          const barra = meta && meta.data[idx];
          const cx = barra ? barra.x : chart.scales.x.getPixelForValue(idx);
          ctx.save();
          const altoTallo = movil ? 118 : 46;
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = "rgba(85, 0, 122, .55)";
          ctx.lineWidth = 1.4;
          ctx.moveTo(cx, base - 5);
          ctx.lineTo(cx, base - altoTallo + 12);
          ctx.stroke();
          ctx.setLineDash([]);
          const r = 6.5;
          ctx.beginPath();
          ctx.moveTo(cx, base - r); ctx.lineTo(cx + r, base); ctx.lineTo(cx, base + r); ctx.lineTo(cx - r, base); ctx.closePath();
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = color;
          ctx.stroke();
          ctx.font = "700 " + (movil ? 10 : 11) + "px Inter, system-ui, sans-serif";
          const tw = ctx.measureText(texto).width;
          const pw = tw + 16, ph = movil ? 18 : 20;
          let px = cx - pw / 2;
          px = Math.max(chartArea.left + 2, Math.min(px, chartArea.right - pw - 2));
          const py = base - altoTallo - ph + 8;
          const rad = ph / 2;
          ctx.beginPath();
          ctx.moveTo(px + rad, py);
          ctx.arcTo(px + pw, py, px + pw, py + ph, rad);
          ctx.arcTo(px + pw, py + ph, px, py + ph, rad);
          ctx.arcTo(px, py + ph, px, py, rad);
          ctx.arcTo(px, py, px + pw, py, rad);
          ctx.closePath();
          ctx.fillStyle = color;
          ctx.shadowColor = "rgba(42, 16, 68, .22)";
          ctx.shadowBlur = 6;
          ctx.shadowOffsetY = 2;
          ctx.fill();
          ctx.shadowColor = "transparent";
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(texto, px + pw / 2, py + ph / 2 + 0.5);
          ctx.restore();
          chart.$marcas.push({ idx, x1: Math.min(px, cx - 16), x2: Math.max(px + pw, cx + 16), y1: py - 6, y2: base + 14 });
        });
      },
    };
    const marcaEnPunto = (chart, ev) => {
      const ms = chart.$marcas || [];
      if (!ev) return null;
      return ms.find((m) => ev.x >= m.x1 && ev.x <= m.x2 && ev.y >= m.y1 && ev.y <= m.y2) || null;
    };
    const marcaRepetidas = {
      id: "marcaRepetidas",
      afterDraw(chart) {
        const x = chart.scales.x, y = chart.scales.y;
        if (!x || !y) return;
        const { ctx, chartArea } = chart;
        ctx.save();
        sesionesGrafica.forEach((s, i) => {
          if (!s.solicitudes_repetidas) return;
          const cx = x.getPixelForValue(i);
          if (cx < chartArea.left || cx > chartArea.right) return;
          let cy = y.getPixelForValue(0);
          chart.data.datasets.forEach((ds, j) => {
            if (!chart.isDatasetVisible(j)) return;
            const el = chart.getDatasetMeta(j).data[i];
            if (el && typeof el.y === "number") cy = Math.min(cy, el.y);
          });
          cy = Math.max(chartArea.top + 4, cy - 8);
          ctx.beginPath();
          ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = "#c9a24a";
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = "#8a681b";
          ctx.stroke();
        });
        ctx.restore();
      }
    };
    /* Las barras crecen desde la base cada vez que se abre el cajón, sin modificar los datos. */
    const crecimientoSesiones = {
      id: "crecimientoSesiones",
      beforeDatasetsDraw(chart) {
        const p = chart.$crecimiento;
        if (p === undefined || p >= 1 || !chart.scales.y) return;
        const ctx = chart.ctx;
        const base = chart.scales.y.getPixelForValue(0);
        ctx.save();
        ctx.translate(0, base);
        ctx.scale(1, Math.max(0.001, p));
        ctx.translate(0, -base);
        chart.$creciendo = true;
      },
      afterDatasetsDraw(chart) {
        if (chart.$creciendo) {
          chart.ctx.restore();
          chart.$creciendo = false;
        }
      }
    };

    const chartSes = new Chart($("#chart-sesiones"), {
      type: "bar",
      data: { labels: sesionesGrafica.map(etiquetaSesion),
        datasets: [
          { label: "Procedentes", data: sesionesGrafica.map((s) => (esInstalacion(s) || esSinCifras(s)) ? 0 : s.personas_procedentes), backgroundColor: "#55007a", borderRadius: 3, maxBarThickness: 42 },
          { label: "Improcedentes", data: sesionesGrafica.map((s) => { const c = cifrasSesion(s); return c ? c.impr : 0; }), backgroundColor: "#b79ad1", borderRadius: 3, maxBarThickness: 42 },
        ] },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        layout: { padding: { bottom: 26, right: 12, top: 6 } },
        onHover: (ev, elems, chart) => {
          const canvas = ev.native && ev.native.target;
          if (!canvas || (wrap && wrap.classList.contains("arrastrando"))) return;
          canvas.style.cursor = (elems.length || marcaEnPunto(chart, ev)) ? "pointer" : "grab";
        },
        onClick: (ev, elems, chart) => {
          if (arrastro) return;
          const hitMarca = marcaEnPunto(chart, ev); if (hitMarca) { abrirFichaSesion(sesionesGrafica[hitMarca.idx]); return; }
          if (!elems.length) return;
          const s = sesionesGrafica[elems[0].index];
          if (s) abrirFichaSesion(s);
        },
        scales: {
          x: { stacked: true, ticks: { maxRotation: 35, minRotation: 25, color: (c) => (sesionesGrafica[c.index] && (esInstalacion(sesionesGrafica[c.index]) || esSinCifras(sesionesGrafica[c.index]))) ? "#55007a" : undefined,
              font: (c) => ({ size: 11, weight: (sesionesGrafica[c.index] && (esInstalacion(sesionesGrafica[c.index]) || esSinCifras(sesionesGrafica[c.index]))) ? "700" : "400" }) }, afterFit(escala) { escala.height += 38; } },
          y: { stacked: true, beginAtZero: true, title: { display: true, text: "Determinaciones" } }
        },
        plugins: {
          legend: {
            position: "bottom",
            onHover: (e) => { if (e.native && e.native.target) e.native.target.style.cursor = "pointer"; },
            onLeave: (e) => { if (e.native && e.native.target) e.native.target.style.cursor = ""; },
            labels: { usePointStyle: true, pointStyle: "rectRounded", padding: 16 },
          },
          tooltip: {
            callbacks: {
              title: (items) => {
                const s = sesionesGrafica[items[0].dataIndex];
                return esInstalacion(s) ? "Sesión de Instalación · " + fecha(s.fecha_iso) : s.nombre_sesion;
              },
              footer: (items) => {
                const s = sesionesGrafica[items[0].dataIndex];
                if (esInstalacion(s)) return "Sin determinaciones de fondo (clic para ver la ficha de instalación)";
                if (esSinCifras(s)) return "Sin cifras públicas de determinaciones · " + fecha(s.fecha_iso) + " (clic para ver la ficha)";
                const c = cifrasSesion(s);
                const base = "Total de determinaciones: " + (c ? c.total : "—") + " · " + fecha(s.fecha_iso) + " (clic para ver la ficha)";
                if (!s.solicitudes_repetidas) return base;
                const n = s.solicitudes_repetidas;
                return [base, n + (n === 1 ? " solicitud" : " solicitudes") + " tratadas en más de una sesión (Informe Anual 2026, nota 1)".replace(" tratadas", n === 1 ? " tratada" : " tratadas")];
              }
            }
          }
        }
      },
      plugins: [crecimientoSesiones, periodosAnuales, marcaInstalacion, marcaRepetidas],
    });
    window.__chartSesiones = chartSes;
    (() => {
      const nota = document.getElementById("chart-sesiones-filtro");
      if (!nota || document.getElementById("chart-sesiones-filtros")) return;
      const caja = document.createElement("div");
      caja.className = "chart-filtros-movil";
      caja.id = "chart-sesiones-filtros";
      caja.setAttribute("role", "group");
      caja.setAttribute("aria-label", "Filtrar series de la gráfica");
      const series = [
        { i: 0, nombre: "Procedentes", color: "#55007a" },
        { i: 1, nombre: "Improcedentes", color: "#b79ad1" },
      ];
      const botones = series.map((serie) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chart-filtro-pill";
        b.dataset.serie = String(serie.i);
        b.innerHTML = '<span class="chart-filtro-sw" style="--c:' + serie.color + '" aria-hidden="true"></span>' + serie.nombre;
        b.addEventListener("click", () => {
          if (chartSes.isDatasetVisible(serie.i)) chartSes.hide(serie.i);
          else chartSes.show(serie.i);
          sincronizar();
        });
        caja.appendChild(b);
        return b;
      });
      function sincronizar() {
        botones.forEach((b, i) => {
          const visible = chartSes.isDatasetVisible(i);
          b.setAttribute("aria-pressed", visible ? "true" : "false");
          b.classList.toggle("apagada", !visible);
        });
      }
      nota.parentNode.insertBefore(caja, nota);
      sincronizar();
      const mq = window.matchMedia("(max-width: 760px)");
      const ajustarLeyenda = () => {
        const movil = mq.matches;
        if (chartSes.options.plugins.legend.display === !movil) return;
        chartSes.options.plugins.legend.display = !movil;
        chartSes.update("none");
        sincronizar();
      };
      ajustarLeyenda();
      if (mq.addEventListener) mq.addEventListener("change", ajustarLeyenda);
      else if (mq.addListener) mq.addListener(ajustarLeyenda);
      chartSes.canvas.addEventListener("click", () => setTimeout(sincronizar, 0));
    })();

    if (wrap) {
      let presionado = false, inicioX = 0, scrollInicio = 0;
      const track = $("#chart-sesiones-track");
      const btnIzq = $("#chart-sesiones-izq"), btnDer = $("#chart-sesiones-der");
      const btnZOut = $("#chart-sesiones-zoom-out"), btnZIn = $("#chart-sesiones-zoom-in"), btnZVal = $("#chart-sesiones-zoom-val");
      const slider = $("#chart-sesiones-slider"), sliderRow = $("#chart-sesiones-slider-row");
      const BASE_W = 1160, MIN_Z = 0.75, MAX_Z = 2.5, STEP_Z = 0.25;
      let zoom = 1;

      const syncFlechas = () => {
        const maxScroll = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
        if (btnIzq) btnIzq.disabled = wrap.scrollLeft <= 2;
        if (btnDer) btnDer.disabled = wrap.scrollLeft >= maxScroll - 2;
        if (sliderRow) sliderRow.hidden = maxScroll <= 4;
        if (slider && maxScroll > 4) {
          slider.value = String(Math.round((wrap.scrollLeft / maxScroll) * 1000));
        }
      };

      const aplicarZoom = (nuevoZoom) => {
        const z = Math.max(MIN_Z, Math.min(MAX_Z, Math.round(nuevoZoom * 100) / 100));
        if (!track) return;
        const maxAntes = Math.max(1, wrap.scrollWidth - wrap.clientWidth);
        const centroRatio = wrap.clientWidth > 0 ? (wrap.scrollLeft + wrap.clientWidth / 2) / Math.max(1, wrap.scrollWidth) : 0;
        zoom = z;
        const ancho = Math.max(Math.round(BASE_W * zoom), wrap.clientWidth || 0);
        track.style.width = ancho + "px";
        track.style.minWidth = Math.round(BASE_W * zoom) + "px";
        if (btnZVal) btnZVal.textContent = Math.round(zoom * 100) + " %";
        if (btnZOut) btnZOut.disabled = zoom <= MIN_Z + 0.001;
        if (btnZIn) btnZIn.disabled = zoom >= MAX_Z - 0.001;
        chartSes.resize();
        requestAnimationFrame(() => {
          if (maxAntes > 1 || wrap.scrollWidth > wrap.clientWidth) {
            wrap.scrollLeft = Math.max(0, Math.round(centroRatio * wrap.scrollWidth - wrap.clientWidth / 2));
          }
          syncFlechas();
        });
      };

      wrap.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch") return;
        presionado = true; arrastro = false;
        inicioX = e.clientX; scrollInicio = wrap.scrollLeft;
        wrap.classList.add("arrastrando");
      });
      window.addEventListener("pointermove", (e) => {
        if (!presionado) return;
        const dx = e.clientX - inicioX;
        if (Math.abs(dx) > 5) arrastro = true;
        wrap.scrollLeft = scrollInicio - dx;
      }, { passive: true });
      window.addEventListener("pointerup", () => {
        if (!presionado) return;
        presionado = false;
        wrap.classList.remove("arrastrando");
        setTimeout(() => { arrastro = false; }, 60);
      });

      // Soporte de zoom con pellizco (dos dedos) en dispositivos táctiles
      let pinchDist0 = 0, pinchZoom0 = 1;
      wrap.addEventListener("touchstart", (e) => {
        if (e.touches && e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          pinchDist0 = Math.hypot(dx, dy);
          pinchZoom0 = zoom;
        }
      }, { passive: true });
      wrap.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches.length === 2 && pinchDist0 > 10) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - pinchDist0) > 12) {
            e.preventDefault();
            aplicarZoom(pinchZoom0 * (dist / pinchDist0));
          }
        }
      }, { passive: false });
      wrap.addEventListener("touchend", () => { pinchDist0 = 0; }, { passive: true });

      wrap.addEventListener("scroll", syncFlechas, { passive: true });
      window.addEventListener("resize", () => { chartSes.resize(); syncFlechas(); }, { passive: true });
      if (btnIzq) btnIzq.addEventListener("click", () => wrap.scrollBy({ left: -340, behavior: "smooth" }));
      if (btnDer) btnDer.addEventListener("click", () => wrap.scrollBy({ left: 340, behavior: "smooth" }));
      if (btnZOut) btnZOut.addEventListener("click", () => aplicarZoom(zoom - STEP_Z));
      if (btnZIn) btnZIn.addEventListener("click", () => aplicarZoom(zoom + STEP_Z));
      if (btnZVal) btnZVal.addEventListener("click", () => aplicarZoom(1));
      if (slider) {
        slider.addEventListener("input", () => {
          const maxScroll = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
          wrap.scrollLeft = Math.round((Number(slider.value) / 1000) * maxScroll);
          syncFlechas();
        });
      }
      const detPadre = wrap.closest("details");
      if (detPadre) {
        detPadre.addEventListener("toggle", () => {
          if (detPadre.open) requestAnimationFrame(() => aplicarZoom(zoom));
        });
      }
      requestAnimationFrame(() => aplicarZoom(1));
    }
  }
}

/* ======================= 2. CALIFICACIONES ======================= */
const F = { cve: "", cat: "", narc: "", sexo: "", ind: "", q: "", ids: null, sup: "", vul: "" };
const valSup = (r) => (r.supuesto_amnistia || "").trim() || "Sin dato";
const valVul = (r) => (r.situacion_vulnerabilidad || "").trim() || "Sin dato";
const grupoInd = (r) => { const k = (r.adscripcion_indigena || "").trim(); return !k ? "Sin dato" : (/^no aplica$/i.test(k) ? "No aplica" : k); };
/* omitir: dimensión que no se aplica (para que una gráfica muestre todas sus opciones y permita cambiar de filtro) */
function calFiltradas(omitir) {
  const q = norm(F.q), om = [].concat(omitir || []);
  const om_ = (k) => om.includes(k);
  return DB.cal.filter((r) =>
    (om_("cve") || !F.cve || r.cve_ent === F.cve) && (om_("ids") || !F.ids || F.ids.includes(r.id_caso)) &&
    (om_("cat") || !F.cat || r.categoria_calificacion === F.cat) && (om_("narc") || !F.narc || r.narcotico_categoria === F.narc) &&
    (om_("sexo") || !F.sexo || r.sexo === F.sexo) && (om_("ind") || !F.ind || grupoInd(r) === F.ind) &&
    (om_("supvul") || !F.sup || valSup(r) === F.sup) && (om_("supvul") || !F.vul || valVul(r) === F.vul) &&
    (!q || norm([r.id_caso, r.centro_penitenciario, r.narcotico_original, r.supuesto_amnistia, r.situacion_vulnerabilidad, r.entidad_federativa, r.entidad_original, r.adscripcion_indigena, r.situacion_juridica_previa, r.motivo_sin_materia, r.peso_original].join(" ")).includes(q)));
}


/* Escudos estatales: resuelve assets/escudos/{cve}.webp desde la clave INEGI o el nombre de la entidad. */
const ESCUDO_ALIAS = {
  "mexico": "15", "estado de mexico": "15", "edomex": "15", "edo. de mexico": "15", "edo de mexico": "15",
  "coahuila": "05", "coahuila de zaragoza": "05",
  "michoacan": "16", "michoacan de ocampo": "16",
  "veracruz": "30", "veracruz de ignacio de la llave": "30", "veracruz llave": "30",
  "ciudad de mexico": "09", "cdmx": "09", "distrito federal": "09", "df": "09",
  "queretaro": "22", "queretaro de arteaga": "22",
  "aguascalientes": "01", "baja california": "02", "baja california sur": "03", "campeche": "04", "colima": "06",
  "chiapas": "07", "chihuahua": "08", "durango": "10", "guanajuato": "11", "guerrero": "12", "hidalgo": "13",
  "jalisco": "14", "morelos": "17", "nayarit": "18", "nuevo leon": "19", "oaxaca": "20", "puebla": "21",
  "quintana roo": "23", "san luis potosi": "24", "sinaloa": "25", "sonora": "26", "tabasco": "27",
  "tamaulipas": "28", "tlaxcala": "29", "yucatan": "31", "zacatecas": "32"
};
function cveEscudoEntidad(ref) {
  if (ref === null || ref === undefined || ref === "") return "";
  if (typeof ref === "object") {
    const porCve = cveEscudoEntidad(ref.cve_ent);
    if (porCve) return porCve;
    return cveEscudoEntidad(ref.entidad_federativa || ref.entidad_original || ref.entidad || "");
  }
  const bruto = String(ref).trim();
  if (/^\d{1,2}$/.test(bruto)) {
    const cve = bruto.padStart(2, "0");
    return (+cve >= 1 && +cve <= 32) ? cve : "";
  }
  const n = norm(bruto).replace(/[.]/g, "").replace(/\s+/g, " ").trim();
  if (ESCUDO_ALIAS[n]) return ESCUDO_ALIAS[n];
  const partes = n.split(/\s*(?:\/|,|;|\|| y )\s*/).filter(Boolean);
  if (partes.length > 1) {
    for (const parte of partes) { const c = cveEscudoEntidad(parte); if (c) return c; }
  }
  const hit = (DB.sil || []).find((e) => norm(e.entidad_federativa).replace(/\s+/g, " ").trim() === n);
  return hit ? hit.cve_ent : "";
}
function escudoEntidadSrc(ref) {
  const cve = cveEscudoEntidad(ref);
  if (!cve) return "";
  const local = (DB.sil || []).find((e) => e.cve_ent === cve);
  return ((local && local.escudo_local) || ("assets/escudos/" + cve + ".webp")) + "?v=" + DATA_VER;
}
function htmlEscudoMiniCal(ref) {
  const src = escudoEntidadSrc(ref);
  if (!src) return '<span class="sil-escudo-mini cal-escudo-vacio" aria-hidden="true"></span>';
  return '<img loading="lazy" class="sil-escudo-mini" src="' + esc(src) + '" alt="" width="22" height="24" decoding="async">';
}
function nombreOficialEntidad(cve) {
  return titulo(nombreEnt(cve));
}

function conteosSentidoCal(rs) {
  const c = (k) => rs.filter((r) => r.categoria_calificacion === k).length;
  return { total: rs.length, legal: c("calificada_de_legal"), nolegal: c("no_calificada_de_legal"), sin: c("sin_materia"),
    h: rs.filter((r) => r.sexo === "Hombre").length, m: rs.filter((r) => r.sexo === "Mujer").length };
}
function renderListaCal(d) {
  const base = calFiltradas("cve");
  const grupos = new Map();
  base.forEach((r) => {
    const clave = r.cve_ent || ("fuera:" + (r.entidad_original || r.entidad_federativa || "—"));
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave).push(r);
  });
  const filas = [...grupos.entries()].map(([clave, rs]) => {
    const fuera = clave.startsWith("fuera:");
    const nom = fuera ? titulo(clave.slice(6)) : nombreOficialEntidad(clave);
    return { clave, fuera, nom, rs, n: conteosSentidoCal(rs) };
  }).sort((a, b) => a.nom.localeCompare(b.nom, "es"));
  const hayFiltro = Boolean(F.cat || F.narc || F.sexo || F.ind || F.q || F.ids || F.sup || F.vul);
  const personas = base.length;
  const cabecera =
    '<div class="sil-ed-filters cal-ed-head">' +
      '<div class="sil-ed-filter-top">' +
        '<span class="sil-ed-kicker">Consulta de registros</span>' +
        '<span class="count-pill">' + filas.length + (filas.length === 1 ? " entidad" : " entidades") + " · " + personas + (personas === 1 ? " persona" : " personas") + '</span>' +
      '</div>' +
      '<p class="small muted cal-ed-lead">' + (hayFiltro
        ? "Entidades con registros en la vista filtrada. Pulsa una para abrir su ficha y filtrar la tabla."
        : "Pulsa una entidad en el mapa o en este índice para abrir su ficha de Calificaciones y filtrar la tabla.") + '</p>' +
    '</div>';
  if (!filas.length) {
    d.innerHTML = cabecera + '<div class="sil-ed-body"><div class="sil-ed-empty"><p class="muted">No hay entidades con registros para los filtros actuales.</p></div></div>';
    return;
  }
  d.innerHTML = cabecera +
    '<div class="sil-ed-body"><ul class="sil-ed-list cal-ed-list">' + filas.map((f) => {
      const pills =
        (f.n.legal ? '<span class="tag calificada_de_legal" title="Calificadas de legal">' + f.n.legal + '</span>' : "") +
        (f.n.nolegal ? '<span class="tag no_calificada_de_legal" title="No calificadas de legal">' + f.n.nolegal + '</span>' : "") +
        (f.n.sin ? '<span class="tag sin_materia" title="Sin materia">' + f.n.sin + '</span>' : "");
      const escudo = f.fuera ? '<span class="sil-escudo-mini cal-escudo-vacio" aria-hidden="true"></span>' : htmlEscudoMiniCal(f.clave);
      return '<li><button type="button" class="sil-ed-row cal-ed-row" ' + (f.fuera ? 'data-fuera="1"' : 'data-cve="' + esc(f.clave) + '"') + ' aria-label="' + esc(f.nom + ": " + f.n.total + (f.n.total === 1 ? " persona" : " personas")) + '">' +
        escudo +
        '<span class="sil-ed-row-name">' + esc(f.nom) + (f.fuera ? ' <span class="cal-ed-fuera">fuera de catálogo</span>' : "") + '</span>' +
        '<span class="sil-ed-row-meta cal-ed-row-meta">' + pills + '<span class="cal-ed-total">' + f.n.total + '</span></span>' +
      '</button></li>';
    }).join("") + '</ul></div>';
  $$(".cal-ed-row", d).forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.fuera) {
      const btn = $("#cal-guatemala");
      if (btn && !F.ids) btn.click();
      return;
    }
    seleccionarEstadoCal(b.dataset.cve);
  }));
}
function fichaMetricasCal(n) {
  return '<div class="cal-ed-metricas" role="list">' +
    '<div class="cal-ed-metrica total" role="listitem"><span class="n">' + n.total + '</span><span class="t">Total en la muestra</span></div>' +
    '<div class="cal-ed-metrica calificada_de_legal" role="listitem"><span class="n">' + n.legal + '</span><span class="t">Calificadas de legal</span></div>' +
    '<div class="cal-ed-metrica no_calificada_de_legal" role="listitem"><span class="n">' + n.nolegal + '</span><span class="t">No calificadas de legal</span></div>' +
    '<div class="cal-ed-metrica sin_materia" role="listitem"><span class="n">' + n.sin + '</span><span class="t">Sin materia</span></div>' +
  '</div>';
}
function renderFichaFueraCal(d) {
  const rs = calFiltradas();
  const n = conteosSentidoCal(rs);
  const nom = titulo((rs[0] && (rs[0].entidad_original || rs[0].entidad_federativa)) || "Guatemala");
  d.innerHTML =
    '<div class="sil-ed-body cal-ed-body"><div class="sil-dossier">' +
      '<div class="sil-dossier-nav"><button type="button" class="sil-back-btn" data-volver-fuera>← Volver al listado</button></div>' +
      '<header class="sil-dossier-head">' +
        '<div class="sil-escudo-box cal-escudo-fuera" aria-hidden="true"></div>' +
        '<div class="sil-dossier-title-wrap">' +
          '<p class="sil-ed-kicker">Registro fuera de catálogo</p>' +
          '<h4>' + esc(nom) + '</h4>' +
          '<div class="sil-dossier-badges"><span class="tag">Sin entidad federativa en el mapa</span></div>' +
        '</div>' +
      '</header>' +
      fichaMetricasCal(n) +
      '<div class="sil-dossier-block"><p class="sil-prose">Este registro (' + esc(rs.map((r) => r.id_caso).join(", ") || "CAL-119") + ') consigna “' + esc(nom) + '” como entidad en la fuente original, por lo que no se ubica en el mapa ni tiene escudo estatal. La tabla inferior muestra sólo este registro.</p></div>' +
    '</div></div>';
  $("[data-volver-fuera]", d).addEventListener("click", () => { const btn = $("#cal-guatemala"); if (btn && F.ids) btn.click(); });
}
function renderDialogoCal(cve) {
  const d = $("#dialogo-cal");
  if (!d) return;
  if (!cve) {
    if (F.ids) { renderFichaFueraCal(d); return; }
    renderListaCal(d);
    return;
  }
  const rs = calFiltradas("cve").filter((r) => r.cve_ent === cve);
  const n = conteosSentidoCal(rs);
  const nom = nombreOficialEntidad(cve);
  const src = escudoEntidadSrc(cve);
  const otros = [F.cat ? CAT[F.cat] : "", F.sexo, F.narc, F.ind, F.q ? "búsqueda" : ""].filter(Boolean);
  d.innerHTML =
    '<div class="sil-ed-body cal-ed-body"><div class="sil-dossier">' +
      '<div class="sil-dossier-nav"><button type="button" class="sil-back-btn" data-quitar>← Volver al listado</button></div>' +
      '<header class="sil-dossier-head">' +
        (src ? '<div class="sil-escudo-box"><img loading="lazy" class="sil-escudo" src="' + esc(src) + '" alt="Escudo oficial de ' + esc(nom) + '" width="54" height="60" decoding="async"></div>' : "") +
        '<div class="sil-dossier-title-wrap">' +
          '<p class="sil-ed-kicker">Calificaciones · entidad ' + esc(cve) + '</p>' +
          '<h4>' + esc(nom) + '</h4>' +
          '<div class="sil-dossier-badges">' +
            '<span class="tag calificada_de_legal">Calificadas de legal · ' + n.legal + '</span>' +
            '<span class="tag no_calificada_de_legal">No calificadas de legal · ' + n.nolegal + '</span>' +
            '<span class="tag sin_materia">Sin materia · ' + n.sin + '</span>' +
          '</div>' +
        '</div>' +
      '</header>' +
      fichaMetricasCal(n) +
      '<dl class="sil-dossier-meta">' +
        '<div><dt>Hombres</dt><dd>' + n.h + '</dd></div>' +
        '<div><dt>Mujeres</dt><dd>' + n.m + '</dd></div>' +
        '<div><dt>Corte de la muestra</dt><dd>17 de junio de 2022</dd></div>' +
      '</dl>' +
      '<div class="sil-dossier-block">' +
        (rs.length
          ? '<p class="sil-prose">La tabla inferior muestra sólo los registros de esta entidad' + (otros.length ? ", combinados con los demás filtros activos" : "") + '.</p>'
          : '<p class="sil-prose">Sin registros de esta entidad en la vista actual de la muestra (corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria).</p>') +
      '</div>' +
    '</div></div>';
  $("[data-quitar]", d).addEventListener("click", () => seleccionarEstadoCal(""));
}
function seleccionarEstadoCal(cve) {
  F.cve = cve; F.ids = null;
  $("#cal-entidad").value = cve;
  $("#cal-guatemala").classList.remove("active");
  renderDialogoCal(cve);
  renderTablaCal();
}
function renderTablaCal() {
  const rs = calFiltradas();
  $("#tabla-cal tbody").innerHTML = rs.map((r) => "<tr>" +
    "<td><strong>" + r.id_caso + '</strong></td><td><span class="tag ' + r.categoria_calificacion + '">' + CAT[r.categoria_calificacion] + "</span></td>" +
    "<td>" + esc(r.sexo) + "</td><td>" + (esc(r.poblacion_lgbt) || "—") + "</td><td>" + (esc(r.adscripcion_indigena) || "—") + "</td>" +
    "<td><span class=\"cal-ent-celda\">" + htmlEscudoMiniCal(r.cve_ent || r) + "<span>" + esc(titulo(r.entidad_federativa || r.entidad_original)) + "</span></span></td>" +
    '<td class="wide">' + (esc(r.centro_penitenciario) || "—") + "</td><td>" + (esc(r.motivo_sin_materia || r.situacion_juridica_previa) || "—") + "</td>" +
    "<td>" + (esc(r.estatus_proceso_penal) || "—") + "</td><td>" + (esc(r.sistema_penal) || "—") + '</td><td class="wide">' + (esc(r.supuesto_amnistia) || "—") + "</td>" +
    '<td class="wide">' + (esc(r.situacion_vulnerabilidad) || "—") + "</td><td>" + (esc(r.narcotico_original) || "—") + "</td><td>" + (esc(r.peso_original) || "—") + "</td>" +
    '<td class="num">' + (r.peso_total_gramos === null ? "—" : Number(r.peso_total_gramos).toLocaleString("es-MX", { maximumFractionDigits: 3 })) + "</td>" +
    '<td class="obs small">' + esc(r.observaciones_consistencia) + "</td></tr>").join("") || '<tr><td colspan="16" class="muted">No hay registros con estos filtros.</td></tr>';
  $("#cal-conteo").textContent = rs.length + " de " + DB.cal.length + " registros";
  const chips = [];
  if (F.cve) chips.push(["cve", "Entidad: " + titulo(nombreEnt(F.cve))]);
  if (F.ids) chips.push(["ids", "Registro fuera de catálogo: GUATEMALA (CAL-119)"]);
  if (F.cat) chips.push(["cat", "Calificación: " + CAT[F.cat]]);
  if (F.narc) chips.push(["narc", "Narcótico: " + F.narc]);
  if (F.sexo) chips.push(["sexo", "Sexo: " + F.sexo]);
  if (F.ind) chips.push(["ind", "Grupo indígena: " + F.ind]);
  if (F.sup) chips.push(["sup", "Supuesto: " + fmtSupuesto(F.sup)]);
  if (F.vul) chips.push(["vul", "Situación: " + fmtVul(F.vul)]);
  if (F.q) chips.push(["q", "Búsqueda: “" + F.q + "”"]);
  $("#cal-filtros-activos").innerHTML = (chips.length ? '<span class="small muted filtros-lbl">Filtros activos:</span>' : "") +
    chips.map(([k, c]) => '<button type="button" class="chip chip-filtro" data-quitar-filtro="' + k + '" title="Quitar este filtro" aria-label="Quitar filtro ' + esc(c) + '">' + esc(c) + ' <span aria-hidden="true">×</span></button>').join("") +
    (chips.length > 1 ? '<button type="button" class="chip chip-limpiar" data-quitar-filtro="todo">Limpiar filtros</button>' : "");
  actualizarKpisCal(rs);
  $("#cal-contexto").textContent = F.cve ? "· " + titulo(nombreEnt(F.cve)) : "";
  colorearMapa($("#mapa-cal"), colorCal, F.cve);
  renderDialogoCal(F.cve);
  actualizarGraficasCal();
}
let maxCal = 1;
function baseMapaCal() { return calFiltradas("cve").filter((r) => !F.ids || r.cve_ent); }
function conteoCalMapa(cve) {
  if (F.ids) return 0;
  return baseMapaCal().filter((r) => r.cve_ent === cve).length;
}
/* Personas calificadas de legal por entidad, con los mismos filtros que muestra el mapa */
function legalCalMapa(cve) {
  if (F.ids) return 0;
  return baseMapaCal().filter((r) => r.cve_ent === cve && r.categoria_calificacion === "calificada_de_legal").length;
}
function actualizarKpisCal(rs) {
  const box = $("#kpis-cal"); if (!box) return;
  const cnt = (k, v) => rs.filter((r) => r[k] === v).length;
  const filtrado = rs.length !== DB.cal.length;
  const items = [[rs.length, "Personas"], [cnt("categoria_calificacion", "calificada_de_legal"), "De legal"], [cnt("categoria_calificacion", "no_calificada_de_legal"), "No de legal"], [cnt("categoria_calificacion", "sin_materia"), "Sin materia"], [cnt("sexo", "Hombre"), "Hombres"], [cnt("sexo", "Mujer"), "Mujeres"]];
  box.innerHTML = items.map(([v, l]) => '<div class="' + claseKpi(l).trim() + '"><div class="v" data-meta="' + Number(v) + '">' + fmt(v) + '</div><div class="l">' + l + "</div>" + (filtrado && l === "Personas" ? '<div class="d">de ' + DB.cal.length + " con los filtros activos</div>" : "") + "</div>").join("");
  animarConteo(box, 650);
}
const COL_CAL_MAPA = {
  legal: COL_SIL.con_ley,
  otros: "#c8b18a",
  no_calificada_de_legal: "#8c6246",
  sin_materia: "#657b86",
  sin: "#eceaf0"
};
function colorCal(cve) {
  const n = conteoCalMapa(cve);
  if (!n) return COL_CAL_MAPA.sin;
  if (F.cat === "no_calificada_de_legal" || F.cat === "sin_materia") return COL_CAL_MAPA[F.cat];
  return legalCalMapa(cve) > 0 ? COL_CAL_MAPA.legal : COL_CAL_MAPA.otros;
}
function renderLeyendaCal() {
  const lg = $("#leyenda-cal");
  if (!lg) return;
  const entrada = (color, texto) => '<span><i class="sw" style="background:' + color + '"></i>' + texto + "</span>";
  let items;
  if (F.cat === "no_calificada_de_legal") {
    items = entrada(COL_CAL_MAPA.no_calificada_de_legal, "Con casos no calificados de legal");
  } else if (F.cat === "sin_materia") {
    items = entrada(COL_CAL_MAPA.sin_materia, "Con casos sin materia");
  } else {
    items = entrada(COL_CAL_MAPA.legal, "Con Calificación de legal");
    if (!F.cat) items += entrada(COL_CAL_MAPA.otros, "Con casos, ninguno de legal");
  }
  lg.innerHTML = items + entrada(COL_CAL_MAPA.sin, "Sin casos");
}

/* Categorías de Calificación: botones principales, tarjetas conceptuales y mapa */
function sincronizarCategoria() {
  document.querySelectorAll(".cal-cat-btn").forEach((b) => {
    const on = b.dataset.calcat === F.cat;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  /* Los tres sentidos de la Calificación se explican siempre en el bloque “¿Qué es la Calificación de Amnistía?”; el filtro sólo los destaca. */
  document.querySelectorAll(".cal-concepto").forEach((c) => {
    c.hidden = false;
    c.classList.toggle("destacado", !!F.cat && c.dataset.concepto === F.cat);
  });
  const conceptos = $("#cal-conceptos"); if (conceptos) conceptos.classList.remove("una");
  renderLeyendaCal();
}
let modalOrigen = null;
function abrirModal(id, origen) {
  const m = document.getElementById(id);
  if (!m) return;
  modalOrigen = origen || null;
  m.hidden = false;
  document.body.classList.add("modal-abierto");
  const c = m.querySelector("[data-cerrar]");
  if (c) c.focus();
}
function cerrarModal() {
  document.querySelectorAll(".modal-fondo:not([hidden])").forEach((m) => { m.hidden = true; });
  document.body.classList.remove("modal-abierto");
  if (modalOrigen) { modalOrigen.focus(); modalOrigen = null; }
}
function initModalesInfo() {
  document.querySelectorAll(".info-btn[data-modal]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); abrirModal(b.dataset.modal, b); }));
  document.querySelectorAll(".modal-fondo").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-cerrar]")) cerrarModal(); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarModal(); });
}
function initCalificaciones() {
  const C = DB.cal;
  DB.porEnt = Object.fromEntries(DB.calEnt.entidades.map((e) => [e.cve_ent, e]));
  maxCal = Math.max(...DB.calEnt.entidades.map((e) => e.calificaciones.total));
  const cnt = (k, v) => C.filter((r) => r[k] === v).length;
  $("#kpis-cal").innerHTML = [[C.length, "Personas"], [cnt("categoria_calificacion", "calificada_de_legal"), "De legal"], [cnt("categoria_calificacion", "no_calificada_de_legal"), "No de legal"], [cnt("categoria_calificacion", "sin_materia"), "Sin materia"], [cnt("sexo", "Hombre"), "Hombres"], [cnt("sexo", "Mujer"), "Mujeres"]]
    .map(([v, l]) => '<div class="' + claseKpi(l).trim() + '"><div class="v" data-meta="' + Number(v) + '">' + fmt(v) + '</div><div class="l">' + l + "</div></div>").join("");
  animarConteo($("#kpis-cal"), 900);
  const fuera = DB.calEnt.sin_entidad_federativa || [];
  $("#nota-guatemala").textContent = fuera.length ? "Nota: " + fuera.length + " registro (" + fuera.map((x) => x.id_caso).join(", ") + ") tiene “" + fuera[0].entidad_original + "” como entidad en la fuente original, por lo que no se ubica en el mapa; puede consultarse con el botón “Fuera de catálogo”." : "";

  dibujarMapa($("#mapa-cal"), DB.geo, {
    onClick: (cve) => seleccionarEstadoCal(F.cve === cve ? "" : cve),
    tooltip: (cve) => "<strong>" + esc(titulo(nombreEnt(cve))) + "</strong><br>" + conteoCalMapa(cve) + " personas" + (F.cat ? " · " + CAT[F.cat] : ""),
    etiqueta: (cve) => conteoCalMapa(cve) ? String(conteoCalMapa(cve)) : "",
  });
  renderLeyendaCal();

  const selE = $("#cal-entidad");
  DB.sil.forEach((e) => selE.insertAdjacentHTML("beforeend", '<option value="' + e.cve_ent + '">' + esc(titulo(e.entidad_federativa)) + "</option>"));
  const selN = $("#cal-narcotico");
  [...new Set(C.map((r) => r.narcotico_categoria))].sort((a, b) => a.localeCompare(b, "es")).forEach((n) => selN.insertAdjacentHTML("beforeend", "<option>" + esc(n) + "</option>"));
  const selI = $("#cal-indigena");
  [...new Set(C.map(grupoInd))].sort((a, b) => ((a === "No aplica") - (b === "No aplica")) || a.localeCompare(b, "es")).forEach((n) => selI.insertAdjacentHTML("beforeend", "<option>" + esc(n) + "</option>"));
  selI.addEventListener("change", () => { F.ind = selI.value; renderTablaCal(); if (F.cve) renderDialogoCal(F.cve); });

  /* Filtros cruzados: sexo, grupo indígena y narcótico (clic en gráficas, tablas, chips) */
  const refrescarTodo = () => { renderTablaCal(); if (F.cve) renderDialogoCal(F.cve); };
  const alternar = (campo, valor) => {
    F[campo] = F[campo] === valor ? "" : valor;
    const sel = { narc: "#cal-narcotico", sexo: "#cal-sexo", ind: "#cal-indigena", cat: "#cal-categoria" }[campo];
    if (sel) $(sel).value = F[campo];
    if (campo === "cat") sincronizarCategoria();
    refrescarTodo();
  };
  const limpiarTodo = () => {
    Object.assign(F, { cve: "", cat: "", narc: "", sexo: "", ind: "", q: "", ids: null, sup: "", vul: "" });
    ["#cal-categoria", "#cal-narcotico", "#cal-sexo", "#cal-indigena", "#cal-buscar", "#cal-entidad"].forEach((x) => { $(x).value = ""; });
    $("#cal-guatemala").classList.remove("active");
    sincronizarCategoria();
    renderDialogoCal(""); renderTablaCal();
  };
  $("#cal-filtros-activos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-quitar-filtro]"); if (!b) return;
    const k = b.dataset.quitarFiltro;
    if (k === "todo") { limpiarTodo(); return; }
    if (k === "cve") { seleccionarEstadoCal(""); return; }
    if (k === "ids") { F.ids = null; $("#cal-guatemala").classList.remove("active"); }
    else { F[k] = ""; const sel = { narc: "#cal-narcotico", sexo: "#cal-sexo", ind: "#cal-indigena", cat: "#cal-categoria", q: "#cal-buscar" }[k]; if (sel) $(sel).value = ""; }
    if (k === "cat") sincronizarCategoria();
    refrescarTodo();
  });
  const teclado = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.target.click(); } };
  const tsc = $("#tabla-sexo-cat");
  tsc.addEventListener("click", (e) => {
    const td = e.target.closest("[data-f]"); if (!td) return;
    if (td.dataset.f === "sexo") alternar("sexo", td.dataset.v);
    else if (td.dataset.f === "cat") alternar("cat", td.dataset.v);
  });
  tsc.addEventListener("keydown", teclado);
  const tsi = $("#tabla-sexo-indigena");
  tsi.addEventListener("click", (e) => {
    const td = e.target.closest("[data-f]"); if (!td) return;
    if (td.dataset.f === "sexo") alternar("sexo", td.dataset.v);
    else if (td.dataset.f === "ind") alternar("ind", td.dataset.v);
  });
  tsi.addEventListener("keydown", teclado);
  const tn = $("#tabla-narcoticos");
  tn.addEventListener("click", (e) => { const tr = e.target.closest("tr[data-narc]"); if (tr) alternar("narc", tr.dataset.narc); });
  tn.addEventListener("keydown", teclado);
  const tsv = $("#tabla-supuesto-vulnerabilidad");
  if (tsv) {
    tsv.addEventListener("click", (e) => {
      const tr = e.target.closest("tr[data-sup]"); if (!tr) return;
      const td = e.target.closest("[data-sv]");
      const modo = td ? td.dataset.sv : "par";
      if (modo === "sup") { const on = F.sup === tr.dataset.sup && !F.vul; F.sup = on ? "" : tr.dataset.sup; F.vul = ""; }
      else if (modo === "vul") { const on = F.vul === tr.dataset.vul && !F.sup; F.vul = on ? "" : tr.dataset.vul; F.sup = ""; }
      else {
        const on = F.sup === tr.dataset.sup && F.vul === tr.dataset.vul;
        F.sup = on ? "" : tr.dataset.sup; F.vul = on ? "" : tr.dataset.vul;
      }
      refrescarTodo();
    });
    tsv.addEventListener("keydown", teclado);
  }
  window.__calAlternar = alternar;

  selE.addEventListener("change", () => seleccionarEstadoCal(selE.value));
  $("#cal-categoria").addEventListener("change", (e) => { F.cat = e.target.value; sincronizarCategoria(); renderTablaCal(); if (F.cve) renderDialogoCal(F.cve); });
  document.querySelectorAll(".cal-cat-btn").forEach((b) => b.addEventListener("click", () => {
    const cat = b.dataset.calcat;
    if (!cat) {
      limpiarTodo(); return;
    } else {
      F.cat = F.cat === cat ? "" : cat;
      $("#cal-categoria").value = F.cat;
    }
    sincronizarCategoria(); renderTablaCal(); if (F.cve) renderDialogoCal(F.cve);
  }));
  initModalesInfo();
  selN.addEventListener("change", (e) => { F.narc = e.target.value; refrescarTodo(); });
  $("#cal-sexo").addEventListener("change", (e) => { F.sexo = e.target.value; refrescarTodo(); });
  $("#cal-buscar").addEventListener("input", (e) => { F.q = e.target.value; renderTablaCal(); });
  $("#cal-todos").addEventListener("click", limpiarTodo);
  $("#cal-guatemala").addEventListener("click", () => {
    const on = !F.ids;
    F.ids = on ? fuera.map((x) => x.id_caso) : null; F.cve = ""; $("#cal-entidad").value = "";
    $("#cal-guatemala").classList.toggle("active", on);
    renderDialogoCal(""); renderTablaCal();
  });
  $("#cal-descargar").addEventListener("click", () => {
    const cols = ["id_caso", "categoria_calificacion", "sexo", "poblacion_lgbt", "adscripcion_indigena", "cve_ent", "entidad_federativa", "centro_penitenciario", "motivo_sin_materia", "situacion_juridica_previa", "estatus_proceso_penal", "sistema_penal", "supuesto_amnistia", "situacion_vulnerabilidad", "narcotico_original", "narcotico_categoria", "peso_original", "peso_total_gramos", "observaciones_consistencia"];
    descargarCSV("calificaciones_vista_filtrada.csv", cols, calFiltradas());
  });
  sincronizarCategoria();
  renderDialogoCal(""); renderTablaCal();

  actualizarGraficasCal();
}


/* Gráficas y tablas compactas de Sexo y Narcóticos, reactivas al subconjunto filtrado y usables como filtros cruzados */
let chartSexo = null, chartNarc = null;
const CATS_G = ["calificada_de_legal", "no_calificada_de_legal", "sin_materia"];
const NARC_COLOR = { "Marihuana": "#2f9e6b", "Metanfetamina": "#7b2cbf", "Cocaína": "#d98c2b", "Diacetilmorfina": "#b5446e", "Combinado": "#3f6fb5", "Fentanilo": "#d1495b", "Amapola (semillas)": "#c2417f", "Opio": "#8a6a3b", "No aplica": "#a39bb0" };
const NARC_DEF = "#9d4edd";
/* Iconos SVG inline por tipo de narcótico (trazo simple, currentColor) */
const NARC_ICONO = {
  "Marihuana": '<path d="M12 21v-6"/><path d="M12 15c-4.5 0-7.5-2.6-8.5-6.5 3.6.2 6.6 1.6 8.5 4.3 1.9-2.7 4.9-4.1 8.5-4.3C19.5 12.4 16.5 15 12 15Z"/><path d="M12 13.5C9.6 11.4 8.6 8 9 4c1.6 1.4 2.6 3.2 3 5 .4-1.8 1.4-3.6 3-5 .4 4-.6 7.4-3 9.5Z"/>',
  "Metanfetamina": '<path d="M9.5 3h5"/><path d="M10.5 3v5.2L5.4 17.6A2.4 2.4 0 0 0 7.5 21h9a2.4 2.4 0 0 0 2.1-3.4L13.5 8.2V3"/><path d="M7.7 14.5h8.6"/>',
  "Cocaína": '<path d="M4 17.5c1.5-4.5 4.3-7 8-7s6.5 2.5 8 7Z"/><path d="M3 20.5h18"/><circle cx="9" cy="14.8" r=".7"/><circle cx="13" cy="13.6" r=".7"/><circle cx="15.5" cy="15.4" r=".7"/>',
  "Diacetilmorfina": '<path d="M12 3.2s5.6 6.1 5.6 10.2a5.6 5.6 0 0 1-11.2 0C6.4 9.3 12 3.2 12 3.2Z"/><path d="M9.6 13.8a2.6 2.6 0 0 0 2 3"/>',
  "Combinado": '<circle cx="9" cy="12" r="5.2"/><circle cx="15" cy="12" r="5.2"/>',
  "Fentanilo": '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.6 9.1l4.8 5.8"/>',
  "Amapola (semillas)": '<circle cx="12" cy="10" r="5.2"/><path d="M12 4.8v10.4M6.8 10h10.4"/><path d="M12 15.2V21"/><circle cx="9" cy="19.5" r=".6"/><circle cx="14.5" cy="20" r=".6"/>',
  "Opio": '<path d="M12 3s5.6 6.1 5.6 10.2a5.6 5.6 0 0 1-11.2 0C6.4 9.1 12 3 12 3Z"/><path d="M5 21h14"/>',
  "No aplica": '<circle cx="12" cy="12" r="8.5"/><path d="M6 18 18 6"/>',
};
function iconoNarc(k) {
  const c = NARC_COLOR[k] || NARC_DEF;
  return '<span class="narc-ico" style="color:' + c + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (NARC_ICONO[k] || '<circle cx="12" cy="12" r="6"/>') + "</svg></span>";
}
const imgIconos = {};
function imgIcono(k) {
  if (imgIconos[k]) return imgIconos[k];
  const c = NARC_COLOR[k] || NARC_DEF;
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (NARC_ICONO[k] || '<circle cx="12" cy="12" r="6"/>') + "</svg>");
  img.onload = () => { if (chartNarc) chartNarc.update("none"); };
  imgIconos[k] = img;
  return img;
}
const pluginIconosNarc = {
  id: "iconosNarc",
  afterDraw(chart) {
    const y = chart.scales.y; if (!y) return;
    const ctx = chart.ctx;
    (chart.data.labels || []).forEach((lab, i) => {
      const img = imgIcono(String(lab));
      if (!img.complete || !img.naturalWidth) return;
      const yc = y.getPixelForTick(i);
      ctx.drawImage(img, 2, yc - 9, 18, 18);
    });
  },
};
function aclarar(hex, f) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = (x) => Math.round(x + (255 - x) * f);
  return "rgb(" + m(r) + "," + m(g) + "," + m(b) + ")";
}
function etiquetaVistaCal(n) {
  const p = [];
  if (F.cat) p.push({ calificada_de_legal: "Calificadas de legal", no_calificada_de_legal: "No calificadas de legal", sin_materia: "Sin materia" }[F.cat]);
  if (F.cve) p.push(titulo(nombreEnt(F.cve)));
  if (F.ids) p.push("GUATEMALA (CAL-119)");
  if (F.sexo) p.push(F.sexo === "Hombre" ? "Hombres" : "Mujeres");
  if (F.ind) p.push("Grupo indígena: " + F.ind);
  if (F.narc) p.push("Narcótico: " + F.narc);
  if (F.sup) p.push("Supuesto: " + fmtSupuesto(F.sup));
  if (F.vul) p.push("Situación: " + fmtVul(F.vul));
  if (F.q) p.push("Búsqueda: “" + F.q + "”");
  return "Vista actual: " + (p.length ? p.join(" · ") : "Todos los registros") + " (" + n + (n === 1 ? " persona" : " personas") + ")";
}
const celdaF = (campo, valor, txt, cls) => '<td class="' + (cls || "") + ' celda-f' + ((campo === "sexo" ? F.sexo : campo === "cat" ? F.cat : F.ind) === valor ? " sel" : "") + '" data-f="' + campo + '" data-v="' + esc(valor) + '" tabindex="0" role="button" title="Filtrar por ' + esc(txt) + '">' + txt + "</td>";
/* Etiquetas legibles (el filtro usa siempre el texto original de la fuente) */
function fmtSupuesto(s) {
  const t = (s || "").trim();
  if (/FRACCI[ÓO]N\s+III/i.test(t)) return "Art. 1, fracción III · Delitos contra la salud";
  if (/FRACCI[ÓO]N\s+V\b/i.test(t)) return "Art. 1, fracción V · Robo simple";
  if (/FRACCI[ÓO]N\s+IV/i.test(t) && /TRANSPORTE/i.test(t)) return "Art. 1, fracción IV · Cualquier delito (contra la salud en la modalidad de transporte) · Personas indígenas";
  if (/FRACCI[ÓO]N\s+IV/i.test(t) && /TR[ÁA]FICO DE PERSONAS/i.test(t)) return "Art. 1, fracción IV · Cualquier delito (tráfico de personas) · Personas indígenas";
  return t;
}
function fmtVul(s) {
  let t = (s || "").trim().replace(/[;.\s]+$/, "");
  if (!t) return "Sin dato";
  if (/^no aplica$/i.test(t)) return "No aplica";
  t = t.toLocaleLowerCase("es-MX");
  return t.charAt(0).toLocaleUpperCase("es-MX") + t.slice(1);
}
function actualizarTablaSupVul() {
  const t = $("#tabla-supuesto-vulnerabilidad"); if (!t) return;
  /* Se omiten los filtros de supuesto y situación para mostrar todas las combinaciones de la vista y poder cambiar de filtro */
  const rs = calFiltradas("supvul");
  const g = {};
  rs.forEach((r) => {
    const s = valSup(r), v = valVul(r), k = s + "\u0000" + v;
    if (!g[k]) g[k] = { s, v, h: 0, m: 0, t: 0 };
    if (r.sexo === "Hombre") g[k].h++; else if (r.sexo === "Mujer") g[k].m++;
    g[k].t++;
  });
  const ord = Object.values(g).sort((a, b) => b.t - a.t || a.s.localeCompare(b.s, "es") || a.v.localeCompare(b.v, "es"));
  const propio = !!(F.sup || F.vul);
  t.querySelector("tbody").innerHTML = ord.map((x) => {
    const selPar = F.sup === x.s && F.vul === x.v;
    return '<tr class="fila-f' + (selPar ? " sel" : "") + '" data-sup="' + esc(x.s) + '" data-vul="' + esc(x.v) + '" tabindex="0" role="button" aria-pressed="' + selPar + '" title="Filtrar por este supuesto y esta situación">' +
      '<td class="wide celda-sv' + (F.sup === x.s && !F.vul ? " sel" : "") + '" data-sv="sup" title="Texto original: ' + esc(x.s) + ' · Filtrar sólo por este supuesto">' + esc(fmtSupuesto(x.s)) + "</td>" +
      '<td class="wide celda-sv' + (F.vul === x.v && !F.sup ? " sel" : "") + '" data-sv="vul" title="Texto original: ' + esc(x.v) + ' · Filtrar sólo por esta situación">' + esc(fmtVul(x.v)) + "</td>" +
      '<td class="num">' + x.h + '</td><td class="num">' + x.m + '</td><td class="num">' + x.t + "</td></tr>";
  }).join("") || '<tr><td colspan="5" class="muted">Sin registros con estos filtros.</td></tr>';
  const full = calFiltradas();
  const hF = full.filter((r) => r.sexo === "Hombre").length, mF = full.filter((r) => r.sexo === "Mujer").length;
  t.querySelector("tfoot").innerHTML = "<tr><td colspan=\"2\">Total general" + (propio ? ' <span class="small muted">(subconjunto filtrado)</span>' : "") + '</td><td class="num">' + hF + '</td><td class="num">' + mF + '</td><td class="num">' + full.length + "</td></tr>";
  const c = $("#supvul-conteo");
  if (c) c.textContent = propio ? full.length + " de " + rs.length + " registros de la vista" : rs.length + (rs.length === 1 ? " registro" : " registros");
}
function actualizarGraficasCal() {
  actualizarTablaSupVul();
  const rs = calFiltradas();
  const va = $("#cal-vista-actual"); if (va) va.textContent = etiquetaVistaCal(rs.length);
  /* Sexo por categoría: se omite el filtro de sexo para poder alternar entre hombres y mujeres */
  const rsS = calFiltradas("sexo");
  const sexo = CATS_G.map((c) => { const x = rsS.filter((r) => r.categoria_calificacion === c); const h = x.filter((r) => r.sexo === "Hombre").length, m = x.filter((r) => r.sexo === "Mujer").length; return { c, h, m, t: x.length }; });
  const tb = $("#tabla-sexo-cat");
  if (tb) {
    tb.querySelector("tbody").innerHTML = sexo.map((s) => "<tr>" + celdaF("cat", s.c, '<span class="tag ' + s.c + '">' + CAT[s.c] + "</span>") + celdaF("sexo", "Hombre", String(s.h), "num") + celdaF("sexo", "Mujer", String(s.m), "num") + '<td class="num">' + s.t + "</td></tr>").join("");
    tb.querySelector("tfoot").innerHTML = "<tr><td>Total</td>" + celdaF("sexo", "Hombre", String(sexo.reduce((a, s) => a + s.h, 0)), "num") + celdaF("sexo", "Mujer", String(sexo.reduce((a, s) => a + s.m, 0)), "num") + '<td class="num">' + rsS.length + "</td></tr>";
  }
  /* Narcóticos: se omite el filtro de narcótico para mostrar todas las opciones */
  const rsN = calFiltradas("narc");
  const nc = {};
  const pesoNum = (r) => (typeof r.peso_total_gramos === "number" && isFinite(r.peso_total_gramos)) ? r.peso_total_gramos
    : (r.peso_total_gramos !== null && r.peso_total_gramos !== "" && r.peso_total_gramos !== undefined && isFinite(Number(r.peso_total_gramos)) ? Number(r.peso_total_gramos) : null);
  rsN.forEach((r) => {
    const k = r.narcotico_categoria || "Sin dato";
    if (!nc[k]) nc[k] = { n: 0, h: 0, m: 0, g: 0, con: 0, ents: {} };
    nc[k].n++;
    if (r.sexo === "Hombre") nc[k].h++; else if (r.sexo === "Mujer") nc[k].m++;
    const ent = r.entidad_federativa ? titulo(r.entidad_federativa) : "Sin entidad";
    if (!nc[k].ents[ent]) nc[k].ents[ent] = { n: 0, h: 0, m: 0 };
    nc[k].ents[ent].n++;
    if (r.sexo === "Hombre") nc[k].ents[ent].h++; else if (r.sexo === "Mujer") nc[k].ents[ent].m++;
    const p = pesoNum(r); if (p !== null) { nc[k].g += p; nc[k].con++; }
  });
  window.__narcDetalle = nc;
  const ord = Object.entries(nc).sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0], "es"));
  const fG = (x) => x.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fKg = (g, con) => !con ? "—" : (g >= 1000 ? fG(g / 1000) + " kg" : fG(g) + " g");
  const tn = $("#tabla-narcoticos");
  if (tn) {
    tn.querySelector("tbody").innerHTML = ord.map(([k, v]) => '<tr class="fila-f' + (F.narc === k ? " sel" : "") + '" data-narc="' + esc(k) + '" tabindex="0" role="button" title="Filtrar por ' + esc(k) + '"><td><span class="narc-nombre"><i class="narc-punto" style="background:' + (NARC_COLOR[k] || NARC_DEF) + '"></i>' + iconoNarc(k) + esc(k) + "</span></td><td class=\"num\">" + v.n + "</td><td class=\"num\">" + (v.con ? fG(v.g) : "—") + "</td><td class=\"num\">" + fKg(v.g, v.con) + "</td><td class=\"num\">" + (rsN.length ? (100 * v.n / rsN.length).toFixed(1) : "0.0") + "%</td></tr>").join("") || '<tr><td colspan="5" class="muted">Sin registros con estos filtros.</td></tr>';
    const totG = Object.values(nc).reduce((a, v) => a + v.g, 0), totCon = Object.values(nc).reduce((a, v) => a + v.con, 0);
    tn.querySelector("tfoot").innerHTML = "<tr><td>Total" + (F.narc ? ' <span class="small muted">(todos los narcóticos de la vista)</span>' : "") + "</td><td class=\"num\">" + rsN.length + (rsN.length && totCon < rsN.length ? " <span class=\"small muted\">(" + totCon + " con peso cuantificado)</span>" : "") + "</td><td class=\"num\">" + (totCon ? fG(totG) : "—") + "</td><td class=\"num\">" + fKg(totG, totCon) + "</td><td class=\"num\">" + (rsN.length ? "100.0%" : "—") + "</td></tr>";
  }
  /* Sexo por adscripción o grupo indígena: se omite el filtro de grupo indígena */
  const rsG = calFiltradas("ind");
  const gi = {};
  rsG.forEach((r) => {
    const k = grupoInd(r);
    if (!gi[k]) gi[k] = { h: 0, m: 0, t: 0 };
    if (r.sexo === "Hombre") gi[k].h++; else if (r.sexo === "Mujer") gi[k].m++;
    gi[k].t++;
  });
  const fin = (k) => k === "No aplica" || k === "Sin dato";
  const ordG = Object.entries(gi).sort((a, b) => (fin(a[0]) - fin(b[0])) || (b[1].t - a[1].t) || a[0].localeCompare(b[0], "es"));
  const ti = $("#tabla-sexo-indigena");
  if (ti) {
    ti.querySelector("tbody").innerHTML = ordG.map(([k, v]) => '<tr class="' + (F.ind === k ? "sel" : "") + '">' + celdaF("ind", k, esc(k)) + celdaF("sexo", "Hombre", String(v.h), "num") + celdaF("sexo", "Mujer", String(v.m), "num") + '<td class="num">' + v.t + "</td></tr>").join("") || '<tr><td colspan="4" class="muted">Sin registros con estos filtros.</td></tr>';
    ti.querySelector("tfoot").innerHTML = "<tr><td>Total</td>" + celdaF("sexo", "Hombre", String(rsG.filter((r) => r.sexo === "Hombre").length), "num") + celdaF("sexo", "Mujer", String(rsG.filter((r) => r.sexo === "Mujer").length), "num") + '<td class="num">' + rsG.length + "</td></tr>";
  }
  if (!window.Chart) return;
  const colSexo = (sx, base) => sexo.map((s) => {
    if (F.sexo && F.sexo !== sx) return aclarar(base, .62);
    if (F.cat && F.cat !== s.c) return aclarar(base, .45);
    return base;
  });
  const bordeSexo = (sx) => sexo.map((s) => (F.sexo === sx && (!F.cat || F.cat === s.c)) ? "#2a0d3d" : "transparent");
  const colNarc = ord.map(([k]) => (!F.narc || F.narc === k) ? (NARC_COLOR[k] || NARC_DEF) : aclarar(NARC_COLOR[k] || NARC_DEF, .62));
  const bordeNarc = ord.map(([k]) => F.narc === k ? "#2a0d3d" : "transparent");
  const clicSexo = (evt, els, chart) => {
    if (!els.length) return;
    const sx = chart.data.datasets[els[0].datasetIndex].label === "Hombres" ? "Hombre" : "Mujer";
    window.__calAlternar("sexo", sx);
  };
  const clicNarc = (evt, els, chart) => {
    if (!els.length) return;
    window.__calAlternar("narc", String(chart.data.labels[els[0].index]));
  };
  const hover = (evt, els) => { evt.native.target.style.cursor = els.length ? "pointer" : "default"; };
  if (!chartSexo) {
    chartSexo = new Chart($("#chart-sexo"), { type: "bar",
      data: { labels: CATS_G.map((c) => CAT[c]), datasets: [
        { label: "Hombres", data: sexo.map((s) => s.h), backgroundColor: colSexo("Hombre", "#55007a"), borderColor: bordeSexo("Hombre"), borderWidth: 2 },
        { label: "Mujeres", data: sexo.map((s) => s.m), backgroundColor: colSexo("Mujer", "#c8a2e0"), borderColor: bordeSexo("Mujer"), borderWidth: 2 }] },
      options: { responsive: true, maintainAspectRatio: false, onClick: clicSexo, onHover: hover, plugins: { legend: { position: "bottom", onClick: (e, item) => window.__calAlternar("sexo", item.text === "Hombres" ? "Hombre" : "Mujer") }, tooltip: { callbacks: { footer: () => "Clic para filtrar por este sexo" } } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } } });
    chartNarc = new Chart($("#chart-narcotico"), { type: "bar",
      data: { labels: ord.map((x) => x[0]), datasets: [{ label: "Personas", data: ord.map((x) => x[1].n), backgroundColor: colNarc, borderColor: bordeNarc, borderWidth: 2, borderRadius: 4 }] },
      plugins: [pluginIconosNarc],
      options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, onClick: clicNarc, onHover: hover, layout: { padding: { left: 22 } }, plugins: { legend: { display: false }, tooltip: { callbacks: {
        label: (ctx) => {
          const d = (window.__narcDetalle || {})[ctx.label];
          if (!d) return "Personas: " + ctx.parsed.x;
          return [
            "Total: " + d.n + (d.n === 1 ? " persona" : " personas"),
            "Hombres: " + d.h + " · Mujeres: " + d.m,
            ...(d.con ? ["Peso cuantificado: " + (d.g >= 1000 ? (d.g / 1000).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " kg" : d.g.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " g")] : [])
          ];
        },
        afterBody: (items) => {
          const lab = items && items[0] ? items[0].label : "";
          const d = (window.__narcDetalle || {})[lab];
          if (!d) return [];
          const ents = Object.entries(d.ents).sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0], "es"));
          if (!ents.length) return [];
          const lim = 10;
          const lines = ["", "Por entidad federativa:"];
          ents.slice(0, lim).forEach(([e, v]) => {
            lines.push("• " + e + ": " + v.n + " (" + v.h + " H · " + v.m + " M)");
          });
          if (ents.length > lim) lines.push("… y " + (ents.length - lim) + " entidades más (clic para filtrar)");
          return lines;
        },
        footer: () => "Clic para filtrar por este narcótico"
      } } }, scales: { x: { beginAtZero: true, ticks: { precision: 0 } } } } });
  } else {
    chartSexo.data.datasets[0].data = sexo.map((s) => s.h);
    chartSexo.data.datasets[1].data = sexo.map((s) => s.m);
    chartSexo.data.datasets[0].backgroundColor = colSexo("Hombre", "#55007a");
    chartSexo.data.datasets[1].backgroundColor = colSexo("Mujer", "#c8a2e0");
    chartSexo.data.datasets[0].borderColor = bordeSexo("Hombre");
    chartSexo.data.datasets[1].borderColor = bordeSexo("Mujer");
    chartSexo.update();
    chartNarc.data.labels = ord.map((x) => x[0]);
    chartNarc.data.datasets[0].data = ord.map((x) => x[1].n);
    chartNarc.data.datasets[0].backgroundColor = colNarc;
    chartNarc.data.datasets[0].borderColor = bordeNarc;
    chartNarc.update();
  }
}

/* ======================= 3. SILALERM ======================= */
const FS = { cve: "", est: "con_ley", mod: "", q: "" };
const MODELO_LABEL = {
  ampliada: "Ampliada",
  homologada: "Homologada",
  homologada_acotada: "Homologada (acotada)",
};
function silFiltradas() {
  const q = norm(FS.q);
  return DB.sil.filter((r) =>
    (!FS.cve || r.cve_ent === FS.cve) &&
    (!FS.est || r.estatus_legislativo === FS.est) &&
    (!FS.mod || r.modelo_catalogo === FS.mod) &&
    (!q || norm([
      r.entidad_federativa,
      r.denominacion_ley_local,
      r.modelo_etiqueta,
      r.delitos_adicionales,
      r.sintesis_catalogo,
      r.seguimiento_iniciativa,
      r.observaciones
    ].join(" ")).includes(q))
  );
}
function silEscudoSrc(r) {
  return (r.escudo_local || ("assets/escudos/" + r.cve_ent + ".webp")) + "?v=" + DATA_VER;
}
function syncMapaSil() {
  const filtradas = silFiltradas();
  if ($("#tabla-sil-analisis tbody") && $("#tabla-sil-analisis tbody").children.length) renderAnalisisSil();
  const ids = new Set(filtradas.map((r) => r.cve_ent));
  const hayFiltro = Boolean(FS.est || FS.mod || FS.q.trim()) && !FS.cve;
  colorearMapa($("#mapa-sil"), (cve) => {
    const r = DB.sil.find((x) => x.cve_ent === cve);
    return (r && COL_SIL[r.estatus_legislativo]) || "#eee";
  }, FS.cve);
  $$("#mapa-sil path[data-cve]").forEach((path) => {
    const coincide = hayFiltro && ids.has(path.dataset.cve);
    path.classList.toggle("sil-hl", Boolean(coincide));
    path.classList.toggle("sil-dim", Boolean(hayFiltro && !coincide));
  });
  const total = FS.cve ? 1 : filtradas.length;
  $("#sil-conteo").textContent = total === 1 ? "1 entidad" : total + " de 32 entidades";
}
function renderDialogoSil(cve) {
  const d = $("#dialogo-sil");
  if (!cve) {
    const lista = silFiltradas().slice().sort((a, b) => a.entidad_federativa.localeCompare(b.entidad_federativa, "es"));
    const hayFiltro = Boolean(FS.est || FS.mod || FS.q.trim());
    if (!lista.length) {
      d.innerHTML = '<div class="sil-ed-empty"><p class="muted">No se encontraron entidades federativas con los filtros actuales.</p>' +
        '<button class="btn" type="button" data-limpiar-sil>Restablecer filtros</button></div>';
      $("[data-limpiar-sil]", d).addEventListener("click", limpiarFiltrosSil);
      return;
    }
    d.innerHTML =
      '<div class="sil-ed-list-head">' +
        '<p class="small muted">' + (hayFiltro ? "Entidades coincidentes · pulsa una para abrir su ficha editorial:" : "Pulsa una entidad en el mapa o en el índice para consultar su ficha editorial:") + '</p>' +
        (hayFiltro ? '<button class="sil-ed-reset-link" type="button" data-limpiar-sil>Limpiar</button>' : "") +
      '</div>' +
      '<ul class="sil-ed-list">' + lista.map((r) => {
        const nom = titulo(r.entidad_federativa);
        const modPill = r.modelo_etiqueta ? '<span class="sil-mod-pill ' + esc(r.modelo_catalogo) + '">' + esc(r.modelo_etiqueta) + '</span>' : "";
        return '<li><button type="button" class="sil-ed-row" data-cve="' + esc(r.cve_ent) + '">' +
          '<img loading="lazy" class="sil-escudo-mini" src="' + esc(silEscudoSrc(r)) + '" alt="" width="22" height="24" >' +
          '<span class="sil-ed-row-name">' + esc(nom) + '</span>' +
          '<span class="sil-ed-row-meta">' + modPill + '<span class="tag ' + esc(r.estatus_legislativo) + '">' + EST_CORTO[r.estatus_legislativo] + '</span></span>' +
          '</button></li>';
      }).join("") + '</ul>';
    $$(".sil-ed-row", d).forEach((b) => b.addEventListener("click", () => seleccionarEstadoSil(b.dataset.cve)));
    const btnClr = $("[data-limpiar-sil]", d);
    if (btnClr) btnClr.addEventListener("click", limpiarFiltrosSil);
    return;
  }

  const r = DB.sil.find((x) => x.cve_ent === cve);
  if (!r) return;
  const nom = titulo(r.entidad_federativa);

  const fuentes = [];
  if (r.url_ley_local) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_ley_local) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">Ley de Amnistía local</span>' +
        '<span class="sil-src-title">' + esc(r.denominacion_ley_local || "Texto oficial (PDF)") + ' ↗</span>' +
      '</a>'
    );
  }
  if (r.url_reglamento) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_reglamento) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">Reglamento / Lineamientos</span>' +
        '<span class="sil-src-title">' + esc(r.denominacion_reglamento || "Documento oficial (PDF)") + ' ↗</span>' +
      '</a>'
    );
  } else if (r.estatus_legislativo === "con_ley") {
    fuentes.push(
      '<div class="sil-src-item sil-src-muted">' +
        '<span class="sil-src-kind">Reglamento / Lineamientos</span>' +
        '<span class="sil-src-title">Sin reglamento o lineamientos públicos localizados</span>' +
      '</div>'
    );
  }
  if (r.url_reglamento_extra) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_reglamento_extra) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">Lineamientos complementarios</span>' +
        '<span class="sil-src-title">' + esc(r.denominacion_reglamento_extra || "Lineamientos (PDF)") + ' ↗</span>' +
      '</a>'
    );
  }
  if (r.url_micrositio_implementacion) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_micrositio_implementacion) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">Portal de implementación estatal</span>' +
        '<span class="sil-src-title">' + esc(r.titulo_micrositio_implementacion || "Consultar micrositio estatal") + ' ↗</span>' +
      '</a>'
    );
  }
  if (r.url_informe_implementacion) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_informe_implementacion) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">Seguimiento judicial estatal</span>' +
        '<span class="sil-src-title">' + esc(r.titulo_informe_implementacion || "Consultar informe judicial") + ' ↗</span>' +
      '</a>'
    );
  }
  if (r.url_nota) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_nota) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">' + esc(r.fuente_nota ? "Nota · " + r.fuente_nota : "Nota del Congreso / prensa") + '</span>' +
        '<span class="sil-src-title">' + esc(r.titulo_nota || "Consultar nota informativa") + ' ↗</span>' +
      '</a>'
    );
  }
  if (r.url_iniciativa_local) {
    fuentes.push(
      '<a class="sil-src-item" href="' + esc(r.url_iniciativa_local) + '" target="_blank" rel="noopener">' +
        '<span class="sil-src-kind">' + esc(r.fuente_iniciativa_local ? (r.tipo_fuente_iniciativa === "nota" ? "Nota periodística · " : "Congreso local · ") + r.fuente_iniciativa_local : (r.estatus_legislativo === "iniciativa_desechada" ? "Dictamen legislativo" : "Iniciativa local")) + '</span>' +
        '<span class="sil-src-title">' + esc(r.titulo_iniciativa_local || "Consultar documento legislativo") + ' ↗</span>' +
      '</a>'
    );
  }

  d.innerHTML =
    '<div class="sil-dossier">' +
      '<div class="sil-dossier-nav">' +
        '<button type="button" class="sil-back-btn" data-volver>← Volver al listado</button>' +
      '</div>' +
      '<header class="sil-dossier-head">' +
        '<div class="sil-escudo-box"><img loading="lazy" class="sil-escudo" src="' + esc(silEscudoSrc(r)) + '" alt="Escudo oficial de ' + esc(nom) + '" width="54" height="60"></div>' +
        '<div class="sil-dossier-title-wrap">' +
          '<h4>' + esc(nom) + '</h4>' +
          '<div class="sil-dossier-badges">' +
            '<span class="tag ' + esc(r.estatus_legislativo) + '">' + EST[r.estatus_legislativo] + '</span>' +
            (r.modelo_etiqueta ? '<span class="sil-mod-pill ' + esc(r.modelo_catalogo) + '">' + esc(r.modelo_etiqueta) + '</span>' : "") +
          '</div>' +
        '</div>' +
      '</header>' +

      '<dl class="sil-dossier-meta">' +
        '<div><dt>Informe Anual 2026</dt><dd>' + EST[r.estatus_legislativo] + '</dd></div>' +
        (r.fecha_publicacion_ley ? '<div><dt>Publicación de la ley</dt><dd>' + fecha(r.fecha_publicacion_ley) + '</dd></div>' : "") +
        (r.estatus_legislativo === "con_ley" ? '<div><dt>Reglamentación</dt><dd>' + esc(r.tiene_reglamento_lineamientos || "Sin reglamento/lineamientos públicos localizados") + '</dd></div>' : "") +
        (r.url_micrositio_implementacion ? '<div><dt>Sitio de implementación</dt><dd><a href="' + esc(r.url_micrositio_implementacion) + '" target="_blank" rel="noopener">amnistia.codhem.org.mx ↗</a></dd></div>' : "") +
      '</dl>' +

      (r.sintesis_catalogo ? (
        '<div class="sil-dossier-block">' +
          '<h5>Análisis frente a la Ley Federal</h5>' +
          '<p class="sil-prose">' + esc(r.sintesis_catalogo) + '</p>' +
          (r.delitos_adicionales ? '<p class="sil-prose sil-extra-note"><strong>Rasgos y supuestos:</strong> ' + esc(r.delitos_adicionales) + '</p>' : "") +
        '</div>'
      ) : (
        '<div class="sil-dossier-block">' +
          '<h5>Situación legislativa</h5>' +
          '<p class="sil-prose">' + esc(r.seguimiento_iniciativa || r.observaciones || "Sin ley de Amnistía local publicada al corte del Informe Anual 2026 (31 de agosto de 2026).") + '</p>' +
        '</div>'
      )) +

      (fuentes.length ? (
        '<div class="sil-dossier-block">' +
          '<h5>Fuentes de acceso y consulta</h5>' +
          '<div class="sil-src-list">' + fuentes.join("") + '</div>' +
        '</div>'
      ) : "") +
    '</div>';

  $("[data-volver]", d).addEventListener("click", () => seleccionarEstadoSil(""));
}
const ORDEN_EST_SIL = { con_ley: 0, con_iniciativa: 1, sin_proyecto: 2, iniciativa_desechada: 3 };
function renderAnalisisSil() {
  const leyes = DB.sil
    .filter((r) => r.estatus_legislativo === "con_ley")
    .sort((a, b) => (a.fecha_publicacion_ley || "9999").localeCompare(b.fecha_publicacion_ley || "9999"));

  const nAmpliadas = leyes.filter((r) => r.modelo_catalogo === "ampliada").length;
  const nHomo = leyes.filter((r) => r.modelo_catalogo === "homologada").length;
  const nHomoAc = leyes.filter((r) => r.modelo_catalogo === "homologada_acotada").length;
  const nReg = leyes.filter((r) => Boolean(r.url_reglamento)).length;

  const akpisEl = $("#sil-analisis-kpis");
  akpisEl.innerHTML = [
    [leyes.length, "", "Leyes locales expedidas desde 2020"],
    [nAmpliadas, "", "Modelo ampliado (supuestos adicionales)"],
    [nHomo + nHomoAc, "", "Modelo homologado (" + nHomo + " completas · " + nHomoAc + " acotadas)"],
    [nReg, " / " + leyes.length, "Con reglamento o lineamientos públicos"],
  ].map(([v, suf, l]) =>
    '<div class="sil-akpi"><div class="sil-akpi-v" data-meta="' + Number(v) + '"' + (suf ? ' data-sufijo="' + esc(suf) + '"' : '') + '>' + fmt(v) + esc(suf) + '</div><div class="sil-akpi-l">' + esc(l) + '</div></div>'
  ).join("");
  animarConteo(akpisEl, 950);
  if ("IntersectionObserver" in window && !akpisEl._obsConteo) {
    akpisEl._obsConteo = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animarConteo(akpisEl, 950);
      }
    }, { threshold: 0.25 });
    akpisEl._obsConteo.observe(akpisEl);
  }

  const qt = norm(FS.q);
  const filas = DB.sil.filter((r) =>
    (!FS.est || r.estatus_legislativo === FS.est) &&
    (!FS.mod || r.modelo_catalogo === FS.mod) &&
    (!qt || norm([r.entidad_federativa, r.denominacion_ley_local, r.modelo_etiqueta, r.delitos_adicionales, r.sintesis_catalogo, r.seguimiento_iniciativa, r.observaciones].join(" ")).includes(qt))
  ).sort((a, b) =>
    (ORDEN_EST_SIL[a.estatus_legislativo] - ORDEN_EST_SIL[b.estatus_legislativo]) ||
    (a.estatus_legislativo === "con_ley"
      ? (a.fecha_publicacion_ley || "9999").localeCompare(b.fecha_publicacion_ley || "9999")
      : a.entidad_federativa.localeCompare(b.entidad_federativa, "es")));

  $("#tabla-sil-analisis tbody").innerHTML = filas.map((r) => {
    const nom = titulo(r.entidad_federativa);
    const esLey = r.estatus_legislativo === "con_ley";
    const estHtml = '<span class="tag ' + esc(r.estatus_legislativo) + '">' + esc(EST[r.estatus_legislativo]) + '</span>';
    if (!esLey) {
      const enlaces = [];
      if (r.url_iniciativa_local) enlaces.push(link(r.url_iniciativa_local, r.estatus_legislativo === "iniciativa_desechada" ? "Dictamen" : (r.tipo_fuente_iniciativa === "nota" ? "Nota" : "Iniciativa")));
      if (r.url_nota && r.url_nota !== r.url_iniciativa_local) enlaces.push(link(r.url_nota, "Nota"));
      const sit = r.seguimiento_iniciativa || "Sin ley de Amnistía local publicada al corte del Informe Anual 2026 (31 de agosto de 2026).";
      return '<tr>' +
        '<td><button type="button" class="sil-tbl-ent" data-cve="' + esc(r.cve_ent) + '">' +
          '<img loading="lazy" class="sil-escudo-mini" src="' + esc(silEscudoSrc(r)) + '" alt="" width="20" height="22" >' +
          '<span>' + esc(nom) + '</span>' +
        '</button></td>' +
        '<td>' + estHtml + '</td>' +
        '<td class="muted">—</td>' +
        '<td class="muted">—</td>' +
        '<td class="obs small sil-tbl-desc">' + esc(sit) + '</td>' +
        '<td class="muted">—</td>' +
        '<td style="white-space:nowrap">' + (enlaces.length ? '<div class="sil-tbl-links">' + enlaces.join(" · ") + '</div>' : '<span class="muted small">Sin enlace de consulta localizado</span>') + '</td>' +
      '</tr>';
    }
    const regHtml = r.url_reglamento
      ? '<div class="sil-tbl-links">' +
          link(r.url_reglamento, r.cve_ent === "15" ? "Lineamientos PJEM (2021)" : (r.cve_ent === "13" ? "Reglamento (2021)" : "Lineamientos (2024)")) +
          (r.url_reglamento_extra ? " · " + link(r.url_reglamento_extra, "Lineamientos CODHEM (2026)") : "") +
        '</div>'
      : '<span class="muted small">Sin reglamento público localizado</span>';
    const fuentesHtml = '<div class="sil-tbl-links">' +
      (r.url_ley_local ? link(r.url_ley_local, "Ley (PDF)") : "—") +
      (r.url_micrositio_implementacion ? " · " + link(r.url_micrositio_implementacion, "Micrositio CODHEM") : "") +
      (r.url_informe_implementacion ? " · " + link(r.url_informe_implementacion, "PJEM") : "") +
      (r.url_nota ? " · " + link(r.url_nota, "Nota") : "") +
      '</div>';
    return '<tr>' +
      '<td><button type="button" class="sil-tbl-ent" data-cve="' + esc(r.cve_ent) + '">' +
        '<img loading="lazy" class="sil-escudo-mini" src="' + esc(silEscudoSrc(r)) + '" alt="" width="20" height="22" >' +
        '<span>' + esc(nom) + '</span>' +
      '</button></td>' +
      '<td>' + estHtml + '</td>' +
      '<td style="white-space:nowrap">' + (r.fecha_publicacion_ley ? fecha(r.fecha_publicacion_ley) : "—") + '</td>' +
      '<td><span class="sil-mod-pill ' + esc(r.modelo_catalogo || "") + '">' + esc(r.modelo_etiqueta || "—") + '</span></td>' +
      '<td class="obs small sil-tbl-desc">' + esc(r.delitos_adicionales || "—") + '</td>' +
      '<td>' + regHtml + '</td>' +
      '<td style="white-space:nowrap">' + fuentesHtml + '</td>' +
    '</tr>';
  }).join("") || '<tr><td colspan="7" class="muted">No hay entidades con estos filtros.</td></tr>';

  $$("#tabla-sil-analisis .sil-tbl-ent").forEach((btn) => {
    btn.addEventListener("click", () => {
      seleccionarEstadoSil(btn.dataset.cve);
      const mapEl = $("#mapa-sil");
      if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}
function syncKpisSil() {
  $$("#kpis-sil .kpi-filtro").forEach((btn) => {
    const activo = FS.est === btn.dataset.silEst;
    btn.classList.toggle("activo", activo);
    btn.setAttribute("aria-pressed", activo ? "true" : "false");
  });
}
function limpiarFiltrosSil() {
  Object.assign(FS, { cve: "", est: "", mod: "", q: "" });
  $("#sil-buscar").value = "";
  $("#sil-estatus").value = "";
  $("#sil-modelo").value = "";
  syncKpisSil();
  renderDialogoSil("");
  syncMapaSil();
}
function seleccionarEstadoSil(cve) {
  FS.cve = cve;
  renderDialogoSil(cve);
  syncMapaSil();
}
function initSilalerm() {
  const S = DB.sil;
  const c = (v, col = "estatus_legislativo") => S.filter((r) => r[col] === v).length;
  const silKpis = [
    ["con_ley", c("con_ley"), "Entidades con ley publicada"],
    ["con_iniciativa", c("con_iniciativa"), "Iniciativas en proceso de dictamen"],
    ["sin_proyecto", c("sin_proyecto"), "Sin iniciativa de ley"],
    ["iniciativa_desechada", c("iniciativa_desechada"), "Iniciativa desechada"],
  ];
  $("#kpis-sil").innerHTML = silKpis.map(([est, v, l]) =>
    '<button type="button" class="' + claseKpi(l).trim() + ' kpi-filtro" data-sil-est="' + est + '" aria-pressed="false" title="Filtrar y ver entidades">' +
    '<div class="v" data-meta="' + Number(v) + '">' + fmt(v) + '</div><div class="l">' + l + '</div></button>'
  ).join("");
  animarConteo($("#kpis-sil"), 900);

  $$("#kpis-sil .kpi-filtro").forEach((btn) => {
    btn.addEventListener("click", () => {
      const est = btn.dataset.silEst;
      FS.est = (FS.est === est && !FS.cve) ? "" : est;
      FS.cve = "";
      if (FS.est && FS.est !== "con_ley") { FS.mod = ""; $("#sil-modelo").value = ""; }
      $("#sil-estatus").value = FS.est;
      syncKpisSil();
      renderDialogoSil("");
      syncMapaSil();
    });
  });

  dibujarMapa($("#mapa-sil"), DB.geo, {
    onClick: (cve) => seleccionarEstadoSil(FS.cve === cve ? "" : cve),
    tooltip: (cve) => {
      const r = S.find((x) => x.cve_ent === cve);
      return "<strong>" + esc(titulo(r.entidad_federativa)) + "</strong><br>" + EST[r.estatus_legislativo] + (r.modelo_etiqueta ? " · " + esc(r.modelo_etiqueta) : "");
    },
  });
  $("#leyenda-sil").innerHTML = Object.keys(EST).map((k) => '<span><i class="sw" style="background:' + COL_SIL[k] + '"></i>' + EST[k] + "</span>").join("");

  $("#sil-buscar").addEventListener("input", (e) => {
    FS.q = e.target.value;
    FS.cve = "";
    renderDialogoSil("");
    syncMapaSil();
  });
  $("#sil-estatus").addEventListener("change", (e) => {
    FS.est = e.target.value;
    FS.cve = "";
    if (FS.est && FS.est !== "con_ley") { FS.mod = ""; $("#sil-modelo").value = ""; }
    syncKpisSil();
    renderDialogoSil("");
    syncMapaSil();
  });
  $("#sil-modelo").addEventListener("change", (e) => {
    FS.mod = e.target.value;
    FS.cve = "";
    if (FS.mod) { FS.est = "con_ley"; $("#sil-estatus").value = "con_ley"; }
    syncKpisSil();
    renderDialogoSil("");
    syncMapaSil();
  });
  $("#sil-descargar").addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const leyes = DB.sil
      .filter((r) => r.estatus_legislativo === "con_ley")
      .sort((a, b) => (a.fecha_publicacion_ley || "9999").localeCompare(b.fecha_publicacion_ley || "9999"));
    const cols = ["entidad_federativa", "fecha_publicacion_ley", "denominacion_ley_local", "modelo_etiqueta", "delitos_adicionales", "tiene_reglamento_lineamientos", "url_ley_local", "url_reglamento", "url_nota"];
    descargarCSV("analisis_leyes_amnistia_local.csv", cols, leyes);
  });

  $("#sil-estatus").value = FS.est;
  syncKpisSil();
  renderDialogoSil("");
  syncMapaSil();
  renderAnalisisSil();
}

/* Al entrar a Amnistía Estatal, el Estudio normativo comparado se muestra desplegado (puede contraerse). */
$$('.tab[data-tab="amnistia-estatal"]').forEach((t) => t.addEventListener("click", () => {
  const d = $("#estatal-analisis");
  if (d) d.open = true;
}));


/* ======================= 4. BLOG Y DESCARGAS ======================= */
function initBlog() {
  const listaBlog = $("#blog-lista");
  if (listaBlog) listaBlog.innerHTML = DB.blog.map((p) => {
    if (p.solo_titulo || !p.contenido_html) {
      return '<article class="post post-solo-titulo"><h3 style="margin:0">' + esc(p.titulo) + "</h3></article>";
    }
    return '<article class="post">' +
      '<div class="meta">' + fecha(p.fecha) + " · " + esc(p.autor) + (p.etiquetas ? " · " + p.etiquetas.map((t) => '<span class="chip">' + esc(t) + "</span>").join(" ") : "") + "</div>" +
      "<details class=\"post-plegable\"><summary><h3>" + esc(p.titulo) + '</h3></summary><div class="body">' + p.contenido_html + "</div>" +
      (p.enlaces ? "<p>" + p.enlaces.map((e) => link(e.url, e.texto)).join(" · ") + "</p>" : "") + "</details></article>";
  }).join("");

  const grupos = [
    ["Seguimiento de casos de Amnistía", [
      ["datos/dgsila/sesiones_ca.csv", "Sesiones de la Comisión de Amnistía (18 registros: 17 al corte del Informe Anual 2026 y la Décima Quinta Sesión Ordinaria del 16/12/2026)", "CSV"],
      ["datos/dgsila/estatus_expedientes.csv", "Estatus de expedientes", "CSV"],
      ["datos/dgsila/matriz_informes_anuales.csv", "Matriz de determinaciones y Calificaciones judiciales por sesión e informe anual (2021–2026)", "CSV"],
      ["datos/dgsila/discrepancias_informes_anuales.csv", "Discrepancias entre informes anuales, valores que debieron reportarse y fundamento", "CSV"],
      ["datos/dgsila/solicitudes_pnt.csv", "Solicitudes de información PNT", "CSV"],
      ["datos/dgsila/marco_normativo.csv", "Marco normativo", "CSV"],
      ["datos/dgsila/informes_colaboracion.csv", "Informes y colaboración", "CSV"],
      ["datos/dgsila/hallazgos.csv", "Hallazgos de Amnistía Federal (37)", "CSV"],
      ["datos/dgsila/comunicados_sesiones.csv", "Comunicados y difusión oficial de las sesiones (16)", "CSV"],
      ["datos/dgsila/segundo_transitorio.csv", "Artículo Segundo Transitorio de la Ley de Amnistía", "CSV"]]],
    ["Resultados", [
      ["datos/resultados/resultados.csv", "Resultados: cifras principales, bloques temáticos, cotejo por sesión y Conclusiones (105 registros)", "CSV"]]],
    ["¿Qué es la Amnistía? (marco conceptual, línea de tiempo y fuentes)", [
      ["datos/json/que_es_la_amnistia_catalogo.json", "Catálogo de contenidos y fuentes primarias de ¿Qué es la Amnistía? (marco conceptual, justicia transicional, línea de tiempo de antecedentes en México, exposición de motivos de 2020, ejemplos Interamericanos y 38 fuentes de consulta únicas por rubro)", "JSON"]]],
    ["Calificaciones (caso testigo)", [["datos/calificaciones/calificaciones_3a_sesion.csv", "Calificaciones, corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria (152 personas)", "CSV"]]],
    ["Amnistía Estatal", [
      ["datos/amnistia_estatal/amnistia_estatal_entidades.csv", "32 entidades: estatus de Amnistía Estatal (Informe Anual 2026)", "CSV"],
      ["datos/amnistia_estatal/amnistia_estatal_solicitudes_pnt.csv", "Solicitudes PNT de Amnistía Estatal (plantilla)", "CSV"],
      ["datos/amnistia_estatal/amnistia_estatal_fuentes.csv", "Fuentes de referencia de Amnistía Estatal (58)", "CSV"],
      ["datos/diccionario_variables.csv", "Diccionario de variables", "CSV"]]],
    ["Acerca del sitio", [
      ["datos/metodologia.csv", "Metodología", "CSV"]]],
    ["Licencia y cómo citar (dentro del repositorio)", [
      ["datos/COMO_CITAR.txt", "Guía de cita sugerida para plataforma y bases de datos (APA / datos abiertos)", "TXT"],
      ["LICENSE", "Licencia de uso: CC BY 4.0 (datos y contenido) y MIT (código fuente)", "TXT"]]],
    ["JSON para la web y el mapa", [
      ["datos/json/sesiones_ca.json", "sesiones_ca.json", "JSON"],
      ["datos/json/estatus_expedientes.json", "estatus_expedientes.json", "JSON"],
      ["datos/json/matriz_informes_anuales.json", "matriz_informes_anuales.json", "JSON"],
      ["datos/json/discrepancias_informes_anuales.json", "discrepancias_informes_anuales.json", "JSON"],
      ["datos/json/calificaciones_3a_sesion.json", "calificaciones_3a_sesion.json", "JSON"],
      ["datos/json/calificaciones_por_entidad.json", "calificaciones_por_entidad.json", "JSON"],
      ["datos/json/amnistia_estatal_entidades.json", "amnistia_estatal_entidades.json", "JSON"],
      ["datos/json/amnistia_estatal_fuentes.json", "amnistia_estatal_fuentes.json", "JSON"],
      ["datos/json/resultados.json", "resultados.json", "JSON"],
      ["datos/json/hallazgos.json", "hallazgos.json", "JSON"],
      ["datos/json/comunicados_sesiones.json", "comunicados_sesiones.json", "JSON"],
      ["datos/json/segundo_transitorio.json", "segundo_transitorio.json", "JSON"],
      ["datos/json/metodologia.json", "metodologia.json", "JSON"],
      ["datos/json/resumen_general.json", "resumen_general.json", "JSON"],
      ["datos/json/blog_posts.json", "blog_posts.json", "JSON"],
      ["datos/json/mexico_estados.geojson", "Mapa de México (GeoJSON, claves INEGI)", "GEOJSON"]]],
    ["Diagramas de flujo y macroprocesos (Amnistía Federal)", [
      ["datos/json/operatividad_ley_amnistia.json", "Explorador interactivo de Operatividad de la Ley de Amnistía (supuestos, criterios y requisitos)", "JSON"],
      ["assets/diagramas/diagrama_flujo_amnistia_2020.pdf", "Diagrama de flujo: Ley de Amnistía (2020)", "PDF"],
      ["assets/diagramas/diagrama_flujo_amnistia_directa.pdf", "Diagrama de flujo: Amnistía Directa (Reforma 2024)", "PDF"],
      ["assets/diagramas/diagrama_flujo_calificacion_amnistia.pdf", "Diagrama de flujo: Calificación de Amnistía", "PDF"],
      ["assets/diagramas/diagrama_flujo_reinsercion_social.pdf", "Diagrama de flujo: Reinserción Social", "PDF"]]],
    ["Documentos, actas y scripts", [
      ...[2021, 2022, 2023, 2024, 2025, 2026].map((y) => ["documentos/informe_anual_amnistia_" + y + ".pdf", "Informe Anual " + y + " de la Comisión de Amnistía", "PDF"]),
      ["datos/json/contraste_desagregacion.json", "Contraste de desagregación de las Calificaciones (matriz)", "JSON"],
      ["transparencia/expediente_transparencia_pnt_inai.zip", "Expediente completo de transparencia: 6 solicitudes PNT y 6 recursos INAI (31 PDFs)", "ZIP"],
      [REPO + "/tree/main/transparencia", "Carpeta de expedientes de transparencia (/transparencia/)", "GitHub"],
      ["documentos/constancia_certamen_innovacion_transparencia_2022.pdf", "Constancia de participación en el Certamen de Innovación en Transparencia 2022", "PDF"],
      [REPO + "/tree/main/actas", "Carpeta de actas de las sesiones (/actas/)", "GitHub"],
      ...DB.sesiones.flatMap((s) => [s.archivo_acta_github, ...(s.anexos_actas_github || "").split("|")].filter(Boolean).map((a) => [a, s.id_sesion + " · " + (a === s.archivo_acta_github ? (/minuta/.test(a) ? "Minuta" : "Acta") + " de la " + s.nombre_sesion : nombreAnexo(a)), "PDF"])),
      [REPO + "/blob/main/scripts/validar_y_compilar.py", "Script de validación y compilación", "PY"],
      [REPO, "Repositorio completo", "GitHub"]]],
  ];
  $("#lista-descargas").innerHTML = grupos.map(([t, items]) => '<details class="dl-group plegable"><summary><h3>' + t + "</h3></summary><ul>" + items.map(([u, n, f]) => '<li><a href="' + u + '" ' + (f === "GitHub" ? 'target="_blank" rel="noopener"' : "download") + ">" + n + '</a><span class="fmt">' + f + "</span></li>").join("") + "</ul></details>").join("");
}

/* Animaciones de Amnistía Federal al abrir Determinaciones y al mostrar Evaluación */
(() => {
  const detFederal = document.getElementById("fed-determinaciones-comision");
  const evaluacion = document.getElementById("fed-desagregar");
  let federalAbierto = Boolean(detFederal && detFederal.open);
  let rafBarras = 0;
  let obsBarras = null;

  function terminarBarras() {
    if (rafBarras) cancelAnimationFrame(rafBarras);
    rafBarras = 0;
    if (obsBarras) { obsBarras.disconnect(); obsBarras = null; }
    const ch = window.__chartSesiones;
    if (ch && ch.$crecimiento !== undefined && ch.$crecimiento !== 1) {
      ch.$crecimiento = 1;
      ch.draw();
    }
  }
  function iniciarBarras() {
    const ch = window.__chartSesiones;
    if (!ch || !detFederal.open) return;
    if (sinMovimientoConteo()) { terminarBarras(); return; }
    ch.resize();
    ch.update("none");
    const inicio = performance.now();
    ch.$crecimiento = 0;
    ch.draw();
    const paso = (ahora) => {
      const t = Math.min(1, Math.max(0, (ahora - inicio) / 950));
      if (t >= 1 || !detFederal.open || sinMovimientoConteo()) {
        rafBarras = 0;
        terminarBarras();
        return;
      }
      ch.$crecimiento = 1 - Math.pow(1 - t, 3);
      ch.draw();
      rafBarras = requestAnimationFrame(paso);
    };
    rafBarras = requestAnimationFrame(paso);
  }

  let obsEval = null;
  const observados = new Set();
  const visibles = new WeakSet();
  const selectorEval = ".kpi .v, td.num, .cal-cat-n, .cal-ed-total, .count-pill, span.tag";

  function visibleEnPagina(el) {
    if (!el.isConnected || !el.getClientRects().length) return false;
    const panel = el.closest(".panel");
    if (panel && panel.hidden) return false;
    for (let d = el.closest("details"); d; d = d.parentElement ? d.parentElement.closest("details") : null) {
      if (!d.open) {
        const resumen = d.querySelector(":scope > summary");
        if (!resumen || !resumen.contains(el)) return false;
      }
    }
    return true;
  }
  function registrarEvaluacion() {
    if (!evaluacion || !("IntersectionObserver" in window)) return;
    if (!obsEval) {
      obsEval = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          const el = en.target;
          if (!el.isConnected) {
            obsEval.unobserve(el); observados.delete(el); finalizarConteo(el); return;
          }
          const visible = en.isIntersecting && visibleEnPagina(el);
          if (visible && !visibles.has(el)) {
            visibles.add(el);
            animarConteo(el, 950, true);
          } else if (!visible && visibles.has(el)) {
            visibles.delete(el);
            finalizarConteo(el);
          }
        });
      }, { threshold: 0 });
    }
    observados.forEach((el) => {
      if (!el.isConnected) {
        obsEval.unobserve(el); observados.delete(el); finalizarConteo(el);
      }
    });
    evaluacion.querySelectorAll(selectorEval).forEach((el) => {
      if (observados.has(el) || el.closest("svg, dialog, [role='tooltip'], .mapa-tooltip")) return;
      if (!nodoCifraEvaluacion(el)) return;
      observados.add(el);
      obsEval.observe(el);
    });
  }

  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement)) return;
    if (d === detFederal) {
      if (d.open === federalAbierto) return;
      federalAbierto = d.open;
      terminarBarras();
      if (!d.open) {
        d.querySelectorAll(".kpi .v").forEach(finalizarConteo);
        return;
      }
      animarConteo(document.getElementById("kpis-federal"), 950);
      const ch = window.__chartSesiones;
      if (ch && !sinMovimientoConteo()) {
        if ("IntersectionObserver" in window) {
          ch.$crecimiento = 0;
          ch.draw();
          obsBarras = new IntersectionObserver((entradas) => {
            if (entradas.some((en) => en.isIntersecting) && d.open) {
              obsBarras.disconnect(); obsBarras = null;
              iniciarBarras();
            }
          }, { threshold: 0.1 });
          obsBarras.observe(ch.canvas);
        } else iniciarBarras();
      }
    }
    if (evaluacion && (d === evaluacion || evaluacion.contains(d))) {
      if (!d.open) {
        observados.forEach((el) => {
          if (d.contains(el)) {
            visibles.delete(el);
            finalizarConteo(el);
          }
        });
      }
      registrarEvaluacion();
    }
  }, true);

  let pendienteEval = 0;
  if (evaluacion && "MutationObserver" in window) {
    new MutationObserver((cambios) => {
      if (!cambios.some((c) => c.type === "childList" || c.type === "characterData")) return;
      if (pendienteEval) return;
      pendienteEval = window.setTimeout(() => {
        pendienteEval = 0;
        registrarEvaluacion();
      }, 60);
    }).observe(evaluacion, { childList: true, subtree: true, characterData: true });
  }

  const detenerPorAccesibilidad = () => {
    if (!sinMovimientoConteo()) return;
    Array.from(conteosActivos).forEach(finalizarConteo);
    terminarBarras();
  };
  document.addEventListener("accesibilidad:animaciones", detenerPorAccesibilidad);
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.addEventListener) mq.addEventListener("change", detenerPorAccesibilidad);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", registrarEvaluacion, { once: true });
  else registrarEvaluacion();
})();

/* Secciones contraídas: al abrir un <details> se recalculan gráficas (Chart.js) y se muestran los contadores */
function refrescarAlAbrir(det) {
  if (!det || !det.open) return;
  const ajustar = () => {
    if (!det.open) return;
    if (window.Chart && typeof Chart.getChart === "function") {
      det.querySelectorAll("canvas").forEach((cv) => {
        const ch = Chart.getChart(cv);
        if (ch) { ch.resize(); ch.update("none"); }
      });
    }
    /* Contadores que quedaron en 0 o a medias por estar ocultos dentro del <details> cerrado */
    det.querySelectorAll(".kpi .v[data-meta], .sil-akpi-v[data-meta]").forEach((el) => {
      const meta = Number(el.dataset.meta);
      if (!isFinite(meta)) return;
      const actual = Number(String(el.textContent).replace(/[^\d.-]/g, ""));
      if (!el._rafConteo && actual !== meta) animarConteo(el.closest(".kpis") || det, 900);
    });
  };
  requestAnimationFrame(() => { ajustar(); setTimeout(ajustar, 120); setTimeout(ajustar, 450); });
}
document.addEventListener("toggle", (e) => {
  const d = e.target;
  if (d instanceof HTMLDetailsElement && d.open) refrescarAlAbrir(d);
}, true);

/* Manual pedagógico: el mapa de ruta abre el bloque elegido y lo desplaza a la vista */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-man-abrir]");
  if (!b) return;
  const det = document.getElementById(b.dataset.manAbrir);
  if (!det) return;
  for (let padre = det.parentElement; padre; padre = padre.parentElement) {
    if (padre instanceof HTMLDetailsElement) padre.open = true;
  }
  det.open = true;
  requestAnimationFrame(() => det.scrollIntoView({ behavior: "smooth", block: "start" }));
});

/* ---------------- Desplegar / contraer todo ---------------- */
function initPlegado() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-plegar]");
    if (!b) return;
    const scope = b.closest(".panel") || document;
    const abrir = b.dataset.plegar === "abrir";
    scope.querySelectorAll("details").forEach((d) => { d.open = abrir; });
  });
}

/* ---------------- Inicio ---------------- */
async function main() {
  try {
    const [sesiones, estatus, cal, calEnt, sil, geo, marco, informes, pnt, blog] = await Promise.all([
      cargar("sesiones_ca.json"), cargar("estatus_expedientes.json"), cargar("calificaciones_3a_sesion.json"),
      cargar("calificaciones_por_entidad.json"), cargar("amnistia_estatal_entidades.json"), cargar("mexico_estados.geojson"),
      cargarCSV("datos/dgsila/marco_normativo.csv"), cargarCSV("datos/dgsila/informes_colaboracion.csv"),
      cargarCSV("datos/dgsila/solicitudes_pnt.csv"), cargar("blog_posts.json"),
    ]);
    Object.assign(DB, { sesiones, estatus, cal, calEnt, sil, geo, marco, informes, pnt, blog });
    renderSeguimiento(); initCalificaciones(); initSilalerm(); initBlog(); initPlegado();
    activarTab((location.hash.slice(1) && location.hash.slice(1) !== "contenido") ? location.hash.slice(1) : tabDesdeRuta(), false);
    document.body.dataset.ready = "1";
    let reinicio = false;
    try {
      reinicio = sessionStorage.getItem("justicia-amnistia-reinicio") === "1";
      sessionStorage.removeItem("justicia-amnistia-reinicio");
    } catch (_) {}
    if (reinicio && location.pathname === BASE_SITIO && !location.hash) {
      const anterior = history.scrollRestoration;
      history.scrollRestoration = "manual";
      const arriba = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      arriba();
      requestAnimationFrame(arriba);
      const terminar = () => {
        arriba();
        history.scrollRestoration = anterior;
      };
      if (document.readyState === "complete") setTimeout(terminar, 100);
      else window.addEventListener("load", () => setTimeout(terminar, 100), { once: true });
    }
  } catch (e) {
    console.error(e);
    $("#contenido").insertAdjacentHTML("afterbegin", '<div class="note"><strong>Error al cargar los datos:</strong> ' + esc(e.message) + "</div>");
  }
}
document.addEventListener("DOMContentLoaded", main);


/* ---------------- Solicitudes de transparencia y recursos de revisión ---------------- */
let pntTipo = "";
function pntDocs(r) {
  const partes = [];
  const add = (campo, etiqueta) => (r[campo] || "").split("|").map((x) => x.trim()).filter(Boolean).forEach((u) => {
    const n = u.split("/").pop().replace(/\.(pdf|xlsx)$/i, "");
    let t = etiqueta;
    if (/resumen_ciudadano/.test(n)) t = "Resumen ciudadano";
    else if (/acuerdo_cumplimiento/.test(n)) t = "Acuerdo de cumplimiento (INAI)";
    else if (/acuerdo_incumplimiento/.test(n)) t = "Acuerdo de incumplimiento (INAI)";
    else if (/ampliacion/.test(n)) t = "Acuerdo de ampliación de plazo (INAI)";
    else if (/anexo_acta/.test(n)) t = "Anexo: acta del Comité de Transparencia";
    else if (/anexo_oficio/.test(n)) t = "Anexo: oficio STCA";
    else if (/CALIFICACIONES_solicitado/.test(n)) t = "Anexo: formato CALIFICACIONES solicitado";
    else if (/anexo_respuesta/.test(n)) t = "Anexo de la respuesta";
    else if (/escrito_recurso/.test(n)) t = "Escrito del recurso de revisión";
    else if (/_resolucion/.test(n)) t = "Resolución del INAI";
    else if (/cumplimiento_SEGOB/.test(n)) t = "Cumplimiento de SEGOB";
    partes.push('<a class="doc-link" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + "</a>");
  });
  add("url_solicitud_github", "Acuse de la solicitud");
  add("url_respuesta_github", r.tipo_registro === "Recurso de revisión" ? "Cumplimiento de SEGOB" : "Respuesta");
  add("url_recurso_github", "Recurso de revisión");
  add("url_anexos_github", "Anexo");
  return partes.length ? '<div class="doc-links">' + partes.join("") + "</div>" : '<span class="muted small">Sin archivo adjunto (datos de resolución del INAI)</span>';
}
function renderPnt() {
  const tb = $("#tabla-pnt tbody");
  if (!tb) return;
  const q = (($("#pnt-buscar") || {}).value || "").trim().toLowerCase();
  const todos = DB.pnt || [];
  const filas = todos.filter((r) => (!pntTipo || r.tipo_registro === pntTipo) && (!q || Object.values(r).some((v) => String(v || "").toLowerCase().includes(q))));
  tb.innerHTML = filas.map((r) => {
    const rec = r.tipo_registro === "Recurso de revisión";
    return '<tr><td><span class="badge ' + (rec ? "rra" : "sol") + '">' + esc(rec ? "Recurso de revisión" : "Solicitud") + "</span></td>" +
      "<td><strong>" + esc(r.no_folio) + "</strong>" + (r.folio_relacionado ? '<br><span class="small muted">Deriva del folio ' + esc(r.folio_relacionado) + "</span>" : "") + "</td>" +
      "<td class=\"small\">" + esc(r.institucion) + "</td><td>" + fecha(r.fecha_recepcion) + (!rec && r.fecha_limite_entrega ? '<br><span class="small muted">Límite: ' + fecha(r.fecha_limite_entrega) + "</span>" : "") + "</td>" +
      "<td>" + fecha(r.fecha_respuesta_resolucion) + (r.sentido_resolucion ? '<br><span class="badge ' + (r.sentido_resolucion === "Sobresee" ? "warn" : "alert") + '">' + esc(r.sentido_resolucion) + "</span>" : "") + "</td>" +
      '<td class="small">' + esc(r.estatus) + "</td>" +
      '<td class="obs small"><details class="pnt-det"><summary>' + esc((r.descripcion || "").slice(0, 140)) + ((r.descripcion || "").length > 140 ? "…" : "") + "</summary><p style=\"white-space:pre-line\">" + esc(r.descripcion) + "</p>" +
      (r.respuesta_resolucion ? "<p><strong>" + (rec ? "Resolución y cumplimiento: " : "Respuesta obtenida: ") + "</strong>" + esc(r.respuesta_resolucion) + "</p>" : "") +
      (r.fuente_documental ? '<p class="muted">Fuente: ' + esc(r.fuente_documental) + "</p>" : "") + "</details></td>" +
      "<td>" + pntDocs(r) + "</td></tr>";
  }).join("") || '<tr><td colspan="8" class="muted">Sin resultados.</td></tr>';
  const res = $("#pnt-resumen");
  if (res) {
    const ns = todos.filter((r) => r.tipo_registro !== "Recurso de revisión").length, nr = todos.length - ns;
    res.textContent = ns + " solicitudes de acceso a la información y " + nr + " recursos de revisión ante el INAI sistematizados" + (filas.length !== todos.length ? " · mostrando " + filas.length : "") + ".";
  }
}
(() => {
  $$("[data-pnt-tipo]").forEach((b) => b.addEventListener("click", () => {
    pntTipo = b.dataset.pntTipo;
    $$("[data-pnt-tipo]").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); });
    renderPnt();
  }));
  const inp = $("#pnt-buscar"); if (inp) inp.addEventListener("input", renderPnt);
  const ab = $("#pnt-abrir"), ce = $("#pnt-cerrar");
  if (ab) ab.addEventListener("click", () => $$("#tabla-pnt details").forEach((d) => { d.open = true; }));
  if (ce) ce.addEventListener("click", () => $$("#tabla-pnt details").forEach((d) => { d.open = false; }));
})();
})();

/* ---------------- Fondo: Constelación de polígonos y figuras geométricas (morado + dorado) ---------------- */
(() => {
  const cv = document.getElementById("bg-constelacion");
  if (!cv) return;
  const ctx = cv.getContext("2d", { alpha: false });
  if (!ctx) return;
  const reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const factor = 1.5;
  const maxDist = 158;
  const maxDist2 = maxDist * maxDist;
  const cursorDist = 175;
  const cursorDist2 = cursorDist * cursorDist;
  const INTERVALO = 1000 / 30;
  let w = 0, h = 0, nodos = [];
  let fondo = null;
  let raf = 0;
  let ultimo = 0;
  let desplazando = false;
  let tScroll = 0;
  const mouse = { x: -999, y: -999, activo: false };

  function init() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fondo = ctx.createLinearGradient(0, 0, w, h);
    fondo.addColorStop(0, "#fcfafe");
    fondo.addColorStop(0.55, "#f7f2fb");
    fondo.addColorStop(1, "#efe5f7");
    const esMovil = w < 768;
    const minN = esMovil ? 42 : 56;
    const maxN = esMovil ? 56 : 96;
    const n = Math.max(minN, Math.min(maxN, Math.round((w * h) / 13500)));
    nodos = Array.from({ length: n }, (_, i) => {
      // Formas: 0 círculo, 1 rombo, 2 hexágono, 3 triángulo
      const m = i % 10;
      const forma = m === 0 || m === 5 ? 1 : m === 3 ? 2 : m === 7 ? 3 : 0;
      const dorado = i % 5 === 0;
      const esp = i % 6 === 0;
      const baseR = forma === 0
        ? (esp ? 3.2 + Math.random() * 1.4 : 1.9 + Math.random() * 1.5)
        : (forma === 2 ? 4.4 + Math.random() * 2.2 : 3.4 + Math.random() * 1.9);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: baseR,
        alpha: 0.34 + Math.random() * 0.42,
        tipo: dorado ? 3 : (esp ? 2 : i % 2),
        forma,
        ang: Math.random() * Math.PI * 2,
        vang: (Math.random() - 0.5) * 0.012,
      };
    });
  }

  function dibujarForma(p) {
    const color = p.tipo === 3 ? "#c9a24a" : p.tipo === 2 ? "#55007a" : p.tipo === 1 ? "#7b2cbf" : "#b388d9";
    ctx.globalAlpha = Math.min(0.86, p.alpha * factor);
    if (p.forma === 0) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      return;
    }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.ang);
    ctx.beginPath();
    if (p.forma === 1) {
      // Rombo / diamante
      ctx.moveTo(0, -p.r * 1.25);
      ctx.lineTo(p.r * 0.9, 0);
      ctx.lineTo(0, p.r * 1.25);
      ctx.lineTo(-p.r * 0.9, 0);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    } else if (p.forma === 2) {
      // Hexágono fino
      for (let s = 0; s < 6; s++) {
        const a = (Math.PI / 3) * s;
        const px = Math.cos(a) * p.r;
        const py = Math.sin(a) * p.r;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.globalAlpha *= 0.28;
      ctx.fillStyle = color;
      ctx.fill();
    } else {
      // Triángulo geométrico
      for (let s = 0; s < 3; s++) {
        const a = (Math.PI * 2 / 3) * s - Math.PI / 2;
        const px = Math.cos(a) * p.r * 1.15;
        const py = Math.sin(a) * p.r * 1.15;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.globalAlpha *= 0.34;
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.restore();
  }

  function dibujar() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = fondo;
    ctx.fillRect(0, 0, w, h);

    const len = nodos.length;
    if (!reducir) {
      for (let i = 0; i < len; i++) {
        const p = nodos[i];
        p.x += p.vx; p.y += p.vy;
        p.ang += p.vang;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
    }

    // Construye adyacencias una sola vez (acelera triángulos y aristas con más nodos)
    const vecinos = Array.from({ length: len }, () => []);
    for (let i = 0; i < len; i++) {
      const a = nodos[i];
      for (let j = i + 1; j < len; j++) {
        const b = nodos[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxDist2) {
          vecinos[i].push([j, d2]);
        }
      }
    }

    // Triángulos translúcidos (morado + acento dorado cuando participa un nodo dorado)
    for (let i = 0; i < len; i++) {
      const vi = vecinos[i];
      if (vi.length < 2) continue;
      const a = nodos[i];
      for (let u = 0; u < vi.length; u++) {
        const j = vi[u][0], dab2 = vi[u][1];
        const b = nodos[j];
        for (let v = u + 1; v < vi.length; v++) {
          const k = vi[v][0], dac2 = vi[v][1];
          const c = nodos[k];
          const dxbc = b.x - c.x, dybc = b.y - c.y;
          const dbc2 = dxbc * dxbc + dybc * dybc;
          if (dbc2 >= maxDist2) continue;
          const f = 1 - Math.sqrt(Math.max(dab2, dac2, dbc2)) / maxDist;
          const esDorado = (a.tipo === 3 || b.tipo === 3) && (b.tipo === 3 || c.tipo === 3);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
          ctx.closePath();
          ctx.fillStyle = esDorado
            ? "rgba(201, 162, 74, " + (f * 0.11 * factor).toFixed(3) + ")"
            : "rgba(123, 44, 191, " + (f * 0.105 * factor).toFixed(3) + ")";
          ctx.fill();
        }
      }
    }

    // Líneas entre nodos y hacia el cursor
    for (let i = 0; i < len; i++) {
      const p = nodos[i];
      if (mouse.activo) {
        const dmx = mouse.x - p.x, dmy = mouse.y - p.y;
        const dm2 = dmx * dmx + dmy * dmy;
        if (dm2 < cursorDist2) {
          const f = 1 - Math.sqrt(dm2) / cursorDist;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = p.tipo === 3
            ? "rgba(201, 162, 74, " + (f * 0.34 * factor).toFixed(3) + ")"
            : "rgba(85, 0, 122, " + (f * 0.30 * factor).toFixed(3) + ")";
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }
      const vi = vecinos[i];
      for (let u = 0; u < vi.length; u++) {
        const q = nodos[vi[u][0]];
        const d2 = vi[u][1];
        const f = 1 - Math.sqrt(d2) / maxDist;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = (p.tipo === 3 && q.tipo === 3)
          ? "rgba(201, 162, 74, " + (f * 0.28 * factor).toFixed(3) + ")"
          : "rgba(123, 44, 191, " + (f * 0.22 * factor).toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Partículas y figuras geométricas
    for (let i = 0; i < len; i++) {
      dibujarForma(nodos[i]);
    }
    ctx.globalAlpha = 1;
  }

  function puedeAnimar() {
    return !reducir && !document.hidden && !desplazando;
  }

  function programar() {
    if (!puedeAnimar() || raf) return;
    raf = requestAnimationFrame(bucle);
  }

  function bucle(ahora) {
    raf = 0;
    if (!puedeAnimar()) return;
    if (ahora - ultimo >= INTERVALO - 1) {
      ultimo = ahora;
      dibujar();
    }
    programar();
  }

  function pausarPorDesplazamiento() {
    desplazando = true;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    clearTimeout(tScroll);
    tScroll = setTimeout(() => {
      desplazando = false;
      programar();
    }, 140);
  }

  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.activo = true; }, { passive: true });
  window.addEventListener("mouseleave", () => { mouse.activo = false; });
  window.addEventListener("scroll", pausarPorDesplazamiento, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    } else {
      programar();
    }
  });
  let tRes;
  let anchoPrevio = window.innerWidth;
  window.addEventListener("resize", () => {
    clearTimeout(tRes);
    tRes = setTimeout(() => {
      // En móvil, mostrar/ocultar la barra del navegador cambia sólo la altura: no reiniciar la constelación.
      if (window.innerWidth === anchoPrevio && Math.abs(window.innerHeight - h) < 140 && nodos.length) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        h = window.innerHeight;
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fondo = ctx.createLinearGradient(0, 0, w, h);
        fondo.addColorStop(0, "#fcfafe");
        fondo.addColorStop(0.55, "#f7f2fb");
        fondo.addColorStop(1, "#efe5f7");
        dibujar();
        return;
      }
      anchoPrevio = window.innerWidth;
      init();
      dibujar();
    }, 150);
  }, { passive: true });
  init();
  dibujar();
  programar();
})();

/* ---------------- Diálogo: variables de la máxima desagregación ---------------- */
(function initDialogoDesagregacion() {
  const dlg = document.getElementById("dialogo-desagregacion");
  if (!dlg) return;
  let origen = null;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-dialogo]");
    if (b) {
      e.preventDefault(); e.stopPropagation();
      const d = document.getElementById(b.dataset.dialogo);
      if (!d) return;
      origen = b;
      if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
      document.body.classList.add("modal-abierto");
      const c = d.querySelector("[data-cerrar-dialogo]");
      if (c) c.focus();
      return;
    }
    if (e.target.closest("[data-cerrar-dialogo]")) { const d = e.target.closest("dialog"); if (d) d.close ? d.close() : d.removeAttribute("open"); return; }
    if (e.target.tagName === "DIALOG" && e.target.open) {
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });
  document.querySelectorAll("dialog.dialogo-cristal").forEach((d) => { d.addEventListener("close", () => { document.body.classList.remove("modal-abierto"); if (origen) { origen.focus(); origen = null; } }); });
})();

/* ===== Mejoras visuales: botones flotantes “Subir al cajón actual” (↑) y “Subir al inicio” (⇈) ===== */
(() => {
  "use strict";
  const iniciar = () => {
    const barra = document.querySelector(".topbar");
    const grupo = document.getElementById("btn-subir-grupo");
    const subirCajon = document.getElementById("btn-subir-cajon");
    const subirInicio = document.getElementById("btn-subir");
    const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pendiente = false;
    let ultimoCajon = null;

    document.addEventListener("toggle", (e) => {
      const det = e.target;
      if (det && det.tagName === "DETAILS" && det.open && det.closest("main") && !det.closest("dialog")) {
        ultimoCajon = det;
      }
    }, true);

    const profundidad = (el) => {
      let d = 0, p = el.parentElement;
      while (p) { if (p.tagName === "DETAILS") d++; p = p.parentElement; }
      return d;
    };

    const buscarCajonActual = () => {
      const panel = document.querySelector("main .panel:not([hidden])");
      if (!panel) return null;
      const altoBarra = (barra ? barra.getBoundingClientRect().height : 0) + 10;
      const abiertos = Array.from(panel.querySelectorAll("details[open]")).filter((d) => !d.closest("dialog"));
      if (!abiertos.length) return null;

      /* Candidatos cuyo contenido cubre la línea debajo de la barra superior y cuyo inicio ya quedó arriba */
      const cubren = abiertos.filter((d) => {
        const r = d.getBoundingClientRect();
        return r.top < altoBarra - 16 && r.bottom > altoBarra + 24;
      });
      if (cubren.length) {
        cubren.sort((a, b) => profundidad(b) - profundidad(a) || b.getBoundingClientRect().top - a.getBoundingClientRect().top);
        return cubren[0];
      }

      /* Si no hay uno que cruce exactamente la barra, tomar el último abierto que esté por encima del scroll actual */
      const arriba = abiertos.filter((d) => d.getBoundingClientRect().top < altoBarra - 16);
      if (arriba.length) {
        arriba.sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top);
        return arriba[0];
      }

      if (ultimoCajon && ultimoCajon.open && panel.contains(ultimoCajon)) return ultimoCajon;
      return null;
    };

    const timersEtq = new WeakMap();
    const setVis = (btn, visible) => {
      if (!btn) return;
      const estabaVisible = btn.classList.contains("visible");
      btn.classList.toggle("visible", visible);
      btn.setAttribute("aria-hidden", visible ? "false" : "true");
      btn.tabIndex = visible ? 0 : -1;
      if (visible && !estabaVisible) {
        btn.classList.add("con-etq");
        const prevT = timersEtq.get(btn);
        if (prevT) window.clearTimeout(prevT);
        timersEtq.set(btn, window.setTimeout(() => {
          btn.classList.remove("con-etq");
          timersEtq.delete(btn);
        }, 3000));
      } else if (!visible && estabaVisible) {
        const prevT = timersEtq.get(btn);
        if (prevT) window.clearTimeout(prevT);
        timersEtq.delete(btn);
        btn.classList.remove("con-etq");
      }
    };

    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const mostrarInicio = y > 260;
      const cajon = buscarCajonActual();
      const mostrarCajon = Boolean(cajon) && y > 180;

      setVis(subirInicio, mostrarInicio);
      if (subirCajon) {
        subirCajon.hidden = !mostrarCajon;
        setVis(subirCajon, mostrarCajon);
      }

      if (grupo) {
        const pie = document.querySelector(".footer");
        if (pie && (mostrarInicio || mostrarCajon)) {
          const solape = Math.max(0, window.innerHeight - pie.getBoundingClientRect().top);
          grupo.style.bottom = solape > 0 ? Math.round(solape + 14) + "px" : "";
        } else {
          grupo.style.bottom = "";
        }
      }
    };

    const alDesplazar = () => { if (!pendiente) { pendiente = true; window.requestAnimationFrame(actualizar); } };
    window.addEventListener("scroll", alDesplazar, { passive: true });
    window.addEventListener("resize", alDesplazar, { passive: true });
    document.addEventListener("toggle", alDesplazar, true);

    if (subirCajon) {
      subirCajon.addEventListener("click", () => {
        const behavior = reducido ? "auto" : "smooth";
        const cajon = buscarCajonActual();
        if (cajon) {
          const altoBarra = barra ? barra.getBoundingClientRect().height : 0;
          const objetivo = Math.max(0, Math.round(cajon.getBoundingClientRect().top + window.scrollY - altoBarra - 10));
          window.scrollTo({ top: objetivo, behavior });
          const sum = cajon.querySelector(":scope > summary");
          if (sum && sum.focus) sum.focus({ preventScroll: true });
          return;
        }
        window.scrollTo({ top: 0, behavior });
      });
    }

    if (subirInicio) {
      subirInicio.addEventListener("click", () => {
        const behavior = reducido ? "auto" : "smooth";
        window.scrollTo({ top: 0, behavior });
        const activa = document.querySelector('.tab[aria-selected="true"]');
        if (activa) activa.focus({ preventScroll: true });
      });
    }

    actualizar();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();


/* === PULIDO VISUAL: progreso de lectura y scroll-reveal === */
(function () {
  const barra = document.getElementById("barra-lectura");
  let rafId = 0;
  function actualizarBarra() {
    rafId = 0;
    if (!barra) return;
    const doc = document.documentElement;
    const max = Math.max(0, doc.scrollHeight - window.innerHeight);
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    barra.style.width = pct.toFixed(2) + "%";
  }
  function solicitarBarra() {
    if (!rafId) rafId = requestAnimationFrame(actualizarBarra);
  }
  window.addEventListener("scroll", solicitarBarra, { passive: true });
  window.addEventListener("resize", solicitarBarra, { passive: true });
  window._actualizarBarraLectura = solicitarBarra;

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SELECTOR = ".audit-item, .hallazgos-cal details.ped-sub, .autor-card, .acerca-hero, .linea-tiempo .hito, .dl-group, .post";
  let io = null;

  function prepararRevelado(raiz) {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-reveal");
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -30px 0px", threshold: 0.04 });
    }
    const scope = raiz || document;
    const items = Array.from(scope.querySelectorAll(SELECTOR));
    items.forEach((el, idx) => {
      if (!el.classList.contains("revelar")) {
        el.classList.add("revelar");
        el.style.setProperty("--rev-delay", Math.min((idx % 5) * 45, 180) + "ms");
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.add("visible");
      } else if (!el.classList.contains("visible")) {
        io.observe(el);
      }
    });
  }

  window._refrescarRevelado = (pan) => {
    requestAnimationFrame(() => prepararRevelado(pan));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { prepararRevelado(document); actualizarBarra(); });
  } else {
    prepararRevelado(document);
    actualizarBarra();
  }
  window.addEventListener("load", () => { prepararRevelado(document); actualizarBarra(); });
})();


/* === Diálogo de información cartográfica del mapa === */
(() => {
  const initMapaInfo = () => {
    const dlg = document.getElementById("dialogo-mapa-info");
    if (!dlg) return;
    document.querySelectorAll("[data-abrir-mapa-info]").forEach((btn) => {
      btn.addEventListener("click", () => { if (typeof dlg.showModal === "function") dlg.showModal(); });
    });
    dlg.querySelectorAll("[data-cerrar-dlg]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMapaInfo);
  else initMapaInfo();
})();


/* === Controles de zoom y arrastre en mapas SVG === */
(() => {
  const BASE_W = 960, BASE_H = 600, MIN_Z = 1, MAX_Z = 4.5, STEP = 1.45;

  function initZoomMapa(ctrl) {
    const svg = document.getElementById(ctrl.dataset.zoomFor);
    if (!svg) return;
    const box = svg.closest(".map-canvas-box");
    const btnIn = ctrl.querySelector('[data-zoom="in"]');
    const btnOut = ctrl.querySelector('[data-zoom="out"]');
    const btnReset = ctrl.querySelector('[data-zoom="reset"]');

    let z = 1, vx = 0, vy = 0;

    function clampView() {
      const vw = BASE_W / z, vh = BASE_H / z;
      vx = Math.min(Math.max(0, vx), BASE_W - vw);
      vy = Math.min(Math.max(0, vy), BASE_H - vh);
      svg.setAttribute("viewBox", vx.toFixed(1) + " " + vy.toFixed(1) + " " + vw.toFixed(1) + " " + vh.toFixed(1));
      if (btnIn) btnIn.disabled = z >= MAX_Z - 0.05;
      if (btnOut) btnOut.disabled = z <= MIN_Z + 0.01;
      if (btnReset) btnReset.disabled = z <= MIN_Z + 0.01;
      if (box) box.classList.toggle("zoom-activo", z > 1.01);
    }

    function zoomPor(factor) {
      const nuevoZ = Math.min(MAX_Z, Math.max(MIN_Z, z * factor));
      if (Math.abs(nuevoZ - z) < 0.001) return;
      const cx = vx + (BASE_W / z) / 2;
      const cy = vy + (BASE_H / z) / 2;
      z = nuevoZ;
      vx = cx - (BASE_W / z) / 2;
      vy = cy - (BASE_H / z) / 2;
      clampView();
    }

    if (btnIn) btnIn.addEventListener("click", () => zoomPor(STEP));
    if (btnOut) btnOut.addEventListener("click", () => zoomPor(1 / STEP));
    if (btnReset) btnReset.addEventListener("click", () => { z = 1; vx = 0; vy = 0; clampView(); });

    let arrastrando = false, movio = false, px0 = 0, py0 = 0, vx0 = 0, vy0 = 0;
    svg.addEventListener("pointerdown", (e) => {
      if (z <= 1.01 || e.button !== 0) return;
      arrastrando = true; movio = false;
      px0 = e.clientX; py0 = e.clientY; vx0 = vx; vy0 = vy;
      if (box) box.classList.add("arrastrando");
    });
    window.addEventListener("pointermove", (e) => {
      if (!arrastrando) return;
      const dx = e.clientX - px0, dy = e.clientY - py0;
      if (Math.hypot(dx, dy) > 5) movio = true;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const vw = BASE_W / z, vh = BASE_H / z;
      vx = vx0 - (dx / rect.width) * vw;
      vy = vy0 - (dy / rect.height) * vh;
      clampView();
    }, { passive: true });
    window.addEventListener("pointerup", () => {
      if (!arrastrando) return;
      arrastrando = false;
      if (box) box.classList.remove("arrastrando");
    });
    svg.addEventListener("click", (e) => {
      if (movio) { e.stopPropagation(); e.preventDefault(); movio = false; }
    }, true);

    clampView();
  }

  const iniciar = () => document.querySelectorAll(".map-zoom-ctrl").forEach(initZoomMapa);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();

/* Ilustraciones: animación de 3.5 s “trazo en tinta → acuarela” al abrir cada hito o ejemplo internacional */
(function () {
  const SEL = 'details.hito-d, details.ped-sub.intl';
  const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  document.addEventListener('toggle', function (e) {
    const el = e.target;
    if (!(el instanceof HTMLDetailsElement) || !el.matches(SEL)) return;
    el.classList.remove('ilus-anima');
    if (!el.open || (reduce && reduce.matches)) return;
    const imgs = el.querySelectorAll('.hito-figura img, .hito-complemento img');
    if (!imgs.length) return;
    imgs.forEach(function (img) { img.loading = 'eager'; });
    void el.offsetWidth;
    el.classList.add('ilus-anima');
  }, true);
  document.addEventListener('animationend', function (e) {
    if (e.animationName !== 'ilus-trazo-acuarela') return;
    const d = e.target.closest('details');
    if (!d) return;
    const running = Array.from(d.querySelectorAll('.hito-figura img, .hito-complemento img')).some(function (img) {
      return img.getAnimations && img.getAnimations().some(function (a) { return a.playState === 'running'; });
    });
    if (!running) d.classList.remove('ilus-anima');
  }, true);
})();

/* ===== Fecha y entidad de visita en la barra superior ===== */
(() => {
  "use strict";
  const el = document.getElementById("topbar-fecha");
  if (!el) return;
  const hoy = new Date();
  const fecha = new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(hoy);

  const pintar = (lugar) => {
    el.textContent = lugar ? `${lugar}, ${fecha}` : fecha;
  };

  const CACHE_KEY = "jcla_visita_region_v1";
  try {
    const guardada = sessionStorage.getItem(CACHE_KEY);
    if (guardada) {
      pintar(guardada);
      return;
    }
  } catch (_) {}

  pintar("");

  const consultar = async (url, extraer) => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
    try {
      const res = await fetch(url, { signal: ctrl ? ctrl.signal : undefined, cache: "no-store" });
      if (!res.ok) return "";
      const data = await res.json();
      return (extraer(data) || "").trim();
    } catch (_) {
      return "";
    } finally {
      if (t) clearTimeout(t);
    }
  };

  (async () => {
    let region = await consultar("https://ipwho.is/?fields=success,region,country", (d) =>
      d && d.success !== false ? (d.region || d.country || "") : ""
    );
    if (!region) {
      region = await consultar("https://get.geojs.io/v1/ip/geo.json", (d) =>
        d ? (d.region || d.country || "") : ""
      );
    }
    if (region) {
      try { sessionStorage.setItem(CACHE_KEY, region); } catch (_) {}
      pintar(region);
    }
  })();
})();

/* ===== Desplazamiento horizontal de pestañas (móvil táctil y escritorio angosto) ===== */
(() => {
  "use strict";
  const strip = document.getElementById("tabs-in");
  const prev = document.getElementById("tabs-prev");
  const next = document.getElementById("tabs-next");
  if (!strip || !prev || !next) return;

  const sync = () => {
    const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
    const hayOverflow = maxScroll > 4;
    prev.hidden = !hayOverflow || strip.scrollLeft <= 2;
    next.hidden = !hayOverflow || strip.scrollLeft >= maxScroll - 2;
  };

  prev.addEventListener("click", () => {
    strip.scrollBy({ left: -Math.max(160, Math.round(strip.clientWidth * 0.55)), behavior: "smooth" });
  });
  next.addEventListener("click", () => {
    strip.scrollBy({ left: Math.max(160, Math.round(strip.clientWidth * 0.55)), behavior: "smooth" });
  });

  strip.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync, { passive: true });

  /* En escritorio, la rueda vertical sobre la barra desplaza horizontalmente si hay overflow */
  strip.addEventListener("wheel", (e) => {
    if (strip.scrollWidth <= strip.clientWidth + 4) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      strip.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  /* Al elegir una pestaña, asegurar que quede completamente visible */
  strip.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (btn && btn.scrollIntoView) {
      btn.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(sync).observe(strip);
  }
  sync();
})();

/* ===== Al abrir cualquier cajón o subcajón (<details>), ubicarlo justo debajo de la barra superior ===== */
(() => {
  "use strict";
  let listo = false;
  window.setTimeout(() => { listo = true; }, 350);

  const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rafId = 0;
  let resumenManual = null;
  let tiempoResumenManual = 0;
  document.addEventListener("click", (e) => {
    const resumen = e.target.closest && e.target.closest("#ox-panel-flujo summary");
    if (resumen) {
      resumenManual = resumen.parentElement;
      tiempoResumenManual = performance.now();
    }
  }, true);
  ["input", "change", "click"].forEach((tipo) => {
    document.addEventListener(tipo, (e) => {
      const t = e.target;
      if (!(t instanceof Element) || !t.closest("#ox-panel-flujo")) return;
      const campo = t.closest("input, select, textarea") || (tipo === "click" && t.closest("label"));
      if (!campo) return;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }, true);
  });

  document.addEventListener("toggle", (e) => {
    if (!listo) return;
    const det = e.target;
    if (!det || det.tagName !== "DETAILS" || !det.open) return;
    if (!det.isConnected || !det.closest("main") || det.closest("#ox-ficha")) return;
    /* Llenar el recorrido guiado no debe mover la página. */
    if (det.closest("#ox-panel-flujo")) {
      const manual = det === resumenManual && performance.now() - tiempoResumenManual < 1000;
      if (!manual) return;
      resumenManual = null;
    }

    /* Si el <details> está dentro de un diálogo modal, desplazar sólo dentro del diálogo */
    const dlg = det.closest("dialog");
    if (dlg) {
      if (det.scrollIntoView) det.scrollIntoView({ block: "start", behavior: reducido ? "auto" : "smooth" });
      return;
    }

    /* Solo si el panel que contiene este cajón está visible */
    const panel = det.closest(".panel");
    if (panel && panel.hidden) return;

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (!det.open || !det.isConnected) return;
        const barra = document.querySelector(".topbar");
        const altoBarra = barra ? barra.getBoundingClientRect().height : 0;
        const margen = 10;
        const objetivo = Math.max(0, Math.round(det.getBoundingClientRect().top + window.scrollY - altoBarra - margen));
        window.scrollTo({ top: objetivo, behavior: reducido ? "auto" : "smooth" });
      });
    });
  }, true);
})();

/* Ilustración del concepto de Amnistía: revelado al aparecer */
(() => {
  const arte = document.querySelector("#que-es-la-ley-de-amnistia .qa-concepto-arte");
  if (!arte) return;
  const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducido) { arte.classList.add("qa-arte-visible"); return; }
  document.documentElement.classList.add("qa-arte-js");
  const detalles = arte.closest("details");
  let io = null;
  const visible = () => arte.classList.contains("qa-arte-visible");
  const enPantalla = () => {
    if (detalles && !detalles.open) return false;
    const r = arte.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < window.innerHeight * 0.95 && r.bottom > 0;
  };
  const revelar = () => {
    if (visible()) return;
    arte.classList.add("qa-arte-visible");
    if (io) io.unobserve(arte);
  };
  const revisar = () => { if (!visible() && enPantalla()) revelar(); };
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => { if (en.isIntersecting && (!detalles || detalles.open)) revelar(); });
    }, { threshold: 0.15, rootMargin: "0px 0px -20px 0px" });
    io.observe(arte);
  }
  document.addEventListener("toggle", (e) => {
    const t = e.target;
    if (t instanceof HTMLDetailsElement && t.contains(arte) && t.open) {
      requestAnimationFrame(() => requestAnimationFrame(revisar));
      setTimeout(revisar, 350);
    }
  }, true);
  window.addEventListener("hashchange", () => setTimeout(revisar, 300));
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest('[role="tab"], .tab, .tabs')) setTimeout(revisar, 400);
  }, true);
  window.addEventListener("load", () => setTimeout(revisar, 300));
  // Respaldo: si la ilustración está en pantalla y no se reveló, mostrarla igualmente
  setTimeout(() => { if (!visible() && enPantalla()) revelar(); }, 2500);
  revisar();
})();

/* ---------------- GEN-45: micro-animaciones de los íconos de los cajones principales ---------------- */
(() => {
  const SEL = "#que-es-la-ley-de-amnistia details.ped > summary > .ped-ico-anim, #amnistia-federal > details.fed-sec > summary > .ped-ico-anim, #resultados details.ped > summary > .ped-ico-anim, #acerca-del-sitio details.ped > summary > .ped-ico-anim";
  const iconos = Array.from(document.querySelectorAll(SEL));
  if (!iconos.length) return;
  const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  if ((mq && mq.matches) || !("IntersectionObserver" in window)) return; // estado final estático
  const raiz = document.documentElement;
  raiz.classList.add("ped-ico-js");
  iconos.forEach((el) => el.classList.add("ped-ico-arm"));
  const hechos = new WeakSet();
  const enPanelVisible = (el) => {
    const panel = el.closest(".panel");
    return !panel || !panel.hidden;
  };
  const reproducir = (lista) => {
    lista.sort((a, b) => iconos.indexOf(a) - iconos.indexOf(b));
    lista.forEach((el, i) => {
      if (hechos.has(el)) return;
      hechos.add(el);
      el.style.setProperty("--ico-delay", Math.min(i, 5) * 110 + "ms");
      el.classList.add("ped-ico-play");
      io.unobserve(el);
    });
  };
  const io = new IntersectionObserver((entradas) => {
    reproducir(entradas.filter((en) => en.isIntersecting && enPanelVisible(en.target)).map((en) => en.target));
  }, { threshold: 0.3, rootMargin: "0px 0px -10px 0px" });
  iconos.forEach((el) => io.observe(el));
  // Al cambiar de pestaña: revisar los íconos visibles del panel recién mostrado
  const revisar = () => {
    const pend = iconos.filter((el) => {
      if (hechos.has(el) || !enPanelVisible(el)) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.top < window.innerHeight * 0.95 && r.bottom > 0;
    });
    if (pend.length) reproducir(pend);
  };
  window.addEventListener("hashchange", () => setTimeout(revisar, 120));
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest(".tab, [role=\"tab\"]")) setTimeout(revisar, 160);
  }, true);
  window.addEventListener("load", () => setTimeout(revisar, 200));
  if (mq && mq.addEventListener) mq.addEventListener("change", (e) => { if (e.matches) { raiz.classList.remove("ped-ico-js"); } });
  setTimeout(revisar, 250);
})();

/* === Diálogo del Segundo Transitorio de la Ley de Amnistía === */
(() => {
  const init = () => {
    const dlg = document.getElementById("dialogo-segundo-transitorio");
    const btn = document.getElementById("abrir-segundo-transitorio");
    if (!dlg || !btn) return;
    btn.addEventListener("click", () => dlg.showModal());
    dlg.querySelectorAll("[data-cerrar-transitorio]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => btn.focus());
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* ===== Compartir la página y resaltado del corte de las cifras ===== */
(() => {
  "use strict";
  const SITIO = "https://josedejesusgc.github.io/justiciaconleydeamnistia/";
  const RUTAS_COMPARTIR = ["antecedentes", "federal", "estatal", "resultados", "acerca"];
  function urlCompartir() {
    const partes = location.pathname.replace(/\/index\.html$/, "/").split("/").filter(Boolean);
    const ultima = partes[partes.length - 1];
    return SITIO;
  }
  const grupo = document.querySelector(".footer-share");
  if (grupo) {
    const estado = grupo.querySelector(".footer-share-estado");
    let temporizador = 0;
    const avisar = (texto) => {
      if (!estado) return;
      estado.textContent = texto;
      clearTimeout(temporizador);
      temporizador = setTimeout(() => { estado.textContent = ""; }, 2600);
    };
    const actualizar = () => {
      const url = urlCompartir();
      const titulo = "Conoce el sitio Justicia con Ley de Amnistía: investigación y datos abiertos sobre cómo se ha aplicado la Ley de Amnistía en México.";
      const enlace = (red) => url + "?ref=" + red;
      const x = grupo.querySelector('[data-compartir="x"]');
      const li = grupo.querySelector('[data-compartir="linkedin"]');
      if (x) x.href = "https://x.com/intent/post?text=" + encodeURIComponent(titulo) + "&url=" + encodeURIComponent(url) + "&via=josedejesusgc";
      if (li) li.href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(enlace("linkedin"));
      const fb = grupo.querySelector('[data-compartir="facebook"]');
      const wa = grupo.querySelector('[data-compartir="whatsapp"]');
      if (fb) fb.href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(enlace("facebook"));
      if (wa) wa.href = "https://wa.me/?text=" + encodeURIComponent(titulo + " " + enlace("whatsapp"));
    };
    actualizar();
    window.addEventListener("popstate", actualizar);
    document.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest(".tab")) setTimeout(actualizar, 0);
    });
    grupo.querySelectorAll('[data-compartir="x"],[data-compartir="linkedin"],[data-compartir="facebook"],[data-compartir="whatsapp"]').forEach((a) => a.addEventListener("click", actualizar));

    const xBtn = grupo.querySelector('[data-compartir="x"]');
    const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (xBtn && esMovil) xBtn.addEventListener("click", (e) => {
      e.preventDefault();
      actualizar();
      const web = xBtn.href;
      const msg = "Conoce el sitio Justicia con Ley de Amnistía: investigación y datos abiertos sobre cómo se ha aplicado la Ley de Amnistía en México. " + urlCompartir() + " vía @josedejesusgc";
      let salio = false;
      const alOcultar = () => { if (document.hidden) salio = true; };
      document.addEventListener("visibilitychange", alOcultar);
      window.addEventListener("pagehide", alOcultar);
      window.location.href = "twitter://post?message=" + encodeURIComponent(msg);
      setTimeout(() => {
        document.removeEventListener("visibilitychange", alOcultar);
        window.removeEventListener("pagehide", alOcultar);
        if (!salio && !document.hidden) window.location.href = web;
      }, 1500);
    });

    const fbBtn = grupo.querySelector('[data-compartir="facebook"]');
    if (fbBtn) fbBtn.addEventListener("click", () => {
      const texto = "Conoce el sitio Justicia con Ley de Amnistía: investigación y datos abiertos sobre cómo se ha aplicado la Ley de Amnistía en México.";
      let ok = false;
      try {
        const t = document.createElement("textarea");
        t.value = texto;
        t.setAttribute("readonly", "");
        t.style.position = "fixed";
        t.style.opacity = "0";
        document.body.appendChild(t);
        t.select();
        ok = document.execCommand("copy");
        t.remove();
      } catch (_) {}
      if (!ok && navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(() => avisar("Texto copiado: pégalo en tu publicación de Facebook"), () => {});
      }
      if (ok) avisar("Texto copiado: pégalo en tu publicación de Facebook");
    });

    const copiar = grupo.querySelector('[data-compartir="copiar"]');
    if (copiar) copiar.addEventListener("click", async () => {
      const url = urlCompartir();
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
          ok = true;
        }
      } catch (_) {}
      if (!ok) {
        try {
          const t = document.createElement("textarea");
          t.value = url;
          t.setAttribute("readonly", "");
          t.style.position = "fixed";
          t.style.opacity = "0";
          document.body.appendChild(t);
          t.select();
          ok = document.execCommand("copy");
          t.remove();
        } catch (_) {}
      }
      avisar(ok ? "Enlace copiado" : "No se pudo copiar el enlace");
    });

    const nativo = grupo.querySelector('[data-compartir="nativo"]');
    if (nativo && typeof navigator.share === "function") {
      nativo.hidden = false;
      nativo.addEventListener("click", async () => {
        try {
          await navigator.share({ title: "Justicia con Ley de Amnistía", text: "Conoce el sitio Justicia con Ley de Amnistía: investigación y datos abiertos sobre cómo se ha aplicado la Ley de Amnistía en México.", url: urlCompartir() + "?ref=compartir" });
        } catch (_) {}
      });
    }
  }

  const cortes = Array.from(document.querySelectorAll(".section-head .corte-destacado"));
  if (cortes.length) {
    const reducido = () => document.documentElement.classList.contains("acc-estatico") ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!reducido() && "IntersectionObserver" in window) {
      cortes.forEach((c) => c.classList.add("corte-animar"));
      const io = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("corte-visible");
          io.unobserve(en.target);
        });
      }, { threshold: 0.6 });
      cortes.forEach((c) => io.observe(c));
    }
  }
})();

/* ===== Atribución al copiar fragmentos del sitio ===== */
(function () {
  "use strict";
  document.addEventListener("copy", (e) => {
    const act = document.activeElement;
    if (act && (act.tagName === "TEXTAREA" || act.tagName === "INPUT" || act.isContentEditable)) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const texto = sel.toString();
    if (!texto.trim() || !e.clipboardData) return;
    const url = location.origin + location.pathname;
    const pie = "Obtenido de Justicia con Ley de Amnistía: " + url;
    const cont = document.createElement("div");
    for (let i = 0; i < sel.rangeCount; i++) cont.appendChild(sel.getRangeAt(i).cloneContents());
    const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    e.clipboardData.setData("text/plain", texto + "\n\n" + pie);
    e.clipboardData.setData("text/html", cont.innerHTML + '<p>Obtenido de Justicia con Ley de Amnistía: <a href="' + esc(url) + '">' + esc(url) + "</a></p>");
    e.preventDefault();
  });
})();

