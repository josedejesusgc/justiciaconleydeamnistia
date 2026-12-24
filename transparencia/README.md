# Solicitudes de transparencia y recursos de revisión

Documentos de las solicitudes de acceso a la información (PNT) y de los recursos de revisión ante el INAI relacionados con la Ley de Amnistía, obtenidos mediante transparencia y alojados directamente en este repositorio de GitHub.

La sistematización (folio, fechas, qué se solicitó, respuesta o resolución y enlaces a cada archivo) está en `datos/dgsila/solicitudes_pnt.csv` y se muestra en el apartado **Seguimiento → Solicitudes de transparencia** del sitio.

| Prefijo | Contenido |
|---|---|
| `SOL_<folio>_acuse.pdf` | Acuse de recepción de la solicitud en la PNT |
| `SOL_<folio>_respuesta_UT.pdf` | Respuesta de la Unidad de Transparencia |
| `SOL_<folio>_anexo_*` | Anexos de la respuesta o formato acompañado a la solicitud |
| `SOL_330026222000899_escrito_recurso_revision.pdf` | Escrito de recurso de revisión del folio 899 |
| `RRA_<expediente>_resolucion.pdf` | Resolución del Pleno del INAI |
| `RRA_<expediente>_resumen_ciudadano.pdf` | Resumen ciudadano de la resolución |
| `RRA_<expediente>_*cumplimiento*` | Cumplimientos y acuerdos de cumplimiento, incumplimiento o ampliación |

Nota: `scripts/construir_bases.py` regenera `datos/dgsila/solicitudes_pnt.csv` desde los insumos iniciales (solo 2 folios). Si se vuelve a ejecutar, hay que reconstruir esta sistematización.
