#!/usr/bin/env python3
"""Construye las bases de datos abiertas de JUSTICIACONLEYDEAMNISTÍA a partir de los
tres Excel originales (insumos/) y del Informe Anual 2026 de la Comisión de Amnistía.
Salida: CSV UTF-8 con BOM en datos/.  Uso: python3 scripts/construir_bases.py"""
import csv, re, unicodedata
from pathlib import Path
import openpyxl

REPO = Path(__file__).resolve().parents[1]
INSUMOS = REPO.parent / "insumos"
D = REPO / "datos"

def s(v):
    if v is None: return ""
    if isinstance(v, float) and v.is_integer(): v = int(v)
    return re.sub(r"\s+", " ", str(v)).strip()

def write_csv(path, cols, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction="raise")
        w.writeheader()
        for r in rows: w.writerow({c: r.get(c, "") for c in cols})
    print(f"  {path.relative_to(REPO)}: {len(rows)} filas")

def link(cell):
    if cell.hyperlink and cell.hyperlink.target: return cell.hyperlink.target.strip()
    return s(cell.value)

MESES = {"enero":1,"febrero":2,"marzo":3,"abril":4,"mayo":5,"junio":6,"julio":7,"agosto":8,
         "septiembre":9,"octubre":10,"noviembre":11,"diciembre":12}
MES_ABR = {"ene":1,"feb":2,"mar":3,"abr":4,"may":5,"jun":6,"jul":7,"ago":8,"sep":9,"oct":10,"nov":11,"dic":12}

def fecha_es(txt):
    t = txt.lower()
    m = re.search(r"(\d{1,2})\s*(?:de\s+)?([a-záéíóú]+)\.?\s*(?:de\s+|del\s+)?(\d{4})", t)
    if not m: return ""
    mes = MESES.get(m.group(2)) or MES_ABR.get(m.group(2)[:3])
    if not mes: return ""
    return f"{int(m.group(3)):04d}-{mes:02d}-{int(m.group(1)):02d}"

# ---------------------------------------------------------------- DGSILA / sesiones
SRC_DGSILA = "BASE_DE_DATOS_DGSILA.xlsx (hoja SESIONES CA)"
SRC_INF = "Informe Anual 2026 Comisión de Amnistía (STCA/722/2026), Tabla 1"
FOLIO_DGSILA = "330026222000896"

# Datos del Informe Anual 2026, Tabla 1 (leídos de la imagen del PDF, págs. 1-2).
# clave: (tipo, numero_ordinal) -> proc, improc, concluidos, total
INF = [
 # orden cronológico, nombre, fecha_iso, fecha_texto, proc, improc, concl, total
 ("ordinaria", 1,  "Primera Sesión Ordinaria",        "2020-06-23", "23 junio 2020",       None, None, None, None),
 ("ordinaria", 2,  "Segunda Sesión Ordinaria",        "2020-12-21", "21 diciembre 2020",  0, 184, 0, 184),
 ("ordinaria", 3,  "Tercera Sesión Ordinaria",        "2021-03-29", "29 marzo 2021",      39, 169, 0, 208),
 ("ordinaria", 4,  "Cuarta Sesión Ordinaria",         "2021-06-28", "28 junio 2021",      9, 171, 0, 180),
 ("ordinaria", 5,  "Quinta Sesión Ordinaria",         "2021-12-17", "17 diciembre 2021",  55, 376, 13, 444),
 ("ordinaria", 6,  "Sexta Sesión Ordinaria",          "2022-04-07", "7 abril 2022",       64, 239, 17, 320),
 ("ordinaria", 7,  "Séptima Sesión Ordinaria",        "2022-08-30", "30 agosto 2022",     42, 77, 17, 136),
 ("ordinaria", 8,  "Octava Sesión Ordinaria",         "2022-10-24", "24 octubre 2022",    41, 23, 4, 68),
 ("ordinaria", 9,  "Novena Sesión Ordinaria",         "2022-12-16", "16 diciembre 2022",  42, 17, 11, 70),
 ("ordinaria", 10, "Décima Sesión Ordinaria",         "2023-04-13", "13 abril 2023",      40, 25, 13, 78),
 ("extraordinaria", 1, "Primera Sesión Extraordinaria", "2023-07-24", "24 julio 2023",    45, 20, 0, 65),
 ("ordinaria", 11, "Décima Primera Sesión Ordinaria", "2023-11-16", "16 noviembre 2023",  37, 21, 56, 114),
 ("extraordinaria", 2, "Segunda Sesión Extraordinaria", "2024-01-25", "25 enero 2024",    11, 4, 0, 15),
 ("ordinaria", 12, "Décima Segunda Sesión Ordinaria", "2024-07-17", "17 julio 2024",      34, 15, 31, 80),
 ("ordinaria", 13, "Décima Tercera Sesión Ordinaria", "2025-04-28", "28 abril 2025",      10, 3, 34, 47),
 ("extraordinaria", 3, "Tercera Sesión Extraordinaria", "2025-07-25", "25 julio 2025",    11, 5, 0, 16),
 ("ordinaria", 14, "Décima Cuarta Sesión Ordinaria",  "2026-05-14", "14/05/2026",         11, 4, 22, 37),
]

def build_sesiones():
    wb = openpyxl.load_workbook(INSUMOS / "BASE_DE_DATOS_DGSILA.xlsx")
    ws = wb["SESIONES CA"]
    dg = {}
    for r in range(2, 9):
        nombre = s(ws.cell(r, 1).value)
        if not nombre: continue
        n = r - 1  # filas 2..8 = sesiones 1..7 en orden
        dg[n] = dict(fecha=s(ws.cell(r, 2).value), proc=ws.cell(r, 3).value, improc=ws.cell(r, 5).value,
                     desech=ws.cell(r, 8).value, compl=s(ws.cell(r, 9).value),
                     comunicado=link(ws.cell(r, 10)), minuta=link(ws.cell(r, 11)))
    cols = ["id_sesion","numero_sesion","tipo_sesion","nombre_sesion","fecha_texto","fecha_iso",
            "procedentes_casos","improcedentes_casos","total_determinadas_casos","concluidas_stca",
            "total_sesion_informe","personas_procedentes","personas_totales","desechadas_stca",
            "suma_verificada","inconsistencia_detectada","tipo_inconsistencia","observaciones_metodologicas",
            "url_comunicado_prensa","archivo_acta_github","anexos_actas_github","folio_pnt_fuente","fuente_dato"]
    rows = []
    for i, (tipo, num, nombre, fiso, ftxt, p, im, co, tot) in enumerate(INF, 1):
        sid = f"S{i:02d}"
        d = dg.get(num) if tipo == "ordinaria" and num <= 7 else None
        obs, tipos = [], []
        row = dict(id_sesion=sid, numero_sesion=num, tipo_sesion=tipo, nombre_sesion=nombre,
                   fecha_texto=(d["fecha"] if d else ftxt), fecha_iso=fiso,
                   archivo_acta_github="", folio_pnt_fuente=(FOLIO_DGSILA if d else ""),
                   url_comunicado_prensa=(d["comunicado"] if d else ""),
                   )
        if p is None:  # instalación
            row.update(procedentes_casos="", improcedentes_casos="", total_determinadas_casos="",
                       concluidas_stca="", total_sesion_informe="", personas_procedentes="", personas_totales="",
                       desechadas_stca="", suma_verificada="no_aplica")
            obs.append("Sesión de instalación de la Comisión; no se determinaron solicitudes.")
            row["fuente_dato"] = SRC_INF + ("; " + SRC_DGSILA if d else "")
        else:
            row.update(concluidas_stca=co, total_sesion_informe=tot, desechadas_stca=co)
            if d:
                pc, ic = int(d["proc"]), int(d["improc"])
                row.update(procedentes_casos=pc, improcedentes_casos=ic, total_determinadas_casos=pc + ic)
                row["fuente_dato"] = SRC_DGSILA + "; " + SRC_INF
                # personas según notas del Informe / DGSILA
                pp, pt = pc, pc + ic
                if num == 2:
                    pt = 184
                    if im != ic:
                        tipos.append("casos_vs_personas")
                        obs.append(f"DGSILA registra {ic} improcedentes (casos/proyectos); el Informe 2026 registra {im} improcedentes. "
                                   "Nota 2 del Informe: 181 proyectos corresponden a 184 personas (3 solicitudes incluidas en un proyecto y 2 en otro). No es contradicción de fondo, sino diferencia casos/personas.")
                if num == 3:
                    pp, pt = 39, 208
                    if p != pc:
                        tipos.append("casos_vs_personas")
                        obs.append(f"DGSILA registra {pc} procedentes (casos); el Informe 2026 registra {p} procedentes. "
                                   "Nota 3 del Informe y nota de DGSILA: 38 proyectos corresponden a 39 personas (2 solicitudes en un proyecto).")
                row.update(personas_procedentes=pp, personas_totales=pt)
                if d["compl"]: obs.append("Nota DGSILA: " + d["compl"].replace("\n", " "))
                if num == 7:
                    obs.append("Nota 4 del Informe: en la Séptima Sesión 1 solicitud se determinó en el mismo sentido (procedente) que en la Sexta, por devolución de la autoridad judicial (acuerdo de 13 de mayo de 2022).")
                de = d["desech"]
                if isinstance(de, (int, float)) and int(de) != co:
                    tipos.append("desechadas_dgsila_vs_concluidas_informe")
                    obs.append(f"DGSILA registra {int(de)} solicitudes desechadas por la STCA; el Informe 2026 registra {co} concluidas en esta sesión.")
                elif isinstance(de, str) and de:
                    obs.append(f"DGSILA: desechadas STCA = '{de}'; el Informe 2026 registra {co} concluidas.")
            else:
                # Sólo Informe: la Tabla 1 reporta personas/determinaciones; no hay dato de casos desagregado.
                row.update(procedentes_casos="", improcedentes_casos="", total_determinadas_casos="",
                           personas_procedentes=p, personas_totales=p + im)
                row["improcedentes_personas_informe"] = im
                row["fuente_dato"] = SRC_INF
                obs.append(f"Informe 2026: procedentes {p}, improcedentes {im}, concluidos {co}, total {tot}. "
                           "La Tabla 1 del Informe contabiliza determinaciones (con solicitudes sesionadas más de una vez); no se dispone de cifra en 'casos' distinta, por lo que procedentes_casos queda vacío.")
                if tipo == "extraordinaria" and num == 1:
                    obs.append("Notas 5 y 6 del Informe: 1 solicitud se determinó en el mismo sentido que en la Décima Ordinaria (devuelta por la autoridad judicial); 3 concluidos fueron sesionados al menos dos veces por cumplimientos de ejecutorias de amparo.")
            ok_inf = (p + im + co == tot)
            if d:
                ok = (row["procedentes_casos"] + row["improcedentes_casos"] == row["total_determinadas_casos"]) and ok_inf
            else:
                ok = ok_inf
            row["suma_verificada"] = "si" if ok else "no"
            if not ok_inf: tipos.append("suma_informe_no_cuadra")
        if d and d["minuta"]:
            None if ((REPO / "actas" / f"{sid}_minuta.pdf").exists() or (REPO / "actas" / f"{sid}_acta.pdf").exists()) else obs.append("Minuta/acta pendiente de incorporar en actas/ en GitHub.")
        row["inconsistencia_detectada"] = "si" if tipos else "no"
        row["tipo_inconsistencia"] = "; ".join(tipos)
        row["observaciones_metodologicas"] = " ".join(obs)
        rows.append(row)

    # --- Actas y anexos alojados en GitHub (carpeta actas/), sesiones S01-S06 alojadas en GitHub
    ACTAS_GH = {
        "S01": ("actas/S01_minuta.pdf", []),
        "S02": ("actas/S02_minuta.pdf", ["actas/S02_lista_improcedentes.pdf"]),
        "S03": ("actas/S03_minuta.pdf", ["actas/S03_lista_procedentes.pdf", "actas/S03_lista_improcedentes.pdf"]),
        "S04": ("actas/S04_minuta.pdf", ["actas/S04_lista_procedentes.pdf", "actas/S04_lista_improcedentes.pdf"]),
        "S05": ("actas/S05_minuta.pdf", ["actas/S05_lista_procedentes.pdf", "actas/S05_lista_improcedentes.pdf", "actas/S05_lista_expedientes_concluidos.pdf", "actas/S05_lista_expedientes_reserva_inactividad.pdf", "actas/S05_acuerdo_modificacion_lineamientos.pdf"]),
        "S06": ("actas/S06_acta.pdf", ["actas/S06_lista_procedentes.pdf", "actas/S06_lista_procedentes_retirados_5ta_reconsideracion.pdf", "actas/S06_lista_improcedentes.pdf", "actas/S06_lista_expedientes_concluidos.pdf", "actas/S06_lista_expedientes_reserva.pdf", "actas/S06_lista_solicitudes_desechadas.pdf"]),
    }
    OBS_ACTAS = {
        "S01": "Acta alojada en GitHub: actas/S01_minuta.pdf (3 páginas, escaneada; sin anexos de casos).",
        "S02": "Acta y anexo alojados en GitHub. El anexo de improcedentes (texto embebido) tiene las columnas NO., NO. EXPEDIENTE INTERNO, NOMBRE DE LA PERSONA y DELITO, y su último consecutivo es 181, igual a los 181 improcedentes (casos) de DGSILA. En esta sesión no hubo procedentes, por lo que no hay lista de procedentes.",
        "S03": "Acta y anexos alojados en GitHub. La lista de procedentes (texto embebido) publica: número, persona interesada, condición de vulnerabilidad al cometer el delito, delito, modalidad, narcótico, gramaje y entidad federativa; llega al consecutivo 38 (casos), coherente con los 38 casos / 39 personas. La lista de improcedentes publica número, expediente interno, nombre, delito, motivo de improcedencia, valor económico del narcótico y gramaje, y llega al consecutivo 169. Frente al estándar de Calificaciones (solicitud de transparencia) faltan sexo, población LGBT, centro penitenciario, situación jurídica, sistema penal, supuesto de amnistía y el resultado de la calificación judicial.",
        "S04": "Acta y anexos alojados en GitHub. La lista de procedentes (texto embebido) publica: número, nombre, delito, modalidad, narcótico, gramaje, entidad federativa, motivo de procedencia y valor económico del narcótico; llega al consecutivo 9, igual a las 9 procedentes. La lista de improcedentes llega al consecutivo 171. Frente al estándar de Calificaciones faltan sexo, población LGBT, adscripción indígena, centro penitenciario, situación jurídica, sistema penal, supuesto de amnistía y calificación judicial.",
        "S05": "Minuta y anexos alojados en GitHub (escaneados). La lista de procedentes publica sólo: número, nombre (testado por datos personales), delito por el que solicita amnistía, motivo de procedencia, valor económico del narcótico y gramaje; llega al consecutivo 55, igual a las 55 procedentes. Ya no publica entidad federativa, modalidad ni narcótico por separado, y queda muy por debajo del estándar de Calificaciones (sexo, LGBT, adscripción indígena, entidad, centro penitenciario, situación jurídica, sistema penal, supuesto y calificación judicial). Observación: la lista de expedientes concluidos por desistimiento, fallecimiento o liberación llega al consecutivo 14, mientras DGSILA y el Informe 2026 registran 13 concluidas/desechadas en esta sesión (conteo visual del PDF escaneado, pendiente de confirmar fila por fila). La lista de reserva por inactividad llega al consecutivo 10.",
        "S06": "Acta y anexos alojados en GitHub. La lista de procedentes (escaneada) publica sólo: número, nombre (testado), delito por el que solicita amnistía, motivo de procedencia, valor económico del narcótico y gramaje; llega al consecutivo 35. El anexo de 29 asuntos procedentes retirados de la Quinta Sesión y reconsiderados en la Sexta llega al 29; 35 + 29 = 64, igual a las 64 procedentes del Informe 2026. La lista de improcedentes llega al 239. Aclaración de la inconsistencia 13 vs. 17: la lista de solicitudes desechadas contiene 13 registros (3 por causal de exclusión del art. 2, 4 por delito posterior a la entrada en vigor de la ley, 2 por incumplimiento de prevención y 4 por no ubicarse en ningún supuesto), que coincide con las 13 desechadas de DGSILA; la lista de expedientes concluidos llega al consecutivo 17, que coincide con las 17 concluidas del Informe 2026. Son dos categorías distintas (desechadas y concluidas) que las fuentes registraron en la misma columna. La lista de reserva llega al consecutivo 6. El orden del día del acta (punto 3) habla de 35 proyectos procedentes, coherente con la lista de 35 más los 29 reconsiderados.",
    }
    for row in rows:
        sid = row["id_sesion"]
        row["anexos_actas_github"] = ""
        if sid in ACTAS_GH and (REPO / ACTAS_GH[sid][0]).exists():
            row["archivo_acta_github"] = ACTAS_GH[sid][0]
            row["anexos_actas_github"] = "|".join(a for a in ACTAS_GH[sid][1] if (REPO / a).exists())
            row["observaciones_metodologicas"] = (row["observaciones_metodologicas"] + " " + OBS_ACTAS[sid]).strip()
    write_csv(D / "dgsila/sesiones_ca.csv", cols, rows)
    return rows

def build_estatus():
    cols = ["id_registro","fecha_corte","concepto","valor_numerico","valor_texto","estatus_dato","fuente_dato","folio_pnt_fuente","observaciones"]
    wb = openpyxl.load_workbook(INSUMOS / "BASE_DE_DATOS_DGSILA.xlsx")
    ws = wb["ESTATUS DE INTEGRACIÓN DE EXP"]
    rows = []
    k = 0
    for r in range(2, 6):
        c = s(ws.cell(r, 1).value)
        if not c: continue
        v = ws.cell(r, 2).value
        k += 1
        num = int(v) if isinstance(v, (int, float)) else ""
        rows.append(dict(id_registro=f"EE-{k:02d}", fecha_corte="2022-08-30", concepto=c, valor_numerico=num,
                         valor_texto=s(v) if num == "" else "", estatus_dato="indeterminado" if num == "" else "confirmado",
                         fuente_dato="Sistematización de solicitudes PNT e informes anuales (corte 30/08/2022)", folio_pnt_fuente="",
                         observaciones="Sin cifra disponible a ese corte." if v is None else ("Indeterminado a ese corte." if num == "" else "")))
    F = SRC_INF.replace(", Tabla 1", "")
    inf = [
     ("Solicitudes de amnistía recibidas (acumulado)", 2395, "confirmado", "Texto, apartado I, pág. 1."),
     ("Solicitudes analizadas y determinadas por la Comisión (acumulado, 17 sesiones)", 2062, "confirmado", "Nota 1: la nota al pie inicia 'De estas (2,061)'; 14 solicitudes fueron sesionadas en varias sesiones (13 contadas dos veces y 1 tres veces), por lo que el número de solicitudes únicas es menor. En total, la nota 1 implica 15 conteos repetidos (13 solicitudes contadas dos veces y una, tres veces): 2,062 − 15 = aproximadamente 2,047 solicitudes distintas. Además, en la Décima Cuarta Sesión se sesionó un desechamiento en cumplimiento de ejecutoria de amparo."),
     ("Solicitudes sin proyecto de resolución puesto a consideración de la Comisión", 243, "confirmado", "Tabla 2. 182 + 52 + 9 = 243."),
     ("Solicitudes en análisis", 182, "confirmado", "Tabla 2."),
     ("Solicitudes en reserva (sin información suficiente)", 52, "confirmado", "Tabla 2. Nota 8: el estatus de reserva es modificable al recibir información de la persona interesada."),
     ("Solicitudes retornadas a preliberaciones", 9, "confirmado", "Tabla 2. Turnadas por relación con el Acuerdo DOF 25/08/2021 (preliberación, prisión preventiva, tortura)."),
     ("Registros sin solicitud formal (partidas jurídicas y constancias de reclusión)", 92, "confirmado", "Pág. 3; posibles personas candidatas sin formulario requisitado."),
     ("Solicitudes desechadas (acumulado)", 352, "confirmado", "Apartado 4.1. En el periodo 30/08/2025-31/08/2026: 20 desechadas por supuestos/causales y 8 por no cumplir la prevención."),
     ("Determinaciones procedentes de la Comisión (Tabla 1, acumulado)", 491, "confirmado", "Tabla 1 total. Nota 9: corresponden a 486 personas."),
     ("Beneficios de amnistía otorgados (apartado II)", 491, "confirmado", "Corrección: el Informe Anual 2026 publicó 493 beneficios en el apartado II; este sitio usa 491 determinaciones procedentes, que es la suma comprobada de la Tabla 1 y coincide con la Tabla 3. Corresponden a 486 personas."),
     ("Procedencias determinadas entre 30/08/2025 y 31/08/2026", 11, "confirmado", "Apartado II y Tabla 3."),
     ("Calificaciones de legal por la autoridad judicial federal", 425, "confirmado", "Apartados II y III. Nota 10: incluye 1 calificación derivada de ejecutoria de amparo que revocó una improcedencia."),
     ("Calificadas de no legal", 46, "confirmado", "Tabla 4."),
     ("Pendientes de calificación judicial", 5, "confirmado", "Tabla 4. Baja California, Estado de México, Nuevo León, Quintana Roo y Sonora (Hermosillo), 1 cada una."),
     ("Sin materia / imposibilidad para calificar", 15, "confirmado", "Tabla 4 (12 sin materia por cambio de situación jurídica + 3 sin parámetros suficientes para calificar)."),
     ("Solicitudes de amnistía directa (art. 9) recibidas 30/08/2025-31/08/2026", 132, "confirmado", "Apartado 4.2: 87 en análisis, 3 en integración, 8 desechadas (suma 98; 34 sin estatus reportado)."),
     ("Solicitudes distintas determinadas por la Comisión (estimación sin conteos repetidos)", 2047, "confirmado", "Cálculo del sitio a partir de la Tabla 1 y la nota 1. En total, la nota 1 implica 15 conteos repetidos (13 solicitudes contadas dos veces y una, tres veces): 2,062 − 15 = aproximadamente 2,047 solicitudes distintas. No es un número de personas. Se conserva la cifra oficial de 2,062 en EE-06."),
    ]
    for c, v, e, o in inf:
        k += 1
        rows.append(dict(id_registro=f"EE-{k:02d}", fecha_corte="2026-08-31", concepto=c, valor_numerico=v, valor_texto="",
                         estatus_dato=e, fuente_dato=F, folio_pnt_fuente="", observaciones=o))
    write_csv(D / "dgsila/estatus_expedientes.csv", cols, rows)
    return rows

def fecha_dmy(v):
    t = s(v)
    m = re.match(r"(\d{2})/(\d{2})/(\d{4})", t)
    return f"{m.group(3)}-{m.group(2)}-{m.group(1)}" if m else t

PNT_COLS = ["no_folio","tipo_solicitud","institucion","estado_o_federacion","forma_recepcion_respuesta","otro_medio_entrega",
            "fecha_recepcion","fecha_limite_entrega","recepcion_solicitud","estatus","descripcion","url_respuesta_github","vinculo_tabla"]

def build_pnt():
    wb = openpyxl.load_workbook(INSUMOS / "BASE_DE_DATOS_DGSILA.xlsx")
    ws = wb["SOLICITUDES DE INFORMACIÓN"]
    rows = []
    for r in range(2, ws.max_row + 1):
        if ws.cell(r, 1).value is None: continue
        vals = [ws.cell(r, c).value for c in range(1, 12)]
        folio = s(vals[0]).split(".")[0]
        desc = str(vals[10] or "").strip()
        rows.append(dict(zip(PNT_COLS[:11], [folio] + [s(x) for x in vals[1:6]] + [fecha_dmy(vals[6]), fecha_dmy(vals[7])] + [s(vals[8]), s(vals[9]), desc])))
        rows[-1]["vinculo_tabla"] = "sesiones_ca" if folio == FOLIO_DGSILA else ""
    write_csv(D / "dgsila/solicitudes_pnt.csv", PNT_COLS, rows)
    # SILALERM: hoja vacía en el original -> plantilla con mismos encabezados
    wb2 = openpyxl.load_workbook(INSUMOS / "Base_de_datos_SILALERM.xlsx")
    ws2 = wb2["SOLICITUDES DE INFORMACIÓN"]
    r2 = []
    for r in range(2, ws2.max_row + 1):
        if any(ws2.cell(r, c).value is not None for c in range(1, 12)):
            vals = [ws2.cell(r, c).value for c in range(1, 12)]
            r2.append(dict(zip(PNT_COLS[:11], [s(vals[0])] + [s(x) for x in vals[1:6]] + [fecha_dmy(vals[6]), fecha_dmy(vals[7])] + [s(vals[8]), s(vals[9]), str(vals[10] or "").strip()])))
    write_csv(D / "amnistia_estatal/amnistia_estatal_solicitudes_pnt.csv", PNT_COLS, r2)
    return rows, r2

def build_marco():
    wb = openpyxl.load_workbook(INSUMOS / "BASE_DE_DATOS_DGSILA.xlsx")
    ws = wb["MARCO NORMATIVO"]
    cols = ["no","marco_normativo","url_acceso","tipo_norma","fecha_dof","vigente","observaciones"]
    rows = []
    for r in range(2, ws.max_row + 1):
        if ws.cell(r, 2).value is None: continue
        nom = s(ws.cell(r, 2).value); url = link(ws.cell(r, 3))
        tipo = "ley" if nom.lower().startswith("ley") else ("lineamientos" if "lineamientos" in nom.lower() else "acuerdo")
        m = re.search(r"fecha=(\d{2})/(\d{2})/(\d{4})", url)
        if m: f = f"{m.group(3)}-{m.group(2)}-{m.group(1)}"
        else:
            m = re.search(r"_(\d{2})(\d{2})(\d{2})\.pdf", url)
            f = f"20{m.group(3)}-{m.group(2)}-{m.group(1)}" if m else ""
        obs = ""
        if "modifican" in nom.lower():
            obs = "Fecha tomada de la URL del DOF (10/03/2022). El Informe Anual 2026 (apartado 4.1) dice que la modificación se aprobó en la 'Quinta Sesión celebrada el 17 de diciembre de 2022' y se publicó en el DOF el 10 de marzo de 2023; verificar cuál fecha es correcta."
        rows.append(dict(no=int(ws.cell(r, 1).value), marco_normativo=nom, url_acceso=url, tipo_norma=tipo, fecha_dof=f,
                         vigente="por_verificar", observaciones=obs))
    write_csv(D / "dgsila/marco_normativo.csv", cols, rows)
    return rows

def build_informes():
    wb = openpyxl.load_workbook(INSUMOS / "BASE_DE_DATOS_DGSILA.xlsx")
    ws = wb["INFORMES Y COLABORACIÓN INTER"]
    cols = ["no","denominacion","anio","institucion_emisora","url_externa","archivo_github","observaciones"]
    rows = []
    for r in range(2, ws.max_row + 1):
        if ws.cell(r, 2).value is None: continue
        nom = s(ws.cell(r, 2).value); url = link(ws.cell(r, 3))
        m = re.search(r"\((\d{4})\)", nom)
        ext_no_pub = "drive.google.com" in url
        rows.append(dict(no=int(ws.cell(r, 1).value), denominacion=nom, anio=m.group(1) if m else "",
                         institucion_emisora="Secretaría de Gobernación" if "Secretaría de Gobernación" in nom else "",
                         url_externa="" if ext_no_pub else url, archivo_github="",
                         observaciones=("Pendiente incorporar enlace oficial o documento en el repositorio." if ext_no_pub else "")))
    # Informes anuales alojados en documentos/ (copias enviadas por José, dic. 2026). El de 2021 es la fila 1 de la base.
    for r in rows:
        if r["anio"] == "2021" and r["denominacion"].startswith("Informe anual sobre solicitudes"):
            r["archivo_github"] = "documentos/informe_anual_amnistia_2021.pdf"
    for anio in ("2022", "2023", "2024", "2025"):
        rows.append(dict(no=len(rows) + 1,
                         denominacion=f"Informe Anual {anio} sobre solicitudes de amnistía pendientes y resueltas, así como de los supuestos por los cuales se han concedido, dirigido al Congreso de la Unión",
                         anio=anio, institucion_emisora="Comisión de Amnistía / Secretaría Técnica, Secretaría de Gobernación",
                         url_externa="", archivo_github=f"documentos/informe_anual_amnistia_{anio}.pdf", observaciones=""))
    rows.append(dict(no=len(rows) + 1,
                     denominacion="Informe Anual 2026 sobre solicitudes de amnistía pendientes y resueltas, así como de los supuestos por los cuales se han concedido, dirigido al Congreso de la Unión",
                     anio="2026", institucion_emisora="Comisión de Amnistía / Secretaría Técnica, Secretaría de Gobernación (oficio STCA/722/2026, 01/09/2026)",
                     url_externa="", archivo_github="documentos/informe_anual_amnistia_2026.pdf",
                     observaciones="Corte al 31 de agosto de 2026. Fuente de las sesiones posteriores a la Séptima."))
    write_csv(D / "dgsila/informes_colaboracion.csv", cols, rows)
    return rows

# ---------------------------------------------------------------- Calificaciones
CVE = {"AGUASCALIENTES":"01","BAJA CALIFORNIA":"02","BAJA CALIFORNIA SUR":"03","CAMPECHE":"04","COAHUILA":"05","COAHUILA DE ZARAGOZA":"05",
 "COLIMA":"06","CHIAPAS":"07","CHIHUAHUA":"08","CIUDAD DE MÉXICO":"09","DURANGO":"10","GUANAJUATO":"11","GUERRERO":"12","HIDALGO":"13",
 "JALISCO":"14","ESTADO DE MÉXICO":"15","MÉXICO":"15","MICHOACÁN":"16","MICHOACÁN DE OCAMPO":"16","MORELOS":"17","NAYARIT":"18",
 "NUEVO LEÓN":"19","OAXACA":"20","PUEBLA":"21","QUERÉTARO":"22","QUINTANA ROO":"23","SAN LUIS POTOSÍ":"24","SINALOA":"25","SONORA":"26",
 "TABASCO":"27","TAMAULIPAS":"28","TLAXCALA":"29","VERACRUZ":"30","VERACRUZ DE IGNACIO DE LA LLAVE":"30","YUCATÁN":"31","ZACATECAS":"32"}
NORM_ENT = {"VERACRUZ":"VERACRUZ DE IGNACIO DE LA LLAVE","MICHOACÁN":"MICHOACÁN DE OCAMPO"}

UNIT = {"T":1e6, "KG":1e3, "GR":1.0, "G":1.0, "DG":0.1, "MG":0.001}
TOK = re.compile(r"(\d+(?:[.,]\d+)?)\s*(KG|GR|MG|DG|T|G)\b\.?", re.I)

def parse_segment(seg):
    """Devuelve (gramos, motivo_si_no_convertible)."""
    up = seg.upper()
    if re.search(r"TABLETA|PASTILLA", up):
        fuera = re.sub(r"\(.*?\)", "", up)
        m = re.search(r"(\d+)\s*(?:TABLETAS|PASTILLAS)\s*\(\s*(\d+(?:[.,]\d+)?)\s*MG", up)
        if m and not TOK.search(fuera):
            return int(m.group(1)) * float(m.group(2).replace(",", ".")) / 1000, "tabletas convertidas con el peso unitario indicado"
        if TOK.search(fuera):
            # peso en unidades + conteo de tabletas entre paréntesis: usar el peso
            pass
        else:
            return None, "peso expresado sólo en tabletas/pastillas, sin equivalencia en peso"
    total = 0.0; found = False
    for m in TOK.finditer(up):
        total += float(m.group(1).replace(",", ".")) * UNIT[m.group(2).upper()]
        found = True
    if not found: return None, "texto sin cantidad convertible"
    return total, ""

def parse_peso(txt):
    t = s(txt)
    if not t or t.upper() in ("SIN DATO", "NO APLICA", "ND"):
        return "", (f"peso '{t}'" if t else "peso vacío")
    t2 = re.sub(r"(\d)\s*KG\s*-\s*", r"\1 kg. ", t, flags=re.I)  # '10 kg- 950 gr.'
    protegido = re.sub(r"\(.*?\)", lambda m: m.group(0).replace("/", "¦"), t2)
    parts = [p.strip().replace("¦", "/") for p in protegido.split("/") if p.strip()]
    tot = 0.0; notes = []
    for p in parts:
        g, why = parse_segment(p)
        if g is None:
            return "", f"no convertible: {why} ('{p}')"
        tot += g
    if len(parts) > 1: notes.append(f"suma de {len(parts)} cantidades separadas por '/'")
    return round(tot, 4), "; ".join(notes)

def cat_narcotico(n):
    u = n.upper()
    if not u or u == "NO APLICA": return "No aplica"
    items = [x.strip() for x in re.split(r"/| Y ", u) if x.strip()]
    if len(items) > 1: return "Combinado"
    x = items[0]
    for key, val in [("MARIHUANA","Marihuana"),("CANNABIS","Marihuana"),("HACHIS","Hachís"),("COCA","Cocaína"),("METANFETAMINA","Metanfetamina"),
                     ("DIACETILMORFINA","Diacetilmorfina"),("FENTANILO","Fentanilo"),("OPIO","Opio"),("PAPAVER","Amapola (semillas)"),("AMAPOLA","Amapola (semillas)"),
                     ("KETAMINA","Ketamina")]:
        if key in x: return val
    return "Otro"

CAL_COLS = ["id_caso","categoria_calificacion","fila_anexo_origen","numero_personas","personas_en_registro_origen","secuencia_en_registro",
 "sexo","hombres","mujeres","poblacion_lgbt","adscripcion_indigena","cve_ent","entidad_federativa","entidad_original","centro_penitenciario",
 "motivo_sin_materia","situacion_juridica_previa","estatus_proceso_penal","sistema_penal","supuesto_amnistia","situacion_vulnerabilidad",
 "narcotico_original","narcotico_categoria","peso_original","peso_total_gramos","observaciones_consistencia"]

def build_calificaciones():
    wb = openpyxl.load_workbook(INSUMOS / "Base_de_datos_Calificaciones_A.xlsx")
    ws = wb["ESTADÍSTICA CALIFICACIONES A"]
    blocks = [("sin_materia", range(4, 9)), ("calificada_de_legal", range(16, 137)), ("no_calificada_de_legal", range(146, 168))]
    rows = []; k = 0
    stats = dict(registros_origen=0, estandarizados=0, suma_varios=0)
    for cat, rg in blocks:
        for r in rg:
            if not any(ws.cell(r, j).value is not None for j in range(1, 15)): continue
            stats["registros_origen"] += 1
            g = lambda j: s(ws.cell(r, j).value)
            n = int(ws.cell(r, 1).value or 1)
            h = ws.cell(r, 2).value; m = ws.cell(r, 3).value
            sexo = "Hombre" if h else ("Mujer" if m else "No especificado")
            ent_o = g(6); ent_u = ent_o.upper()
            cve = CVE.get(ent_u, "")
            peso_g, pnote = parse_peso(ws.cell(r, 14).value)
            narc = g(13)
            for seq in range(1, n + 1):
                k += 1
                obs = []
                if n > 1:
                    obs.append(f"El anexo de la respuesta registraba {n} personas en una sola fila (fila {r}); se desagregó en {n} registros de 1 persona con los mismos atributos.")
                if not cve:
                    obs.append(f"'{ent_o}' no es una entidad federativa mexicana; cve_ent vacío." + (" El centro penitenciario está en Chiapas." if "CHIAPAS" in g(7).upper() else ""))
                if peso_g == "":
                    obs.append("peso_total_gramos vacío: " + pnote + ".")
                elif pnote:
                    obs.append("peso_total_gramos: " + pnote + ".")
                if "dg" in g(14).lower().split() or re.search(r"\bdg\b", g(14).lower()):
                    obs.append("El peso original incluye decigramos (dg), convertidos a 0.1 g.")
                if not g(4): obs.append("Población LGBT sin dato en el original.")
                if sexo == "No especificado": obs.append("Sexo no especificado.")
                rows.append(dict(id_caso=f"CAL-{k:03d}", categoria_calificacion=cat, fila_anexo_origen=r, numero_personas=1,
                    personas_en_registro_origen=n, secuencia_en_registro=seq, sexo=sexo,
                    hombres=(1 if sexo == "Hombre" else 0), mujeres=(1 if sexo == "Mujer" else 0),
                    poblacion_lgbt=g(4), adscripcion_indigena=g(5), cve_ent=cve,
                    entidad_federativa=NORM_ENT.get(ent_u, ent_u), entidad_original=ent_o, centro_penitenciario=g(7),
                    motivo_sin_materia=(g(8) if cat == "sin_materia" else ""),
                    situacion_juridica_previa=("" if cat == "sin_materia" else g(8)),
                    estatus_proceso_penal=g(9), sistema_penal=g(10), supuesto_amnistia=g(11), situacion_vulnerabilidad=g(12),
                    narcotico_original=narc, narcotico_categoria=cat_narcotico(narc), peso_original=g(14),
                    peso_total_gramos=peso_g, observaciones_consistencia=" ".join(obs)))
    write_csv(D / "calificaciones/calificaciones_3a_sesion.csv", CAL_COLS, rows)
    return rows

# ---------------------------------------------------------------- SILALERM
SIL_COLS = ["cve_ent","entidad_federativa","estatus_legislativo","estatus_2022","tiene_ley_local","denominacion_ley_local","fecha_publicacion_ley","url_ley_local",
 "tiene_reglamento_lineamientos","denominacion_reglamento","url_reglamento","hipotesis_amnistia_local","sitio_web_atencion","tiene_iniciativa_local",
 "fecha_presentacion_iniciativa","url_iniciativa_local","seguimiento_iniciativa","url_escudo","fecha_ultima_actualizacion","fuente_verificacion",
 "estatus_informe_2026","observaciones"]

INF2026_LEY = {
 "con_ley": ["Baja California","Campeche","Durango","Estado de México","Guerrero","Hidalgo","Morelos","Nayarit","Nuevo León","Oaxaca","Puebla","Quintana Roo","Sinaloa","Tamaulipas","Tlaxcala"],
 "con_iniciativa": ["Aguascalientes","Baja California Sur","Ciudad de México","Coahuila","Colima","Chihuahua","Michoacán","Querétaro","San Luis Potosí","Yucatán","Sonora","Zacatecas"],
 "sin_proyecto": ["Chiapas","Jalisco","Tabasco","Veracruz"],
 "iniciativa_desechada": ["Guanajuato"],
}
INF_MAP = {}
for k_, lst in INF2026_LEY.items():
    for e in lst: INF_MAP[e.upper()] = k_
INF_MAP["MICHOACÁN DE OCAMPO"] = INF_MAP["MICHOACÁN"]; INF_MAP["VERACRUZ DE IGNACIO DE LA LLAVE"] = INF_MAP["VERACRUZ"]

def url_or_blank(v):
    t = s(v)
    return t if t.lower().startswith("http") else ""

def build_silalerm():
    wb = openpyxl.load_workbook(INSUMOS / "Base_de_datos_SILALERM.xlsx")
    ws = wb["PARTICULAR"]
    rows = []
    for r in range(2, 34):
        if not ws.cell(r, 2).value: continue
        g = lambda j: s(ws.cell(r, j).value)
        L = lambda j: link(ws.cell(r, j)) if (ws.cell(r, j).hyperlink or s(ws.cell(r, j).value).lower().startswith("http")) else ""
        ent = g(2); cve = CVE[ent.upper()]
        ley = g(3); inic = g(11); seg = g(13)
        if ley.lower() == "si": est = "con_ley"
        elif inic.lower() == "si": est = "con_iniciativa"
        else: est = "sin_proyecto"
        den = g(4)
        fpub = fecha_es(den.split("publicada el")[-1]) if "publicada el" in den.lower() else ""
        denom = re.split(r"\s+publicada el", den, flags=re.I)[0] if den else ""
        fp_ini = ""
        m = re.search(r"presentada el ([^*;.]+)", seg, re.I)
        if m: fp_ini = fecha_es(m.group(1))
        fechas = re.findall(r"[Aa]ctualización (?:al|de) (\d{1,2} de [a-záé]+ de \d{4})", seg)
        fult = max((fecha_es(x) for x in fechas), default="")
        obs = []
        if m and not fp_ini: obs.append(f"Fecha de presentación de iniciativa incompleta en el original: '{m.group(1).strip()}'.")
        if est == "con_iniciativa" and "desechada" in seg.lower(): obs.append("La iniciativa fue desechada según el seguimiento legislativo de 2022.")
        if ent.upper() == "OAXACA": obs.append("Marcada 'No' en ley local, pero el seguimiento indica que se expidió la Ley de Amnistía para el Estado de Oaxaca (decreto 2903, partes no vetadas publicadas el 22/nov/21) sin publicación de su vigencia al 12/ago/2022.")
        if ent.upper() == "TAMAULIPAS": obs.append("Marcada 'No' en ley local; el seguimiento indica que el Congreso publicó el decreto de la Ley de Amnistía (20/01/2022) pero no había sido publicado por el Gobierno local.")
        inf = INF_MAP.get(ent.upper(), "")
        if inf and inf != est:
            obs.append(f"Evolución: en el seguimiento legislativo local (corte 2022) figuraba como '{est}'; el Informe Anual 2026 (Tabla 5, corte 31/08/2026) la clasifica como '{inf}'.")
        if g(6).lower().startswith("no se localiz"): obs.append("Reglamento/lineamientos: 'No se localizó/Por confirmar' en el original.")
        inf = INF_MAP.get(ent.upper(), "")
        rows.append(dict(cve_ent=cve, entidad_federativa=ent, estatus_legislativo=inf, estatus_2022=est, tiene_ley_local=ley, denominacion_ley_local=denom,
            fecha_publicacion_ley=fpub, url_ley_local=L(5), tiene_reglamento_lineamientos=g(6), denominacion_reglamento=g(7), url_reglamento=L(8),
            hipotesis_amnistia_local=g(9), sitio_web_atencion=g(10) if not g(10).lower().startswith("no se localiz") else g(10),
            tiene_iniciativa_local=inic, fecha_presentacion_iniciativa=fp_ini, url_iniciativa_local=L(12), seguimiento_iniciativa=seg,
            url_escudo=L(14), fecha_ultima_actualizacion=fult,
            fuente_verificacion="Seguimiento legislativo local sistematizado (corte 2022)", estatus_informe_2026=inf, observaciones=" ".join(obs)))
    rows.sort(key=lambda x: x["cve_ent"])
    write_csv(D / "amnistia_estatal/amnistia_estatal_entidades.csv", SIL_COLS, rows)
    return rows

if __name__ == "__main__":
    print("Construyendo bases...")
    build_sesiones(); build_estatus(); build_pnt(); build_marco(); build_informes(); build_calificaciones(); build_silalerm()
    print("Listo.")
