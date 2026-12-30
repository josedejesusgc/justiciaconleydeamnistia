# Actas de las sesiones de la Comisión de Amnistía obtenidas por acceso a la información

Esta carpeta aloja las actas (minutas y anexos) de las primeras seis sesiones de la Comisión de Amnistía, obtenidas mediante la solicitud PNT 330026222000896.
Todos los archivos de minutas y anexos se alojan directamente en este repositorio de GitHub.

## Cómo subir un acta

1. Usa el identificador cronológico de la sesión que aparece en `datos/dgsila/sesiones_ca.csv` (`id_sesion`):
   `S01` = Primera Ordinaria (instalación, 23/06/2020) … `S07` = Séptima Ordinaria (30/08/2022) …
   `S17` = Décima Cuarta Ordinaria (14/05/2026).
2. Nombra el archivo `Sxx_acta.pdf` (por ejemplo `S01_acta.pdf`, `S11_acta.pdf`).
   Si la sesión tiene anexos separados, usa `Sxx_anexo_01.pdf`, `Sxx_anexo_02.pdf`, etc.
3. Sube el archivo a esta carpeta (en GitHub: *Add file → Upload files*).
4. Anota la ruta en la columna `archivo_acta_github` de `sesiones_ca.csv` (por ejemplo `actas/S08_acta.pdf`).
5. Sistematiza los datos del acta en las tablas correspondientes y registra en
   `observaciones_metodologicas` / `inconsistencia_detectada` cualquier diferencia frente al comunicado
   de prensa, al Informe Anual o a las respuestas PNT.
6. Ejecuta `python3 scripts/validar_y_compilar.py` para validar sumas y regenerar los JSON del sitio.

| id_sesion | Sesión | Fecha |
|---|---|---|
| S01 | Primera Ordinaria (instalación) | 2020-06-23 |
| S02 | Segunda Ordinaria | 2020-12-21 |
| S03 | Tercera Ordinaria | 2021-03-29 |
| S04 | Cuarta Ordinaria | 2021-06-28 |
| S05 | Quinta Ordinaria | 2021-12-17 |
| S06 | Sexta Ordinaria | 2022-04-07 |
| S07 | Séptima Ordinaria | 2022-08-30 |
| S08 | Octava Ordinaria | 2022-10-24 |
| S09 | Novena Ordinaria | 2022-12-16 |
| S10 | Décima Ordinaria | 2023-04-13 |
| S11 | Primera Extraordinaria | 2023-07-24 |
| S12 | Décima Primera Ordinaria | 2023-11-16 |
| S13 | Segunda Extraordinaria | 2024-01-25 |
| S14 | Décima Segunda Ordinaria | 2024-07-17 |
| S15 | Décima Tercera Ordinaria | 2025-04-28 |
| S16 | Tercera Extraordinaria | 2025-07-25 |
| S17 | Décima Cuarta Ordinaria | 2026-05-14 |

## Nota metodológica sobre el nivel de desagregación

En las minutas y anexos de la Comisión de Amnistía obtenidos mediante solicitudes de acceso a la información, SEGOB sólo permite desagregar una parte limitada de
los casos procedentes. En cambio, la base `datos/calificaciones/calificaciones_3a_sesion.csv`
(corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria) se construyó mediante la solicitud de transparencia folio 330026222000999 (oficio STCA/1327/2022) y sirve como
ejemplo/estándar del nivel de desagregación que debería hacerse público (sexo, población LGBT,
adscripción indígena, entidad, centro penitenciario, situación jurídica, supuesto de amnistía,
narcótico y peso). Al sistematizar cada acta conviene registrar qué variables de ese estándar
faltan o dejaron de publicarse.

## Archivos alojados (1ª a 6ª sesión)

| Sesión | Acta / minuta principal | Anexos |
|---|---|---|
| S01 | `S01_minuta.pdf` | — |
| S02 | `S02_minuta.pdf` | `S02_lista_improcedentes.pdf` |
| S03 | `S03_minuta.pdf` | `S03_lista_procedentes.pdf`, `S03_lista_improcedentes.pdf` |
| S04 | `S04_minuta.pdf` | `S04_lista_procedentes.pdf`, `S04_lista_improcedentes.pdf` |
| S05 | `S05_minuta.pdf` | `S05_lista_procedentes.pdf`, `S05_lista_improcedentes.pdf`, `S05_lista_expedientes_concluidos.pdf`, `S05_lista_expedientes_reserva_inactividad.pdf`, `S05_acuerdo_modificacion_lineamientos.pdf` |
| S06 | `S06_acta.pdf` | `S06_lista_procedentes.pdf`, `S06_lista_procedentes_retirados_5ta_reconsideracion.pdf`, `S06_lista_improcedentes.pdf`, `S06_lista_expedientes_concluidos.pdf`, `S06_lista_expedientes_reserva.pdf`, `S06_lista_solicitudes_desechadas.pdf` |

Las rutas se registran en `archivo_acta_github` y `anexos_actas_github` de `datos/dgsila/sesiones_ca.csv`.
