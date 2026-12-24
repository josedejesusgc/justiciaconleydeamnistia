#!/usr/bin/env python3
"""Genera datos/diccionario_variables.csv (catálogo de todas las variables de las bases abiertas)."""
import csv
from pathlib import Path
D = Path(__file__).resolve().parents[1] / "datos"
COLS = ["tabla","variable","tipo_dato","valores_permitidos","descripcion","origen_excel","notas_metodologicas"]

NOTA_DESAGREGACION = ("Nota metodológica (José de Jesús González Cruz): en las actas públicas de la Comisión de Amnistía, SEGOB sólo permite "
  "desagregar una parte limitada de los casos procedentes; en cambio, la base calificaciones_3a_sesion (hasta la 3ª sesión) se construyó "
  "mediante una solicitud de transparencia y sirve como ejemplo/estándar del nivel de desagregación que debería hacerse público.")

E = []
def a(tabla, var, tipo, val, desc, origen, notas=""):
    E.append(dict(zip(COLS, [tabla, var, tipo, val, desc, origen, notas])))

T = "sesiones_ca"
O = "BASE_DE_DATOS_DGSILA.xlsx > SESIONES CA; Informe Anual 2026 (Tabla 1)"
a(T,"id_sesion","texto","S01..S17","Identificador cronológico de la sesión (incluye ordinarias y extraordinarias en el orden en que se celebraron).","nueva","S01 = Primera Ordinaria (instalación) ... S17 = Décima Cuarta Ordinaria.")
a(T,"numero_sesion","entero","1..14","Número ordinal de la sesión dentro de su tipo (ordinaria o extraordinaria).","SESIÓN")
a(T,"tipo_sesion","categórica","ordinaria / extraordinaria","Tipo de sesión.","nueva (Informe 2026)")
a(T,"nombre_sesion","texto","","Nombre oficial de la sesión.","SESIÓN")
a(T,"fecha_texto","texto","","Fecha como aparece en la fuente.","FECHA DE SESIÓN")
a(T,"fecha_iso","fecha","YYYY-MM-DD","Fecha de la sesión en formato ISO.","derivada")
a(T,"procedentes_casos","entero","","Solicitudes (casos/proyectos) determinadas procedentes, según DGSILA.","SOLICITUDES DETERMINADAS PROCEDENTES","Vacío para sesiones posteriores a la 7ª: el Informe 2026 sólo da la cifra de la Tabla 1, registrada en personas_procedentes.")
a(T,"improcedentes_casos","entero","","Solicitudes (casos/proyectos) determinadas improcedentes, según DGSILA.","SOLICITUDES DETERMINADAS IMPROCEDENTES","Vacío para sesiones posteriores a la 7ª.")
a(T,"total_determinadas_casos","entero","","procedentes_casos + improcedentes_casos.","TOTAL DE SOLICITUDES DETERMINADAS","No incluye concluidas/desechadas por la STCA.")
a(T,"concluidas_stca","entero","","Solicitudes 'concluidas' en la sesión según la Tabla 1 del Informe 2026 (columna CONCLUIDOS).","nueva (Informe 2026)","Equivale conceptualmente a desechadas STCA; ver desechadas_stca.")
a(T,"total_sesion_informe","entero","","Total de la sesión según la Tabla 1 del Informe 2026 (procedentes + improcedentes + concluidos).","nueva (Informe 2026)")
a(T,"personas_procedentes","entero","","Personas correspondientes a las determinaciones procedentes.","notas al pie DGSILA / Informe 2026","Para sesiones 8ª en adelante se toma la cifra de procedentes de la Tabla 1 del Informe.")
a(T,"personas_totales","entero","","Personas correspondientes a las determinaciones procedentes + improcedentes.","notas al pie DGSILA / Informe 2026")
a(T,"desechadas_stca","entero","","Solicitudes desechadas/concluidas por la Secretaría Técnica reportadas para la sesión.","INFORME DE SOLICITUDES DESECHADAS STCA","Se usa la columna CONCLUIDOS del Informe 2026 para todas las sesiones; la diferencia con DGSILA en la 6ª sesión se marca como inconsistencia.")
a(T,"suma_verificada","categórica","si / no / no_aplica","Indica si las sumas de la fila cuadran.","calculada")
a(T,"inconsistencia_detectada","categórica","si / no","Si se detectó alguna discrepancia entre fuentes.","nueva")
a(T,"tipo_inconsistencia","texto","casos_vs_personas; desechadas_dgsila_vs_concluidas_informe; suma_informe_no_cuadra","Tipo(s) de inconsistencia.","nueva")
a(T,"observaciones_metodologicas","texto","","Notas de fuente, notas al pie y explicación de discrepancias.","DATOS COMPLEMENTARIOS + notas Informe 2026", NOTA_DESAGREGACION)
a(T,"url_comunicado_prensa","url","","Comunicado de prensa de la sesión.","ACCESO A COMUNICADO DE PRENSA")
a(T,"url_minuta_drive_historico","url","","Enlace histórico a la minuta/anexos en Google Drive (se conserva sólo como referencia).","ACCESO A MINUTA DE LA SESIÓN Y ANEXOS","Se sustituirá por archivo_acta_github cuando se suban las actas.")
a(T,"archivo_acta_github","texto","actas/Sxx_acta.pdf","Ruta de la minuta o acta principal de la sesión en el repositorio GitHub.","nueva","Lleno para S01-S06 (actas/S01_minuta.pdf … actas/S06_acta.pdf); vacío mientras el acta no se suba.")
a(T,"anexos_actas_github","texto","rutas actas/Sxx_….pdf separadas por |","Rutas en GitHub de los anexos de la sesión (listas de procedentes, improcedentes, concluidos, reserva, desechadas y acuerdos), separadas por '|'.","nueva (carpeta de sesiones de Google Drive)","Lleno para S02-S06; S01 no tiene anexos de casos. Las listas de procedentes muestran la desagregación limitada que publica SEGOB; el estándar de mayor desagregación es calificaciones_3a_sesion (solicitud de transparencia).")
a(T,"folio_pnt_fuente","texto","","Folio PNT de origen del dato.","FUENTE","330026222000896 para sesiones 1-7.")
a(T,"fuente_dato","texto","","Fuente(s) de la fila.","nueva")

T = "estatus_expedientes"; O = "BASE_DE_DATOS_DGSILA.xlsx > ESTATUS DE INTEGRACIÓN DE EXP; Informe Anual 2026"
a(T,"id_registro","texto","EE-01..","Identificador del registro.","nueva")
a(T,"fecha_corte","fecha","YYYY-MM-DD","Fecha de corte del dato (2022-08-30 DGSILA; 2026-08-31 Informe 2026).","nueva")
a(T,"concepto","texto","","Concepto del estatus.","INTEGRACIÓN DE EXPEDIENTES / Informe 2026")
a(T,"valor_numerico","entero","","Valor numérico; vacío si es indeterminado.","TOTAL")
a(T,"valor_texto","texto","","Valor original cuando no es numérico (p. ej. 'indet.').","TOTAL")
a(T,"estatus_dato","categórica","confirmado / indeterminado","Confiabilidad del dato.","nueva")
a(T,"fuente_dato","texto","","Fuente.","nueva")
a(T,"folio_pnt_fuente","texto","","Folio PNT de origen.","nueva")
a(T,"observaciones","texto","","Notas y posibles inconsistencias internas de la fuente.","nueva")

for T in ["solicitudes_pnt","silalerm_solicitudes_pnt"]:
    O = "BASE_DE_DATOS_DGSILA.xlsx > SOLICITUDES DE INFORMACIÓN" if T=="solicitudes_pnt" else "Base_de_datos_SILALERM.xlsx > SOLICITUDES DE INFORMACIÓN (vacía)"
    for v,d in [("no_folio","Folio de la solicitud PNT."),("tipo_solicitud","Tipo de solicitud."),("institucion","Sujeto obligado."),
                ("estado_o_federacion","Ámbito."),("forma_recepcion_respuesta","Medio para recibir la respuesta."),("otro_medio_entrega","Otro medio de entrega."),
                ("fecha_recepcion","Fecha de recepción (YYYY-MM-DD)."),("fecha_limite_entrega","Fecha límite de entrega (YYYY-MM-DD)."),
                ("recepcion_solicitud","Forma de recepción."),("estatus","Estatus de la solicitud."),("descripcion","Texto de la solicitud.")]:
        a(T,v,"fecha" if v.startswith("fecha") else "texto","",d,O)
    a(T,"url_respuesta_github","texto","","Ruta en GitHub del acuse/respuesta, si se aloja.","nueva")
    a(T,"vinculo_tabla","texto","","Tabla que alimenta la respuesta de ese folio.","nueva")

T="marco_normativo"; O="BASE_DE_DATOS_DGSILA.xlsx > MARCO NORMATIVO"
a(T,"no","entero","","Número consecutivo.","NO.")
a(T,"marco_normativo","texto","","Denominación de la norma.","MARCO NORMATIVO")
a(T,"url_acceso","url","","Enlace oficial.","HIPERVÍNCULOS DE ACCESO")
a(T,"tipo_norma","categórica","ley / acuerdo / lineamientos","Tipo de norma.","nueva")
a(T,"fecha_dof","fecha","YYYY-MM-DD","Fecha de publicación en DOF (tomada de la URL).","derivada")
a(T,"vigente","categórica","si / no / por_verificar","Vigencia.","nueva","'por_verificar': no se verificó contra el texto vigente.")
a(T,"observaciones","texto","","Notas.","nueva")

T="informes_colaboracion"; O="BASE_DE_DATOS_DGSILA.xlsx > INFORMES Y COLABORACIÓN INTER + Informe Anual 2026"
a(T,"no","entero","","Número consecutivo.","NO.")
a(T,"denominacion","texto","","Denominación del informe o colaboración.","DENOMINACIÓN")
a(T,"anio","entero","","Año del informe.","nueva")
a(T,"institucion_emisora","texto","","Institución emisora.","nueva")
a(T,"url_externa","url","","Enlace externo (no Drive).","HIPERVÍNCULO DE ACCESO")
a(T,"archivo_github","texto","","Ruta del archivo en GitHub.","nueva")
a(T,"observaciones","texto","","Notas.","nueva")

T="calificaciones_3a_sesion"; O="Base_de_datos_Calificaciones_A.xlsx > ESTADÍSTICA CALIFICACIONES A"
a(T,"id_caso","texto","CAL-001..CAL-152","Identificador de la persona/registro.","nueva","Una fila = una persona.")
a(T,"categoria_calificacion","categórica","sin_materia / calificada_de_legal / no_calificada_de_legal","Bloque de origen (5 / 125 / 22 personas).","títulos de bloque")
a(T,"fila_excel_origen","entero","","Fila del Excel original.","nueva","Permite rastrear registros agrupados.")
a(T,"numero_personas","entero","1","Personas representadas por la fila (siempre 1 tras desagregar).","NÚMERO DE PERSONAS")
a(T,"personas_en_registro_origen","entero","1..3","Personas que agrupaba la fila original.","NÚMERO DE PERSONAS","El Excel tiene 148 filas para 152 personas: 3 filas agrupan 2, 2 y 3 personas; se desagregaron.")
a(T,"secuencia_en_registro","entero","","Número de la persona dentro del registro agrupado original.","nueva")
a(T,"sexo","categórica","Hombre / Mujer / No especificado","Sexo derivado de las columnas binarias.","HOMBRES / MUJERES")
a(T,"hombres","entero","0 / 1","1 si hombre.","HOMBRES")
a(T,"mujeres","entero","0 / 1","1 si mujer.","MUJERES")
a(T,"poblacion_lgbt","categórica","SI / NO / vacío","Población LGBT.","POBLACIÓN LGBT")
a(T,"adscripcion_indigena","texto","","Autoadscripción o raíz indígena; 'NO APLICA'.","ADSCRIPCIÓN O RAIZ INDÍGENA")
a(T,"cve_ent","texto","01..32 / vacío","Clave INEGI de la entidad federativa.","derivada","Vacío si el valor original no es una entidad mexicana (1 caso: 'GUATEMALA').")
a(T,"entidad_federativa","texto","","Entidad normalizada.","ENTIDAD FEDERATIVA")
a(T,"entidad_original","texto","","Valor original de la entidad.","ENTIDAD FEDERATIVA")
a(T,"centro_penitenciario","texto","","Centro de reclusión/egreso.","CENTRO DE READAPTACIÓN O DE REINSERCIÓN SOCIAL")
a(T,"motivo_sin_materia","texto","","Motivo de declaración sin materia (sólo bloque sin_materia).","MOTIVO DE DECLARACIÓN SIN MATERIA","Se separó de la columna 8, que en los otros bloques es situación jurídica.")
a(T,"situacion_juridica_previa","texto","","Situación jurídica que guardaba la persona (bloques calificada / no calificada).","SITUACIÓN JURÍDICA QUE GUARDABA LA PERSONA INTERESADA")
a(T,"estatus_proceso_penal","texto","","Estatus del proceso penal.","ESTATUS DE PROCESO PENAL")
a(T,"sistema_penal","categórica","TRADICIONAL / ACUSATORIO","Sistema penal.","SISTEMA PENAL")
a(T,"supuesto_amnistia","texto","","Supuesto del art. 1 de la Ley de Amnistía.","SUPUESTO DE AMNISTÍA")
a(T,"situacion_vulnerabilidad","texto","","Hipótesis de vulnerabilidad acreditada.","SITUACIÓN")
a(T,"narcotico_original","texto","","Narcótico tal como aparece en el original.","NARCÓTICO")
a(T,"narcotico_categoria","categórica","Marihuana / Cocaína / Metanfetamina / Diacetilmorfina / Fentanilo / Opio / Amapola (semillas) / Hachís / Ketamina / Combinado / Otro / No aplica","Categoría analítica del narcótico.","derivada")
a(T,"peso_original","texto","","Peso neto aproximado tal como aparece en el original.","PESO NETO APROX")
a(T,"peso_total_gramos","decimal","","Peso estandarizado en gramos (kg×1000, g, dg×0.1, mg÷1000, t×1 000 000); suma si hay varias cantidades separadas por '/'.","derivada","Vacío cuando el original dice SIN DATO / NO APLICA o sólo da tabletas/pastillas sin equivalencia en peso; nunca se inventa un número.")
a(T,"observaciones_consistencia","texto","","Datos incompletos, agrupados, atípicos o conversiones realizadas.","nueva", NOTA_DESAGREGACION)

T="silalerm_entidades"; O="Base_de_datos_SILALERM.xlsx > PARTICULAR"
for v,tp,val,d,o,n in [
 ("cve_ent","texto","01..32","Clave INEGI de la entidad.","derivada",""),
 ("entidad_federativa","texto","","Entidad federativa.","ENTIDAD FEDERATIVA",""),
 ("estatus_legislativo","categórica","con_ley / con_iniciativa / sin_proyecto / iniciativa_desechada","Estatus legislativo vigente según la Tabla 5 del Informe Anual 2026 (corte 31/08/2026): 15 con ley, 12 con iniciativa, 4 sin iniciativa (sin_proyecto) y 1 iniciativa desechada (Guanajuato).","Informe Anual 2026, Tabla 5","Actualizado por aprobación de José. 'sin_proyecto' = 'entidades sin iniciativa de ley de amnistía' en el Informe."),
 ("estatus_2022","categórica","con_ley / con_iniciativa / sin_proyecto","Estatus histórico según el Excel SILALERM (corte 2022): 7 con ley, 15 con iniciativa, 10 sin proyecto. Permite ver la evolución 2022 → 2026.","derivada","con_ley si ¿CUENTA CON LEY?=Si; con_iniciativa si ¿CUENTA CON INICIATIVA?=Si; si no, sin_proyecto."),
 ("tiene_ley_local","categórica","Si / No","Cuenta con ley de amnistía local.","¿CUENTA CON LEY DE AMNISTÍA LOCAL?",""),
 ("denominacion_ley_local","texto","","Denominación de la ley local.","DENOMINACIÓN DE LEY DE AMNISTÍA LOCAL Y FECHA DE PUBLICACIÓN","Se separó la fecha."),
 ("fecha_publicacion_ley","fecha","YYYY-MM-DD","Fecha de publicación de la ley local.","derivada",""),
 ("url_ley_local","url","","Enlace a la ley local.","HIPERVÍNCIULO PARA CONSULTA DE LEY DE AMNISTÍA LOCAL",""),
 ("tiene_reglamento_lineamientos","texto","","Cuenta con reglamento/lineamientos.","¿CUENTA CON REGLAMENTO / LINEAMIENTOS ...?",""),
 ("denominacion_reglamento","texto","","Denominación del reglamento/lineamientos.","DENOMINACIÓN DE REGLAMENTO / LINEAMIENTOS",""),
 ("url_reglamento","url","","Enlace al reglamento.","HIPERVÍNCULO DE REGLAMENTO / LINEAMIENTOS",""),
 ("hipotesis_amnistia_local","texto","","Hipótesis de amnistía local.","HIPÓTESIS DE AMNISTÍA LOCAL",""),
 ("sitio_web_atencion","texto","","Sitio web de informes y atención ciudadana.","SITIO WEB PARA INFORMES Y ATENCIÓN CIUDADANA",""),
 ("tiene_iniciativa_local","categórica","Si / No / vacío","Cuenta con iniciativa.","¿CUENTA CON INICIATIVA DE LEY DE AMNISTÍA LOCAL?",""),
 ("fecha_presentacion_iniciativa","fecha","YYYY-MM-DD","Fecha de presentación de la iniciativa, si consta.","derivada de SEGUIMIENTO","Vacío si el original no da el año."),
 ("url_iniciativa_local","url","","Enlace a la iniciativa.","HIPERVÍNCULO DE ACCESO A INICIATIVA",""),
 ("seguimiento_iniciativa","texto","","Seguimiento de la iniciativa.","SEGUIMIENTO DE INICIATIVA DE LEY DE AMNISTÍA LOCAL",""),
 ("url_escudo","url","","Escudo de la entidad.","ESCUDOS DE LAS ENTIDADES FEDERATIVAS",""),
 ("fecha_ultima_actualizacion","fecha","YYYY-MM-DD","Última actualización mencionada en el seguimiento.","derivada",""),
 ("fuente_verificacion","texto","","Fuente del registro.","nueva",""),
 ("estatus_informe_2026","categórica","con_ley / con_iniciativa / sin_proyecto / iniciativa_desechada","Clasificación de la entidad en la Tabla 5 del Informe Anual 2026 (corte 31/08/2026).","nueva (Informe 2026)","Permite comparar el avance frente al corte 2022 del Excel; las diferencias se anotan en observaciones."),
 ("observaciones","texto","","Notas e inconsistencias.","nueva",""),
]:
    a(T,v,tp,val,d,o,n)

with open(D/"diccionario_variables.csv","w",encoding="utf-8-sig",newline="") as f:
    w=csv.DictWriter(f,fieldnames=COLS); w.writeheader(); w.writerows(E)
print(f"  datos/diccionario_variables.csv: {len(E)} variables")
