# Justicia con Ley de Amnistía · Observatorio de datos abiertos

Sitio de investigación y datos abiertos sobre la aplicación de la Ley de Amnistía en México.

**Autor:** José de Jesús González Cruz — Articulista en [Foro Jurídico](https://forojuridico.mx/author/jose-de-jesus-gonzalez-cruz/) · [X](https://x.com/josedejesusgc) · [LinkedIn](https://mx.linkedin.com/in/josedejesusgc) · ORCID [0009-0003-2595-5866](https://orcid.org/0009-0003-2595-5866)

Sitio publicado: https://josedejesusgc.github.io/justiciaconleydeamnistia/

## Apartados

1. **Seguimiento de casos de Amnistía (Comisión de Amnistía):** indicadores al 31/08/2026, gráfica y tabla de las 17 sesiones, auditoría de inconsistencias, marco normativo, informes y solicitudes PNT.
2. **Calificaciones de Amnistía (caso testigo hasta la 3ª sesión, 152 personas):** mapa interactivo de México; al hacer clic en un estado se muestra el resumen por sexo y calificación y se filtra la tabla desagregada de abajo.
3. **Implementación Local (SILALERM, 32 entidades, corte Informe 2026):** mapa por estatus legislativo y comparativo 2022 → 2026.
4. **Blog y Centro de Descargas Abiertas:** artículos y descargas de todos los CSV, JSON, el GeoJSON del mapa y el Informe Anual 2026.

## Fuentes

- `BASE_DE_DATOS_DGSILA.xlsx`: seguimiento federal hasta la 7ª sesión (30/08/2022), solicitudes PNT, marco normativo e informes.
- `Base_de_datos_Calificaciones_A.xlsx`: calificaciones hasta la 3ª sesión, obtenidas mediante solicitud de transparencia.
- `Base_de_datos_SILALERM.xlsx`: leyes de amnistía locales (corte 2022).
- *Informe Anual 2026 sobre solicitudes de amnistía pendientes y resueltas…* (Comisión de Amnistía, SEGOB, STCA/722/2026, corte 31/08/2026): `documentos/informe_anual_amnistia_2026.pdf`.
- Mapa: `datos/json/mexico_estados.geojson`, 32 entidades con clave INEGI `01`–`32`, guardado en el repositorio (sin dependencia de servicios externos).

> **Nota metodológica.** En las actas públicas de la Comisión de Amnistía, SEGOB sólo permite desagregar una parte limitada de los casos procedentes; en cambio, la base `datos/calificaciones/calificaciones_3a_sesion.csv` (hasta la 3ª sesión) se construyó mediante una solicitud de transparencia y sirve como ejemplo/estándar del nivel de desagregación que debería hacerse público.

## Estructura

```text
index.html, css/, js/, assets/      Sitio estático (GitHub Pages)
datos/dgsila/                       sesiones_ca, estatus_expedientes, solicitudes_pnt, marco_normativo, informes_colaboracion (CSV)
datos/calificaciones/               calificaciones_3a_sesion.csv
datos/silalerm/                     silalerm_entidades.csv, silalerm_solicitudes_pnt.csv
datos/diccionario_variables.csv     Diccionario de variables
datos/json/                         JSON para el sitio, blog_posts.json y mexico_estados.geojson
actas/                              Actas públicas por sesión (Sxx_acta.pdf)
documentos/                         Informe Anual 2026
scripts/                            construir_bases.py, diccionario.py, validar_y_compilar.py
```

## Cómo subir nuevas actas

1. Nombra el acta con el identificador cronológico de la sesión: `S01_acta.pdf` … `S17_acta.pdf` (anexos: `Sxx_anexo_01.pdf`).
2. Súbela a `actas/` y anota la ruta en `archivo_acta_github` de `datos/dgsila/sesiones_ca.csv`.
3. Sistematiza sus datos y registra en `observaciones_metodologicas` cualquier diferencia frente a comunicados, informes o respuestas PNT.
4. Ejecuta la validación (abajo). Más detalle en [`actas/README.md`](actas/README.md).

## Validar y regenerar los JSON

```bash
python3 scripts/construir_bases.py      # reconstruye los CSV desde los Excel originales (carpeta ../insumos)
python3 scripts/diccionario.py         # regenera el diccionario de variables
python3 scripts/validar_y_compilar.py  # valida integridad y regenera datos/json/*.json
```

Para agregar un artículo al blog, añade un objeto a `datos/json/blog_posts.json`.

## Ver el sitio en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/
```
