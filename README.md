# Justicia con Ley de Amnistía · Observatorio de datos abiertos

Sitio de investigación y datos abiertos sobre la aplicación de la Ley de Amnistía en México.

**Autor:** José de Jesús González Cruz — Articulista en [Foro Jurídico](https://forojuridico.mx/author/jose-de-jesus-gonzalez-cruz/) · [X](https://x.com/josedejesusgc) · [LinkedIn](https://mx.linkedin.com/in/josedejesusgc)

Sitio publicado: https://josedejesusgc.github.io/justiciaconleydeamnistia/

## Apartados

1. **Seguimiento de casos de Amnistía (Comisión de Amnistía):** indicadores al 31/08/2026, gráfica y tabla de las 17 sesiones, auditoría de inconsistencias, marco normativo, informes y solicitudes PNT.
2. **Calificaciones de Amnistía (caso testigo con corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria; 152 personas):** mapa interactivo de México; al hacer clic en un estado se muestra el resumen por sexo y calificación y se filtra la tabla desagregada de abajo.
3. **Implementación Local (SILALERM, 32 entidades, corte Informe 2026):** mapa por estatus legislativo y comparativo 2022 → 2026.
4. **Blog y Centro de Descargas Abiertas:** artículos y descargas de todos los CSV, JSON, el GeoJSON del mapa y el Informe Anual 2026.

## Fuentes

Los datos son una sistematización propia construida directamente a partir de:

1. Solicitudes de acceso a la información pública (PNT) y recursos de revisión ante el INAI (documentos en `transparencia/`), entre ellas la solicitud 330026222000896 (minutas y anexos de las sesiones 1.ª a 6.ª), la 330026222000999 (calificaciones judiciales desagregadas, oficio STCA/1327/2022, corte al 17 de junio de 2022) y la 330026222000642 (leyes de amnistía locales).
2. Minutas y anexos de las sesiones de la Comisión de Amnistía (`actas/`).
3. Informes anuales oficiales 2021–2026 (`documentos/`).
- *Informe Anual 2026 sobre solicitudes de amnistía pendientes y resueltas…* (Comisión de Amnistía, SEGOB, STCA/722/2026, corte 31/08/2026): `documentos/informe_anual_amnistia_2026.pdf`.
- Mapa: `datos/json/mexico_estados.geojson`, 32 entidades con clave INEGI `01`–`32`, guardado en el repositorio (sin dependencia de servicios externos).

> **Nota metodológica.** En las minutas y anexos públicos de la Comisión de Amnistía, SEGOB sólo permite desagregar una parte limitada de los casos procedentes; en cambio, la base `datos/calificaciones/calificaciones_3a_sesion.csv` (corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria) se construyó mediante la solicitud de transparencia folio 330026222000999 (oficio STCA/1327/2022) y sirve como ejemplo/estándar del nivel de desagregación que debería hacerse público.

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
# Nota: scripts/construir_bases.py sólo sirve para la construcción inicial y sobrescribiría las sistematizaciones actuales; no ejecutarlo.
python3 scripts/diccionario.py         # regenera el diccionario de variables
python3 scripts/validar_y_compilar.py  # valida integridad y regenera datos/json/*.json
```

Para agregar un artículo al blog, añade un objeto a `datos/json/blog_posts.json`.

## Ver el sitio en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/
```


## Licencia y cómo citar

- **Datos abiertos, tablas (`CSV` / `JSON`), textos originales y visualizaciones:** [Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.es).
- **Código fuente del sitio web:** [Licencia MIT](LICENSE).
- **Documentos públicos oficiales:** leyes, actas, minutas, informes anuales, respuestas PNT y resoluciones del INAI alojados como respaldo documental son información pública oficial de las autoridades emisoras en los Estados Unidos Mexicanos.
- **Cómo citar:** consulta [`datos/COMO_CITAR.txt`](datos/COMO_CITAR.txt) dentro del repositorio de datos descargables.
