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

const DB = {};
async function cargar(nombre) {
  const r = await fetch("datos/json/" + nombre);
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
async function cargarCSV(ruta) { const r = await fetch(ruta); if (!r.ok) throw new Error(ruta); return parseCSV(await r.text()); }
function descargarCSV(nombre, cols, filas) {
  const q = (v) => { v = v === null || v === undefined ? "" : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const txt = "\ufeff" + [cols.join(","), ...filas.map((f) => cols.map((c) => q(f[c])).join(","))].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv;charset=utf-8" }));
  a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------------- Pestañas ---------------- */
const TABS = ["seguimiento", "calificaciones", "silalerm", "blog"];
function activarTab(nombre, actualizarHash = true) {
  if (!TABS.includes(nombre)) nombre = "seguimiento";
  $$(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.tab === nombre ? "true" : "false"));
  $$(".panel").forEach((p) => { p.hidden = p.id !== nombre; });
  if (actualizarHash) history.replaceState(null, "", "#" + nombre);
  window.dispatchEvent(new Event("resize"));
}
$$(".tab").forEach((t) => t.addEventListener("click", () => { activarTab(t.dataset.tab); window.scrollTo({ top: 0 }); }));
window.addEventListener("hashchange", () => activarTab(location.hash.replace("#", ""), false));
$$(".subtab").forEach((b) => b.addEventListener("click", () => {
  $$(".subtab").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
  ["marco", "informes", "pnt"].forEach((k) => { $("#sub-" + k).hidden = k !== b.dataset.sub; });
}));

/* ---------------- Tooltip ---------------- */
const tip = $("#tooltip");
function tipShow(e, html) { tip.innerHTML = html; tip.hidden = false; tipMove(e); }
function tipMove(e) { tip.style.left = Math.min(e.clientX + 14, window.innerWidth - 270) + "px"; tip.style.top = (e.clientY + 14) + "px"; }
function tipHide() { tip.hidden = true; }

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
    p.addEventListener("click", () => opts.onClick(cve));
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); opts.onClick(cve); } });
    p.addEventListener("mousemove", (e) => tipShow(e, opts.tooltip(cve)));
    p.addEventListener("mouseleave", tipHide);
    svg.appendChild(p);
    if (opts.etiqueta) {
      const t = opts.etiqueta(cve);
      if (t) { const [x, y] = pr.centro(f.geometry); const tx = document.createElementNS(NS, "text"); tx.setAttribute("x", x.toFixed(1)); tx.setAttribute("y", (y + 3).toFixed(1)); tx.setAttribute("class", "lbl"); tx.setAttribute("data-cve", cve); tx.textContent = t; svg.appendChild(tx); }
    }
  });
}
function colorearMapa(svg, colorFn, sel) {
  $$("path.estado", svg).forEach((p) => { p.setAttribute("fill", colorFn(p.dataset.cve)); p.classList.toggle("sel", p.dataset.cve === sel); });
  if (svg.id === "mapa-cal") $$("text.lbl", svg).forEach((t) => { const n = conteoCalMapa(t.dataset.cve); t.textContent = n ? String(n) : ""; });
}
const titulo = (s) => (s || "").toLowerCase().replace(/(^|\s)(\S)/g, (m) => m.toUpperCase()).replace(/\b(De|Del|La|Las)\b/g, (m) => m.toLowerCase());
function nombreEnt(cve) { const e = DB.sil.find((x) => x.cve_ent === cve); return e ? e.entidad_federativa : cve; }

/* ======================= 1. SEGUIMIENTO ======================= */
const ANEXO_NOMBRES = { lista_procedentes_retirados_5ta_reconsideracion: "Procedentes retirados de la 5ª (reconsideración)", lista_procedentes: "Lista de procedentes", lista_improcedentes: "Lista de improcedentes", lista_expedientes_concluidos: "Expedientes concluidos", lista_expedientes_reserva_inactividad: "Expedientes en reserva por inactividad", lista_expedientes_reserva: "Expedientes en reserva", lista_solicitudes_desechadas: "Solicitudes desechadas", acuerdo_modificacion_lineamientos: "Acuerdo de modificación de lineamientos" };
function nombreAnexo(ruta) { const k = ruta.replace(/^.*\/S\d\d_/, "").replace(/\.pdf$/, ""); return ANEXO_NOMBRES[k] || k.replace(/_/g, " "); }
function renderSeguimiento() {
  const S = DB.sesiones, E = DB.estatus;
  const g = (c) => (E.find((r) => r.concepto === c && r.fecha_corte === "2026-08-31") || {}).valor_numerico;
  const conDatos = S.filter((s) => s.total_sesion_informe !== null);
  const suma = (fn) => conDatos.reduce((a, s) => a + fn(s), 0);
  const kpis = [
    [g("Solicitudes de amnistía recibidas (acumulado)"), "Solicitudes recibidas"],
    [g("Solicitudes analizadas y determinadas por la Comisión (acumulado, 17 sesiones)"), "Determinadas por la Comisión"],
    [suma((s) => s.personas_procedentes), "Procedentes"],
    [suma((s) => s.total_sesion_informe - s.personas_procedentes - s.concluidas_stca), "Improcedentes"],
    [suma((s) => s.concluidas_stca), "Concluidas (STCA)"],
    [S.length, "Sesiones (" + S.filter((s) => s.tipo_sesion === "ordinaria").length + " ordinarias y " + S.filter((s) => s.tipo_sesion === "extraordinaria").length + " extraordinarias)"],
  ];
  $("#kpis-federal").innerHTML = kpis.map(([v, l]) => '<div class="kpi"><div class="v">' + fmt(v) + '</div><div class="l">' + l + "</div></div>").join("") +
    '<p class="muted small" style="grid-column:1/-1;margin:0">Cifras al 31/08/2026. Procedentes, improcedentes y concluidas: totales de la Tabla 1 del Informe Anual 2026.</p>';

  $("#tabla-sesiones tbody").innerHTML = S.map((s) => {
    const tot = s.total_sesion_informe;
    const proc = s.personas_procedentes;
    const impr = tot === null ? null : tot - proc - s.concluidas_stca;
    const anexos = (s.anexos_actas_github || "").split("|").filter(Boolean);
    const acta = (s.archivo_acta_github ? link(s.archivo_acta_github, s.id_sesion === "S06" || !/minuta/.test(s.archivo_acta_github) ? "Acta" : "Minuta") : '<span class="muted">Pendiente</span>') +
      (anexos.length ? '<ul class="anexos-lista">' + anexos.map((a) => "<li>" + link(a, nombreAnexo(a)) + "</li>").join("") + "</ul>" : "");
    return '<tr class="' + (s.inconsistencia_detectada === "si" ? "flag" : "") + '">' +
      "<td><strong>" + s.id_sesion + "</strong></td><td>" + esc(s.nombre_sesion) + "</td><td>" + fecha(s.fecha_iso) + "</td>" +
      '<td class="num">' + fmt(proc) + '</td><td class="num">' + fmt(impr) + '</td><td class="num">' + fmt(s.concluidas_stca) + '</td><td class="num"><strong>' + fmt(tot) + "</strong></td>" +
      "<td>" + (s.url_comunicado_prensa ? link(s.url_comunicado_prensa, s.tipo_difusion_publica || "Comunicado") : esc(s.tipo_difusion_publica || "—")) + "</td><td>" + acta + "</td>" +
      '<td class="obs">' + (s.inconsistencia_detectada === "si" ? '<span class="badge warn">Inconsistencia</span> ' : "") + esc(s.observaciones_metodologicas) + "</td></tr>";
  }).join("");

  $("#tabla-estatus tbody").innerHTML = E.map((r) => "<tr><td>" + fecha(r.fecha_corte) + "</td><td>" + esc(r.concepto) + '</td><td class="num">' + (r.valor_numerico !== null ? fmt(r.valor_numerico) : (esc(r.valor_texto) || "—")) + "</td><td>" + esc(r.estatus_dato) + '</td><td class="small">' + esc(r.fuente_dato) + '</td><td class="obs small">' + esc(r.observaciones) + "</td></tr>").join("");

  $("#tabla-marco tbody").innerHTML = DB.marco.map((r) => "<tr><td>" + esc(r.no) + "</td><td>" + esc(r.marco_normativo) + "</td><td>" + esc(r.tipo_norma) + "</td><td>" + fecha(r.fecha_dof) + "</td><td>" + link(r.url_acceso, "Consultar") + '</td><td class="obs small">' + esc(r.observaciones) + "</td></tr>").join("");
  $("#tabla-informes tbody").innerHTML = DB.informes.map((r) => "<tr><td>" + esc(r.no) + "</td><td>" + esc(r.denominacion) + "</td><td>" + (esc(r.anio) || "—") + '</td><td class="small">' + (esc(r.institucion_emisora) || "—") + "</td><td>" + (r.archivo_github ? '<a href="' + esc(r.archivo_github) + '" target="_blank">Descargar PDF</a>' : (r.url_externa ? link(r.url_externa, "Consultar") : "—")) + '</td><td class="obs small">' + esc(r.observaciones) + "</td></tr>").join("");
  $("#tabla-pnt tbody").innerHTML = DB.pnt.map((r) => "<tr><td>" + esc(r.no_folio) + "</td><td>" + esc(r.institucion) + "</td><td>" + fecha(r.fecha_recepcion) + "</td><td>" + fecha(r.fecha_limite_entrega) + "</td><td>" + esc(r.estatus) + '</td><td class="obs small" style="white-space:pre-line">' + esc(r.descripcion) + "</td></tr>").join("");

  if (window.Chart) {
    new Chart($("#chart-sesiones"), {
      type: "bar",
      data: { labels: conDatos.map((s) => s.id_sesion + " · " + s.nombre_sesion.replace(" Sesión", "").replace(" Ordinaria", " Ord.").replace(" Extraordinaria", " Ext.")),
        datasets: [
          { label: "Procedentes", data: conDatos.map((s) => s.personas_procedentes), backgroundColor: "#55007a" },
          { label: "Improcedentes", data: conDatos.map((s) => s.total_sesion_informe - s.personas_procedentes - s.concluidas_stca), backgroundColor: "#b79ad1" },
          { label: "Concluidas", data: conDatos.map((s) => s.concluidas_stca), backgroundColor: "#e0b93c" },
        ] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
        scales: { x: { stacked: true, ticks: { maxRotation: 60, minRotation: 45, font: { size: 10 } } }, y: { stacked: true, title: { display: true, text: "Solicitudes" } } },
        plugins: { legend: { position: "bottom" }, tooltip: { callbacks: { footer: (items) => { const s = conDatos[items[0].dataIndex]; return "Total: " + s.total_sesion_informe + " · " + fecha(s.fecha_iso); } } } } },
    });
  }
}

/* ======================= 2. CALIFICACIONES ======================= */
const F = { cve: "", cat: "", narc: "", sexo: "", q: "", ids: null };
function calFiltradas() {
  const q = norm(F.q);
  return DB.cal.filter((r) =>
    (!F.cve || r.cve_ent === F.cve) && (!F.ids || F.ids.includes(r.id_caso)) &&
    (!F.cat || r.categoria_calificacion === F.cat) && (!F.narc || r.narcotico_categoria === F.narc) &&
    (!F.sexo || r.sexo === F.sexo) &&
    (!q || norm([r.id_caso, r.centro_penitenciario, r.narcotico_original, r.supuesto_amnistia, r.situacion_vulnerabilidad, r.entidad_federativa, r.entidad_original, r.adscripcion_indigena, r.situacion_juridica_previa, r.motivo_sin_materia, r.peso_original].join(" ")).includes(q)));
}

function renderDialogoCal(cve) {
  const d = $("#dialogo-cal");
  if (!cve) { d.innerHTML = '<p class="muted">Selecciona un estado en el mapa para ver cuántas personas —hombres y mujeres— se registraron en esa entidad, y para filtrar la tabla de abajo.</p>'; return; }
  const rs = DB.cal.filter((r) => r.cve_ent === cve && (!F.cat || r.categoria_calificacion === F.cat));
  const h = rs.filter((r) => r.sexo === "Hombre").length, m = rs.filter((r) => r.sexo === "Mujer").length;
  const c = (k) => rs.filter((r) => r.categoria_calificacion === k).length;
  d.innerHTML = '<p class="eyebrow" style="margin-bottom:2px">Entidad ' + cve + "</p><h4>" + esc(titulo(nombreEnt(cve))) + "</h4>" +
    '<div><span class="big">' + rs.length + '</span> <span class="muted">' + (rs.length === 1 ? "persona" : "personas") + "</span></div>" +
    '<div class="dlg-grid"><div class="dlg-cell"><div class="n">' + h + '</div><div class="t">Hombres</div></div>' +
    '<div class="dlg-cell"><div class="n">' + m + '</div><div class="t">Mujeres</div></div></div>' +
    '<div class="dlg-grid" style="grid-template-columns:1fr 1fr 1fr">' +
    '<div class="dlg-cell"><div class="n">' + c("calificada_de_legal") + '</div><div class="t">De legal</div></div>' +
    '<div class="dlg-cell"><div class="n">' + c("no_calificada_de_legal") + '</div><div class="t">No de legal</div></div>' +
    '<div class="dlg-cell"><div class="n">' + c("sin_materia") + '</div><div class="t">Sin materia</div></div></div>' +
    (rs.length ? '<p class="small muted" style="margin:.4em 0">La tabla inferior muestra sólo los registros de esta entidad.</p>' : '<p class="small muted">Sin registros en esta base (hasta la 3ª sesión).</p>') +
    '<button class="btn" type="button" data-quitar>Quitar filtro de estado</button>';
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
    "<td>" + esc(titulo(r.entidad_federativa)) + "</td>" +
    '<td class="wide">' + (esc(r.centro_penitenciario) || "—") + "</td><td>" + (esc(r.motivo_sin_materia || r.situacion_juridica_previa) || "—") + "</td>" +
    "<td>" + (esc(r.estatus_proceso_penal) || "—") + "</td><td>" + (esc(r.sistema_penal) || "—") + '</td><td class="wide">' + (esc(r.supuesto_amnistia) || "—") + "</td>" +
    '<td class="wide">' + (esc(r.situacion_vulnerabilidad) || "—") + "</td><td>" + (esc(r.narcotico_original) || "—") + "</td><td>" + (esc(r.peso_original) || "—") + "</td>" +
    '<td class="num">' + (r.peso_total_gramos === null ? "—" : Number(r.peso_total_gramos).toLocaleString("es-MX", { maximumFractionDigits: 3 })) + "</td>" +
    '<td class="obs small">' + esc(r.observaciones_consistencia) + "</td></tr>").join("") || '<tr><td colspan="16" class="muted">No hay registros con estos filtros.</td></tr>';
  $("#cal-conteo").textContent = rs.length + " de " + DB.cal.length + " registros";
  const chips = [];
  if (F.cve) chips.push("Entidad: " + titulo(nombreEnt(F.cve)));
  if (F.ids) chips.push("Registro fuera de catálogo: GUATEMALA (CAL-119)");
  if (F.cat) chips.push("Calificación: " + CAT[F.cat]);
  if (F.narc) chips.push("Narcótico: " + F.narc);
  if (F.sexo) chips.push("Sexo: " + F.sexo);
  if (F.q) chips.push("Búsqueda: “" + F.q + "”");
  $("#cal-filtros-activos").innerHTML = chips.map((c) => '<span class="chip">' + esc(c) + "</span>").join("");
  $("#cal-contexto").textContent = F.cve ? "· " + titulo(nombreEnt(F.cve)) : "";
  colorearMapa($("#mapa-cal"), colorCal, F.cve);
  actualizarGraficasCal();
}
let maxCal = 1;
function conteoCalMapa(cve) {
  if (!F.cat) return DB.porEnt[cve] ? DB.porEnt[cve].calificaciones.total : 0;
  return DB.cal.filter((r) => r.cve_ent === cve && r.categoria_calificacion === F.cat).length;
}
function colorCal(cve) {
  const n = conteoCalMapa(cve);
  if (!n) return "#eceaf0";
  const i = Math.min(RAMPA.length - 1, Math.ceil((n / maxCal) * (RAMPA.length - 1)));
  return RAMPA[Math.max(1, i)];
}

/* Categorías de calificación: botones principales, tarjetas conceptuales y mapa */
function sincronizarCategoria() {
  document.querySelectorAll(".cal-cat-btn").forEach((b) => {
    const on = b.dataset.calcat === F.cat;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll(".cal-concepto").forEach((c) => {
    const mostrar = !F.cat || c.dataset.concepto === F.cat;
    c.hidden = !mostrar;
    c.classList.toggle("destacado", !!F.cat && c.dataset.concepto === F.cat);
  });
  $("#cal-conceptos").classList.toggle("una", !!F.cat);
  const lg = $("#leyenda-cal .legend-title");
  if (lg) lg.textContent = F.cat ? "Personas por entidad · " + CAT[F.cat] + ":" : "Personas por entidad:";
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
    .map(([v, l]) => '<div class="kpi"><div class="v">' + fmt(v) + '</div><div class="l">' + l + "</div></div>").join("");
  const fuera = DB.calEnt.sin_entidad_federativa || [];
  $("#nota-guatemala").textContent = fuera.length ? "Nota: " + fuera.length + " registro (" + fuera.map((x) => x.id_caso).join(", ") + ") tiene “" + fuera[0].entidad_original + "” como entidad en la fuente original, por lo que no se ubica en el mapa; puede consultarse con el botón “Fuera de catálogo”." : "";

  dibujarMapa($("#mapa-cal"), DB.geo, {
    onClick: (cve) => seleccionarEstadoCal(F.cve === cve ? "" : cve),
    tooltip: (cve) => "<strong>" + esc(titulo(nombreEnt(cve))) + "</strong><br>" + conteoCalMapa(cve) + " personas" + (F.cat ? " · " + CAT[F.cat] : ""),
    etiqueta: (cve) => conteoCalMapa(cve) ? String(conteoCalMapa(cve)) : "",
  });
  $("#leyenda-cal").innerHTML = '<span class="legend-title">Personas por entidad:</span><span><i class="sw" style="background:#eceaf0"></i>0</span>' +
    RAMPA.slice(1).map((c) => '<i class="sw" style="background:' + c + '"></i>').join("") + "<span>1 → " + maxCal + "</span>";

  const selE = $("#cal-entidad");
  DB.sil.forEach((e) => selE.insertAdjacentHTML("beforeend", '<option value="' + e.cve_ent + '">' + esc(titulo(e.entidad_federativa)) + "</option>"));
  const selN = $("#cal-narcotico");
  [...new Set(C.map((r) => r.narcotico_categoria))].sort((a, b) => a.localeCompare(b, "es")).forEach((n) => selN.insertAdjacentHTML("beforeend", "<option>" + esc(n) + "</option>"));

  selE.addEventListener("change", () => seleccionarEstadoCal(selE.value));
  $("#cal-categoria").addEventListener("change", (e) => { F.cat = e.target.value; sincronizarCategoria(); renderTablaCal(); if (F.cve) renderDialogoCal(F.cve); });
  document.querySelectorAll(".cal-cat-btn").forEach((b) => b.addEventListener("click", () => {
    const cat = b.dataset.calcat;
    if (!cat) {
      Object.assign(F, { cve: "", cat: "", narc: "", sexo: "", q: "", ids: null });
      ["#cal-categoria", "#cal-narcotico", "#cal-sexo", "#cal-buscar", "#cal-entidad"].forEach((x) => { $(x).value = ""; });
      $("#cal-guatemala").classList.remove("active");
      renderDialogoCal("");
    } else {
      F.cat = F.cat === cat ? "" : cat;
      $("#cal-categoria").value = F.cat;
    }
    sincronizarCategoria(); renderTablaCal(); if (F.cve) renderDialogoCal(F.cve);
  }));
  initModalesInfo();
  selN.addEventListener("change", (e) => { F.narc = e.target.value; renderTablaCal(); });
  $("#cal-sexo").addEventListener("change", (e) => { F.sexo = e.target.value; renderTablaCal(); });
  $("#cal-buscar").addEventListener("input", (e) => { F.q = e.target.value; renderTablaCal(); });
  $("#cal-todos").addEventListener("click", () => {
    Object.assign(F, { cve: "", cat: "", narc: "", sexo: "", q: "", ids: null });
    ["#cal-categoria", "#cal-narcotico", "#cal-sexo", "#cal-buscar", "#cal-entidad"].forEach((s) => { $(s).value = ""; });
    $("#cal-guatemala").classList.remove("active");
    sincronizarCategoria();
    renderDialogoCal(""); renderTablaCal();
  });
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


/* Gráficas y tablas compactas de Sexo y Narcóticos, reactivas al subconjunto filtrado */
let chartSexo = null, chartNarc = null;
const CATS_G = ["calificada_de_legal", "no_calificada_de_legal", "sin_materia"];
function etiquetaVistaCal(n) {
  const p = [];
  if (F.cat) p.push({ calificada_de_legal: "Calificadas de legal", no_calificada_de_legal: "No calificadas de legal", sin_materia: "Sin materia" }[F.cat]);
  if (F.cve) p.push(titulo(nombreEnt(F.cve)));
  if (F.ids) p.push("GUATEMALA (CAL-119)");
  if (F.sexo) p.push(F.sexo === "Hombre" ? "Hombres" : "Mujeres");
  if (F.narc) p.push("Narcótico: " + F.narc);
  if (F.q) p.push("Búsqueda: “" + F.q + "”");
  return "Vista actual: " + (p.length ? p.join(" · ") : "Todos los registros") + " (" + n + (n === 1 ? " persona" : " personas") + ")";
}
function actualizarGraficasCal() {
  const rs = calFiltradas();
  const va = $("#cal-vista-actual"); if (va) va.textContent = etiquetaVistaCal(rs.length);
  const sexo = CATS_G.map((c) => { const x = rs.filter((r) => r.categoria_calificacion === c); const h = x.filter((r) => r.sexo === "Hombre").length, m = x.filter((r) => r.sexo === "Mujer").length; return { c, h, m, t: x.length }; });
  const tb = $("#tabla-sexo-cat");
  if (tb) {
    tb.querySelector("tbody").innerHTML = sexo.map((s) => "<tr><td><span class=\"tag " + s.c + "\">" + CAT[s.c] + "</span></td><td class=\"num\">" + s.h + "</td><td class=\"num\">" + s.m + "</td><td class=\"num\">" + s.t + "</td></tr>").join("");
    tb.querySelector("tfoot").innerHTML = "<tr><td>Total</td><td class=\"num\">" + sexo.reduce((a, s) => a + s.h, 0) + "</td><td class=\"num\">" + sexo.reduce((a, s) => a + s.m, 0) + "</td><td class=\"num\">" + rs.length + "</td></tr>";
  }
  const nc = {};
  const pesoNum = (r) => (typeof r.peso_total_gramos === "number" && isFinite(r.peso_total_gramos)) ? r.peso_total_gramos
    : (r.peso_total_gramos !== null && r.peso_total_gramos !== "" && r.peso_total_gramos !== undefined && isFinite(Number(r.peso_total_gramos)) ? Number(r.peso_total_gramos) : null);
  rs.forEach((r) => {
    const k = r.narcotico_categoria || "Sin dato";
    if (!nc[k]) nc[k] = { n: 0, g: 0, con: 0 };
    nc[k].n++;
    const p = pesoNum(r); if (p !== null) { nc[k].g += p; nc[k].con++; }
  });
  const ord = Object.entries(nc).sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0], "es"));
  const fG = (x) => x.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fKg = (g, con) => !con ? "—" : (g >= 1000 ? fG(g / 1000) + " kg" : fG(g) + " g");
  const tn = $("#tabla-narcoticos");
  if (tn) {
    tn.querySelector("tbody").innerHTML = ord.map(([k, v]) => "<tr><td>" + esc(k) + "</td><td class=\"num\">" + v.n + "</td><td class=\"num\">" + (v.con ? fG(v.g) : "—") + "</td><td class=\"num\">" + fKg(v.g, v.con) + "</td><td class=\"num\">" + (rs.length ? (100 * v.n / rs.length).toFixed(1) : "0.0") + "%</td></tr>").join("") || '<tr><td colspan="5" class="muted">Sin registros con estos filtros.</td></tr>';
    const totG = Object.values(nc).reduce((a, v) => a + v.g, 0), totCon = Object.values(nc).reduce((a, v) => a + v.con, 0);
    tn.querySelector("tfoot").innerHTML = "<tr><td>Total</td><td class=\"num\">" + rs.length + (rs.length && totCon < rs.length ? " <span class=\"small muted\">(" + totCon + " con peso cuantificado)</span>" : "") + "</td><td class=\"num\">" + (totCon ? fG(totG) : "—") + "</td><td class=\"num\">" + fKg(totG, totCon) + "</td><td class=\"num\">" + (rs.length ? "100.0%" : "—") + "</td></tr>";
  }
  /* Sexo por adscripción o grupo indígena */
  const gi = {};
  rs.forEach((r) => {
    let k = (r.adscripcion_indigena || "").trim();
    k = !k ? "Sin dato" : (/^no aplica$/i.test(k) ? "No aplica" : k);
    if (!gi[k]) gi[k] = { h: 0, m: 0, t: 0 };
    if (r.sexo === "Hombre") gi[k].h++; else if (r.sexo === "Mujer") gi[k].m++;
    gi[k].t++;
  });
  const fin = (k) => k === "No aplica" || k === "Sin dato";
  const ordG = Object.entries(gi).sort((a, b) => (fin(a[0]) - fin(b[0])) || (b[1].t - a[1].t) || a[0].localeCompare(b[0], "es"));
  const ti = $("#tabla-sexo-indigena");
  if (ti) {
    ti.querySelector("tbody").innerHTML = ordG.map(([k, v]) => "<tr><td>" + esc(k) + "</td><td class=\"num\">" + v.h + "</td><td class=\"num\">" + v.m + "</td><td class=\"num\">" + v.t + "</td></tr>").join("") || '<tr><td colspan="4" class="muted">Sin registros con estos filtros.</td></tr>';
    ti.querySelector("tfoot").innerHTML = "<tr><td>Total</td><td class=\"num\">" + rs.filter((r) => r.sexo === "Hombre").length + "</td><td class=\"num\">" + rs.filter((r) => r.sexo === "Mujer").length + "</td><td class=\"num\">" + rs.length + "</td></tr>";
  }
  if (!window.Chart) return;
  if (!chartSexo) {
    chartSexo = new Chart($("#chart-sexo"), { type: "bar",
      data: { labels: CATS_G.map((c) => CAT[c]), datasets: [
        { label: "Hombres", data: sexo.map((s) => s.h), backgroundColor: "#55007a" },
        { label: "Mujeres", data: sexo.map((s) => s.m), backgroundColor: "#c8a2e0" }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } } });
    chartNarc = new Chart($("#chart-narcotico"), { type: "bar",
      data: { labels: ord.map((x) => x[0]), datasets: [{ label: "Personas", data: ord.map((x) => x[1].n), backgroundColor: "#7b2cbf" }] },
      options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { precision: 0 } } } } });
  } else {
    chartSexo.data.datasets[0].data = sexo.map((s) => s.h);
    chartSexo.data.datasets[1].data = sexo.map((s) => s.m);
    chartSexo.update();
    chartNarc.data.labels = ord.map((x) => x[0]);
    chartNarc.data.datasets[0].data = ord.map((x) => x[1].n);
    chartNarc.update();
  }
}

/* ======================= 3. SILALERM ======================= */
const FS = { cve: "", est: "", q: "" };
function silFiltradas() {
  const q = norm(FS.q);
  return DB.sil.filter((r) => (!FS.cve || r.cve_ent === FS.cve) && (!FS.est || r.estatus_legislativo === FS.est) &&
    (!q || norm([r.entidad_federativa, r.denominacion_ley_local, r.seguimiento_iniciativa, r.observaciones].join(" ")).includes(q)));
}
function renderTablaSil() {
  const rs = silFiltradas();
  $("#tabla-sil tbody").innerHTML = rs.map((r) => {
    const cambio = r.estatus_2022 !== r.estatus_legislativo;
    const reg = r.url_reglamento ? link(r.url_reglamento, "Reglamento") : (r.tiene_reglamento_lineamientos ? esc(r.tiene_reglamento_lineamientos) : "—");
    return '<tr class="' + (cambio ? "flag" : "") + '"><td>' + r.cve_ent + "</td><td><strong>" + esc(titulo(r.entidad_federativa)) + "</strong></td>" +
      '<td style="white-space:nowrap"><span class="tag ' + r.estatus_2022 + '">' + EST_CORTO[r.estatus_2022] + '</span> → <span class="tag ' + r.estatus_legislativo + '">' + EST_CORTO[r.estatus_legislativo] + "</span></td>" +
      "<td>" + EST[r.estatus_legislativo] + "</td><td>" + (r.url_ley_local ? link(r.url_ley_local, "Ley local") : "—") + (r.denominacion_ley_local ? '<div class="small muted">' + esc(r.denominacion_ley_local) + (r.fecha_publicacion_ley ? " · " + fecha(r.fecha_publicacion_ley) : "") + "</div>" : "") + "</td>" +
      "<td>" + reg + "</td><td>" + (r.url_iniciativa_local ? link(r.url_iniciativa_local, "Iniciativa") : "—") + '</td><td class="obs small">' + (esc(r.seguimiento_iniciativa) || "—") + '</td><td class="obs small">' + esc(r.observaciones) + "</td></tr>";
  }).join("") || '<tr><td colspan="9" class="muted">No hay entidades con estos filtros.</td></tr>';
  $("#sil-conteo").textContent = rs.length + " de 32 entidades";
  colorearMapa($("#mapa-sil"), (cve) => COL_SIL[(DB.sil.find((x) => x.cve_ent === cve) || {}).estatus_legislativo] || "#eee", FS.cve);
}
function renderDialogoSil(cve) {
  const d = $("#dialogo-sil");
  if (!cve) { d.innerHTML = '<p class="muted">Selecciona un estado en el mapa para ver su estatus y filtrar la tabla.</p>'; return; }
  const r = DB.sil.find((x) => x.cve_ent === cve);
  const enlaces = [r.url_ley_local && link(r.url_ley_local, "Ley local"), r.url_reglamento && link(r.url_reglamento, "Reglamento"), r.url_iniciativa_local && link(r.url_iniciativa_local, "Iniciativa")].filter(Boolean).join(" · ");
  d.innerHTML = '<p class="eyebrow" style="margin-bottom:2px">Entidad ' + cve + "</p><h4>" + esc(titulo(r.entidad_federativa)) + "</h4>" +
    '<p><span class="tag ' + r.estatus_legislativo + '">' + EST[r.estatus_legislativo] + '</span> <span class="muted small">(2026)</span></p>' +
    '<p class="small">Estatus en 2022: <span class="tag ' + r.estatus_2022 + '">' + EST_CORTO[r.estatus_2022] + "</span>" + (r.estatus_2022 !== r.estatus_legislativo ? " · cambió entre 2022 y 2026" : " · sin cambio") + "</p>" +
    (r.denominacion_ley_local ? '<p class="small">' + esc(r.denominacion_ley_local) + (r.fecha_publicacion_ley ? " (" + fecha(r.fecha_publicacion_ley) + ")" : "") + "</p>" : "") +
    (enlaces ? '<div class="small">' + enlaces + "</div>" : "") +
    (r.observaciones ? '<p class="small muted">' + esc(r.observaciones) + "</p>" : "") +
    '<button class="btn" type="button" data-quitar>Quitar filtro de estado</button>';
  $("[data-quitar]", d).addEventListener("click", () => seleccionarEstadoSil(""));
}
function seleccionarEstadoSil(cve) { FS.cve = cve; renderDialogoSil(cve); renderTablaSil(); }
function initSilalerm() {
  const S = DB.sil;
  const c = (v, col = "estatus_legislativo") => S.filter((r) => r[col] === v).length;
  const avance = c("con_ley") - c("con_ley", "estatus_2022");
  $("#kpis-sil").innerHTML = [
    [c("con_ley"), "Entidades con ley publicada (2026)", "+" + avance + " respecto a 2022 (" + c("con_ley", "estatus_2022") + ")"],
    [c("con_iniciativa"), "Iniciativas en proceso de dictamen", ""],
    [c("sin_proyecto"), "Sin iniciativa de ley", ""],
    [c("iniciativa_desechada"), "Iniciativa desechada (Guanajuato)", ""],
  ].map(([v, l, d]) => '<div class="kpi"><div class="v">' + fmt(v) + '</div><div class="l">' + l + "</div>" + (d ? '<div class="d">' + d + "</div>" : "") + "</div>").join("");
  dibujarMapa($("#mapa-sil"), DB.geo, {
    onClick: (cve) => seleccionarEstadoSil(FS.cve === cve ? "" : cve),
    tooltip: (cve) => { const r = S.find((x) => x.cve_ent === cve); return "<strong>" + esc(titulo(r.entidad_federativa)) + "</strong><br>" + EST[r.estatus_legislativo]; },
  });
  $("#leyenda-sil").innerHTML = Object.keys(EST).map((k) => '<span><i class="sw" style="background:' + COL_SIL[k] + '"></i>' + EST[k] + "</span>").join("");
  $("#sil-buscar").addEventListener("input", (e) => { FS.q = e.target.value; renderTablaSil(); });
  $("#sil-estatus").addEventListener("change", (e) => { FS.est = e.target.value; renderTablaSil(); });
  $("#sil-todos").addEventListener("click", () => { Object.assign(FS, { cve: "", est: "", q: "" }); $("#sil-buscar").value = ""; $("#sil-estatus").value = ""; renderDialogoSil(""); renderTablaSil(); });
  $("#sil-descargar").addEventListener("click", () => descargarCSV("silalerm_vista_filtrada.csv", Object.keys(DB.sil[0]), silFiltradas()));
  renderDialogoSil(""); renderTablaSil();
}

/* ======================= 4. BLOG Y DESCARGAS ======================= */
function initBlog() {
  $("#blog-lista").innerHTML = DB.blog.map((p) => '<article class="post">' +
    '<div class="meta">' + fecha(p.fecha) + " · " + esc(p.autor) + (p.etiquetas ? " · " + p.etiquetas.map((t) => '<span class="chip">' + esc(t) + "</span>").join(" ") : "") + "</div>" +
    "<h3>" + esc(p.titulo) + '</h3><div class="body">' + p.contenido_html + "</div>" +
    (p.enlaces ? "<p>" + p.enlaces.map((e) => link(e.url, e.texto)).join(" · ") + "</p>" : "") + "</article>").join("");

  const grupos = [
    ["Seguimiento de casos de Amnistía (DGSILA)", [
      ["datos/dgsila/sesiones_ca.csv", "Sesiones de la Comisión de Amnistía (17)", "CSV"],
      ["datos/dgsila/estatus_expedientes.csv", "Estatus de expedientes", "CSV"],
      ["datos/dgsila/solicitudes_pnt.csv", "Solicitudes de información PNT", "CSV"],
      ["datos/dgsila/marco_normativo.csv", "Marco normativo", "CSV"],
      ["datos/dgsila/informes_colaboracion.csv", "Informes y colaboración", "CSV"]]],
    ["Calificaciones (caso testigo)", [["datos/calificaciones/calificaciones_3a_sesion.csv", "Calificaciones hasta la 3ª sesión (152 personas)", "CSV"]]],
    ["Implementación local (SILALERM)", [
      ["datos/silalerm/silalerm_entidades.csv", "32 entidades: estatus 2022 → 2026", "CSV"],
      ["datos/silalerm/silalerm_solicitudes_pnt.csv", "Solicitudes PNT SILALERM (plantilla)", "CSV"],
      ["datos/diccionario_variables.csv", "Diccionario de variables", "CSV"]]],
    ["JSON para la web y el mapa", [
      ["datos/json/sesiones_ca.json", "sesiones_ca.json", "JSON"],
      ["datos/json/estatus_expedientes.json", "estatus_expedientes.json", "JSON"],
      ["datos/json/calificaciones_3a_sesion.json", "calificaciones_3a_sesion.json", "JSON"],
      ["datos/json/calificaciones_por_entidad.json", "calificaciones_por_entidad.json", "JSON"],
      ["datos/json/silalerm_entidades.json", "silalerm_entidades.json", "JSON"],
      ["datos/json/resumen_general.json", "resumen_general.json", "JSON"],
      ["datos/json/blog_posts.json", "blog_posts.json", "JSON"],
      ["datos/json/mexico_estados.geojson", "Mapa de México (GeoJSON, claves INEGI)", "GEOJSON"]]],
    ["Documentos, actas y scripts", [
      ...[2021, 2022, 2023, 2024, 2025, 2026].map((y) => ["documentos/informe_anual_amnistia_" + y + ".pdf", "Informe Anual " + y + " de la Comisión de Amnistía", "PDF"]),
      ["datos/json/contraste_desagregacion.json", "Contraste de desagregación de las calificaciones (matriz)", "JSON"],
      [REPO + "/tree/main/actas", "Carpeta de actas de las sesiones (/actas/)", "GitHub"],
      ...DB.sesiones.flatMap((s) => [s.archivo_acta_github, ...(s.anexos_actas_github || "").split("|")].filter(Boolean).map((a) => [a, s.id_sesion + " · " + (a === s.archivo_acta_github ? (/minuta/.test(a) ? "Minuta" : "Acta") + " de la " + s.nombre_sesion : nombreAnexo(a)), "PDF"])),
      [REPO + "/blob/main/scripts/validar_y_compilar.py", "Script de validación y compilación", "PY"],
      [REPO, "Repositorio completo", "GitHub"]]],
  ];
  $("#lista-descargas").innerHTML = grupos.map(([t, items]) => '<div class="dl-group"><h3>' + t + "</h3><ul>" + items.map(([u, n, f]) => '<li><a href="' + u + '" ' + (f === "GitHub" ? 'target="_blank" rel="noopener"' : "download") + ">" + n + '</a><span class="fmt">' + f + "</span></li>").join("") + "</ul></div>").join("");
}

/* ---------------- Inicio ---------------- */
async function main() {
  try {
    const [sesiones, estatus, cal, calEnt, sil, geo, marco, informes, pnt, blog] = await Promise.all([
      cargar("sesiones_ca.json"), cargar("estatus_expedientes.json"), cargar("calificaciones_3a_sesion.json"),
      cargar("calificaciones_por_entidad.json"), cargar("silalerm_entidades.json"), cargar("mexico_estados.geojson"),
      cargarCSV("datos/dgsila/marco_normativo.csv"), cargarCSV("datos/dgsila/informes_colaboracion.csv"),
      cargarCSV("datos/dgsila/solicitudes_pnt.csv"), cargar("blog_posts.json"),
    ]);
    Object.assign(DB, { sesiones, estatus, cal, calEnt, sil, geo, marco, informes, pnt, blog });
    renderSeguimiento(); initCalificaciones(); initSilalerm(); initBlog();
    activarTab(location.hash.replace("#", ""), false);
    document.body.dataset.ready = "1";
  } catch (e) {
    console.error(e);
    $("#contenido").insertAdjacentHTML("afterbegin", '<div class="note"><strong>Error al cargar los datos:</strong> ' + esc(e.message) + "</div>");
  }
}
document.addEventListener("DOMContentLoaded", main);
})();
