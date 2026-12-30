#!/usr/bin/env python3
"""Valida las bases abiertas de JUSTICIACONLEYDEAMNISTÍA y genera los JSON para el sitio y el mapa.
Uso: python3 scripts/validar_y_compilar.py   (termina con código 1 si hay errores)"""
import csv, json, sys
from collections import Counter, defaultdict
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
D = REPO / "datos"
J = D / "json"
errores, avisos = [], []
CAMPOS_RETIRADOS = {"estatus_2022", "seguimiento_corte_2022", "avance_con_ley_2022_2026"}

def leer(rel):
    p = D / rel
    raw = p.read_bytes()
    if not raw.startswith(b"\xef\xbb\xbf"):
        errores.append(f"{rel}: no está en UTF-8 con BOM")
    with open(p, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))

def num(v):
    if v is None or str(v).strip() == "": return None
    return float(v)

def err(m): errores.append(m)

ses = leer("dgsila/sesiones_ca.csv")
est = leer("dgsila/estatus_expedientes.csv")
pnt = leer("dgsila/solicitudes_pnt.csv")
mar = leer("dgsila/marco_normativo.csv")
inf = leer("dgsila/informes_colaboracion.csv")
cal = leer("calificaciones/calificaciones_3a_sesion.csv")
sil = leer("amnistia_estatal/amnistia_estatal_entidades.csv")
spnt = leer("amnistia_estatal/amnistia_estatal_solicitudes_pnt.csv")
dic = leer("diccionario_variables.csv")

# --- sesiones
ids = [r["id_sesion"] for r in ses]
if len(ids) != len(set(ids)): err("sesiones_ca: id_sesion duplicado")
if ids != [f"S{i:02d}" for i in range(1, len(ids) + 1)]: err("sesiones_ca: id_sesion no consecutivos")
incons = []
tp = ti = tc = tt = 0
for r in ses:
    p, i, t = num(r["procedentes_casos"]), num(r["improcedentes_casos"]), num(r["total_determinadas_casos"])
    if None not in (p, i, t) and p + i != t:
        err(f"{r['id_sesion']}: procedentes + improcedentes != total (casos)")
    ip, ii, ic, it = num(r["personas_procedentes"]), None, num(r["concluidas_stca"]), num(r["total_sesion_informe"])
    if it is not None:
        # total del informe = procedentes + improcedentes + concluidos; improcedentes = total - procedentes - concluidos
        improc_inf = it - ip - ic
        if improc_inf < 0: err(f"{r['id_sesion']}: total del informe menor que sus componentes")
        tp += ip; ti += improc_inf; tc += ic; tt += it
    if r["suma_verificada"] == "no": err(f"{r['id_sesion']}: suma_verificada = no")
    if r["inconsistencia_detectada"] == "si":
        incons.append({"id_sesion": r["id_sesion"], "nombre_sesion": r["nombre_sesion"], "tipo": r["tipo_inconsistencia"],
                       "observaciones": r["observaciones_metodologicas"] or None,
                       "cotejo_determinaciones": r.get("cotejo_determinaciones") or None,
                       "cotejo_calificaciones_judiciales": r.get("cotejo_calificaciones_judiciales") or None})
    fa = r["archivo_acta_github"]
    if fa and not (REPO / fa).exists(): avisos.append(f"{r['id_sesion']}: acta {fa} aún no está en el repositorio")
    if fa and not (REPO / fa).exists(): err(f"{r['id_sesion']}: acta {fa} no está en el repositorio")
    for an in filter(None, r.get("anexos_actas_github", "").split("|")):
        if not (REPO / an).exists(): err(f"{r['id_sesion']}: anexo {an} no está en el repositorio")
if tt and tp + ti + tc != tt: err("sesiones_ca: totales del informe no cuadran")

# --- Amnistía Estatal
cves = [r["cve_ent"] for r in sil]
if len(sil) != 32: err(f"amnistia_estatal_entidades: {len(sil)} filas (se esperaban 32)")
if len(set(cves)) != len(cves): err("amnistia_estatal_entidades: cve_ent duplicado")
if sorted(cves) != [f"{i:02d}" for i in range(1, 33)]: err("amnistia_estatal_entidades: cve_ent no cubre 01..32")
sil_est = Counter(r["estatus_legislativo"] for r in sil)
if (sil_est["con_ley"], sil_est["con_iniciativa"], sil_est["sin_proyecto"], sil_est["iniciativa_desechada"]) != (15, 12, 4, 1):
    err(f"amnistia_estatal_entidades: distribución 2026 {dict(sil_est)} (se esperaba 15/12/4/1)")
for r in sil:
    if r["estatus_legislativo"] != r["estatus_informe_2026"]: err(f"amnistia_estatal_entidades: {r['entidad_federativa']} estatus_legislativo != estatus_informe_2026")
    if r["estatus_legislativo"] == "iniciativa_desechada" and r["entidad_federativa"].upper() != "GUANAJUATO": err("iniciativa_desechada fuera de Guanajuato")
if any("#REF!" in v for r in sil for v in r.values()): err("amnistia_estatal_entidades: contiene #REF!")
sil_inf = Counter(r["estatus_informe_2026"] for r in sil)

for i, r in enumerate(mar, 2):
    if None in r or any(k is None for k in r):
        err(f"marco_normativo: fila {i} con más campos que el encabezado")

# --- calificaciones
if len(cal) != 152: err(f"calificaciones: {len(cal)} filas (se esperaban 152)")
cid = [r["id_caso"] for r in cal]
if len(set(cid)) != len(cid): err("calificaciones: id_caso duplicado")
cc = Counter(r["categoria_calificacion"] for r in cal)
if (cc["sin_materia"], cc["calificada_de_legal"], cc["no_calificada_de_legal"]) != (5, 125, 22):
    err(f"calificaciones: categorías {dict(cc)} (se esperaba 5/125/22)")
if sum(int(r["numero_personas"]) for r in cal) != 152: err("calificaciones: suma de numero_personas != 152")
for r in cal:
    if r["cve_ent"] and r["cve_ent"] not in [f"{i:02d}" for i in range(1, 33)]: err(f"{r['id_caso']}: cve_ent inválido")
    if not r["cve_ent"] and "no es una entidad" not in r["observaciones_consistencia"]:
        err(f"{r['id_caso']}: cve_ent vacío sin observación")
    if r["peso_total_gramos"] == "" and "peso_total_gramos vacío" not in r["observaciones_consistencia"]:
        err(f"{r['id_caso']}: peso vacío sin observación")
    if r["sexo"] == "Hombre" and r["hombres"] != "1" or r["sexo"] == "Mujer" and r["mujeres"] != "1":
        err(f"{r['id_caso']}: sexo incoherente")

# --- diccionario cubre todas las columnas
tablas = {"sesiones_ca": ses, "estatus_expedientes": est, "solicitudes_pnt": pnt, "marco_normativo": mar,
          "informes_colaboracion": inf,
          "matriz_informes_anuales": leer("dgsila/matriz_informes_anuales.csv"), "discrepancias_informes_anuales": leer("dgsila/discrepancias_informes_anuales.csv"), "calificaciones_3a_sesion": cal, "amnistia_estatal_entidades": sil,
          "amnistia_estatal_solicitudes_pnt": spnt,
          "resultados": leer("resultados/resultados.csv"), "hallazgos": leer("dgsila/hallazgos.csv"),
          "comunicados_sesiones": leer("dgsila/comunicados_sesiones.csv"), "segundo_transitorio": leer("dgsila/segundo_transitorio.csv"),
          "amnistia_estatal_fuentes": leer("amnistia_estatal/amnistia_estatal_fuentes.csv"), "metodologia": leer("metodologia.csv")}
dicset = {(r["tabla"], r["variable"]) for r in dic}
for t, rows in tablas.items():
    cols = list(rows[0].keys()) if rows else []
    if t == "amnistia_estatal_solicitudes_pnt" and not rows:
        with open(D / "amnistia_estatal/amnistia_estatal_solicitudes_pnt.csv", encoding="utf-8-sig", newline="") as f:
            cols = next(csv.reader(f))
    for c in cols:
        if (t, c) not in dicset: err(f"diccionario: falta {t}.{c}")

# --- JSON
J.mkdir(parents=True, exist_ok=True)
INTS = {"numero_sesion","procedentes_casos","improcedentes_casos","total_determinadas_casos","concluidas_stca","total_sesion_informe",
        "personas_procedentes","personas_totales","desechadas_stca","valor_numerico","no","fila_anexo_origen","numero_personas",
        "personas_en_registro_origen","secuencia_en_registro","hombres","mujeres"}
def conv(r):
    o = {}
    for k, v in r.items():
        if v == "": o[k] = None
        elif k in INTS:
            try: o[k] = int(float(v))
            except ValueError: o[k] = v
        elif k == "peso_total_gramos": o[k] = float(v)
        else: o[k] = v
    return o

INDENT = {"sesiones_ca.json": 2, "amnistia_estatal_entidades.json": 2}
def guardar(nombre, obj):
    previo = J / nombre
    cola = "\n" if previo.exists() and previo.read_text(encoding="utf-8").endswith("\n") else ""
    with open(previo, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=INDENT.get(nombre, 1))
        f.write(cola)
    print(f"  datos/json/{nombre}")

def previo_json(nombre):
    p = J / nombre
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else None

prev_path = J / "sesiones_ca.json"
prev = {r["id_sesion"]: r for r in json.loads(prev_path.read_text(encoding="utf-8"))} if prev_path.exists() else {}
ses_json = []
for r in ses:
    o = conv(r)
    anterior = prev.get(r["id_sesion"], {})
    for k, v in anterior.items():
        if k not in o:
            o[k] = v  # Conserva campos exclusivos de JSON (participantes, difusión en X, etc.).
        elif isinstance(v, int) and not isinstance(v, bool) and isinstance(o[k], str) and o[k].isdigit():
            o[k] = v  # Conserva el tipo numérico ya publicado.
    if anterior:
        orden = [k for k in anterior if k in o] + [k for k in o if k not in anterior]
        if "url_difusion_extra" in o and "url_difusion_extra" not in anterior and "archivo_acta_github" in orden:
            orden.remove("url_difusion_extra"); orden.insert(orden.index("archivo_acta_github"), "url_difusion_extra")
        o = {k: o[k] for k in orden}
    ses_json.append(o)
guardar("sesiones_ca.json", ses_json)
guardar("estatus_expedientes.json", [conv(r) for r in est])

por_ent = {}
for r in sil:
    por_ent[r["cve_ent"]] = {"cve_ent": r["cve_ent"], "entidad_federativa": r["entidad_federativa"],
        "estatus_legislativo": r["estatus_legislativo"], "estatus_informe_2026": r["estatus_informe_2026"],
        "calificaciones": {"sin_materia": 0, "calificada_de_legal": 0, "no_calificada_de_legal": 0, "total": 0},
        "sexo": {"Hombre": 0, "Mujer": 0, "No especificado": 0}, "personas_indigenas": 0, "poblacion_lgbt": 0}
sin_entidad = []
for r in cal:
    if r["cve_ent"] in por_ent:
        e = por_ent[r["cve_ent"]]
        e["calificaciones"][r["categoria_calificacion"]] += 1; e["calificaciones"]["total"] += 1
        e["sexo"][r["sexo"]] = e["sexo"].get(r["sexo"], 0) + 1
        if r["adscripcion_indigena"] and r["adscripcion_indigena"].upper() != "NO APLICA": e["personas_indigenas"] += 1
        if r["poblacion_lgbt"].upper() == "SI": e["poblacion_lgbt"] += 1
    else:
        sin_entidad.append({"id_caso": r["id_caso"], "entidad_original": r["entidad_original"], "categoria_calificacion": r["categoria_calificacion"]})
guardar("calificaciones_3a_sesion.json", [conv(r) for r in cal])
prev_cpe = previo_json("calificaciones_por_entidad.json") or {}
prev_cpe_ent = {e["cve_ent"]: e for e in prev_cpe.get("entidades", [])}
for cve, e in list(por_ent.items()):
    anterior = {k: v for k, v in prev_cpe_ent.get(cve, {}).items() if k not in CAMPOS_RETIRADOS}
    for k, v in anterior.items():
        if k not in e:
            e[k] = v
    if anterior:
        por_ent[cve] = {k: e[k] for k in list(anterior) + [k for k in e if k not in anterior]}
guardar("calificaciones_por_entidad.json", {"entidades": list(por_ent.values()), "sin_entidad_federativa": sin_entidad})
prev_sil = {r["cve_ent"]: r for r in (previo_json("amnistia_estatal_entidades.json") or [])}
sil_json = []
for r in sil:
    o = conv(r)
    for k, v in prev_sil.get(r["cve_ent"], {}).items():
        if k not in o and k not in CAMPOS_RETIRADOS:
            o[k] = v
    sil_json.append(o)
guardar("amnistia_estatal_entidades.json", sil_json)

prev_res = previo_json("resumen_general.json") or {}
corte = prev_res.get("corte_mas_reciente", "2026-08-31")
ses_corte = [r for r in ses if r["fecha_iso"] <= corte]  # La sesión posterior al corte del informe se registra aparte.
ult = [r for r in ses_corte if r["total_sesion_informe"]]
resumen = {
  "corte_mas_reciente": "2026-08-31",
  "fuente_corte_mas_reciente": "Informe Anual 2026 de la Comisión de Amnistía (STCA/722/2026)",
  "sesiones": {"total": len(ses_corte), "ordinarias": sum(r["tipo_sesion"] == "ordinaria" for r in ses_corte),
               "extraordinarias": sum(r["tipo_sesion"] == "extraordinaria" for r in ses_corte),
               "ultima": ult[-1]["nombre_sesion"] if ult else None, "fecha_ultima": ult[-1]["fecha_iso"] if ult else None,
               "suma_tabla1_informe": {"procedentes": int(tp), "improcedentes": int(ti), "total": int(tt)}},
  "estatus_expedientes": [conv(r) for r in est],
  "calificaciones_3a_sesion": {"personas": len(cal), "por_categoria": dict(cc),
       "por_sexo": dict(Counter(r["sexo"] for r in cal)),
       "peso_estandarizado_en_gramos": sum(1 for r in cal if r["peso_total_gramos"] != ""),
       "peso_sin_estandarizar": sum(1 for r in cal if r["peso_total_gramos"] == ""),
       "con_observaciones": sum(1 for r in cal if r["observaciones_consistencia"])},
  "amnistia_estatal": {"entidades": len(sil), "corte_vigente": "Informe Anual 2026 (31/08/2026)", "informe_2026": dict(sil_est)},
  "inconsistencias_sesiones": incons,
  "nota_metodologica": ("En las minutas y anexos de la Comisión de Amnistía obtenidos mediante solicitudes de acceso a la información, SEGOB sólo permite desagregar una parte limitada de los casos "
       "procedentes; la base calificaciones_3a_sesion (corte al 17 de junio de 2022, posterior a la 6.ª Sesión Ordinaria), construida mediante la solicitud de transparencia folio 330026222000999 (oficio STCA/1327/2022), sirve como "
       "ejemplo/estándar del nivel de desagregación que debería hacerse público."),
}
posteriores = [{"id_sesion": r["id_sesion"], "nombre_sesion": r["nombre_sesion"], "fecha": r["fecha_iso"]} for r in ses if r["fecha_iso"] > corte]
if posteriores:
    resumen["sesiones"]["posteriores_al_corte"] = posteriores
for k, v in prev_res.items():
    if k not in resumen and k != "silalerm":
        resumen[k] = v  # Conserva claves añadidas fuera de este script (p. ej. solicitudes_repetidas_2026).
prev_est = prev_res.get("amnistia_estatal") or prev_res.get("silalerm") or {}
for k, v in prev_est.items():
    if k not in resumen["amnistia_estatal"] and k not in CAMPOS_RETIRADOS:
        resumen["amnistia_estatal"][k] = v
guardar("resumen_general.json", resumen)

# --- Bases de contenido publicadas hoy: el JSON reproduce el CSV
def entero_o_texto(v):
    if v == "": return None
    try: return int(v)
    except ValueError: return v
for rel, nombre, ints in [
    ("resultados/resultados.csv", "resultados.json", {"orden"}),
    ("dgsila/hallazgos.csv", "hallazgos.json", set()),
    ("dgsila/comunicados_sesiones.csv", "comunicados_sesiones.json", {"no"}),
    ("dgsila/segundo_transitorio.csv", "segundo_transitorio.json", set()),
    ("amnistia_estatal/amnistia_estatal_fuentes.csv", "amnistia_estatal_fuentes.json", {"no"}),
    ("metodologia.csv", "metodologia.json", {"orden"}),
]:
    filas = leer(rel)
    regs = [{k: (v if v == "" or k not in ints else entero_o_texto(v)) for k, v in r.items()} for r in filas]
    previo = previo_json(nombre)
    if isinstance(previo, dict):
        previo = dict(previo); previo["registros"] = regs; salida = previo
    else:
        salida = regs
    cola = "\n" if (J / nombre).exists() and (J / nombre).read_text(encoding="utf-8").endswith("\n") else "\n"
    with open(J / nombre, "w", encoding="utf-8") as f:
        json.dump(salida, f, ensure_ascii=False, indent=2); f.write(cola)
    print(f"  datos/json/{nombre}")

print("\nResumen de validación")
print(f"  sesiones_ca: {len(ses)} | suma Tabla 1: {int(tp)}+{int(ti)}+{int(tc)}={int(tt)} | inconsistencias marcadas: {len(incons)}")
print(f"  estatus_expedientes: {len(est)} | solicitudes_pnt: {len(pnt)} | marco_normativo: {len(mar)} | informes_colaboracion: {len(inf)}")
print(f"  calificaciones: {len(cal)} = {cc['sin_materia']}+{cc['calificada_de_legal']}+{cc['no_calificada_de_legal']} | sin entidad: {len(sin_entidad)}")
print(f"  amnistia_estatal: {len(sil)} = 2026: {sil_est['con_ley']}+{sil_est['con_iniciativa']}+{sil_est['sin_proyecto']}+{sil_est['iniciativa_desechada']} | amnistia_estatal_solicitudes_pnt: {len(spnt)} | diccionario: {len(dic)} variables")
for a in avisos: print("  AVISO:", a)
if errores:
    for e in errores: print("  ERROR:", e)
    sys.exit(1)
import generar_rutas
generar_rutas.main()
print("  OK: sin errores")
