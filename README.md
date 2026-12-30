# Justicia con Ley de Amnistía · Observatorio de datos abiertos

Sitio de investigación y datos abiertos sobre la aplicación de la Ley de Amnistía en México.

**Autor:** José de Jesús González Cruz — Articulista en [Foro Jurídico](https://forojuridico.mx/author/jose-de-jesus-gonzalez-cruz/) · [X](https://x.com/josedejesusgc) · [LinkedIn](https://mx.linkedin.com/in/josedejesusgc)

Sitio publicado: https://josedejesusgc.github.io/justiciaconleydeamnistia/

## Apartados

1. **¿Qué es la Amnistía?:** marco conceptual de la figura (definición, efectos principales, dimensión de justicia transicional y concepto propuesto por el autor), diferencias con otras figuras jurídicas, línea de tiempo histórica de antecedentes de Leyes de Amnistía en México, exposición de motivos de la Ley de Amnistía (2020) y ejemplos de leyes de Amnistía a nivel Interamericano, con enlaces a sus fuentes primarias. Su contenido y fuentes se publican en `datos/json/que_es_la_amnistia_catalogo.json`.
2. **Amnistía Federal (Comisión de Amnistía):** indicadores al 31/08/2026, gráfica y tabla de las 17 sesiones, auditoría de inconsistencias, marco normativo, informes y solicitudes PNT.
   - Incluye la Operatividad de la Ley de Amnistía: diagramas de flujo y macroprocesos en PDF (`assets/diagramas/`) y el Explorador interactivo de Operatividad, cuya base se publica en `datos/json/operatividad_ley_amnistia.json`.
   - **Calificaciones de Amnistía (caso testigo con corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria; 152 personas):** mapa interactivo de México; al hacer clic en un estado se muestra el resumen por sexo y calificación y se filtra la tabla desagregada de abajo.
3. **Amnistía Estatal (32 entidades, corte Informe 2026):** mapa interactivo por estatus legislativo (con ley publicada, iniciativa en proceso, sin iniciativa e iniciativa desechada) y estudio normativo comparado de las leyes locales.
4. **Resultados:** cifras principales del Informe Anual 2026 frente al análisis, comparación entre informes anuales (52 discrepancias y matriz por sesión), bloques de Amnistía Federal, Amnistía Estatal, variables, marco jurídico y plataforma, y Conclusiones. Se publica en `datos/resultados/resultados.csv` y `datos/json/resultados.json`.
5. **Acerca del sitio · Blog y Datos abiertos:** artículos y descargas de todos los CSV, JSON, el GeoJSON del mapa, los Informes Anuales 2021–2026, los diagramas de flujo y macroprocesos, el expediente completo de transparencia (un solo ZIP con los 31 PDFs de las solicitudes PNT y los recursos ante el INAI) y la constancia del Certamen de Innovación en Transparencia 2022.

## Rutas

- Inicio: https://josedejesusgc.github.io/justiciaconleydeamnistia/
- ¿Qué es la Ley de Amnistía?: https://josedejesusgc.github.io/justiciaconleydeamnistia/antecedentes/
- Amnistía Federal: https://josedejesusgc.github.io/justiciaconleydeamnistia/federal/
- Amnistía Estatal: https://josedejesusgc.github.io/justiciaconleydeamnistia/estatal/
- Resultados: https://josedejesusgc.github.io/justiciaconleydeamnistia/resultados/
- Acerca del sitio: https://josedejesusgc.github.io/justiciaconleydeamnistia/acerca/

Los apartados se editan en el `index.html` de la raíz. Después de modificarlo, ejecutar `python3 scripts/generar_rutas.py` para actualizar la copia de cada ruta; la validación también las regenera cuando termina sin errores. Los enlaces anteriores con `#` redirigen a estas rutas. Para abrir un cajón directamente se agrega su ancla, por ejemplo `resultados/#res-conclusiones`.

## Fuentes

Los datos son una sistematización propia construida directamente a partir de:

1. Solicitudes de acceso a la información pública (PNT) y recursos de revisión ante el INAI (documentos en `transparencia/`), entre ellas la solicitud 330026222000896 (minutas y anexos de las sesiones 1.ª a 6.ª), la 330026222000999 (calificaciones judiciales desagregadas, oficio STCA/1327/2022, corte al 17 de junio de 2022) y la 330026222000642 (leyes de amnistía locales).
2. Minutas y anexos de las sesiones de la Comisión de Amnistía (`actas/`).
3. Informes anuales oficiales 2021–2026 (`documentos/`).
- *Informe Anual 2026 sobre solicitudes de amnistía pendientes y resueltas…* (Comisión de Amnistía, SEGOB, STCA/722/2026, corte 31/08/2026): `documentos/informe_anual_amnistia_2026.pdf`.
- Mapa: `datos/json/mexico_estados.geojson`, 32 entidades con clave INEGI `01`–`32`, guardado en el repositorio (sin dependencia de servicios externos).

> **Nota metodológica.** En las minutas y anexos de la Comisión de Amnistía obtenidos mediante solicitudes de acceso a la información, SEGOB sólo permite desagregar una parte limitada de los casos procedentes; en cambio, la base `datos/calificaciones/calificaciones_3a_sesion.csv` (corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria) se construyó mediante la solicitud de transparencia folio 330026222000999 (oficio STCA/1327/2022) y sirve como ejemplo/estándar del nivel de desagregación que debería hacerse público.

## Estructura

```text
index.html, css/, js/, assets/      Sitio estático (GitHub Pages)
datos/dgsila/                       sesiones_ca, estatus_expedientes, solicitudes_pnt, marco_normativo, informes_colaboracion,
                                    matriz_informes_anuales, discrepancias_informes_anuales, hallazgos, comunicados_sesiones, segundo_transitorio (CSV)
datos/resultados/                   resultados.csv (cifras principales, bloques de Resultados, cotejo por sesión y Conclusiones)
datos/metodologia.csv               Metodología publicada en Acerca del sitio
datos/calificaciones/               calificaciones_3a_sesion.csv
datos/amnistia_estatal/             amnistia_estatal_entidades.csv, amnistia_estatal_solicitudes_pnt.csv, amnistia_estatal_fuentes.csv
datos/diccionario_variables.csv     Diccionario de variables
datos/json/                         JSON para el sitio, blog_posts.json, mexico_estados.geojson, que_es_la_amnistia_catalogo.json,
                                    operatividad_ley_amnistia.json, resultados.json, hallazgos.json, comunicados_sesiones.json,
                                    segundo_transitorio.json, amnistia_estatal_fuentes.json y metodologia.json
actas/                              Actas y minutas por sesión, con sus anexos, obtenidas por acceso a la información
transparencia/                      PDFs de solicitudes PNT y recursos de revisión ante el INAI; expediente_transparencia_pnt_inai.zip (descarga única de los 31 PDFs)
documentos/                         Informes Anuales 2021–2026 y constancia del Certamen de Innovación en Transparencia 2022
assets/diagramas/                   Diagramas de flujo y macroprocesos (SVG y PDF)
assets/hitos/                       Ilustraciones editoriales de ¿Qué es la Amnistía? (ver assets/hitos/README.md)
scripts/                            construir_bases.py, diccionario.py, validar_y_compilar.py, generar_rutas.py
```

## Cómo subir nuevas actas

1. Nombra el acta con el identificador cronológico de la sesión: `S01_acta.pdf` … `S18_acta.pdf` (anexos: `Sxx_anexo_01.pdf`).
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
- **Ilustraciones editoriales:** las ilustraciones de [`assets/hitos/`](assets/hitos/README.md) fueron generadas con **Grok Imagine** bajo los *prompts* diseñados por el autor **José de Jesús González Cruz**.
- **Documentos oficiales:** leyes, actas, minutas, informes anuales, respuestas PNT y resoluciones del INAI alojados como respaldo documental provienen de las autoridades emisoras en los Estados Unidos Mexicanos. Las minutas, actas y anexos de las primeras seis sesiones se obtuvieron mediante la solicitud de acceso a la información PNT 330026222000896; ninguna minuta, acta o anexo de la Comisión puede consultarse públicamente en los repositorios oficiales.
- **Cómo citar:** consulta [`datos/COMO_CITAR.txt`](datos/COMO_CITAR.txt) dentro del repositorio de datos descargables.
