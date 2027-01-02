#!/usr/bin/env python3
"""Genera una copia de index.html en la carpeta de cada apartado para que GitHub Pages sirva rutas directas.
Uso: python3 scripts/generar_rutas.py          (genera las copias)
     python3 scripts/generar_rutas.py --verificar (comprueba que estén al día)"""
import re, sys
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
SITIO = "https://josedejesusgc.github.io/justiciaconleydeamnistia/"
BASE_TITULO = "Justicia con Ley de Amnistía · Estados Unidos Mexicanos"
# Título de cada apartado para la pestaña y las tarjetas al compartir (el texto visible no cambia).
TITULOS = {
    "antecedentes": BASE_TITULO,
    "federal": "Amnistía Federal · " + BASE_TITULO,
    "estatal": "Amnistía Estatal · " + BASE_TITULO,
    "resultados": "Resultados · " + BASE_TITULO,
    "acerca": "Acerca del sitio · " + BASE_TITULO,
}
RUTAS = {"que-es-la-ley-de-amnistia": "antecedentes", "amnistia-federal": "federal", "amnistia-estatal": "estatal",
         "resultados": "resultados", "acerca-del-sitio": "acerca"}

def generar(fuente, activo):
    s = fuente
    # Base estática para que el navegador no precargue recursos antes de ejecutar el script.
    assert s.count('<base href="./">') == 1
    s = s.replace('<base href="./">', '<base href="../">')
    def seccion(m):
        tag = m.group(0)
        id_ = m.group(1)
        tag = re.sub(r" hidden(?=>)", "", tag)
        if id_ != activo:
            tag = tag[:-1] + " hidden>"
        return tag
    s = re.sub(r'<section id="([^"]+)" class="panel"[^>]*>', seccion, s)
    def tab(m):
        tag = m.group(0)
        id_ = re.search(r'data-tab="([^"]+)"', tag).group(1)
        return re.sub(r'aria-selected="(?:true|false)"', 'aria-selected="' + ("true" if id_ == activo else "false") + '"', tag)
    s = re.sub(r'<a class="tab"[^>]*>', tab, s)
    url = SITIO + RUTAS[activo] + "/"
    for viejo in ('<link rel="canonical" href="' + SITIO + '">',
                  '<meta property="og:url" content="' + SITIO + '">'):
        assert s.count(viejo) == 1, viejo
        s = s.replace(viejo, viejo.replace(SITIO, url))
    titulo = TITULOS[RUTAS[activo]]
    if titulo != BASE_TITULO:
        for viejo in ("<title>" + BASE_TITULO + "</title>",
                      '<meta property="og:title" content="' + BASE_TITULO + '">',
                      '<meta name="twitter:title" content="' + BASE_TITULO + '">'):
            assert s.count(viejo) == 1, viejo
            s = s.replace(viejo, viejo.replace(BASE_TITULO, titulo))
    return s

def main():
    fuente = (REPO / "index.html").read_text(encoding="utf-8")
    verificar = "--verificar" in sys.argv
    malos = []
    for id_, ruta in RUTAS.items():
        destino = REPO / ruta / "index.html"
        contenido = generar(fuente, id_)
        if verificar:
            if not destino.exists() or destino.read_text(encoding="utf-8") != contenido:
                malos.append(ruta)
        else:
            destino.parent.mkdir(exist_ok=True)
            destino.write_text(contenido, encoding="utf-8")
            print(f"  {ruta}/index.html")
    if malos:
        print("Rutas desactualizadas: " + ", ".join(malos))
        sys.exit(1)

if __name__ == "__main__":
    main()
