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

  let contenedor, boton, panel, lectura, estado;
  let leyendo = false;
  let turnoLectura = 0;
  let ultimoTexto = null;
  const voz = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);

  function detenerLectura() {
    turnoLectura++;
    if (voz && leyendo) window.speechSynthesis.cancel();
    leyendo = false;
    if (lectura) lectura.textContent = "Leer esta página";
  }

  function dividir(texto) {
    const partes = [];
    let resto = texto.replace(/\s+/g, " ").trim();
    while (resto.length > 220) {
      let corte = resto.lastIndexOf(". ", 220);
      if (corte < 60) corte = resto.lastIndexOf(" ", 220);
      else corte += 1;
      if (corte < 1) corte = 220;
      partes.push(resto.slice(0, corte).trim());
      resto = resto.slice(corte).trim();
    }
    if (resto) partes.push(resto);
    return partes;
  }

  function leer() {
    if (!voz) return;
    if (leyendo) { detenerLectura(); return; }
    const seleccion = window.getSelection();
    let texto = "";
    if (seleccion && !seleccion.isCollapsed && seleccion.anchorNode && !contenedor.contains(seleccion.anchorNode)) {
      texto = seleccion.toString();
    } else if (ultimoTexto) {
      texto = ultimoTexto;
    } else {
      const activo = document.querySelector("main .panel:not([hidden])") || document.querySelector("main");
      texto = activo ? activo.innerText : "";
    }
    const partes = dividir(texto);
    if (!partes.length) {
      estado.textContent = "No hay texto disponible para leer.";
      return;
    }
    window.speechSynthesis.cancel();
    const turno = ++turnoLectura;
    const voces = window.speechSynthesis.getVoices();
    const vozEs = voces.find(v => /^es[-_]MX$/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang));
    leyendo = true;
    lectura.textContent = "Detener lectura";
    estado.textContent = "";
    let i = 0;
    const siguiente = () => {
      if (turno !== turnoLectura) return;
      if (i >= partes.length) { detenerLectura(); return; }
      const u = new SpeechSynthesisUtterance(partes[i++]);
      u.lang = "es-MX";
      if (vozEs) u.voice = vozEs;
      u.onend = siguiente;
      u.onerror = () => { if (turno === turnoLectura) detenerLectura(); };
      window.speechSynthesis.speak(u);
    };
    siguiente();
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
    if (abrir) {
      posicionar();
      panel.querySelector("#acc-cerrar").focus({ preventScroll: true });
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
      '<div id="acc-voz" hidden><button type="button" class="acc-lectura" aria-describedby="acc-voz-nota">Leer esta página</button>' +
      '<p class="acc-nota" id="acc-voz-nota">Lee el apartado visible o el texto que hayas seleccionado.</p></div>' +
      '<button type="button" class="acc-restablecer">Restablecer</button>' +
      '<div class="acc-sr" role="status" aria-live="polite"></div></div></div>' +
      '<button type="button" id="acc-boton" aria-label="Abrir opciones de accesibilidad" title="Accesibilidad" aria-expanded="false" aria-controls="acc-panel">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 8.5c4.5 1.4 9.5 1.4 14 0M12 9.5v5m0 0-3.5 6M12 14.5l3.5 6"/></svg></button>';
    document.body.appendChild(contenedor);
    boton = contenedor.querySelector("#acc-boton");
    panel = contenedor.querySelector("#acc-panel");
    lectura = contenedor.querySelector(".acc-lectura");
    estado = contenedor.querySelector('[role="status"]');
    if (voz) contenedor.querySelector("#acc-voz").hidden = false;

    document.addEventListener("selectionchange", () => {
      const s = window.getSelection();
      if (!s || s.isCollapsed) return;
      const nodo = s.anchorNode;
      if (nodo && !contenedor.contains(nodo)) ultimoTexto = s.toString().trim() || null;
    });

    boton.addEventListener("click", () => {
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
    lectura.addEventListener("pointerdown", e => {
      if (window.getSelection && !window.getSelection().isCollapsed) e.preventDefault();
    });
    lectura.addEventListener("click", leer);
    contenedor.querySelector(".acc-restablecer").addEventListener("click", () => {
      detenerLectura();
      prefs = inicial();
      cambiar();
      estado.textContent = "Preferencias de accesibilidad restablecidas.";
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
      if (!panel.hidden && !contenedor.contains(objetivo)) cerrar(false);
      if (objetivo instanceof Element && !contenedor.contains(objetivo)) ultimoTexto = null;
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
        ultimoTexto = null;
      }
      programar();
    };
    window.addEventListener("hashchange", revisarRuta);
    window.addEventListener("popstate", revisarRuta);
    document.addEventListener("click", e => {
      if (e.target instanceof Element && e.target.closest(".tab")) {
        detenerLectura();
        ultimoTexto = null;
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
    aplicar();
  }

  anteriorEstatico = false;
  aplicar();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})();
