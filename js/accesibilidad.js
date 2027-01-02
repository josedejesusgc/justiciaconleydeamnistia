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
        const es = elegirVoz();
        enunciados.forEach(u => { if (!u.voice && es) u.voice = es; });
      });
    }
  }

  function elegirVoz() {
    try {
      const voces = window.speechSynthesis.getVoices() || [];
      return voces.find(v => /^es[-_]MX$/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang)) || null;
    } catch (e) { return null; }
  }

  function mensaje(texto, visible) {
    if (!estado) return;
    estado.className = visible ? "acc-mensaje" : "acc-sr";
    estado.textContent = texto;
  }

  function actualizarVoz() {
    if (!lectura) return;
    lectura.hidden = !voz || leyendo;
    lectura.textContent = ultimoTexto ? "Leer texto seleccionado" : "Leer esta página";
    detenerBtn.hidden = !leyendo;
    detenerFlotante.hidden = !leyendo || !panel || !panel.hidden;
    leerDesde.hidden = !voz || leyendo || !ultimoTexto;
    if (!voz) {
      notaVoz.textContent = "La lectura en voz alta no está disponible en este navegador. Prueba con otro navegador, como Safari o Chrome actualizado.";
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
      try { window.speechSynthesis.cancel(); } catch (e) {}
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
      mensaje("La lectura en voz alta no está disponible en este navegador.", true);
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
    const vozEs = elegirVoz();
    leyendo = true;
    mensaje("", false);
    actualizarVoz();

    const fallo = err => {
      if (turno !== turnoLectura) return;
      turnoLectura++;
      finalizarLectura();
      try { synth.cancel(); } catch (e) {}
      mensaje("No se pudo iniciar o completar la lectura en voz alta. Vuelve a intentarlo y comprueba que el sonido del dispositivo esté activado.", true);
    };

    try {
      if (synth.speaking || synth.pending) synth.cancel();
      enunciados = partes.map((parte, i) => {
        const u = new SpeechSynthesisUtterance(parte);
        u.lang = "es-MX";
        u.volume = 1;
        u.rate = 1;
        if (vozEs) u.voice = vozEs;
        u.onend = () => {
          if (turno !== turnoLectura) return;
          if (i === partes.length - 1) {
            finalizarLectura();
            mensaje("Lectura finalizada.", false);
            enfocarTrasLectura();
          }
        };
        u.onerror = e => {
          if (turno !== turnoLectura) return;
          fallo(e);
        };
        return u;
      });
      enunciados.forEach(u => synth.speak(u));
      if (synth.paused) synth.resume();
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

  function abrir(abrir) {
    if (!contenedor) return;
    panel.hidden = !abrir;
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
      '<div id="acc-voz"><button type="button" class="acc-lectura" aria-describedby="acc-voz-nota">Leer esta página</button>' +
      '<button type="button" class="acc-detener" hidden>■ Detener lectura</button>' +
      '<p class="acc-nota" id="acc-voz-nota">Lee el apartado actual desde donde estás, o el texto que selecciones.</p>' +
      '<button type="button" class="acc-desde" hidden>Leer desde aquí e ignorar la selección</button></div>' +
      '<button type="button" class="acc-restablecer">Restablecer</button>' +
      '<div class="acc-sr" role="status" aria-live="polite"></div></div></div>' +
      '<button type="button" id="acc-boton" aria-label="Abrir opciones de accesibilidad" title="Accesibilidad" aria-expanded="false" aria-controls="acc-panel">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 8.5c4.5 1.4 9.5 1.4 14 0M12 9.5v5m0 0-3.5 6M12 14.5l3.5 6"/></svg></button>' +
      '<button type="button" class="acc-detener-flotante" hidden>■ Detener lectura</button>';
    document.body.appendChild(contenedor);
    boton = contenedor.querySelector("#acc-boton");
    panel = contenedor.querySelector("#acc-panel");
    lectura = contenedor.querySelector(".acc-lectura");
    estado = contenedor.querySelector('[role="status"]');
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
  }

  anteriorEstatico = false;
  aplicar();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})();
