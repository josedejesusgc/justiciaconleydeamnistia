(function () {
  "use strict";
  const html = document.documentElement;
  const CLAVE = "justicia-amnistia-accesibilidad";
  const escalas = [0.9, 1, 1.1, 1.25, 1.4];
  const opciones = [
    ["contraste", "Alto contraste"],
    ["gris", "Escala de grises"],
    ["fuente", "Letra legible"],
    ["enlaces", "Subrayar enlaces"],
    ["estatico", "Detener animaciones"],
    ["espaciado", "Ampliar espaciado"]
  ];
  const inicial = () => ({ texto: 1, contraste: false, gris: false, fuente: false, enlaces: false, estatico: false, espaciado: false });
  let prefs = inicial();
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || "null");
    if (guardado && typeof guardado === "object") {
      if (Number.isInteger(guardado.texto) && guardado.texto >= 0 && guardado.texto < escalas.length) prefs.texto = guardado.texto;
      opciones.forEach(([k]) => { prefs[k] = guardado[k] === true; });
    }
  } catch (e) {}

  function guardar() {
    try {
      const base = inicial();
      if (Object.keys(base).every(k => base[k] === prefs[k])) localStorage.removeItem(CLAVE);
      else localStorage.setItem(CLAVE, JSON.stringify(prefs));
    } catch (e) {}
  }

  let declaraciones = null;
  let escalaAplicada = 1;
  const intrinsecos = new WeakMap();

  function escalarValor(valor, escala) {
    return valor.replace(/(\d*\.?\d+)(px|rem|vw|vh|vmin|vmax|pt)\b/g, (_, n, u) => +(Number(n) * escala).toFixed(4) + u);
  }

  function recoger() {
    declaraciones = [];
    const recorrer = reglas => {
      for (const regla of Array.from(reglas)) {
        if (regla.style) {
          for (const prop of Array.from(regla.style)) {
            if (prop === "font-size" || prop.startsWith("--fs-")) {
              const valor = regla.style.getPropertyValue(prop);
              if (/\d(?:px|rem|vw|vh|vmin|vmax|pt)\b/.test(valor)) {
                declaraciones.push({ style: regla.style, prop, valor, prioridad: regla.style.getPropertyPriority(prop) });
              }
            }
          }
        }
        if (regla.cssRules && regla.cssRules.length) recorrer(regla.cssRules);
      }
    };
    for (const hoja of Array.from(document.styleSheets)) {
      if (!hoja.href || !/\/css\/styles\.css(?:\?|$)/.test(hoja.href)) continue;
      try { recorrer(hoja.cssRules); } catch (e) {}
    }
  }

  function escalarLinea(el) {
    if (!el.style || (el.closest && el.closest("#accesibilidad"))) return;
    const actual = el.style.getPropertyValue("font-size");
    if (!actual) return;
    let dato = intrinsecos.get(el);
    if (!dato || actual !== dato.aplicado) {
      if (!/\d(?:px|rem|vw|vh|vmin|vmax|pt)\b/.test(actual)) return;
      dato = { valor: actual, prioridad: el.style.getPropertyPriority("font-size"), aplicado: actual };
      intrinsecos.set(el, dato);
    }
    const nuevo = escalaAplicada === 1 ? dato.valor : escalarValor(dato.valor, escalaAplicada);
    dato.aplicado = nuevo;
    if (actual !== nuevo) el.style.setProperty("font-size", nuevo, dato.prioridad);
    const normalizado = el.style.getPropertyValue("font-size");
    dato.aplicado = normalizado;
  }

  function aplicarTexto() {
    const escala = escalas[prefs.texto];
    if (escala === escalaAplicada) return;
    if (!declaraciones) recoger();
    declaraciones.forEach(d => d.style.setProperty(d.prop, escala === 1 ? d.valor : escalarValor(d.valor, escala), d.prioridad));
    escalaAplicada = escala;
    document.querySelectorAll('[style*="font-size"]').forEach(escalarLinea);
  }

  let contenedor, boton, panel, lectura, estado, notaVoz, detenerBtn, detenerFlotante, leerDesde;
  let leyendo = false;
  let turnoLectura = 0;
  let ultimoTexto = null;
  let rangoGuardado = null;
  let enunciados = [];
  const voz = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);

  if (voz) {
    const cargarVoces = () => { try { window.speechSynthesis.getVoices(); } catch (e) {} };
    cargarVoces();
    if (window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        cargarVoces();
        // No cambiar una locución que ya se envió a iOS; los fragmentos siguientes eligen su voz.
      });
    }
  }

  function esVozReal(v) {
    try {
      if (!v || typeof v !== "object") return false;
      if (typeof window.SpeechSynthesisVoice === "function") return v instanceof window.SpeechSynthesisVoice;
      return Array.from(window.speechSynthesis.getVoices() || []).includes(v);
    } catch (e) { return false; }
  }
  function cancelarSiHabla() {
    try {
      const synth = window.speechSynthesis;
      if (synth && synth.speaking) {
        synth.cancel();
        return true;
      }
    } catch (e) {}
    return false;
  }

  function elegirVoz() {
    try {
      const voces = window.speechSynthesis.getVoices() || [];
      if (typeof idiomaActual !== "undefined" && idiomaActual === "en") {
        return voces.find(v => /^en[-_]US$/i.test(v.lang)) || voces.find(v => /^en/i.test(v.lang)) || null;
      }
      return voces.find(v => /^es[-_]MX$/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang)) || null;
    } catch (e) { return null; }
  }

  function mensaje(texto, visible) {
    if (!estado) return;
    estado.className = visible ? "acc-mensaje" : "acc-sr";
    estado.textContent = texto;
  }

  const mensajeSinVoz = "La lectura en voz alta no está disponible en este navegador. Abre esta página en Safari o Chrome para escucharla.";
  const notaSonido = "Si no escuchas nada, sube el volumen y, en iPhone, desactiva el modo silencio.";

  function actualizarVoz() {
    if (!lectura) return;
    lectura.hidden = !voz || leyendo;
    lectura.textContent = ultimoTexto ? "Leer texto seleccionado" : "Leer esta página";
    const sonido = contenedor && contenedor.querySelector("#acc-sonido-nota");
    if (sonido) sonido.hidden = !voz;
    detenerBtn.hidden = !leyendo;
    detenerFlotante.hidden = !leyendo || !panel || !panel.hidden;
    leerDesde.hidden = !voz || leyendo || !ultimoTexto;
    if (!voz) {
      notaVoz.textContent = mensajeSinVoz;
    } else if (leyendo) {
      notaVoz.textContent = "Lectura en curso.";
    } else if (ultimoTexto) {
      const corto = ultimoTexto.length > 90 ? ultimoTexto.slice(0, 90).trim() + "…" : ultimoTexto;
      notaVoz.textContent = "Texto seleccionado: “" + corto + "”";
    } else {
      notaVoz.textContent = "Lee el apartado actual desde donde estás, o el texto que selecciones.";
    }
  }

  function finalizarLectura() {
    leyendo = false;
    enunciados = [];
    actualizarVoz();
  }

  function detenerLectura() {
    const estaba = leyendo;
    turnoLectura++;
    finalizarLectura();
    if (voz && estaba) {
      // Al detener, también retirar el único fragmento si iOS aún no había comenzado a leerlo.
      try {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending) synth.cancel();
      } catch (e) {}
    }
  }

  function capturarSeleccion() {
    const activo = document.activeElement;
    if (activo && contenedor && !contenedor.contains(activo) &&
        (activo.tagName === "TEXTAREA" || (activo.tagName === "INPUT" && /^(text|search|url|tel)$/i.test(activo.type)))) {
      try {
        const t = activo.value.substring(activo.selectionStart, activo.selectionEnd).trim();
        if (t) {
          ultimoTexto = t;
          rangoGuardado = null;
          actualizarVoz();
          return;
        }
      } catch (e) {}
    }
    const s = window.getSelection();
    if (!s || s.isCollapsed || !s.rangeCount) return;
    const r = s.getRangeAt(0);
    const nodo = r.commonAncestorContainer;
    if (nodo && (!contenedor || !contenedor.contains(nodo))) {
      const t = s.toString().replace(/\s+/g, " ").trim();
      if (t && (t !== ultimoTexto || !rangoGuardado || t !== rangoGuardado.toString().replace(/\s+/g, " ").trim())) {
        ultimoTexto = t;
        rangoGuardado = r.cloneRange();
        actualizarVoz();
      } else if (t) {
        rangoGuardado = r.cloneRange();
      }
    }
  }

  function borrarSeleccion() {
    ultimoTexto = null;
    rangoGuardado = null;
    actualizarVoz();
  }

  function restaurarSeleccion() {
    if (!rangoGuardado || !rangoGuardado.startContainer.isConnected) return;
    try {
      const s = window.getSelection();
      if (s && (s.isCollapsed || !s.rangeCount)) {
        s.removeAllRanges();
        s.addRange(rangoGuardado.cloneRange());
      }
    } catch (e) {}
  }

  function extraerContenido() {
    const activo = document.querySelector("main .panel:not([hidden])") || document.querySelector("main");
    if (!activo) return "";
    const barra = document.querySelector(".topbar");
    const abajo = window.scrollY > 5;
    const limite = abajo && barra ? Math.max(0, barra.getBoundingClientRect().bottom) : 0;
    const omitir = new Set(["script", "style", "noscript", "template", "svg", "canvas", "img", "video", "audio", "iframe", "button", "input", "select", "textarea", "option", "dialog"]);
    const bloques = [];
    let actual = null;

    const separar = () => { actual = null; };
    const agregar = (texto, inferior) => {
      if (!actual) {
        actual = { texto: "", inferior: -Infinity };
        bloques.push(actual);
      }
      actual.texto += texto;
      actual.inferior = Math.max(actual.inferior, inferior);
    };

    const recorrer = el => {
      const tag = el.tagName.toLowerCase();
      if (omitir.has(tag) || el.hidden || el.hasAttribute("inert") || el.getAttribute("aria-hidden") === "true") return;
      if (el.matches(".plegar-bar,.sr-only,.visually-hidden,.solo-lectores,#accesibilidad")) return;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse" || cs.contentVisibility === "hidden") return;
      const bloque = cs.display !== "inline" && cs.display !== "contents";
      if (bloque || tag === "br") separar();

      if (tag === "td" && el.hasAttribute("data-label")) {
        const antes = getComputedStyle(el, "::before");
        if (antes.display !== "none" && antes.content !== "none" && antes.content !== "normal" && antes.content !== "") {
          agregar(el.getAttribute("data-label") + ": ", el.getBoundingClientRect().bottom);
        }
      }

      let hijos = el.childNodes;
      if (tag === "details" && !el.open) {
        const resumen = Array.from(el.children).find(h => h.tagName === "SUMMARY");
        hijos = resumen ? [resumen] : [];
      }
      for (const hijo of Array.from(hijos)) {
        if (hijo.nodeType === 1) {
          recorrer(hijo);
        } else if (hijo.nodeType === 3) {
          const t = hijo.nodeValue || "";
          if (!t.trim()) {
            if (actual) actual.texto += " ";
            continue;
          }
          const rango = document.createRange();
          rango.selectNodeContents(hijo);
          const rects = Array.from(rango.getClientRects()).filter(r => r.width > 0 || r.height > 0);
          if (!rects.length) continue;
          let inferior = -Infinity;
          rects.forEach(r => { inferior = Math.max(inferior, r.bottom); });
          agregar(t, inferior);
        }
      }
      if (bloque) separar();
    };

    recorrer(activo);
    let inicio = abajo ? bloques.findIndex(b => b.inferior > limite + 4) : 0;
    if (inicio < 0) return "";
    return bloques.slice(inicio).map(b => {
      const t = b.texto.replace(/\s+/g, " ").trim();
      return t && !/[.!?:;…]$/.test(t) ? t + "." : t;
    }).filter(Boolean).join("\n");
  }

  function dividir(texto) {
    const partes = [];
    const oraciones = texto.replace(/[ \t\r]+/g, " ").replace(/([.!?…;:])\s+/g, "$1\n").split("\n");
    oraciones.forEach(oracion => {
      let resto = oracion.trim();
      while (resto.length > 150) {
        let corte = -1;
        for (const m of resto.slice(0, 151).matchAll(/[,]\s/g)) {
          if (m.index >= 50) corte = m.index + 1;
        }
        if (corte < 1) corte = resto.lastIndexOf(" ", 150);
        if (corte < 1) corte = 150;
        partes.push(resto.slice(0, corte).trim());
        resto = resto.slice(corte).trim();
      }
      if (resto && /[\p{L}\p{N}]/u.test(resto)) partes.push(resto);
    });
    return partes;
  }

  function leer(forzarPagina) {
    if (!voz) {
      mensaje(mensajeSinVoz, true);
      return;
    }
    if (leyendo) { detenerLectura(); return; }
    capturarSeleccion();
    let texto = "";
    try {
      texto = !forzarPagina && ultimoTexto ? ultimoTexto : extraerContenido();
    } catch (e) {
      mensaje("No fue posible obtener el texto de esta sección.", true);
      return;
    }
    const partes = dividir(texto);
    if (!partes.length) {
      mensaje("No hay texto visible para leer desde esta posición.", true);
      return;
    }

    const synth = window.speechSynthesis;
    const turno = ++turnoLectura;
    let indice = -1;
    leyendo = true;

    const fallo = err => {
      if (turno !== turnoLectura) return;
      turnoLectura++;
      finalizarLectura();
      cancelarSiHabla();
      mensaje("No se pudo iniciar o completar la lectura en voz alta. " + notaSonido, true);
    };

    // iOS recibe un solo fragmento a la vez; el siguiente empieza cuando termina el anterior.
    const siguiente = () => {
      if (turno !== turnoLectura || !leyendo) return;
      indice++;
      const actual = indice;
      try {
        const u = new SpeechSynthesisUtterance(partes[actual]);
        u.lang = idiomaActual === "en" ? "en-US" : "es-MX";
        u.volume = 1;
        u.rate = 1;
        u.pitch = 1;
        const v = elegirVoz();
        if (esVozReal(v)) {
          try { u.voice = v; } catch (e) {}
        }
        let terminado = false;
        u.onend = () => {
          if (turno !== turnoLectura || terminado) return;
          terminado = true;
          if (actual === partes.length - 1) {
            finalizarLectura();
            mensaje("Lectura finalizada.", false);
            enfocarTrasLectura();
          } else {
            siguiente();
          }
        };
        u.onerror = e => {
          if (turno !== turnoLectura || terminado) return;
          terminado = true;
          fallo(e);
        };
        // Mantener la referencia evita que WebKit descarte la locución durante la lectura.
        enunciados = [u];
        synth.speak(u);
      } catch (e) {
        fallo(e);
      }
    };

    try {
      // No cancelar si no hay lectura activa: cancelar justo antes de hablar puede silenciar iOS.
      const cancelo = cancelarSiHabla();
      if (cancelo || synth.paused) {
        try { synth.resume(); } catch (e) {}
      }
      // Primera locución síncrona dentro del clic o toque del usuario.
      siguiente();
      if (turno !== turnoLectura) return;
      if (synth.paused) {
        try { synth.resume(); } catch (e) {}
      }
      mensaje("", false);
      actualizarVoz();
      if (!panel.hidden) detenerBtn.focus({ preventScroll: true });
      restaurarSeleccion();
      requestAnimationFrame(restaurarSeleccion);
    } catch (e) {
      fallo(e);
    }
  }

  function enfocarTrasLectura() {
    if (panel && !panel.hidden && (document.activeElement === detenerBtn || document.activeElement === document.body)) {
      lectura.focus({ preventScroll: true });
    }
  }

  function detenerDesdeControl() {
    detenerLectura();
    mensaje("Lectura detenida.", false);
    if (panel && !panel.hidden) lectura.focus({ preventScroll: true });
    else if (boton) boton.focus({ preventScroll: true });
  }

  let anteriorEstatico = document.documentElement.classList.contains("acc-estatico");
  function aplicar() {
    opciones.forEach(([k]) => html.classList.toggle("acc-" + k, prefs[k]));
    aplicarTexto();
    if (anteriorEstatico !== prefs.estatico) {
      anteriorEstatico = prefs.estatico;
      document.dispatchEvent(new Event("accesibilidad:animaciones"));
    }
    if (!contenedor) return;
    opciones.forEach(([k]) => {
      contenedor.querySelector('[data-acc="' + k + '"]').setAttribute("aria-pressed", String(prefs[k]));
    });
    contenedor.querySelector("#acc-valor").textContent = Math.round(escalas[prefs.texto] * 100) + " %";
    contenedor.querySelector("#acc-menos").disabled = prefs.texto === 0;
    contenedor.querySelector("#acc-mas").disabled = prefs.texto === escalas.length - 1;
    posicionar();
  }

  function cambiar() {
    guardar();
    aplicar();
  }

  function posicionar() {
    if (!contenedor) return;
    const grupo = document.getElementById("btn-subir-grupo");
    const movil = window.innerWidth <= 760;
    const margen = movil ? 12 : 18;
    const alto = boton.offsetHeight || 40;
    const ancho = boton.offsetWidth || 40;
    const barra = document.querySelector(".topbar");
    const limite = barra ? Math.max(0, barra.getBoundingClientRect().bottom) + 10 : 12;
    const visibles = grupo ? Array.from(grupo.querySelectorAll(".btn-subir")).filter(b => !b.hidden && b.classList.contains("visible")) : [];
    let fondo = margen;
    visibles.forEach(b => {
      const r = b.getBoundingClientRect();
      fondo = Math.max(fondo, window.innerHeight - r.top + (movil ? 8 : 10));
    });

    const libre = (f, izquierda) => {
      const x = izquierda ? margen : window.innerWidth - margen - ancho;
      const y = window.innerHeight - f - alto;
      if (y < limite - 2 || y + alto > window.innerHeight) return false;
      return visibles.every(b => {
        const r = b.getBoundingClientRect();
        const izq = Math.min(r.left, r.right - (movil ? 175 : 215));
        return !(Math.min(x + ancho, r.right) > Math.max(x, izq) && Math.min(y + alto, r.bottom) + 4 > Math.max(y, r.top));
      });
    };

    let izquierda = false;
    if (window.innerHeight - fondo - alto < limite) {
      const candidatos = [[margen, false], [margen, true], [window.innerHeight - limite - alto, false], [window.innerHeight - limite - alto, true]];
      const elegido = candidatos.find(([f, izq]) => libre(f, izq)) || [margen, true];
      fondo = elegido[0];
      izquierda = elegido[1];
    }
    fondo = Math.round(fondo);
    contenedor.style.bottom = fondo + "px";
    contenedor.style.right = izquierda ? "auto" : "";
    contenedor.classList.toggle("acc-izquierda", izquierda);
    contenedor.style.left = izquierda ? margen + "px" : "";
    panel.style.left = izquierda ? "0" : "";
    panel.style.right = izquierda ? "auto" : "";
    panel.style.maxHeight = Math.max(100, Math.floor(window.innerHeight - fondo - alto - 10 - limite)) + "px";
  }

  let ocultarGlobo = null;
  /* ---------- Traducción automática ---------- */
  const idiomas = [
    ["es", "Español (original)"],
    ["en", "Inglés"],
    ["nhe", "Náhuatl (huasteco oriental)"],
    ["yua", "Maya yucateco"]
  ];
  const valido = c => idiomas.some(([k]) => k === c);
  let idiomaActual = "es";
  let traductorCargado = false;
  let vigilanciaTraduccion = 0;
  let selectorIdioma, estadoTraduccion;

  function proteger(el) {
    el.setAttribute("translate", "no");
    el.classList.add("notranslate");
  }
  function protegerMarca() {
    document.querySelectorAll(".brand,.splash-logo,.footer-brand,.map-pie-logo,img[src*='assets/logo']").forEach(proteger);
  }

  function leerIdioma() {
    const m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
    if (!m) return "es";
    let v = m[1];
    try { v = decodeURIComponent(v); } catch (e) {}
    const c = v.split("/").pop();
    return valido(c) ? c : "es";
  }
  function borrarCookieTraduccion() {
    const host = location.hostname;
    const dominios = [""];
    if (host.includes(".") && !/^[\d.]+$/.test(host)) {
      dominios.push(host, "." + host);
      const partes = host.split(".");
      if (partes.length > 2) dominios.push("." + partes.slice(-2).join("."));
    }
    const rutas = [...new Set(["/", location.pathname, window.SITIO_BASE || "/"])];
    dominios.forEach(d => rutas.forEach(r => {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=" + r + (d ? "; domain=" + d : "");
    }));
  }
  function guardarIdioma(c) {
    try {
      if (c === "es") localStorage.removeItem("justicia-amnistia-idioma");
      else localStorage.setItem("justicia-amnistia-idioma", c);
    } catch (e) {}
    borrarCookieTraduccion();
    if (c !== "es") {
      document.cookie = "googtrans=/es/" + c + "; path=/; max-age=31536000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
    }
  }
  function marcarIdioma() {
    if (!selectorIdioma) return;
    selectorIdioma.querySelectorAll("[data-idioma]").forEach(b => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-idioma") === idiomaActual));
    });
  }
  function avisoTraduccion(t) {
    if (!estadoTraduccion) return;
    estadoTraduccion.textContent = t;
    estadoTraduccion.hidden = !t;
  }

  function abrirProxy(c) {
    clearTimeout(vigilanciaTraduccion);
    let host = location.hostname;
    let path = location.pathname;
    if (host !== "josedejesusgc.github.io" && !host.endsWith(".translate.goog")) {
      host = "josedejesusgc.github.io";
      path = "/justiciaconleydeamnistia" + path;
    } else if (host.endsWith(".translate.goog")) {
      host = "josedejesusgc.github.io";
    }
    const destino = new URL("https://" + host.replace(/-/g, "--").replace(/\./g, "-") + ".translate.goog" + path);
    destino.search = "?_x_tr_sl=es&_x_tr_tl=" + encodeURIComponent(c) + "&_x_tr_hl=es";
    destino.hash = location.hash;
    location.assign(destino.href);
  }

  function falloTraduccion() {
    clearTimeout(vigilanciaTraduccion);
    if (idiomaActual === "es") return;
    if (html.classList.contains("translated-ltr") && html.lang === idiomaActual) {
      avisoTraduccion("");
      return;
    }
    const c = idiomaActual;
    avisoTraduccion("No se pudo cargar el traductor en esta página. ");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "acc-desde";
    b.textContent = "Abrir la página en Google Traductor";
    b.addEventListener("click", () => abrirProxy(c));
    estadoTraduccion.appendChild(b);
  }

  function aplicarTraduccionGoogle() {
    const inicio = Date.now();
    let disparado = false;
    const revisar = () => {
      if (idiomaActual === "es") return;
      const combo = document.querySelector("#acc-google-traductor .goog-te-combo");
      if (combo && combo.options.length) {
        const existe = Array.from(combo.options).some(o => o.value === idiomaActual);
        if (!existe) {
          abrirProxy(idiomaActual);
          return;
        }
        if (!disparado && !(combo.value === idiomaActual && html.classList.contains("translated-ltr"))) {
          disparado = true;
          if (combo.value !== idiomaActual || !html.classList.contains("translated-ltr")) {
            // Google traduce automáticamente si la cookie ya estaba guardada.
            if (combo.value !== idiomaActual) {
              combo.value = idiomaActual;
              combo.dispatchEvent(new Event("change", { bubbles: true }));
            }
          }
        }
      }
      if (html.classList.contains("translated-ltr") && html.lang === idiomaActual && document.querySelector("main font")) {
        clearTimeout(vigilanciaTraduccion);
        avisoTraduccion("");
        return;
      }
      if (Date.now() - inicio > 20000) {
        falloTraduccion();
        return;
      }
      vigilanciaTraduccion = setTimeout(revisar, 250);
    };
    clearTimeout(vigilanciaTraduccion);
    revisar();
  }

  function cargarTraductor() {
    if (traductorCargado) return;
    traductorCargado = true;
    html.classList.add("acc-traduccion");
    avisoTraduccion("Traduciendo la página…");
    const motor = document.createElement("div");
    motor.id = "acc-google-traductor";
    motor.setAttribute("aria-hidden", "true");
    document.body.appendChild(motor);
    window.accIniciarTraductor = () => {
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: "es",
          includedLanguages: "en,nhe,yua",
          autoDisplay: false,
          multilanguagePage: true
        }, "acc-google-traductor");
        aplicarTraduccionGoogle();
      } catch (e) {
        falloTraduccion();
      }
    };
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=accIniciarTraductor&hl=es";
    s.async = true;
    s.onerror = falloTraduccion;
    document.head.appendChild(s);
    vigilanciaTraduccion = setTimeout(falloTraduccion, 20000);
  }

  const esProxy = location.hostname.endsWith(".translate.goog");

  function iniciarTraductor() {
    protegerMarca();
    selectorIdioma = contenedor.querySelector("#acc-idiomas");
    estadoTraduccion = contenedor.querySelector("#acc-traduccion-estado");
    idiomaActual = esProxy ? new URLSearchParams(location.search).get("_x_tr_tl") || "es" : leerIdioma();
    if (!valido(idiomaActual)) idiomaActual = "es";

    // La preferencia local respalda la cookie para conservar el idioma entre apartados.
    if (!esProxy) {
      let preferido = null;
      try { preferido = localStorage.getItem("justicia-amnistia-idioma"); } catch (e) {}
      if (idiomaActual === "es" && preferido && preferido !== "es" && valido(preferido)) {
        idiomaActual = preferido;
        guardarIdioma(preferido);
      }
    }
    marcarIdioma();

    selectorIdioma.addEventListener("click", e => {
      const b = e.target instanceof Element ? e.target.closest("[data-idioma]") : null;
      if (!b) return;
      const c = b.getAttribute("data-idioma");
      if (!valido(c)) return;

      if (esProxy) {
        if (c === idiomaActual) return;
        if (c === "es") {
          const host = location.hostname === "josedejesusgc-github-io.translate.goog" ? "josedejesusgc.github.io" : location.hostname;
          const u = new URL("https://" + host + location.pathname);
          new URLSearchParams(location.search).forEach((v, k) => {
            if (!k.startsWith("_x_tr_")) u.searchParams.append(k, v);
          });
          u.hash = location.hash;
          location.assign(u.href);
        } else abrirProxy(c);
        return;
      }

      if (c === idiomaActual && (c === "es" || html.classList.contains("translated-ltr"))) return;
      detenerLectura();
      borrarSeleccion();
      const anterior = idiomaActual;
      idiomaActual = c;
      guardarIdioma(c);
      marcarIdioma();

      if (c === "es" || anterior !== "es" || traductorCargado) {
        try { sessionStorage.setItem("justicia-amnistia-reabrir-traductor", "1"); } catch (err) {}
        location.reload();
        return;
      }
      cargarTraductor();
    });

    if (!esProxy && idiomaActual !== "es") cargarTraductor();

    let reabrir = false;
    try {
      reabrir = sessionStorage.getItem("justicia-amnistia-reabrir-traductor") === "1";
      sessionStorage.removeItem("justicia-amnistia-reabrir-traductor");
    } catch (e) {}
    if (reabrir) {
      abrir(true);
      const seccion = contenedor.querySelector("#acc-traductor");
      if (seccion) panel.scrollTop = seccion.offsetTop - 48;
    }

    window.addEventListener("pageshow", e => {
      if (!e.persisted || esProxy) return;
      let actual = leerIdioma();
      try { actual = localStorage.getItem("justicia-amnistia-idioma") || actual; } catch (err) {}
      if (actual !== idiomaActual) location.reload();
    });
  }

  /* ---------- Aviso temporal junto al botón de accesibilidad ---------- */
  function iniciarGlobo() {
    const globo = contenedor.querySelector("#acc-globo");
    let espera = 0, salida = 0, inicio = 0;
    const reducido = () => prefs.estatico || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const ocultar = () => {
      clearTimeout(espera);
      clearTimeout(salida);
      globo.hidden = true;
      globo.classList.remove("acc-globo-sale");
    };
    const mostrar = () => {
      ocultar();
      if (!panel.hidden || leyendo) return;
      posicionar();
      globo.hidden = false;
      espera = setTimeout(() => {
        if (reducido()) { ocultar(); return; }
        globo.classList.add("acc-globo-sale");
        salida = setTimeout(ocultar, 550);
      }, 5000);
    };

    globo.addEventListener("click", () => {
      ocultar();
      abrir(true);
    });

    let inicioPendiente = false;
    const splash = document.getElementById("splash-intro");
    const splashVisible = () => splash && splash.isConnected && !splash.classList.contains("splash-fuera") &&
      getComputedStyle(splash).display !== "none" && getComputedStyle(splash).visibility !== "hidden";

    if (splashVisible()) {
      inicioPendiente = true;
      const esperar = () => {
        if (!inicioPendiente) return;
        if (splashVisible()) { inicio = setTimeout(esperar, 100); return; }
        inicioPendiente = false;
        mostrar();
      };
      inicio = setTimeout(esperar, 100);
    } else mostrar();

    const repetir = () => {
      if (inicioPendiente) return;
      clearTimeout(inicio);
      inicio = setTimeout(mostrar, 60);
    };

    const activa = () => {
      const p = document.querySelector("main .panel:not([hidden])");
      return p ? p.id : "";
    };
    let anterior = activa();
    new MutationObserver(() => {
      const actual = activa();
      if (actual === anterior) return;
      anterior = actual;
      repetir();
    }).observe(document.querySelector("main") || document.body, { subtree: true, attributes: true, attributeFilter: ["hidden"] });

    document.addEventListener("click", e => {
      if (!(e.target instanceof Element)) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const tab = e.target.closest("#tabs-in .tab");
      if (tab) {
        anterior = activa();
        repetir();
      }
    });

    const ajustarMovimiento = () => {
      if (reducido() && globo.classList.contains("acc-globo-sale")) ocultar();
    };
    document.addEventListener("accesibilidad:animaciones", ajustarMovimiento);
    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.addEventListener) mq.addEventListener("change", ajustarMovimiento);
    }
    ocultarGlobo = ocultar;
    if (!panel.hidden) ocultar();
  }

  function abrir(abrir) {
    if (!contenedor) return;
    panel.hidden = !abrir;
    if (abrir && ocultarGlobo) ocultarGlobo();
    boton.setAttribute("aria-expanded", String(abrir));
    boton.setAttribute("aria-label", abrir ? "Cerrar opciones de accesibilidad" : "Abrir opciones de accesibilidad");
    actualizarVoz();
    if (abrir) {
      posicionar();
      panel.querySelector("#acc-cerrar").focus({ preventScroll: true });
      restaurarSeleccion();
    }
  }

  function cerrar(devolverFoco) {
    if (!panel || panel.hidden) return;
    abrir(false);
    if (devolverFoco) boton.focus({ preventScroll: true });
  }

  function iniciar() {
    contenedor = document.createElement("div");
    contenedor.id = "accesibilidad";
    contenedor.innerHTML =
      '<div id="acc-panel" role="region" aria-labelledby="acc-titulo" hidden>' +
      '<div class="acc-cabecera"><h2 class="acc-titulo" id="acc-titulo">Accesibilidad</h2>' +
      '<button type="button" class="acc-cerrar" id="acc-cerrar" aria-label="Cerrar accesibilidad">×</button></div>' +
      '<div class="acc-cuerpo"><span class="acc-etiqueta" id="acc-tamano-etiqueta">Tamaño del texto</span>' +
      '<div class="acc-tamano" role="group" aria-labelledby="acc-tamano-etiqueta">' +
      '<button type="button" id="acc-menos" aria-label="Disminuir tamaño del texto">A−</button>' +
      '<output id="acc-valor" aria-live="polite">100 %</output>' +
      '<button type="button" id="acc-mas" aria-label="Aumentar tamaño del texto">A+</button></div>' +
      '<div class="acc-opciones" role="group" aria-label="Opciones de visualización">' +
      opciones.map(([k, nombre]) => '<button type="button" class="acc-opcion" data-acc="' + k + '" aria-pressed="false">' + nombre + '</button>').join("") +
      '</div>' +
      '<div id="acc-voz"><button type="button" class="acc-lectura notranslate" translate="no" aria-describedby="acc-voz-nota acc-sonido-nota">Leer esta página</button>' +
      '<button type="button" class="acc-detener" hidden>■ Detener lectura</button>' +
      '<p class="acc-nota notranslate" translate="no" id="acc-voz-nota">Lee el apartado actual desde donde estás, o el texto que selecciones.</p>' +
      '<p class="acc-nota" id="acc-sonido-nota">' + notaSonido + '</p>' +
      '<button type="button" class="acc-desde" hidden>Leer desde aquí e ignorar la selección</button></div>' +
      '<div class="acc-traductor" id="acc-traductor"><span class="acc-etiqueta" id="acc-idioma-etiqueta">Idioma</span>' +
      '<div class="acc-idiomas notranslate" id="acc-idiomas" role="group" aria-labelledby="acc-idioma-etiqueta" aria-describedby="acc-traduccion-nota" translate="no">' +
      idiomas.map(([k, nombre]) => '<button type="button" class="acc-idioma notranslate" translate="no" data-idioma="' + k + '" aria-pressed="false">' + nombre + '</button>').join("") +
      '</div><p class="acc-nota notranslate" translate="no" lang="es" id="acc-traduccion-nota">Traducción automática de Google. El texto oficial es el publicado en español.</p>' +
      '<div class="acc-nota" id="acc-traduccion-estado" role="status" aria-live="polite" hidden></div></div>' +
      '<button type="button" class="acc-restablecer">Restablecer</button>' +
      '<div class="acc-sr" role="status" aria-live="polite"></div></div></div>' +
      '<button type="button" id="acc-globo" class="acc-globo notranslate" translate="no" aria-controls="acc-panel" hidden>Accesibilidad</button>' +
      '<button type="button" id="acc-boton" aria-label="Abrir opciones de accesibilidad" title="Accesibilidad" aria-expanded="false" aria-controls="acc-panel">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 8.5c4.5 1.4 9.5 1.4 14 0M12 9.5v5m0 0-3.5 6M12 14.5l3.5 6"/></svg></button>' +
      '<button type="button" class="acc-detener-flotante" hidden>■ Detener lectura</button>';
    document.body.appendChild(contenedor);
    boton = contenedor.querySelector("#acc-boton");
    panel = contenedor.querySelector("#acc-panel");
    lectura = contenedor.querySelector(".acc-lectura");
    estado = contenedor.querySelector('.acc-sr[role="status"]');
    notaVoz = contenedor.querySelector("#acc-voz-nota");
    detenerBtn = contenedor.querySelector(".acc-detener");
    detenerFlotante = contenedor.querySelector(".acc-detener-flotante");
    leerDesde = contenedor.querySelector(".acc-desde");

    document.addEventListener("selectionchange", capturarSeleccion);
    document.addEventListener("touchend", () => capturarSeleccion(), { passive: true, capture: true });
    contenedor.addEventListener("mousedown", e => {
      if (e.target instanceof Element && e.target.closest("button")) {
        capturarSeleccion();
        if (ultimoTexto) e.preventDefault();
      }
    });
    boton.addEventListener("click", () => {
      capturarSeleccion();
      if (panel.hidden) abrir(true);
      else cerrar(true);
    });
    contenedor.querySelector("#acc-cerrar").addEventListener("click", () => cerrar(true));

    const ajustar = delta => {
      const siguiente = Math.max(0, Math.min(escalas.length - 1, prefs.texto + delta));
      prefs.texto = siguiente;
      cambiar();
      const actual = document.activeElement;
      if (actual && actual.disabled) contenedor.querySelector(delta > 0 ? "#acc-menos" : "#acc-mas").focus({ preventScroll: true });
    };
    contenedor.querySelector("#acc-menos").addEventListener("click", () => ajustar(-1));
    contenedor.querySelector("#acc-mas").addEventListener("click", () => ajustar(1));
    contenedor.querySelectorAll("[data-acc]").forEach(b => b.addEventListener("click", () => {
      const k = b.getAttribute("data-acc");
      prefs[k] = !prefs[k];
      cambiar();
    }));
    lectura.addEventListener("click", () => leer(false));
    leerDesde.addEventListener("click", () => {
      borrarSeleccion();
      const seleccion = window.getSelection();
      if (seleccion) seleccion.removeAllRanges();
      leer(true);
    });
    detenerBtn.addEventListener("click", detenerDesdeControl);
    detenerFlotante.addEventListener("click", detenerDesdeControl);
    contenedor.querySelector(".acc-restablecer").addEventListener("click", () => {
      detenerLectura();
      prefs = inicial();
      cambiar();
      mensaje("Preferencias de accesibilidad restablecidas.", false);
    });

    document.addEventListener("keydown", e => {
      if ((e.key === "Escape" || e.key === "Esc") && !panel.hidden) {
        e.preventDefault();
        e.stopPropagation();
        cerrar(true);
      } else if (e.key === "Escape" && leyendo) {
        detenerLectura();
      }
    }, true);

    document.addEventListener("pointerdown", e => {
      const objetivo = e.target;
      capturarSeleccion();
      if (!(objetivo instanceof Node)) return;
      if (!panel.hidden && !contenedor.contains(objetivo)) cerrar(false);
    }, true);
    document.addEventListener("touchstart", e => {
      capturarSeleccion();
    }, { passive: true, capture: true });
    document.addEventListener("click", e => {
      const objetivo = e.target;
      if (objetivo instanceof Node && !contenedor.contains(objetivo)) {
        setTimeout(() => {
          const seleccion = window.getSelection();
          const activo = document.activeElement;
          const campo = activo && (activo.tagName === "TEXTAREA" || activo.tagName === "INPUT");
          if ((!seleccion || seleccion.isCollapsed) && !campo) borrarSeleccion();
          else capturarSeleccion();
        }, 0);
      }
      if (objetivo instanceof Node && contenedor.contains(objetivo) && ultimoTexto) {
        restaurarSeleccion();
        requestAnimationFrame(restaurarSeleccion);
      }
    });
    contenedor.addEventListener("focusout", e => {
      if (!panel.hidden && e.relatedTarget && !contenedor.contains(e.relatedTarget)) cerrar(false);
    });

    let pendiente = false;
    const programar = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => { pendiente = false; posicionar(); });
    };
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar, { passive: true });
    document.addEventListener("toggle", programar, true);

    const grupo = document.getElementById("btn-subir-grupo");
    if (grupo) new MutationObserver(posicionar).observe(grupo, { subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style"] });

    new MutationObserver(mutaciones => {
      if (escalaAplicada === 1) return;
      mutaciones.forEach(m => m.addedNodes.forEach(n => {
        if (!(n instanceof Element) || contenedor.contains(n)) return;
        if (n.hasAttribute("style")) escalarLinea(n);
        n.querySelectorAll('[style*="font-size"]').forEach(escalarLinea);
      }));
    }).observe(document.body, { childList: true, subtree: true });

    let rutaAnterior = location.pathname + location.hash;
    const revisarRuta = () => {
      const ruta = location.pathname + location.hash;
      if (ruta !== rutaAnterior) {
        rutaAnterior = ruta;
        detenerLectura();
        borrarSeleccion();
      }
      programar();
    };
    window.addEventListener("hashchange", revisarRuta);
    window.addEventListener("popstate", revisarRuta);
    document.addEventListener("click", e => {
      if (e.target instanceof Element && e.target.closest(".tab")) {
        detenerLectura();
        borrarSeleccion();
        programar();
      }
    });
    window.addEventListener("pagehide", detenerLectura);
    window.addEventListener("storage", e => {
      if (e.key !== CLAVE) return;
      prefs = inicial();
      try {
        const g = JSON.parse(e.newValue || "null");
        if (g) {
          if (Number.isInteger(g.texto) && g.texto >= 0 && g.texto < escalas.length) prefs.texto = g.texto;
          opciones.forEach(([k]) => { prefs[k] = g[k] === true; });
        }
      } catch (err) {}
      aplicar();
    });
    actualizarVoz();
    aplicar();
    iniciarTraductor();
    iniciarGlobo();
  }

  anteriorEstatico = false;
  aplicar();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})();
