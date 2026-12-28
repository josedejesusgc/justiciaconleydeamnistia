
/* 3.2 Diagramas de flujo y macroprocesos: visor con zoom y barras desplazadoras. */
(function () {
  "use strict";
  var MIN = 50, MAX = 300, PASO = 25;
  function iniciar(fig) {
    var lienzo = fig.querySelector("[data-dv-lienzo]");
    var img = fig.querySelector("[data-dv-img]");
    var rango = fig.querySelector("[data-dv-rango]");
    var pct = fig.querySelector("[data-dv-pct]");
    var bOut = fig.querySelector("[data-dv-out]");
    var bIn = fig.querySelector("[data-dv-in]");
    var bReset = fig.querySelector("[data-dv-reset]");
    if (!lienzo || !img || !rango) return;
    var zoom = 100;

    function aplicar(nuevo, cx, cy) {
      nuevo = Math.max(MIN, Math.min(MAX, Math.round(nuevo)));
      var anchoAntes = lienzo.scrollWidth || 1;
      var altoAntes = lienzo.scrollHeight || 1;
      if (typeof cx !== "number") cx = (lienzo.scrollLeft + lienzo.clientWidth / 2) / anchoAntes;
      if (typeof cy !== "number") cy = (lienzo.scrollTop + lienzo.clientHeight / 2) / altoAntes;
      zoom = nuevo;
      img.style.width = zoom + "%";
      rango.value = String(zoom);
      if (pct) pct.textContent = zoom + " %";
      rango.setAttribute("aria-valuetext", zoom + " por ciento");
      if (bOut) bOut.disabled = zoom <= MIN;
      if (bIn) bIn.disabled = zoom >= MAX;
      lienzo.scrollLeft = cx * lienzo.scrollWidth - lienzo.clientWidth / 2;
      lienzo.scrollTop = cy * lienzo.scrollHeight - lienzo.clientHeight / 2;
      var sobra = lienzo.scrollWidth > lienzo.clientWidth + 1 || lienzo.scrollHeight > lienzo.clientHeight + 1;
      lienzo.classList.toggle("dv-arrastrable", sobra);
    }

    if (bOut) bOut.addEventListener("click", function () { aplicar(zoom - PASO); });
    if (bIn) bIn.addEventListener("click", function () { aplicar(zoom + PASO); });
    rango.addEventListener("input", function () { aplicar(parseInt(rango.value, 10) || 100); });
    if (bReset) bReset.addEventListener("click", function () {
      zoom = 100;
      img.style.width = "100%";
      rango.value = "100";
      if (pct) pct.textContent = "100 %";
      if (bOut) bOut.disabled = false;
      if (bIn) bIn.disabled = false;
      lienzo.scrollLeft = 0;
      lienzo.scrollTop = 0;
      lienzo.classList.toggle("dv-arrastrable", lienzo.scrollHeight > lienzo.clientHeight + 1);
    });

    /* Arrastrar con el ratón para desplazar el diagrama ampliado (el tacto usa el desplazamiento nativo). */
    var arr = null;
    lienzo.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (lienzo.scrollWidth <= lienzo.clientWidth + 1 && lienzo.scrollHeight <= lienzo.clientHeight + 1) return;
      arr = { x: e.clientX, y: e.clientY, l: lienzo.scrollLeft, t: lienzo.scrollTop };
      lienzo.classList.add("dv-arrastrando");
      try { lienzo.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    lienzo.addEventListener("pointermove", function (e) {
      if (!arr) return;
      lienzo.scrollLeft = arr.l - (e.clientX - arr.x);
      lienzo.scrollTop = arr.t - (e.clientY - arr.y);
    });
    function soltar() { arr = null; lienzo.classList.remove("dv-arrastrando"); }
    lienzo.addEventListener("pointerup", soltar);
    lienzo.addEventListener("pointercancel", soltar);

    /* Ctrl/Cmd + rueda para acercar o alejar. */
    lienzo.addEventListener("wheel", function (e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      var r = lienzo.getBoundingClientRect();
      var cx = (lienzo.scrollLeft + e.clientX - r.left) / (lienzo.scrollWidth || 1);
      var cy = (lienzo.scrollTop + e.clientY - r.top) / (lienzo.scrollHeight || 1);
      aplicar(zoom + (e.deltaY < 0 ? PASO : -PASO), cx, cy);
    }, { passive: false });

    /* En visores angostos (móvil) se inicia ampliado para que el diagrama sea legible,
       con barras desplazadoras; «Ajustar» lo devuelve al ancho del visor (100 %). */
    function zoomLegible() {
      var w = lienzo.clientWidth;
      if (!w || w >= 640) return 100;
      var z = Math.round((820 / w) * 10) * 10;
      return Math.max(100, Math.min(MAX, z));
    }
    var definidoPorUsuario = false;
    [bOut, bIn, bReset, rango].forEach(function (el) {
      if (el) el.addEventListener(el === rango ? "input" : "click", function () { definidoPorUsuario = true; }, true);
    });
    function inicial() {
      if (definidoPorUsuario) return;
      var z = zoomLegible();
      aplicar(z);
      lienzo.scrollLeft = 0;
      lienzo.scrollTop = 0;
    }
    inicial();
    var det = fig.closest("details");
    while (det) {
      det.addEventListener("toggle", function () { if (this.open) inicial(); });
      det = det.parentElement ? det.parentElement.closest("details") : null;
    }
    var temporizador;
    window.addEventListener("resize", function () {
      clearTimeout(temporizador);
      temporizador = setTimeout(inicial, 150);
    });
  }
  function arrancar() {
    var figs = document.querySelectorAll("#fed-macroproceso figure.dv[data-dv]");
    for (var i = 0; i < figs.length; i++) iniciar(figs[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arrancar);
  else arrancar();
})();
