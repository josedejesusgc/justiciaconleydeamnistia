/* 3.3 Explorador interactivo de Operatividad de la Ley de Amnistía.
   Datos tomados exclusivamente del manual pedagógico (3.1, bloques A–D y C.1–C.9)
   y de los diagramas de flujo y macroprocesos (3.2). */
(function () {
  "use strict";

  var raiz = document.getElementById("fed-operatividad-explorador");
  if (!raiz) return;

  /* ------------------------------------------------------------------ */
  /* Criterios verificados en el sitio                                   */
  /* ------------------------------------------------------------------ */
  var CRIT = {
    c330276: { id: "330276", tipo: "Tesis aislada · Segunda Sala · 5a. Época", clave: "Registro digital 330276", rubro: "AMNISTIA, NATURALEZA JURIDICA Y EFECTOS DE LA", uso: "Ilustra los efectos plenos de la Amnistía: si la persona está privada de la libertad, debe recobrar su inmediata libertad, y el órgano jurisdiccional debe ordenar que se apliquen todos sus efectos, entre ellos la eliminación de los antecedentes penales." },
    c313614: { id: "313614", tipo: "Tesis aislada · Primera Sala · 5a. Época", clave: "Registro digital 313614", rubro: "AMNISTIA", uso: "La Amnistía sólo produce efectos respecto de los hechos pasados; invocarla para hechos posteriores a la entrada en vigor de la Ley resulta notoriamente improcedente y desnaturalizaría la figura y sus efectos." },
    c2029343: { id: "2029343", tipo: "Jurisprudencia · Primera Sala · 11a. Época", clave: "1a./J. 135/2024 (11a.) · Registro digital 2029343", rubro: "SOLICITUD DE AMNISTÍA EN EL ÁMBITO FEDERAL. VÍAS PARA IMPUGNAR LA NEGATIVA POR PARTE DE LA COMISIÓN DE AMNISTÍA", uso: "Frente a una negativa de la Comisión de Amnistía, la persona puede elegir entre la vía ordinaria ante el juez de ejecución penal y el juicio de amparo, sin que se le exija agotar antes el principio de definitividad." },
    c2026770: { id: "2026770", tipo: "Jurisprudencia · Primera Sala · 11a. Época", clave: "1a./J. 90/2023 (11a.) · Registro digital 2026770", rubro: "NEGATIVA FICTA O TÁCITA DEL BENEFICIO DE AMNISTÍA. ANTE LA FALTA DE REGULACIÓN EN LA LEY DE AMNISTÍA SOBRE EL RECURSO EFECTIVO EN SU CONTRA, RESULTA PROCEDENTE EL JUICIO DE AMPARO INDIRECTO", uso: "Si transcurren cuatro meses sin que la Comisión notifique su determinación, la solicitud se entiende resuelta en sentido negativo y procede el amparo indirecto ante el Juzgado de Distrito de Amparo en Materia Penal." },
    c2026769: { id: "2026769", tipo: "Jurisprudencia · Primera Sala · 11a. Época", clave: "1a./J. 91/2023 (11a.) · Registro digital 2026769", rubro: "NEGATIVA FICTA O TÁCITA DEL BENEFICIO DE AMNISTÍA. EL ARTÍCULO 3 DE LA LEY DE AMNISTÍA VULNERA LOS DERECHOS DE SEGURIDAD JURÍDICA Y ACCESO A UN RECURSO EFECTIVO AL NO ESPECIFICAR EL MEDIO DE IMPUGNACIÓN APLICABLE", uso: "El artículo 3 de la Ley de Amnistía no identifica con claridad el recurso contra la negativa ficta, y esa falta de precisión no puede convertirse en un obstáculo para controvertir la negativa." },
    c2025793: { id: "2025793", tipo: "Tesis aislada · Tercer Tribunal Colegiado en Materia Penal del Segundo Circuito · 11a. Época", clave: "II.3o.P.42 P (11a.) · Registro digital 2025793", rubro: "AMNISTÍA. ES IMPROCEDENTE CONCEDERLA A LAS PERSONAS SENTENCIADAS POR DELITOS QUE ATENTEN CONTRA LA VIDA, LA LIBERTAD O LA INTEGRIDAD PERSONAL, NO OBSTANTE QUE MANIFIESTEN TENER LA CALIDAD DE INDÍGENAS Y QUE DURANTE EL JUICIO NO CONTARON CON LA ASISTENCIA DE UN ABOGADO ESPECIALIZADO EN CULTURA INDÍGENA NI DE UN INTÉRPRETE", uso: "Criterio orientador y comparativo: interpreta la Ley de Amnistía del Estado de México, pero refuerza que la calidad indígena y la falta de intérprete o de defensor especializado no tornan procedente el beneficio cuando el delito encuadra en las causales de exclusión del artículo 2 de la Ley federal." },
    ar637: { cita: false, id: "34038", tipo: "Precedente (Sentencia) · SCJN", clave: "Amparo en Revisión 637/2023 · Registro digital 34038", rubro: "AMPARO EN REVISIÓN 637/2023", uso: "Considera constitucional, conforme al artículo 27, fracción V, inciso G), de la Ley Nacional de Ejecución Penal, mantener los registros de antecedentes penales por delitos graves aun después de compurgada la pena; por ello importa que la Calificación ordene la Amnistía con todos sus efectos, incluida la cancelación de antecedentes." },
    ag212020: { id: "ag212020", tipo: "Normativa del PJF / CJF", clave: "Acuerdo General 21/2020 del Pleno del Consejo de la Judicatura Federal · arts. 37 y 38", rubro: "Órganos jurisdiccionales que tramitan y resuelven las solicitudes de Amnistía", uso: "El artículo 37 atribuye el trámite y la resolución prioritaria a los Juzgados Especializados en Materia de Ejecución con competencia en todo el país y domicilio en la Ciudad de México, los Juzgados de Procesos Penales Federales y las y los jueces de Distrito Especializados en el Sistema Penal Acusatorio en funciones de Ejecución; tratándose de personas sujetas a proceso o indiciadas, pero prófugas (artículo 3, fracción I), conocen los Juzgados de Distrito de Procesos Penales Federales o las y los jueces de control o de enjuiciamiento. El artículo 38 prevé la distribución entre los 41 Centros de Justicia Penal Federal cuando las cargas de trabajo lo ameriten.", enlace: "https://apps.cjf.gob.mx/normativa/Recursos/2020-21-0-AC_V05.PDF" },
    c172545: { cita: false, id: "172545", tipo: "Tesis aislada · Primera Sala", clave: "1a. XCVII/2007 · Registro digital 172545", rubro: "Derecho al mínimo vital (criterio de la Primera Sala de la SCJN)", uso: "Parámetro de dignidad: la pobreza no se reduce a una cifra de ingreso, sino a la falta de condiciones materiales para una vida digna." },
    c159820: { id: "159820", tipo: "Tesis aislada · Pleno", clave: "P. VII/2013 (9a.) · Registro digital 159820", rubro: "DERECHO AL MÍNIMO VITAL. SU CONTENIDO TRASCIENDE A TODOS LOS ÁMBITOS QUE PREVEAN MEDIDAS ESTATALES QUE PERMITAN RESPETAR LA DIGNIDAD HUMANA", uso: "El mínimo vital comprende también las condiciones para una existencia libre y digna, útil para valorar la pobreza o la extrema vulnerabilidad." },
    c166608: { id: "166608", tipo: "Jurisprudencia · Pleno", clave: "P./J. 85/2009 · Registro digital 166608", rubro: "POBREZA, MARGINACIÓN Y VULNERABILIDAD. CONFORME A LO ESTABLECIDO EN LA LEY GENERAL DE DESARROLLO SOCIAL NO CONSTITUYEN SINÓNIMOS", uso: "La extrema vulnerabilidad por exclusión y discriminación puede acreditarse aunque la persona no esté por debajo de una línea de pobreza." },
    c166607: { id: "166607", tipo: "Jurisprudencia · Pleno", clave: "P./J. 86/2009 · Registro digital 166607", rubro: "POBREZA Y VULNERABILIDAD. SUS DIFERENCIAS Y RELACIONES EN LA LEY GENERAL DE DESARROLLO SOCIAL", uso: "Permite ordenar los factores de vulnerabilidad que concurren en la persona (origen étnico, género, edad, discapacidad, condición social o de salud)." },
    c2011430: { id: "2011430", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 22/2016 (10a.) · Registro digital 2011430", rubro: "ACCESO A LA JUSTICIA EN CONDICIONES DE IGUALDAD. ELEMENTOS PARA JUZGAR CON PERSPECTIVA DE GÉNERO", uso: "Orienta la revisión de las constancias para detectar relaciones de poder, dependencia económica o presión que expliquen una participación inducida o secundaria." },
    c2008545: { id: "2008545", tipo: "Tesis aislada · Primera Sala", clave: "1a. LXXIX/2015 (10a.) · Registro digital 2008545", rubro: "IMPARTICIÓN DE JUSTICIA CON PERSPECTIVA DE GÉNERO. DEBE APLICARSE ESTE MÉTODO ANALÍTICO EN TODOS LOS CASOS QUE INVOLUCREN RELACIONES ASIMÉTRICAS, PREJUICIOS Y PATRONES ESTEREOTÍPICOS, INDEPENDIENTEMENTE DEL GÉNERO DE LAS PERSONAS INVOLUCRADAS", uso: "Permite analizar la asimetría de poder sin presumirla ni descartarla por el sexo de la persona solicitante." },
    c2009998: { id: "2009998", tipo: "Tesis aislada · Pleno", clave: "P. XX/2015 (10a.) · Registro digital 2009998", rubro: "IMPARTICIÓN DE JUSTICIA CON PERSPECTIVA DE GÉNERO. OBLIGACIONES QUE DEBE CUMPLIR EL ESTADO MEXICANO EN LA MATERIA", uso: "Ayuda a valorar de manera conjunta la pobreza, la pertenencia a un pueblo indígena y la condición de mujer." },
    c2015678: { id: "2015678", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 126/2017 (10a.) · Registro digital 2015678", rubro: "DERECHO HUMANO A LA IGUALDAD JURÍDICA. DIFERENCIAS ENTRE SUS MODALIDADES CONCEPTUALES", uso: "Explica por qué la Ley atiende a la situación real de la persona, y no sólo a la igualdad formal ante la norma penal." },
    c2024635: { id: "2024635", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 37/2022 (11a.) · Registro digital 2024635", rubro: "VIOLENCIA FAMILIAR. LAS PERSONAS JUZGADORAS DEBEN RECABAR Y ORDENAR LAS PRUEBAS NECESARIAS PARA ESCLARECER LOS HECHOS, CUANDO LA VIOLENCIA INVOLUCRE LOS DERECHOS DE LOS INTEGRANTES DE UN GRUPO VULNERABLE O EXISTA DESIGUALDAD POR RAZÓN DE GÉNERO", uso: "Si las constancias sugieren violencia familiar, conviene allegarse de estudios socioeconómicos, dictámenes psicológicos o informes de trabajo social." },
    c2024732: { id: "2024732", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 57/2022 (11a.) · Registro digital 2024732", rubro: "AUTOADSCRIPCIÓN INDÍGENA. NO ES NECESARIO DEMOSTRARLA A TRAVÉS DE DOCUMENTOS OFICIALES O QUE EXISTA UN REGISTRO O RECONOCIMIENTO PREVIO DE LAS AUTORIDADES PARA SU IDENTIFICACIÓN", uso: "La calidad indígena se reconoce a partir de la autoadscripción, sin exigir documentos oficiales." },
    c2005027: { cita: false, id: "2005027", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 58/2013 (10a.) · Registro digital 2005027", rubro: "Autoadscripción indígena y momento procesal", uso: "Consideró que la autoadscripción debía realizarse durante la averiguación previa o la preinstrucción; la Primera Sala aclaró después que una autoadscripción posterior no implica la pérdida de los derechos." },
    c2010506: { id: "2010506", tipo: "Tesis aislada · Primera Sala", clave: "1a. CCCLXVII/2015 (10a.) · Registro digital 2010506", rubro: "PERSONAS INDÍGENAS. LAS PRERROGATIVAS PREVISTAS EN EL ARTÍCULO 2o. CONSTITUCIONAL TIENEN VIGENCIA DURANTE TODO EL PROCESO PENAL, SIN QUE OBSTE EL MOMENTO EN EL QUE SE REALICE LA AUTOADSCRIPCIÓN", uso: "Las prerrogativas de las personas indígenas rigen durante todo el proceso, cualquiera que sea el momento de la autoadscripción." },
    c2005030: { id: "2005030", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 60/2013 (10a.) · Registro digital 2005030", rubro: "PERSONAS INDÍGENAS. INTERPRETACIÓN DEL DERECHO FUNDAMENTAL DE SER ASISTIDOS POR INTÉRPRETES Y DEFENSORES QUE TENGAN CONOCIMIENTO DE SU LENGUA Y CULTURA", uso: "Precisa el alcance del derecho a intérprete y defensor con conocimiento de la lengua y la cultura." },
    c2005031: { id: "2005031", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 61/2013 (10a.) · Registro digital 2005031", rubro: "PERSONAS INDÍGENAS. MODALIDADES PARA EJERCER EL DERECHO FUNDAMENTAL DE DEFENSA ADECUADA CONSAGRADO EN EL ARTÍCULO 2o., APARTADO A, FRACCIÓN VIII, DE LA CONSTITUCIÓN POLÍTICA DE LOS ESTADOS UNIDOS MEXICANOS", uso: "Describe las modalidades de la defensa adecuada de las personas indígenas." },
    c2005028: { id: "2005028", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 114/2013 (10a.) · Registro digital 2005028", rubro: "PERSONAS INDÍGENAS BILINGÜES O MULTILINGÜES. ÁMBITO SUBJETIVO DE APLICACIÓN DEL ARTÍCULO 2o., APARTADO A, FRACCIÓN VIII, DE LA CONSTITUCIÓN POLÍTICA DE LOS ESTADOS UNIDOS MEXICANOS", uso: "El derecho no desaparece por el solo hecho de que la persona hable también español." },
    c2005029: { id: "2005029", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 115/2013 (10a.) · Registro digital 2005029", rubro: "PERSONAS INDÍGENAS. GRADO DE RELEVANCIA DEL CONOCIMIENTO DEL ESPAÑOL PARA LA APLICACIÓN DE LAS PREVISIONES DEL ARTÍCULO 2o. DE LA CONSTITUCIÓN POLÍTICA DE LOS ESTADOS UNIDOS MEXICANOS", uso: "El conocimiento del español no basta para negar la asistencia lingüística y cultural." },
    c2005032: { id: "2005032", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 59/2013 (10a.) · Registro digital 2005032", rubro: "PERSONAS INDÍGENAS. SU PROTECCIÓN ESPECIAL A CARGO DEL ESTADO SURGE A PARTIR DE LA AUTOADSCRIPCIÓN DEL SUJETO A UNA COMUNIDAD INDÍGENA O DE LA EVALUACIÓN OFICIOSA DE LA AUTORIDAD MINISTERIAL O JUDICIAL ANTE LA SOSPECHA FUNDADA DE QUE EL INCULPADO PERTENECE A AQUÉLLA", uso: "La protección surge desde la autoadscripción o desde la sospecha fundada que obliga a la autoridad a verificarla de oficio." },
    c2024801: { id: "2024801", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 79/2022 (11a.) · Registro digital 2024801", rubro: "MIGRACIÓN O MOVILIDAD INTERNACIONAL. ES UN FACTOR PROPIO DE VULNERABILIDAD POR EL CUAL SE PUEDE PADECER DISCRIMINACIÓN SISTÉMICA Y DESIGUALDAD, QUE REQUIERE DE LA ADOPCIÓN DE MEDIDAS TRANSFORMATIVAS PARA SER REMEDIADA", uso: "La condición migratoria puede sumarse a la pobreza y valorarse dentro de la extrema vulnerabilidad por exclusión y discriminación." },
    c2015593: { id: "2015593", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 94/2017 (10a.) · Registro digital 2015593", rubro: "DERECHO FUNDAMENTAL A LA NOTIFICACIÓN, CONTACTO Y ASISTENCIA CONSULAR. FINALIDAD DEL ARTÍCULO 36, PÁRRAFO PRIMERO, DE LA CONVENCIÓN DE VIENA SOBRE RELACIONES CONSULARES EN EL DERECHO INTERNACIONAL", uso: "Si la persona es extranjera, conviene revisar si se le informó de su derecho a comunicarse con el consulado y si contó con intérprete." },
    c2007979: { id: "2007979", tipo: "Tesis aislada · Primera Sala", clave: "1a. CDII/2014 (10a.) · Registro digital 2007979", rubro: "CONTACTO Y ASISTENCIA CONSULAR. SE CUMPLE CON ESTA OBLIGACIÓN SI EL ESTADO RECEPTOR NOTIFICA A OTRO SOBRE LA DETENCIÓN DE UNO DE SUS NACIONALES, NO OBSTANTE QUE EL ESTADO NOTIFICADO DECIDA NO ASISTIR A LA PERSONA DETENIDA", uso: "Lo relevante es que la autoridad haya informado a la persona y notificado al consulado." },
    c2030786: { id: "2030786", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 147/2025 (11a.) · Registro digital 2030786", rubro: "ASISTENCIA INSTITUCIONAL DE LA COMISIÓN MEXICANA DE AYUDA A REFUGIADOS (COMAR). NO ES UNA GARANTÍA DEL DERECHO A LA ASISTENCIA CONSULAR EN MATERIA PENAL", uso: "Distingue el acompañamiento humanitario de la garantía procesal de asistencia consular." },
    c2005042: { id: "2005042", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 80/2013 (10a.) · Registro digital 2005042", rubro: "INDIVIDUALIZACIÓN DE LA PENA. LOS ANTECEDENTES PENALES DEL SENTENCIADO QUE LLEVEN A CONSIDERARLO COMO REINCIDENTE, DEBEN TOMARSE EN CUENTA PARA FIJAR LA PUNIBILIDAD", uso: "Un informe con antecedentes penales no basta para tener por acreditada la reincidencia: debe revisarse si hubo condena previa por sentencia ejecutoria y si se cumplen las condiciones del artículo 20 del Código Penal Federal." },
    c2005918: { id: "2005918", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 21/2014 (10a.) · Registro digital 2005918", rubro: "DERECHO PENAL DE ACTO. RAZONES POR LAS CUALES LA CONSTITUCIÓN POLÍTICA DE LOS ESTADOS UNIDOS MEXICANOS SE DECANTA POR DICHO PARADIGMA", uso: "La persona no debe valorarse por la etiqueta de “reincidente” en abstracto, sino por los hechos concretos y los requisitos objetivos de la Ley." },
    c2003736: { id: "2003736", tipo: "Tesis aislada · Primera Sala", clave: "1a. CXLIII/2013 (10a.) · Registro digital 2003736", rubro: "REINCIDENCIA. EL ARTÍCULO 33 DEL CÓDIGO PENAL PARA EL ESTADO DE VERACRUZ QUE ESTABLECE CUÁNDO SE ACTUALIZA, NO VIOLA EL DERECHO FUNDAMENTAL NON BIS IN IDEM", uso: "La reincidencia parte siempre de una condena previa por sentencia ejecutoria." },
    interCADH: { id: "cadh", tipo: "Sistema interamericano", clave: "Convención Americana sobre Derechos Humanos", rubro: "Artículos 1.1, 8.2.a y 24", uso: "El artículo 8.2.a se relaciona con la fracción IV; los artículos 1.1 y 24, con los supuestos de pobreza, exclusión y discriminación." },
    interBelem: { id: "belem", tipo: "Sistema interamericano", clave: "Convención de Belém do Pará", rubro: "Convención Interamericana para Prevenir, Sancionar y Erradicar la Violencia contra la Mujer", uso: "Orienta el análisis de las fracciones I y II y del inciso a) de la fracción III cuando la conducta se relaciona con violencia familiar, presión de la pareja o estereotipos de género." },
    interOIT: { id: "oit169", tipo: "Sistema interamericano", clave: "Convenio 169 de la OIT", rubro: "Convenio 169 de la OIT sobre pueblos indígenas y tribales", uso: "Sustenta que la pertenencia indígena se reconozca a partir de la autoadscripción, sin exigir pruebas documentales rígidas." },
    interRosendo: { cita: false, id: "rosendo", tipo: "Corte IDH", clave: "Caso Rosendo Cantú y otra vs. México", rubro: "Falta de intérprete y acceso a la justicia", uso: "Muestra que la falta de intérprete en los momentos iniciales del procedimiento puede impedir el acceso efectivo a la justicia, útil para la fracción IV." },
    interFernandez: { cita: false, id: "fernandez", tipo: "Corte IDH", clave: "Caso Fernández Ortega y otros vs. México", rubro: "Vulnerabilidad concurrente", uso: "Ilustra cómo la pertenencia indígena, la pobreza y el género pueden concurrir como factores de vulnerabilidad." },
    interOC16: { id: "oc16", tipo: "Corte IDH", clave: "OC-16/99", rubro: "El derecho a la información sobre la asistencia consular en el marco de las garantías del debido proceso legal", uso: "Sirve para revisar, en casos de personas extranjeras, si se respetaron las garantías de defensa." },
    interOC18: { id: "oc18", tipo: "Corte IDH", clave: "OC-18/03", rubro: "Condición jurídica y derechos de los migrantes indocumentados", uso: "La condición migratoria no justifica un trato desigual; la vulnerabilidad de la persona migrante puede valorarse dentro de los supuestos de pobreza o exclusión." },
    interBrasilia: { id: "brasilia", tipo: "Sistema interamericano", clave: "Reglas de Brasilia", rubro: "Reglas de Brasilia sobre Acceso a la Justicia de las Personas en Condición de Vulnerabilidad", uso: "Refuerzan la necesidad de identificar las condiciones de vulnerabilidad que la Ley reconoce en sus supuestos." }
  };

  /* Tabla vigente del artículo 479 LGS (dosis en mg) */
  var NARCOTICOS = [
    { id: "opio", nombre: "Opio", dosis: 2, u: "g", dosisTxt: "2 g", dobleTxt: "4 g", fedTxt: "≥ 2 kg (2,000 g)" },
    { id: "heroina", nombre: "Diacetilmorfina o heroína", dosis: 50, u: "mg", dosisTxt: "50 mg", dobleTxt: "100 mg", fedTxt: "≥ 50 g (50,000 mg)" },
    { id: "cannabis", nombre: "Cannabis sativa, índica o mariguana", dosis: 5, u: "g", dosisTxt: "5 g", dobleTxt: "10 g", fedTxt: "≥ 5 kg (5,000 g)" },
    { id: "cocaina", nombre: "Cocaína", dosis: 500, u: "mg", dosisTxt: "500 mg", dobleTxt: "1 g (1,000 mg)", fedTxt: "≥ 500 g (500,000 mg)" },
    { id: "lsd", nombre: "Lisergida (LSD)", dosis: 0.015, u: "mg", dosisTxt: "0.015 mg (15 µg)", dobleTxt: "0.030 mg (30 µg)", fedTxt: "≥ 15 mg (15,000 µg)" },
    { id: "mda", nombre: "MDA, metilendioxianfetamina (polvo, granulado o cristal: 40 mg; tabletas o cápsulas: una unidad con peso no mayor a 200 mg)", dosis: 40, u: "mg", dosisTxt: "40 mg en polvo, granulado o cristal", dobleTxt: "80 mg", fedTxt: "≥ 40 g (40,000 mg)", tabletas: true },
    { id: "mdma", nombre: "MDMA, dl-34-metilendioxi-n-dimetilfeniletilamina (polvo, granulado o cristal: 40 mg; tabletas o cápsulas: una unidad con peso no mayor a 200 mg)", dosis: 40, u: "mg", dosisTxt: "40 mg en polvo, granulado o cristal", dobleTxt: "80 mg", fedTxt: "≥ 40 g (40,000 mg)", tabletas: true },
    { id: "meta", nombre: "Metanfetamina (polvo, granulado o cristal: 40 mg; tabletas o cápsulas: una unidad con peso no mayor a 200 mg)", dosis: 40, u: "mg", dosisTxt: "40 mg en polvo, granulado o cristal", dobleTxt: "80 mg", fedTxt: "≥ 40 g (40,000 mg)", tabletas: true },
    /* Narcóticos y sustancias controladas de la LGS no contemplados en la tabla del art. 479: competencia federal por el art. 474, fracción III, LGS */
    { id: "fentanilo", nombre: "Fentanilo y análogos de fentanilo (estupefacientes, artículo 234)", otro: true },
    { id: "morfina", nombre: "Morfina (estupefaciente, artículo 234)", otro: true },
    { id: "codeina", nombre: "Codeína (estupefaciente, artículo 234)", otro: true },
    { id: "hidrocodona", nombre: "Hidrocodona (estupefaciente, artículo 234)", otro: true },
    { id: "oxicodona", nombre: "Oxicodona (estupefaciente, artículo 234)", otro: true },
    { id: "metadona", nombre: "Metadona (estupefaciente, artículo 234)", otro: true },
    { id: "amapola", nombre: "Amapola o adormidera (Papaver somniferum) y paja de adormidera (estupefacientes, artículo 234)", otro: true },
    { id: "benzodiacepinas", nombre: "Clonazepam, diazepam o alprazolam (benzodiacepinas; psicotrópicos, artículo 245)", otro: true },
    { id: "anfetamina", nombre: "Anfetamina (psicotrópico, artículo 245)", otro: true },
    { id: "ketamina", nombre: "Ketamina (psicotrópico, artículo 245)", otro: true },
    { id: "psilocibina", nombre: "Psilocibina u hongos alucinógenos (psicotrópicos, artículo 245)", otro: true },
    { id: "peyote", nombre: "Peyote (mescalina; psicotrópico, artículo 245)", otro: true },
    { id: "otro", nombre: "Otro narcótico o psicotrópico de la Ley General de Salud no contemplado en la tabla del artículo 479", otro: true }
  ];
  var UNIDADES = { ug: 0.001, mg: 1, g: 1000, kg: 1000000, t: 1000000000 };
  var ORDEN_UNIDADES = ["ug", "mg", "g", "kg", "t"];
  var NOMBRE_UNIDAD = { ug: "µg", mg: "mg", g: "g", kg: "kg", t: "t" };
  function nombreUnidad(u, v) { return u === "t" ? (Math.abs(v - 1) < 1e-9 ? "tonelada" : "toneladas") : NOMBRE_UNIDAD[u]; }
  function numTxt(v, dec) { return v.toLocaleString("es-MX", { maximumFractionDigits: dec == null ? 6 : dec }); }
  /* Normaliza a la unidad superior mientras el valor sea igual o mayor a 1,000 (µg → mg → g → kg → t) */
  function normalizarCantidad(v, u) {
    var i = ORDEN_UNIDADES.indexOf(u);
    if (i < 0 || !(v >= 0)) return { v: v, u: u };
    while (v >= 1000 && i < ORDEN_UNIDADES.length - 1) { v = Math.round((v / 1000) * 1e9) / 1e9; i++; }
    return { v: v, u: ORDEN_UNIDADES[i] };
  }
  /* Expresa la cantidad en la unidad mayor que corresponda cuando es igual o mayor a 1,000 y conserva entre paréntesis la captura original */
  function formatCantidadAuto(valor, unidad) {
    var v = typeof valor === "number" ? valor : parseFloat(String(valor).replace(",", "."));
    if (!(v >= 0) || !UNIDADES[unidad]) return "";
    var n = normalizarCantidad(v, unidad);
    var t = numTxt(n.v) + " " + nombreUnidad(n.u, n.v);
    if (n.u !== unidad) t += " (" + numTxt(v) + " " + nombreUnidad(unidad, v) + ")";
    return t;
  }
  function cantidadCapturadaTxt() {
    if (E.cantidad === "" || E.cantidad == null) return "";
    return formatCantidadAuto(E.cantidad, E.unidad);
  }

  var SUPUESTOS = [
    { id: "I", corto: "Fracción I", deshab: true, nombre: "Fracción I · Aborto", desc: "Delito de aborto, en cualquiera de sus modalidades, previsto en el Código Penal Federal, imputado a la madre del producto del embarazo interrumpido; al personal de servicios de la salud que auxilió en la interrupción, sin violencia y con el consentimiento de la madre; o a los familiares de la madre que auxiliaron. No se documentan casos en materia federal por estos delitos." },
    { id: "II", corto: "Fracción II", deshab: true, nombre: "Fracción II · Homicidio por razón de parentesco", desc: "Procede cuando el sujeto pasivo sea el producto de la concepción en cualquier momento de la preñez, en los mismos supuestos de la fracción I. No se documentan casos en materia federal por estos delitos." },
    { id: "III", corto: "Fracción III", nombre: "Fracción III · Delitos contra la salud", desc: "Por los delitos contra la salud a que se refieren los artículos 194, fracciones I y II, 195, 195 Bis y 198 del Código Penal Federal, siempre que sean de competencia federal, en términos del artículo 474 de la Ley General de Salud, cuando: a) Quien los haya cometido se encuentre en situación de pobreza, o de extrema vulnerabilidad por su condición de exclusión y discriminación, por tener una discapacidad permanente, o cuando el delito se haya cometido por indicación de su cónyuge, concubinario o concubina, pareja sentimental, pariente consanguíneo o por afinidad sin limitación de grado, o por temor fundado, así como quien haya sido obligado por grupos de la delincuencia organizada a cometer el delito; b) Quien pertenezca a un pueblo o comunidad indígena o afromexicana, en términos del artículo 2 de la Constitución Política de los Estados Unidos Mexicanos, y se encuentre en alguna de las hipótesis mencionadas en el inciso anterior; c) Las personas consumidoras que hayan poseído narcóticos en cantidades superiores hasta en dos tantos a la dosis máxima de consumo personal e inmediato, a que se refiere el artículo 479 de la Ley General de Salud, siempre que no haya sido con fines de distribución o venta." },
    { id: "IV", corto: "Fracción IV", nombre: "Fracción IV · Personas indígenas", desc: "Por cualquier delito, a personas pertenecientes a los pueblos y comunidades indígenas que durante su proceso no hayan accedido plenamente a la jurisdicción del Estado, por no haber sido garantizado el derecho a contar con intérpretes o defensores que tuvieran conocimiento de su lengua y cultura." },
    { id: "V", corto: "Fracción V", nombre: "Fracción V · Robo simple sin violencia", desc: "Por el delito de robo simple y sin violencia, siempre que no amerite pena privativa de la libertad de más de cuatro años." },
    { id: "VI", corto: "Fracción VI", deshab: true, nombre: "Fracción VI · Sedición", desc: "Por el delito de sedición, o porque hayan invitado, instigado o incitado a la comisión de este delito formando parte de grupos impulsados por razones políticas con el propósito de alterar la vida institucional, siempre que no se trate de terrorismo, y que en los hechos no se haya producido la privación de la vida, lesiones graves a otra persona o se hayan empleado o utilizado armas de fuego. No se documentan casos en materia federal por estos delitos." },
    { id: "AD", corto: "Art. 9", nombre: "Art. 9 · Amnistía Directa (Reforma 2024)", desc: "Facultad exclusiva del titular del Poder Ejecutivo Federal, adicionada por la reforma publicada el 14 de junio de 2024, para otorgar de manera directa la Amnistía por cualquier delito a personas que aporten elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano." }
  ];

  var FASES = [
    { id: "f1", nombre: "Filtros de entrada y notoria improcedencia" },
    { id: "f2", nombre: "Análisis de fondo y vulnerabilidad" },
    { id: "f3", nombre: "Integración del expediente" },
    { id: "f4", nombre: "Competencia judicial y Calificación" },
    { id: "f5", nombre: "Impugnación y efectos plenos" },
    { id: "f6", nombre: "Reinserción social" }
  ];

  var EXPEDIENTE = [
    "Persona solicitante: puede aportar documentos, constancias o aclaraciones que complementen su solicitud.",
    "Poder Judicial de la Federación y juzgados que conozcan de la causa penal o del expediente de ejecución penal: constancias procesales y de ejecución.",
    "Órgano Administrativo Desconcentrado Prevención y Reinserción Social (OADPRS): antecedentes penales y estatus jurídico, útiles para revisar el requisito de no reincidencia.",
    "Centros de Reinserción Social (estatales) y Centros Federales de Readaptación Social: ficha jurídica y estudios socioeconómicos.",
    "Instituto Federal de Defensoría Pública (IFDP): ficha jurídica y estudios socioeconómicos practicados por trabajo social.",
    "Órganos de las entidades federativas, cuando puedan remitir información complementaria."
  ];
  var EXPEDIENTE_AD = [
    "La solicitud puede presentarla la persona interesada, un familiar, su representante legal o un organismo público de derechos humanos.",
    "La Secretaría Técnica integra un expediente por cada solicitud y puede solicitar información, en vía de colaboración, a las autoridades competentes, así como información adicional a la persona interesada o peticionaria; pueden crearse grupos de trabajo.",
    "Prevención por única vez: la persona debe contestar en 5 días hábiles; si no contesta o no cumple lo prevenido, se desecha la solicitud."
  ];
  var REINSERCION = [
    "Identificación de personas beneficiarias de Amnistía (Comisión de Amnistía / SEGOB - UASJ).",
    "Notificación e invitación a participar en programas de reinserción (SEGOB - UASJ).",
    "Evaluación diagnóstica de necesidades en trabajo, educación, salud, deporte y documentación (UASJ / Sistemas Estatales de Reinserción).",
    "Vinculación con instituciones: Trabajo, Capacitación para el Trabajo, Educación, Salud y Deporte, con dependencias federales y estatales (SEGOB (UASJ) + STPS, SNDIF, SEP, IMSS, SS, INEA, INJUVE, INMUJERES, entre otras).",
    "Restitución de derechos civiles y políticos y trámite de documentos de identidad, como CURP, INE y acta de nacimiento (UASJ / INE).",
    "Seguimiento y acompañamiento postpenal (UASJ / Sistemas Estatales de Reinserción).",
    "Evaluación de resultados e impacto social (SEGOB)."
  ];
  var CALIFICACION = [
    "Presentación por escrito de la solicitud de extinción de la pena (Secretaría Técnica de la Comisión de Amnistía; art. 122 LNEP).",
    "Registro de la causa y turno al Juez de Ejecución (Administración del Juzgado de Ejecución; art. 123, párrafo 1, LNEP).",
    "Auto inicial: admite, previene (la parte promovente subsana en 72 h) o desecha (art. 123, fracciones I a III, LNEP).",
    "Auto admisorio y sustanciación: traslado a las partes, contestación y ofrecimiento de pruebas e informe a la autoridad penitenciaria (arts. 123, párrafo 6, y 124 LNEP).",
    "Fijación de fecha para la audiencia, mínimo 3 y máximo 10 días después de la notificación (art. 124, párrafo 4, LNEP).",
    "Celebración de la audiencia bajo principios orales y adversariales (arts. 125 y 126 LNEP).",
    "Resolución en la misma audiencia, redacción por escrito y notificación (arts. 126, fracción VIII, y 127 LNEP).",
    "Ejecución por la autoridad penitenciaria (art. 129, párrafo 1, LNEP)."
  ];

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lista(arr, cls) { return '<ul class="' + (cls || "ox-lista") + '">' + arr.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
  function critHTML(keys) {
    if (!keys.length) return "";
    return '<div class="ox-crits">' + keys.map(function (k) {
      var c = CRIT[k];
      return '<details class="ox-crit ox-crit-d"><summary class="ox-crit-sum"><span class="ox-crit-meta"><span>' + esc(c.tipo) + '</span><span class="ox-reg">' + esc(c.clave) + '</span></span><span class="ox-crit-rubro">' + (c.cita === false ? esc(c.rubro) : '“' + esc(c.rubro) + '”') + '</span></summary><div class="ox-crit-body"><p>' + esc(c.uso) + "</p>" + (c.enlace ? '<p class="ox-crit-link"><a href="' + c.enlace + '" target="_blank" rel="noopener">Consultar el Acuerdo General 21/2020 (PDF oficial del CJF)</a></p>' : "") + "</div></details>";
    }).join("") + "</div>";
  }
  function critTexto(keys) {
    return keys.map(function (k) { var c = CRIT[k]; return "- " + c.clave + " · " + c.tipo + ": " + (c.cita === false ? c.rubro : "“" + c.rubro + "”") + ". " + c.uso; }).join("\n");
  }
  function fmtMg(mg) {
    if (mg >= 1000000000) { var tt = mg / 1000000000; return numTxt(tt) + (Math.abs(tt - 1) < 1e-9 ? " tonelada" : " toneladas"); }
    if (mg >= 1000000) return (mg / 1000000).toLocaleString("es-MX", { maximumFractionDigits: 4 }) + " kg";
    if (mg >= 1000) return (mg / 1000).toLocaleString("es-MX", { maximumFractionDigits: 4 }) + " g";
    if (mg < 1) return mg.toLocaleString("es-MX", { maximumFractionDigits: 5 }) + " mg (" + (mg * 1000).toLocaleString("es-MX", { maximumFractionDigits: 3 }) + " µg)";
    return mg.toLocaleString("es-MX", { maximumFractionDigits: 4 }) + " mg";
  }

  /* ------------------------------------------------------------------ */
  /* Estado del recorrido                                                */
  /* ------------------------------------------------------------------ */
  var PASOS = [
    "Competencia y situación territorial/jurídica",
    "Temporalidad de los hechos",
    "Reincidencia y causales de exclusión",
    "Supuesto aplicable",
    "Situación procesal y salida integral"
  ];
  function estadoInicial() {
    return {
      paso: 0, via: null, corte: null, terminado: false,
      competencia: null, temporalidad: null,
      reinc: null, excl: [],
      supuesto: null,
      narc: "cannabis", forma: "polvo", cantidad: "", unidad: "g", mpf: false, ind: [], discTipos: [],
      situacion: null,
      lgdsIngreso: "", carencias: [], territorial: [], hipIII: [], prueba: {}, estudios: [],
      ivDelito: null, ivAuto: null, ivMotivos: [], ivAfectacion: null,
      vViolencia: null, vPena: null, viNeg: [], viNinguno: false,
      cotejo: [],
      civil: "", depMen: 0, depMay: 0, sustento: false, depAuto: false,
      ambito: "", laboral: "", respaldoIng: [],
      sub: {}, escolaridad: "",
      riesgo: [], informes: [], autoConst: [],
      edad: "", anioNac: "", anioManual: false, noAsiste: false,
      mayorAuto: false, mayorManualOff: false, eduAuto: false, eduManualOff: false,
      depsMen: [], depsMay: [],
      adReq: [], adRel: [],
      adComp: null, adAccion: null, adFecha: null, adReinc: null, adAtrib: [], adRep: null,
      nuevoEstudio: false, nuevoEstudioA: [],
      contrasteOn: false, ns: nsInicial(), contrasteSnap: null,
      infRes: {}, pluralidad: "", compurgada: false,
      medios: [], titularidad: "",
      iModalidad: "", iConst: false, iiModalidad: "", iiConst: false, viPolitico: "",
      volverFicha: false, autoDismissed: {},
      metInf: "", metNuevo: "", metAdVerif: ""
    };
  }
  var E = estadoInicial();
  var vista = "flujo";

  /* ------------------------------------------------------------------ */
  /* Estructura                                                          */
  /* ------------------------------------------------------------------ */
  var cuerpo = raiz.querySelector(".det-sub-body");
  cuerpo.innerHTML =
    '<p class="ox-intro">Este explorador permite consultar la operatividad de la Ley de Amnistía de forma interactiva. Se organiza en dos apartados independientes: el <strong>recorrido guiado</strong> (3.3.1), que desagrega paso a paso los filtros y el desenlace de un caso hipotético, y la <strong>matriz de operatividad</strong> (3.3.2), que cruza cada supuesto normativo por fase.</p>' +
    '<aside class="ox-aviso" role="note"><span class="ox-aviso-ico" aria-hidden="true">i</span><p><strong>Carácter pedagógico y orientador.</strong> Los resultados de este explorador tienen fines didácticos y de orientación: no sustituyen un dictamen oficial, ni prejuzgan sobre un caso concreto.</p></aside>' +
    '<details class="ped-sub det-sub ox-sub-vista" id="ox-sub-flujo">' +
      '<summary><span class="det-sub-t">3.3.1 Recorrido guiado <small>(caso hipotético)</small></span></summary>' +
      '<div class="det-sub-body"><div class="ox-panel" id="ox-panel-flujo"></div></div>' +
    '</details>' +
    '<details class="ped-sub det-sub ox-sub-vista" id="ox-sub-matriz">' +
      '<summary><span class="det-sub-t">3.3.2 Matriz de operatividad <small>(supuesto × fase)</small></span></summary>' +
      '<div class="det-sub-body"><div class="ox-panel" id="ox-panel-matriz"></div></div>' +
    '</details>';

  var panelFlujo = cuerpo.querySelector("#ox-panel-flujo");
  var panelMatriz = cuerpo.querySelector("#ox-panel-matriz");

  /* ------------------------------------------------------------------ */
  /* Vista 1 · Recorrido guiado                                          */
  /* ------------------------------------------------------------------ */
  /* Cajones / opciones que implican causal de exclusión o notoria improcedencia (se colorean en rojo unificado) */
  var OPC_EXCLUSION = {
    "ox-comp": ["comun", "extranjero"],
    "ox-temp": ["despues"],
    "ox-reinc": ["si"],
    "ox-i-mod": ["otra"],
    "ox-ii-mod": ["otra"],
    "ox-v-viol": ["si", "agravado"],
    "ox-v-pena": ["excede"],
    "ox-vi-pol": ["no"],
    "ox-inf-res-sspc": ["reporta"],
    "ox-inf-res-shcp": ["reporta"],
    "ox-ad-comp": ["comun"],
    "ox-ad-accion": ["no"],
    "ox-ad-fecha": ["vigor"],
    "ox-ad-reinc": ["si"]
  };
  function esExclusion(nombre, valor) {
    var l = OPC_EXCLUSION[nombre];
    return !!l && l.indexOf(valor) >= 0;
  }
  function opcion(nombre, valor, titulo, desc, marcado, tipo, deshab) {
    return '<label class="ox-op' + (marcado ? " ox-op-on" : "") + (deshab ? " ox-op-dis" : "") + (esExclusion(nombre, valor) ? " ox-es-exclusion" : "") + '"' + (deshab ? ' aria-disabled="true"' : "") + '><input type="' + (tipo || "radio") + '" name="' + nombre + '" value="' + valor + '"' + (marcado ? " checked" : "") + (deshab ? " disabled" : "") + '><span class="ox-op-txt"><strong>' + titulo + "</strong>" + (desc ? "<small>" + desc + "</small>" : "") + "</span></label>";
  }

  var PASOS_AD = [
    "Filtros de entrada y notoria improcedencia",
    "Análisis de fondo, relevancia e información aportada",
    "Situación procesal actual y Ficha integral"
  ];
  function progresoHTML() {
    var via = E.via;
    var lista_ = via === "directa" ? PASOS_AD : PASOS;
    var total = lista_.length;
    function idxDe(paso) { return via === "directa" ? (paso === 6 ? 1 : paso === 4 ? 2 : paso === 5 ? 3 : 0) : paso; }
    var actualIdx = E.terminado || E.corte ? total + 1 : E.paso === 0 ? 0 : idxDe(E.paso);
    var items = '<li class="ox-prog-item' + (E.paso === 0 && !E.terminado ? " ox-prog-act" : " ox-prog-ok") + '"' + (E.paso === 0 ? ' aria-current="step"' : "") + '><span>0</span><em>Tipo de procedimiento</em></li>';
    items += lista_.map(function (p, i) {
      var n = i + 1, cls = "ox-prog-item";
      var corteIdx = E.corte ? idxDe(E.corte.paso) : null;
      if (E.corte && corteIdx === n) cls += " ox-prog-corte";
      else if (n < actualIdx || E.terminado) cls += " ox-prog-ok";
      else if (n === actualIdx) cls += " ox-prog-act";
      if (E.corte && n > corteIdx) cls += " ox-prog-omit";
      if (!via) cls += " ox-prog-omit";
      return '<li class="' + cls + '"' + (n === actualIdx && !E.corte && !E.terminado && E.paso !== 0 ? ' aria-current="step"' : "") + '><span>' + n + "</span><em>" + esc(p) + "</em></li>";
    }).join("");
    var pct = E.terminado ? 100 : E.corte ? Math.round((idxDe(E.corte.paso) / total) * 100) : Math.round((Math.max(0, actualIdx - 1) / total) * 100);
    var viaTxt = via === "directa" ? "Amnistía Directa (Reforma 2024, artículo 9) · " : via === "ordinaria" ? "Amnistía (2020) · " : "";
    var etiqueta = E.paso === 0 ? "Paso previo · Tipo de procedimiento" : E.terminado ? viaTxt + "Recorrido completo · ficha integral" : E.corte ? viaTxt + "Recorrido detenido en el paso " + idxDe(E.corte.paso) + " · notoria improcedencia" : viaTxt + "Paso " + actualIdx + " de " + total + " · " + lista_[actualIdx - 1];
    return '<div class="ox-prog"><p class="ox-prog-lbl">' + esc(etiqueta) + '</p><div class="ox-prog-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Avance del recorrido"><span style="width:' + pct + '%"></span></div><ol class="ox-prog-lista ox-prog-n' + (total + 1) + '">' + items + "</ol></div>";
  }

  function pasoVia() {
    return '<h4 class="ox-paso-t">Paso previo · Tipo de procedimiento</h4>' +
      '<p>Antes de iniciar el análisis del caso hipotético, identifica la vía por la que se tramita la solicitud. La Ley de Amnistía prevé dos procedimientos distintos, con autoridades, requisitos y rutas de determinación propias, por lo que conviene separarlos desde el inicio.</p>' +
      '<div class="ox-ops ox-via-ops" role="radiogroup" aria-label="Tipo de procedimiento">' +
      opcion("ox-via", "ordinaria", "Amnistía (2020)", "Analiza los seis supuestos de delitos federales del artículo 1 de la Ley de Amnistía: (...) delitos contra la salud en situación de pobreza, extrema vulnerabilidad o discapacidad (Fracción III), delitos cometidos por personas indígenas sin acceso pleno a la jurisdicción (Fracción IV), robo simple y sin violencia (Fracción V) (...).", E.via === "ordinaria") +
      opcion("ox-via", "directa", "Amnistía Directa (Reforma 2024, artículo 9 de la Ley de Amnistía)", "Amnistía otorgada de manera directa por la persona titular del Ejecutivo Federal por cualquier delito, sin las restricciones del artículo 2, a personas que aporten elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano.", E.via === "directa") +
      "</div>";
  }
  function cambiarViaHTML(destino) {
    return destino === "directa"
      ? '<p class="ox-via-cambio">¿El caso hipotético corresponde a la Amnistía Directa (Reforma 2024)? <button type="button" class="ox-btn ox-btn-sec ox-btn-mini" data-ox="via-directa">Cambiar a Amnistía Directa (Reforma 2024, artículo 9)</button></p>'
      : '<p class="ox-via-cambio">¿El caso hipotético corresponde a la Amnistía (2020)? <button type="button" class="ox-btn ox-btn-sec ox-btn-mini" data-ox="via-ordinaria">Cambiar a Amnistía (2020)</button></p>';
  }

  function paso1() {
    return '<h4 class="ox-paso-t">Paso 1 · Competencia y situación territorial/jurídica</h4>' +
      '<p>El artículo 1 de la Ley de Amnistía se refiere a personas en contra de quienes se haya ejercitado acción penal, hayan sido procesadas o se les haya dictado sentencia firme <strong>ante los tribunales del orden federal</strong>. ¿Ante qué autoridad se sigue o se siguió la causa penal del caso hipotético?</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Competencia y situación territorial">' +
      opcion("ox-comp", "federal", "a) Fuero federal en México", "Copia certificada de la causa penal o sentencia correspondiente de tribunales del orden federal (competencia federal).", E.competencia === "federal") +
      opcion("ox-comp", "comun", "b) Delito del fuero común / sentencia estatal", "La causa penal o la sentencia corresponde a tribunales de una entidad federativa.", E.competencia === "comun") +
      opcion("ox-comp", "extranjero", "c) Sentencia dictada en el extranjero (p. ej., Estados Unidos) ejecutada en México por traslado internacional", "Persona condenada por tribunales extranjeros y trasladada para compurgar la pena en territorio nacional.", E.competencia === "extranjero") +
      "</div>";
  }
  function paso2() {
    return '<h4 class="ox-paso-t">Paso 2 · Temporalidad de los hechos (artículo 1 y vigencia de la Ley)</h4>' +
      '<p>El delito debe haberse cometido antes de la entrada en vigor de la Ley de Amnistía. El Decreto se publicó en el Diario Oficial de la Federación el 22 de abril de 2020 y entró en vigor al día siguiente, <strong>23 de abril de 2020</strong>; por ello, el análisis se refiere a los delitos cometidos hasta el 22 de abril de 2020.</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Temporalidad de los hechos">' +
      opcion("ox-temp", "antes", "Los hechos ocurrieron antes de la entrada en vigor", "Delitos cometidos hasta el 22 de abril de 2020.", E.temporalidad === "antes") +
      opcion("ox-temp", "despues", "Los hechos son posteriores a la entrada en vigor", "Delitos cometidos a partir del 23 de abril de 2020.", E.temporalidad === "despues") +
      "</div>";
  }
  var EXCLUSIONES = [
    { id: "vida", t: "Delitos contra la vida o la integridad corporal", d: "Salvo lo establecido en el artículo 1, fracciones I y II." },
    { id: "secuestro", t: "Secuestro", d: "Excluido de manera expresa." },
    { id: "armas", t: "Uso de armas de fuego", d: "Cuando se utilizaron en la comisión del delito." },
    { id: "do", t: "Delincuencia organizada", d: "Delito comprendido entre los que excluye el artículo 2." },
    { id: "art19", t: "Delitos del artículo 19 constitucional, segundo párrafo", d: "Personas indiciadas por esos delitos, u otros delitos graves del orden federal." }
  ];
  function paso3() {
    var ex = EXCLUSIONES.map(function (x) {
      return '<label class="ox-check ox-es-exclusion"><input type="checkbox" name="ox-excl" value="' + x.id + '"' + (E.excl.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>";
    }).join("");
    return '<h4 class="ox-paso-t">Paso 3 · Reincidencia y causales de exclusión (artículo 2)</h4>' +
      '<p>El beneficio no se aplica a quien ha cometido en más de una ocasión el mismo delito por el que solicita la Amnistía. Conforme al artículo 20 del Código Penal Federal, hay reincidencia cuando el condenado por sentencia ejecutoria comete un nuevo delito sin que haya transcurrido, desde el cumplimiento de la condena o desde el indulto, un término igual al de la prescripción de la pena. Los antecedentes penales no bastan por sí solos: desde el derecho penal del acto (1a./J. 21/2014 (10a.), Registro digital 2005918), la persona se valora por los hechos concretos y los requisitos objetivos de la Ley, no por la etiqueta de “reincidente” en abstracto.</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Reincidencia">' +
      opcion("ox-reinc", "no", "No existe reincidencia respecto del delito", "No hay condena previa ejecutoriada por el mismo delito en las condiciones del artículo 20 del Código Penal Federal. Se constata con oficio de respuesta del OADPRS que confirma el dato.", E.reinc === "no") +
      opcion("ox-reinc", "si", "Existe reincidencia respecto del delito", "Hay condena previa por sentencia ejecutoria por el mismo delito, dentro del término legal. Se constata con oficio de respuesta del OADPRS que confirma el dato.", E.reinc === "si") +
      "</div>" +
      '<p class="ox-sub">Causales de exclusión del artículo 2 <span>(marca las que se actualicen en el caso hipotético; si no se actualiza ninguna, deja las casillas sin marcar)</span></p>' +
      '<div class="ox-checks">' + ex + "</div>" +
      '<p class="ox-nota">Aunque el artículo 2 remite a delitos del artículo 19 constitucional y a los delitos graves, entre los que figuran delitos contra la salud, la exclusión no se aplica a los casos que la propia fracción III del artículo 1 comprende.</p>';
  }

  function dosisHTML() {
    var n = NARCOTICOS.filter(function (x) { return x.id === E.narc; })[0] || NARCOTICOS[0];
    var NARC_CORTO = {
      opio: "Opio",
      heroina: "Diacetilmorfina o heroína",
      cannabis: "Cannabis sativa, índica o mariguana",
      cocaina: "Cocaína",
      lsd: "Lisergida (LSD)",
      mda: "MDA (metilendioxianfetamina)",
      mdma: "MDMA",
      meta: "Metanfetamina",
      fentanilo: "Fentanilo y análogos",
      morfina: "Morfina",
      codeina: "Codeína",
      hidrocodona: "Hidrocodona",
      oxicodona: "Oxicodona",
      metadona: "Metadona",
      amapola: "Amapola o adormidera",
      benzodiacepinas: "Clonazepam, diazepam o alprazolam",
      anfetamina: "Anfetamina",
      ketamina: "Ketamina",
      psilocibina: "Psilocibina",
      peyote: "Peyote",
      otro: "Otro narcótico o psicotrópico"
    };
    var opN = function (x) { return '<option value="' + x.id + '"' + (x.id === E.narc ? " selected" : "") + ">" + esc(NARC_CORTO[x.id] || x.nombre) + "</option>"; };
    var opts = '<optgroup label="Tabla del artículo 479 LGS">' + NARCOTICOS.filter(function (x) { return !x.otro; }).map(opN).join("") + "</optgroup>" +
      '<optgroup label="Otros narcóticos (artículo 474, fr. III, LGS)">' + NARCOTICOS.filter(function (x) { return x.otro; }).map(opN).join("") + "</optgroup>";
    var unis = [["ug", "µg"], ["mg", "mg"], ["g", "g"], ["kg", "kg"], ["t", "t (toneladas)"]].map(function (u) { return '<option value="' + u[0] + '"' + (u[0] === E.unidad ? " selected" : "") + ">" + u[1] + "</option>"; }).join("");
    var forma = n.tabletas ? '<label class="ox-campo"><span>Presentación</span><select id="ox-forma"><option value="polvo"' + (E.forma === "polvo" ? " selected" : "") + '>Polvo, granulado o cristal</option><option value="tabletas"' + (E.forma === "tabletas" ? " selected" : "") + ">Tabletas o cápsulas (peso por unidad)</option></select></label>" : "";
    return '<div class="ox-dosis" id="ox-dosis">' +
      '<p class="ox-sub">Mini-verificador de dosis <span>(artículos 479 y 474 de la Ley General de Salud)</span></p>' +
      '<div class="ox-dosis-form">' +
        '<label class="ox-campo ox-campo-ancho"><span>Narcótico</span><select id="ox-narc">' + opts + "</select></label>" + forma +
        ('<label class="ox-campo"><span>Cantidad</span><input type="number" id="ox-cant" min="0" step="any" inputmode="decimal" value="' + esc(E.cantidad) + '" placeholder="Ej. 7"></label><label class="ox-campo"><span>Unidad</span><select id="ox-unidad">' + unis + "</select></label>") +
      "</div>" +
      '<div class="ox-dosis-res" id="ox-dosis-res" aria-live="polite">' + resultadoDosisHTML() + "</div>" +
      "</div>";
  }
  function calcularDosis() {
    var n = NARCOTICOS.filter(function (x) { return x.id === E.narc; })[0] || NARCOTICOS[0];
    if (n.otro) {
      var vo = parseFloat(String(E.cantidad).replace(",", "."));
      var ro = { n: n, otro: true, vacio: !(vo >= 0) || E.cantidad === "", federal: true };
      if (!ro.vacio) ro.mg = vo * UNIDADES[E.unidad];
      return ro;
    }
    var v = parseFloat(String(E.cantidad).replace(",", "."));
    if (!(v >= 0) || E.cantidad === "") return { n: n, vacio: true };
    var mg = v * UNIDADES[E.unidad];
    var dmg = n.u === "g" ? n.dosis * 1000 : n.dosis;
    var tabletas = n.tabletas && E.forma === "tabletas";
    var r = { n: n, mg: mg, tabletas: tabletas };
    if (tabletas) {
      r.federal = mg >= 200000;
      r.consumo = mg <= 200;
      r.doble = mg > 200 && mg <= 400;
      r.sobreDoble = mg > 400;
    } else {
      r.federal = mg >= dmg * 1000;
      r.consumo = mg <= dmg;
      r.doble = mg > dmg && mg <= dmg * 2;
      r.sobreDoble = mg > dmg * 2;
    }
    return r;
  }
  function resultadoDosisHTML() {
    var r = calcularDosis();
    if (r.otro) {
      var nomO = r.n.id === "otro" ? "El narcótico o psicotrópico seleccionado" : "“" + r.n.nombre.replace(/ \(.*$/, "") + "”";
      return (r.vacio ? "" : '<p class="ox-res"><strong>Cantidad capturada:</strong> ' + esc(cantidadCapturadaTxt()) + ".</p>") +
        '<p class="ox-res ox-res-ok"><strong>Competencia federal automática (artículo 474, fracción III, LGS).</strong> ' + esc(nomO) + ' no figura en la Tabla de Orientación de Dosis Máximas de Consumo Personal e Inmediato del artículo 479 de la Ley General de Salud, por lo que corresponde a las autoridades federales cualquiera que sea la cantidad.</p>' +
        '<p class="ox-res">Al no existir dosis máxima de referencia en la tabla, no aplica el supuesto de consumo personal (hasta dos tantos) del inciso c) de la fracción III del artículo 1 de la Ley de Amnistía; deben valorarse los incisos a) o b) y las variables de contexto y riesgo.</p>';
    }
    var ref1 = r.tabletas ? "≤ 200 mg (por unidad)" : r.n.dosisTxt;
    var ref2 = r.tabletas ? "> 200 mg y ≤ 400 mg (hasta ×2)" : r.n.dobleTxt;
    var ref3 = r.tabletas ? "≥ 200 g (×1,000)" : r.n.fedTxt;
    function filaTabla(tramo, umbral, estado, cls) {
      return '<tr class="' + cls + '"><td>' + esc(tramo) + "</td><td>" + esc(umbral) + '</td><td><strong>' + esc(estado) + "</strong></td></tr>";
    }
    var est1 = r.vacio ? "Pendiente de captura" : r.consumo ? "Se ubica en consumo personal (≤ ×1)" : "Supera consumo personal (> ×1)";
    var cls1 = r.vacio ? "" : r.consumo ? "ox-dt-on" : "";
    var est2 = r.vacio ? "Pendiente de captura" : r.doble ? "Encuadra en supuesto de Amnistía · inciso c) (hasta ×2)" : r.consumo ? "No excede la dosis del art. 479" : "Supera el supuesto del inciso c) (> ×2)";
    var cls2 = r.vacio ? "" : r.doble ? "ox-dt-ok" : r.sobreDoble ? "ox-dt-warn" : "";
    var est3 = r.vacio ? "Pendiente de captura" : r.federal ? "Competencia federal por cantidad (≥ ×1,000)" : "No es competencia federal por cantidad (< ×1,000)";
    var cls3 = r.vacio ? "" : r.federal ? "ox-dt-ok" : "ox-dt-no";
    var tabla = '<table class="ox-dosis-tbl" aria-label="Comparación automática con la tabla del artículo 479 y umbral federal del artículo 474 LGS"><thead><tr><th>Tramo normativo</th><th>Referencia</th><th>Resultado</th></tr></thead><tbody>' +
      filaTabla("Consumo personal máximo (art. 479 LGS)", ref1, est1, cls1) +
      filaTabla("Supuesto de Amnistía · consumo personal (art. 1, fr. III, inc. c)", ref2, est2, cls2) +
      filaTabla("Umbral de competencia federal (art. 474 LGS, ×1,000)", ref3, est3, cls3) +
      "</tbody></table>";
    if (r.vacio) return '<p class="ox-res">Captura la cantidad asegurada para actualizar la clasificación de consumo personal, supuesto de Amnistía y competencia federal.</p>' + tabla;
    var out = '<p class="ox-res"><strong>Cantidad capturada:</strong> ' + esc(cantidadCapturadaTxt() || fmtMg(r.mg)) + (r.tabletas ? " por unidad" : "") + ".</p>";
    if (r.federal) {
      out += '<p class="ox-res ox-res-ok"><strong>Competencia federal acreditada por cantidad:</strong> la cantidad es igual o superior al umbral de mil veces la dosis máxima (artículo 474 de la Ley General de Salud). Supera los dos tantos del inciso c), por lo que deben valorarse las hipótesis de los incisos a) o b) de la fracción III.</p>';
    } else if (r.consumo) {
      out += '<p class="ox-res ox-res-no"><strong>No es competencia federal por cantidad:</strong> la cantidad se ubica dentro de la dosis máxima de consumo personal e inmediato del artículo 479 de la Ley General de Salud y queda por debajo del umbral de competencia federal (×1,000, artículo 474).</p>';
    } else if (r.doble) {
      out += '<p class="ox-res ox-res-ok"><strong>Consumo personal · supuesto de Amnistía (inciso c):</strong> la cantidad supera la dosis del artículo 479 sin exceder dos tantos, siempre que se acredite la calidad de persona consumidora y que no haya fines de distribución o venta.</p>' +
        '<p class="ox-res ox-res-no"><strong>No es competencia federal por cantidad:</strong> queda por debajo del umbral de mil veces la dosis del artículo 474 de la Ley General de Salud; verifica que la causa penal se tramite efectivamente ante un tribunal federal.</p>';
    } else {
      out += '<p class="ox-res ox-res-warn"><strong>Supera el supuesto de consumo personal de la Amnistía (inciso c):</strong> la cantidad excede dos tantos de la dosis del artículo 479, por lo que no encuadra en el inciso c) (valora los incisos a) o b)).</p>' +
        '<p class="ox-res ox-res-no"><strong>No es competencia federal por cantidad:</strong> la cantidad es inferior al umbral de mil veces la dosis del artículo 474 de la Ley General de Salud (correspondería por cantidad al fuero común; verifica la competencia federal de la causa).</p>';
    }
    return out + tabla;
  }
  var INDICADORES = [
    { id: "pobreza", t: "Pobreza o extrema vulnerabilidad", d: "Indicadores del artículo 36 de la LGDS y derecho al mínimo vital." },
    { id: "genero", t: "Género, violencia familiar o relaciones asimétricas de poder", d: "Indicación de una persona cercana o temor fundado." },
    { id: "migrante", t: "Condición migrante", d: "Movilidad internacional, asistencia consular y defensa adecuada." },
    { id: "indigena", t: "Pueblo o comunidad indígena o afromexicana (inciso b)", d: "Identidad étnica y concurrencia de alguna hipótesis del inciso a)." }
  ];

  /* ------------------------------------------------------------------ */
  /* Paso 4 · Guías de determinación por supuesto                        */
  /* ------------------------------------------------------------------ */
  var CARENCIAS = [
    { id: "edu", n: "II", t: "Rezago educativo", d: "Rezago educativo promedio en el hogar." },
    { id: "salud", n: "III", t: "Acceso a los servicios de salud", d: "Sin adscripción ni derecho a recibir servicios médicos." },
    { id: "segsoc", n: "IV", t: "Acceso a la seguridad social", d: "Trabajo informal, sin prestaciones ni protección ante enfermedad, vejez o desempleo." },
    { id: "calidad", n: "V", t: "Calidad y espacios de la vivienda", d: "Materiales precarios de la vivienda o hacinamiento." },
    { id: "servicios", n: "VI", t: "Servicios básicos en la vivienda", d: "Falta de agua, drenaje, electricidad o combustible adecuado para cocinar." },
    { id: "alim", n: "VII", t: "Acceso a la alimentación nutritiva y de calidad", d: "Inseguridad alimentaria moderada o severa en el hogar." }
  ];
  var TERRITORIALES = [
    { id: "cohesion", n: "VIII", t: "Grado de cohesión social", d: "Contexto de baja cohesión social o marginación comunitaria." },
    { id: "carretera", n: "IX", t: "Grado de accesibilidad a carretera pavimentada", d: "Aislamiento o difícil acceso a servicios, escuelas, centros de salud y fuentes de ingreso." }
  ];
  var INGRESOS = [
    { id: "lpei", t: "Inferior a la Línea de Pobreza Extrema por Ingresos (LPEI, valor de la canasta alimentaria)" },
    { id: "lpi", t: "Inferior a la Línea de Pobreza por Ingresos (LPI, canasta alimentaria y no alimentaria), sin ubicarse por debajo de la LPEI" },
    { id: "sobre", t: "Superior a la LPI (no insuficiente por ingreso)" },
    { id: "sindato", t: "Sin dato de ingreso acreditado en el expediente" }
  ];
  var HIPIII = [
    { id: "pobreza", g: "a", t: "Pobreza o extrema vulnerabilidad", d: "Situación de pobreza, o de extrema vulnerabilidad por condición de exclusión y discriminación o por discapacidad permanente (se valora con la calculadora del artículo 36 de la LGDS)." },
    { id: "indicacion", g: "a", t: "Indicación de una persona cercana", d: "El delito se cometió por indicación del cónyuge, concubinario o concubina, pareja sentimental, o pariente consanguíneo o por afinidad sin limitación de grado." },
    { id: "temor", g: "a", t: "Temor fundado", d: "Amenaza concreta e inminente contra la vida o la integridad de la persona o de sus seres queridos, que influyó directamente en la comisión del delito." },
    { id: "do", g: "a", t: "Obligación por grupos de la delincuencia organizada", d: "La persona fue obligada por grupos de la delincuencia organizada a cometer el delito." },
    { id: "etnico", g: "b", t: "Persona perteneciente a pueblo o comunidad indígena o afromexicana", d: "En términos del artículo 2o. constitucional, siempre que concurra alguna hipótesis del inciso a)." },
    { id: "consumidor", g: "c", t: "Persona consumidora (hasta dos tantos de la dosis del artículo 479 de la Ley General de Salud)", d: "Posesión superior a la dosis máxima hasta en dos tantos, con calidad de persona consumidora y sin fines de distribución o venta." }
  ];
  var INTERSEC = [
    { id: "indigena", t: "Pertenencia a pueblo o comunidad indígena o afromexicana", d: "Identidad étnica reconocida a partir de la autoadscripción (Bloque C.3)." },
    { id: "mayor", t: "Persona adulta mayor (tercera edad)", d: "La edad es uno de los factores de vulnerabilidad que concurren en la persona (Bloque C.5)." },
    { id: "mujer", t: "Mujer (análisis con perspectiva de género)", d: "Valoración conjunta de la pobreza, la pertenencia indígena y la condición de mujer (Bloque C.4)." },
    { id: "dependientes", t: "Persona con dependientes económicos", d: "Personas bajo su cuidado o sustento económico, dato que suele constar en el estudio socioeconómico." },
    { id: "genero", t: "Violencia familiar o relación asimétrica de poder", d: "Indicación de una persona cercana, dependencia económica o presión (Bloque C.4)." },
    { id: "lgbt", t: "Población LGBT+", d: "Diversidad sexual y de género que puede concurrir como factor de exclusión o discriminación en el análisis de extrema vulnerabilidad (Bloque C.5)." },
    { id: "discapacidad", t: "Persona con discapacidad", d: "Deficiencias físicas, sensoriales, intelectuales o psicosociales que interactúan con barreras del entorno (Convención sobre los Derechos de las Personas con Discapacidad y Reglas de Brasilia)." },
    { id: "migrante", t: "Condición migrante", d: "Movilidad internacional, asistencia consular y defensa adecuada (Bloque C.6)." }
  ];
  var DISCAPACIDADES = [
    { id: "motriz", t: "Física o motriz", d: "Limitaciones en la movilidad, desplazamiento o destreza física." },
    { id: "visual", t: "Visual", d: "Ceguera o baja visión." },
    { id: "auditiva", t: "Auditiva", d: "Sordera o hipoacusia." },
    { id: "intelectual", t: "Intelectual", d: "Limitaciones en el funcionamiento intelectual y la conducta adaptativa." },
    { id: "psicosocial", t: "Psicosocial o mental", d: "Condiciones de salud mental que generan barreras de participación." },
    { id: "multiple", t: "Múltiple", d: "Concurrencia de dos o más tipos de discapacidad." }
  ];
  function discTiposTxt() {
    return (E.discTipos || []).map(function (id) {
      var x = DISCAPACIDADES.filter(function (d) { return d.id === id; })[0];
      return x ? x.t.toLowerCase() : id;
    });
  }
  function intersecTxt() {
    return E.ind.map(function (i) {
      var x = INTERSEC.filter(function (y) { return y.id === i; })[0];
      var base = x ? x.t : i;
      if (i === "discapacidad" && E.discTipos && E.discTipos.length) return base + " (" + discTiposTxt().join(", ") + ")";
      return base;
    });
  }
  function ingresoTxt(id) { var x = INGRESOS.filter(function (y) { return y.id === id; })[0]; return x ? x.t : "Sin selección"; }

  function clasificarLGDS() {
    var ing = E.lgdsIngreso, n = E.carencias.length;
    var bajo = ing === "lpei" || ing === "lpi";
    var r = { n: n, ing: ing };
    if (!ing && n === 0) {
      r.clave = "sin"; r.etiqueta = "Sin pobreza ni carencias marcadas"; r.tono = "neutro";
      r.texto = "Todavía no se ha marcado ningún indicador del artículo 36 de la LGDS. Recuerda que el inciso a) de la fracción III también puede acreditarse por otras hipótesis: indicación del cónyuge, concubinario o concubina, pareja sentimental o pariente, temor fundado u obligación por grupos de la delincuencia organizada; y que también pueden valorarse los incisos b) y c).";
    } else if (ing === "lpei" && n >= 3) {
      r.clave = "extrema"; r.etiqueta = "Pobreza extrema"; r.tono = "extrema";
      r.texto = "El ingreso es inferior a la LPEI y se acreditan " + n + " de 6 carencias sociales (3 o más). Conforme a la metodología multidimensional derivada del artículo 36 de la LGDS, la persona está en situación de pobreza extrema: aun si destinara todo su ingreso a alimentos, no podría adquirir los nutrientes necesarios para una vida sana. Ello respalda la situación de pobreza del inciso a) de la fracción III.";
    } else if (bajo && n >= 1) {
      r.clave = "moderada"; r.etiqueta = "Pobreza multidimensional (moderada)"; r.tono = "moderada";
      r.texto = "Se acredita al menos una carencia social (" + n + " de 6) y un ingreso inferior a la LPI" + (ing === "lpei" ? ", incluso inferior a la LPEI, pero con menos de 3 carencias" : n >= 3 ? ", con " + n + " carencias, aunque sin ubicarse por debajo de la LPEI" : "") + ". La persona está en situación de pobreza y, al no reunir a la vez ingreso inferior a la LPEI y 3 o más carencias, se trata de pobreza moderada. Ello respalda la situación de pobreza del inciso a) de la fracción III.";
    } else if (bajo && n === 0) {
      r.clave = "ingresos"; r.etiqueta = "Vulnerable por ingresos"; r.tono = "warn";
      r.texto = "El ingreso es inferior a la LPI" + (ing === "lpei" ? " y a la LPEI" : "") + ", pero no se ha marcado ninguna carencia social, por lo que la medición multidimensional no la ubica todavía en pobreza. Nota práctica: conviene solicitar la ampliación del estudio socioeconómico (IFDP o trabajo social de los centros penitenciarios) para documentar carencias sociales o factores de vulnerabilidad, y valorar el derecho al mínimo vital.";
    } else if (n >= 1) {
      r.clave = "carencias"; r.etiqueta = "Vulnerable por carencias sociales"; r.tono = "warn";
      r.texto = (ing === "sobre" ? "El ingreso es superior a la LPI" : ing === "sindato" ? "No hay dato de ingreso acreditado en el expediente" : "No se ha seleccionado el indicador de ingreso") + " y se acreditan " + n + " de 6 carencias sociales. " + (n >= 3 ? "Con 3 o más carencias sociales, " : "La concurrencia de estas carencias con factores interseccionales ") + "respalda la extrema vulnerabilidad por exclusión y discriminación del inciso a), aun sin acreditar insuficiencia de ingresos, a la luz de las jurisprudencias P./J. 85/2009 (Registro digital 166608) y P./J. 86/2009 (Registro digital 166607), y de los criterios sobre el derecho al mínimo vital (Registros digitales 172545 y 159820)." + (ing === "sindato" || !ing ? " Conviene requerir el dato de ingreso para completar la medición." : "");
    } else {
      r.clave = "nopobre"; r.etiqueta = "Sin situación de pobreza identificada por ingreso o carencias"; r.tono = "neutro";
      r.texto = (ing === "sobre" ? "El ingreso es superior a la LPI" : "No hay dato de ingreso acreditado en el expediente") + " y no se ha marcado ninguna carencia social. Valora las demás hipótesis del inciso a) (indicación de una persona cercana, temor fundado u obligación por grupos de la delincuencia organizada), así como los incisos b) y c).";
    }
    return r;
  }
  function refuerzosLGDS() {
    var out = [];
    if (E.territorial.length) out.push("Contexto territorial: " + E.territorial.map(function (i) { return TERRITORIALES.filter(function (x) { return x.id === i; })[0].t.toLowerCase(); }).join(" y ") + ". Los indicadores VIII y IX no se suman a las seis carencias, pero describen el entorno de desigualdad, exclusión o aislamiento en que vivía la persona y refuerzan el análisis de extrema vulnerabilidad, en especial tratándose de comunidades rurales, indígenas o afromexicanas.");
    var sd = subDesagregadasLista();
    if (sd.length) out.push("Sub-variables desagregadas: " + sd.join(" | ") + ".");
    var idg = ingresoDesagTexto();
    if (idg) out.push("Desagregación del Indicador 1 · Bienestar económico: " + idg + ".");
    if (E.ind.length) out.push("Factores interseccionales: " + intersecTxt().map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join("; ") + ". Su concurrencia con la pobreza o las carencias refuerza la extrema vulnerabilidad por exclusión y discriminación.");
    return out;
  }
  function lgdsResumenTexto() {
    var c = clasificarLGDS();
    var t = "Indicador 1 · Ingreso corriente per cápita: " + ingresoTxt(c.ing) + ". Carencias sociales acreditadas: " + c.n + " de 6" + (c.n ? " (" + E.carencias.map(function (i) { return CARENCIAS.filter(function (x) { return x.id === i; })[0].t.toLowerCase(); }).join("; ") + ")" : "") + ". Clasificación: " + c.etiqueta + ".";
    return t;
  }
  function lgdsResultadoHTML() {
    var c = clasificarLGDS();
    var ref = refuerzosLGDS();
    return '<div class="ox-lgds-badge-fila"><span class="ox-lgds-badge ox-lgds-' + c.tono + '">' + esc(c.etiqueta) + '</span><span class="ox-lgds-cont" id="ox-car-cont">' + c.n + ' de 6 carencias</span></div>' +
      '<p class="ox-res">' + esc(c.texto) + "</p>" +
      ref.map(function (x) { return '<p class="ox-res ox-res-info">' + esc(x) + "</p>"; }).join("") +
      '<p class="ox-ref">Clasificación orientadora conforme a la metodología multidimensional derivada del artículo 36 de la LGDS (Bloque C.1). Estos indicadores son una guía técnica de valoración y no un requisito formal que la Ley de Amnistía imponga.</p>';
  }
  function lgdsHTML() {
    var ops = INGRESOS.map(function (x) { return '<option value="' + x.id + '"' + (E.lgdsIngreso === x.id ? " selected" : "") + ">" + esc(x.t) + "</option>"; }).join("");
    return '<div class="ox-lgds" id="ox-lgds">' +
      '<p class="ox-sub">Calculadora de pobreza y extrema vulnerabilidad <span>(9 indicadores del artículo 36 de la LGDS, según obren en el expediente)</span></p>' +
      '<p class="ox-lgds-intro">Registra los indicadores tal como consten en los estudios socioeconómicos de trabajo social del IFDP o de los centros penitenciarios, en constancias de programas sociales o en certificados de pobreza.</p>' +
      '<div class="ox-lgds-grupo"><p class="ox-lgds-gt"><span>Bienestar económico</span> Indicador 1 · Ingreso corriente per cápita</p>' +
        '<div class="ox-ops ox-lgds-ing" role="radiogroup" aria-label="Indicador 1 · Ingreso corriente per cápita">' + INGRESOS.map(function (x) { return opcion("ox-lgds-ing", x.id, esc(x.t), "", E.lgdsIngreso === x.id); }).join("") + "</div>" + ingresoDesagHTML() + "</div>" +
      '<div class="ox-lgds-grupo"><p class="ox-lgds-gt"><span>Derechos sociales</span> Indicadores 2 a 7 · Seis carencias sociales <em class="ox-lgds-cont" id="ox-car-cont2">' + E.carencias.length + ' de 6 carencias</em></p>' +
        '<div class="ox-checks ox-ind-list">' + CARENCIAS.map(function (x) { return indicadorItemHTML(x, "ox-car"); }).join("") + "</div></div>" +
      '<div class="ox-lgds-grupo"><p class="ox-lgds-gt"><span>Contexto territorial</span> Indicadores 8 y 9 <em>(no se suman a las seis carencias)</em></p>' +
        '<div class="ox-checks ox-ind-list">' + TERRITORIALES.map(function (x) { return indicadorItemHTML(x, "ox-terr"); }).join("") + "</div></div>" +
      '<div class="ox-lgds-res" id="ox-lgds-res" aria-live="polite">' + lgdsResultadoHTML() + "</div>" +
      estudiosHTML() +
      "</div>";
  }

  /* ------------------------------------------------------------------ */
  /* Desagregación: hogar y dependientes, ingreso, sub-variables LGDS,    */
  /* riesgo penal y financiero, y constatación de la autoadscripción      */
  /* ------------------------------------------------------------------ */
  var CIVIL = [
    { id: "casada", t: "Casada(o)" },
    { id: "concubinato", t: "Concubinato / unión libre" },
    { id: "soltera", t: "Soltera(o)" },
    { id: "separada", t: "Separada(o) o divorciada(o)" },
    { id: "viuda", t: "Viuda(o)" },
    { id: "sindato", t: "Sin dato en el expediente" }
  ];
  var AMBITOS = [
    { id: "rural", t: "Rural" },
    { id: "urbano", t: "Urbano" },
    { id: "sinesp", t: "Sin especificar" }
  ];
  var LABORAL = [
    { id: "informal", t: "Trabajo informal sin prestaciones" },
    { id: "autoempleo", t: "Autoempleo o actividad agrícola/artesanal de subsistencia" },
    { id: "formal", t: "Empleo formal con salario mínimo o inferior" },
    { id: "eventual", t: "Ingresos eventuales o inestables" },
    { id: "desempleo", t: "Desempleo" },
    { id: "sindato", t: "Sin dato en el expediente" }
  ];
  var RESPALDO_ING = [
    { id: "estudio", t: "Estudio socioeconómico" },
    { id: "recibos", t: "Recibos o constancias laborales/fiscales" },
    { id: "manifestacion", t: "Manifestación de la persona solicitante" },
    { id: "sin", t: "Sin comprobante económico" }
  ];
  var ESCOLARIDAD = [
    { id: "sin", t: "Sin escolaridad" },
    { id: "pinc", t: "Primaria incompleta" },
    { id: "pcom", t: "Primaria completa" },
    { id: "sinc", t: "Secundaria incompleta" },
    { id: "scom", t: "Secundaria completa" },
    { id: "media", t: "Media superior o superior" },
    { id: "sindato", t: "Sin dato" }
  ];
  var SUBVARS = {
    edu: [
      { id: "noasisten", t: "Menores en edad escolar sin asistir a la escuela" },
      { id: "basico", t: "Nivel básico (preescolar/primaria)" },
      { id: "secundaria", t: "Nivel secundaria" },
      { id: "media", t: "Nivel media superior" },
      { id: "desercion", t: "Rezago o deserción escolar asociada a la privación de libertad" }
    ],
    salud: [
      { id: "sinafil", t: "Sin afiliación a institución pública de salud (IMSS, ISSSTE, IMSS-Bienestar o servicios estatales)" },
      { id: "medicamentos", t: "Dificultad de acceso a medicamentos o atención médica" },
      { id: "cronica", t: "Enfermedad crónica o discapacidad sin atención suficiente" }
    ],
    segsoc: [
      { id: "sinprest", t: "Empleo sin seguridad social ni prestaciones" },
      { id: "sinpension", t: "Sin pensión o jubilación (adulto mayor)" },
      { id: "sinahorro", t: "Sin ahorro para el retiro ni cobertura familiar" }
    ],
    calidad: [
      { id: "tierra", t: "Piso de tierra" },
      { id: "endeble", t: "Techos o muros de material endeble/precario" },
      { id: "hacinamiento", t: "Hacinamiento (más de 2.5 personas por cuarto)" }
    ],
    servicios: [
      { id: "agua", t: "Sin agua entubada" },
      { id: "drenaje", t: "Sin drenaje" },
      { id: "luz", t: "Sin energía eléctrica" },
      { id: "lena", t: "Combustible de leña o carbón sin chimenea" }
    ],
    alim: [
      { id: "moderada", t: "Inseguridad alimentaria moderada" },
      { id: "severa", t: "Inseguridad alimentaria severa" },
      { id: "porciones", t: "Reducción de porciones u omisión de comidas por falta de recursos" }
    ],
    cohesion: [
      { id: "marginacion", t: "Alta desigualdad o marginación en la localidad" },
      { id: "violencia", t: "Presencia de violencia comunitaria o inseguridad" },
      { id: "discriminacion", t: "Discriminación o exclusión social" },
      { id: "redes", t: "Falta de redes comunitarias o familiares de apoyo" }
    ],
    carretera: [
      { id: "aislada", t: "Comunidad rural aislada" },
      { id: "traslado", t: "Traslado prolongado a escuelas, centros de salud o servicios básicos" },
      { id: "transporte", t: "Sin transporte público regular" }
    ]
  };
  var RIESGOS = [
    { id: "do", t: "Posible relación o vínculo con miembros de la delincuencia organizada o grupos delictivos violentos" },
    { id: "orpi", t: "Posibles indicios de operaciones con recursos de procedencia ilícita (ORPI / lavado de dinero)" },
    { id: "patrimonio", t: "Inconsistencias patrimoniales o financieras incompatibles con la condición de pobreza o vulnerabilidad alegada" },
    { id: "prensa", t: "Se localizaron en datos abiertos públicos o en comunicados de prensa datos que relacionan a la persona solicitante con miembros de la delincuencia organizada, ORPI o grupos generadores de violencia" }
  ];
  var NOTA_PRENSA = "Los datos abiertos públicos y los comunicados de prensa son indicios de contexto que no constituyen prueba plena por sí solos, pero justifican solicitar y contrastar informes oficiales (SSPC / SSC y Fiscalía (FGR), o SHCP / UIF) y revisar las constancias de la causa penal.";
  var INFORMES = [
    { id: "sspc", t: "SSPC / SSC y Fiscalía (FGR)", d: "Informe de inteligencia, seguridad pública y causas o antecedentes ministeriales sobre vinculación con grupos delictivos." },
    { id: "shcp", t: "Secretaría de Hacienda y Crédito Público (SHCP / UIF)", d: "Informe financiero o fiscal ante posibles indicios de lavado de dinero / ORPI." }
  ];
  var AUTO_CONST = [
    { id: "causa", t: "Constatada en actuaciones de la causa penal", d: "Declaraciones, actas de audiencia, sentencia o dictamen." },
    { id: "entidad", t: "Constancia remitida por la entidad federativa", d: "Gobierno estatal, instituto estatal de pueblos indígenas o autoridad municipal." },
    { id: "comunidad", t: "Constancia comunitaria o de autoridad tradicional / asamblea comunitaria", d: "O constancia del Instituto Nacional de los Pueblos Indígenas (INPI)." },
    { id: "manifestacion", t: "Manifestación directa en la solicitud de Amnistía o en entrevista de trabajo social", d: "Entrevista practicada por el IFDP o por el centro penitenciario." }
  ];
  var NOTA_AUTO = "Conforme a la SCJN (1a./J. 57/2022 (11a.), Registro digital 2024732), la autoadscripción indígena no exige documentos oficiales ni registro previo; no obstante, constatar constancias en el expediente fortalece el análisis integral.";

  function txtDe(arr, id, def) { var x = arr.filter(function (y) { return y.id === id; })[0]; return x ? x.t : (def || ""); }
  function listaDe(arr, ids) { return ids.map(function (i) { return txtDe(arr, i); }).filter(Boolean); }
  function indDe(id) { return CARENCIAS.concat(TERRITORIALES).filter(function (x) { return x.id === id; })[0]; }
  function marcadoInd(id) { return E.carencias.indexOf(id) >= 0 || E.territorial.indexOf(id) >= 0; }
  function subMarcadas(id) { return marcadoInd(id) ? (E.sub[id] || []) : []; }

  /* Hogar, estado civil y dependientes */
  function totalDep() { return (E.depMen || 0) + (E.depMay || 0); }
  function sincronizarDependientes() {
    var i = E.ind.indexOf("dependientes");
    if (totalDep() > 0 && i < 0) { E.ind.push("dependientes"); E.depAuto = true; }
    else if (totalDep() === 0 && E.depAuto && i >= 0) { E.ind.splice(i, 1); E.depAuto = false; }
  }
  function plural(n, s, p) { return n + " " + (n === 1 ? s : p); }
  function hogarTexto() {
    var partes = [];
    if (totalDep() > 0) {
      var d = [];
      if (E.depMen) d.push(plural(E.depMen, "menor de edad", "menores de edad"));
      if (E.depMay) d.push(plural(E.depMay, "mayor de edad", "mayores de edad"));
      partes.push(d.join(" y "));
    } else partes.push("sin dependientes económicos registrados");
    partes.push("estado civil: " + (E.civil ? txtDe(CIVIL, E.civil).toLowerCase() : "sin dato registrado"));
    if (E.sustento) partes.push("principal o único sustento económico del hogar");
    return partes.join("; ");
  }
  function hogarCapturado() { return !!(E.civil || totalDep() > 0 || E.sustento || edadCapturada() || E.escolaridad); }
  function stepperHTML(clave, etiqueta, ayuda, valor) {
    return '<div class="ox-step-campo"><span class="ox-step-et" id="ox-et-' + clave + '">' + etiqueta + '</span><small>' + ayuda + '</small>' +
      '<div class="ox-stepper" role="group" aria-labelledby="ox-et-' + clave + '">' +
      '<button type="button" class="ox-step-btn" data-ox="dep" data-clave="' + clave + '" data-delta="-1" aria-label="Restar: ' + etiqueta + '"' + (valor <= 0 ? " disabled" : "") + '>−</button>' +
      '<output class="ox-step-val" id="ox-val-' + clave + '" aria-live="polite">' + valor + "</output>" +
      '<button type="button" class="ox-step-btn" data-ox="dep" data-clave="' + clave + '" data-delta="1" aria-label="Sumar: ' + etiqueta + '"' + (valor >= 15 ? " disabled" : "") + '>+</button>' +
      "</div></div>";
  }
  function hogarResHTML() {
    if (!hogarCapturado()) return '<p class="ox-res">Registra el estado civil y los dependientes económicos tal como consten en el estudio socioeconómico.</p>';
    var t = hogarTexto();
    return '<p class="ox-res ' + (totalDep() > 0 ? "ox-res-info" : "") + '"><strong>Composición del hogar:</strong> ' + esc(t.charAt(0).toUpperCase() + t.slice(1)) + "." +
      (totalDep() > 0 ? " Al registrarse dependientes económicos, se activa la referencia a “Persona con dependientes económicos” en los factores interseccionales." : "") + "</p>";
  }
  function hogarHTML() {
    return '<div class="ox-lgds-grupo ox-hogar" id="ox-hogar"><p class="ox-lgds-gt"><span>Hogar</span> Composición familiar, edad, estado civil y dependientes económicos</p>' +
      '<div class="ox-hogar-grid">' +
        '<label class="ox-campo"><span>Estado civil / vínculo de pareja</span><select id="ox-civil"><option value="">Sin registrar</option>' + CIVIL.map(function (x) { return '<option value="' + x.id + '"' + (E.civil === x.id ? " selected" : "") + ">" + esc(x.t) + "</option>"; }).join("") + "</select></label>" +
        stepperHTML("men", "Dependientes menores de edad", "Niñas, niños y adolescentes (0 a 15).", E.depMen) +
        stepperHTML("may", "Dependientes mayores de edad", "Personas adultas mayores, con discapacidad u otros adultos a cargo (0 a 15).", E.depMay) +
      "</div>" +
      edadHTML() +
      '<label class="ox-check ox-sustento"><input type="checkbox" id="ox-sustento"' + (E.sustento ? " checked" : "") + '><span><strong>La persona solicitante era el principal o único sustento económico del hogar</strong></span></label>' +
      '<div id="ox-deps-wrap">' + depsListaHTML() + depsResHTML() + "</div>" +
      '<div class="ox-guia-res" id="ox-hogar-res" aria-live="polite">' + hogarResHTML() + "</div></div>";
  }
  function hogarFichaHTML() {
    if (!hogarCapturado() && !totalDep()) return "";
    var et = edadTexto();
    var ev = evalRezago();
    return '<div class="ox-desag-ficha" id="ox-hogar-ficha"><p><strong>Composición familiar, estado civil y dependientes económicos:</strong> ' + esc(hogarTexto()) + ".</p>" +
      (et ? "<p><strong>Edad y escolaridad de la persona solicitante:</strong> " + esc(et) + ".</p>" : "") +
      (edadCapturada() || E.escolaridad ? edadResHTML() : "") +
      depsFichaHTML() + "</div>";
  }


  /* ------------------------------------------------------------------ */
  /* Edad de la persona solicitante, cohorte de nacimiento y rezago       */
  /* educativo (metodología multidimensional de la pobreza, CONEVAL)      */
  /* ------------------------------------------------------------------ */
  var ANIO_ACTUAL = new Date().getFullYear();
  function numO(v) { if (v === "" || v == null) return null; var n = Number(v); return isFinite(n) ? n : null; }
  function edadNum() { var n = numO(E.edad); return n != null && n >= 0 && n <= 110 && Math.floor(n) === n ? n : null; }
  function anioNum() { var n = numO(E.anioNac); return n != null && n >= 1900 && n <= ANIO_ACTUAL && Math.floor(n) === n ? n : null; }
  function edadCapturada() { return edadNum() != null || anioNum() != null; }
  function anioEfectivo() { var a = anioNum(); if (a != null) return a; var e = edadNum(); return e != null ? ANIO_ACTUAL - e : null; }
  function edadEfectiva() { var e = edadNum(); if (e != null) return e; var a = anioNum(); return a != null ? ANIO_ACTUAL - a : null; }
  function cohorteDe(a) {
    if (a == null) return null;
    if (a <= 1981) return { id: "a", etq: "≤ 1981", req: "primaria completa", min: 2 };
    if (a <= 1997) return { id: "b", etq: "1982–1997", req: "secundaria completa", min: 4 };
    return { id: "c", etq: "≥ 1998", req: "educación media superior completa", min: 5 };
  }
  var NIVEL_ESC = { sin: 0, pinc: 1, pcom: 2, sinc: 3, scom: 4, media: 5 };
  function evalRezago() {
    var a = anioEfectivo(), c = cohorteDe(a), e = edadEfectiva();
    var r = { anio: a, cohorte: c, edad: e, estado: "sin" };
    if (a == null) { r.texto = "Captura la edad o el año de nacimiento de la persona solicitante para aplicar la regla de rezago educativo por cohorte de nacimiento."; return r; }
    var base = "Nacida en " + a + (E.anioManual && anioNum() != null ? "" : " (año estimado)") + " (cohorte " + c.etq + "): ";
    var menor16 = e != null && e < 16;
    if (menor16 && E.noAsiste) {
      r.estado = "si";
      r.texto = base + "al ser menor de 16 años y no asistir a la escuela, sí actualiza rezago educativo.";
      return r;
    }
    var esc = E.escolaridad;
    if (!esc || esc === "sindato") {
      r.estado = "pend";
      r.texto = base + "requiere al menos " + c.req + (menor16 ? " (o, al ser menor de 16 años, asistir a la escuela)" : "") + "; registra la escolaridad de la persona solicitante para evaluar el rezago educativo.";
      return r;
    }
    var nivel = NIVEL_ESC[esc];
    var nombre = txtDe(ESCOLARIDAD, esc).toLowerCase();
    if (nivel < c.min) {
      r.estado = "si";
      r.texto = base + "requiere al menos " + c.req + "; con " + nombre + " sí actualiza rezago educativo.";
    } else {
      r.estado = "no";
      r.texto = base + "requiere al menos " + c.req + "; con " + nombre + " no actualiza rezago educativo" + (menor16 ? " por escolaridad (verifica además que asista a la escuela)" : "") + ".";
    }
    return r;
  }
  function sincronizarEdad() {
    var e = edadEfectiva();
    var i = E.ind.indexOf("mayor");
    if (e != null && e >= 60) {
      if (i < 0 && !E.mayorManualOff) { E.ind.push("mayor"); E.mayorAuto = true; }
    } else {
      E.mayorManualOff = false;
      if (E.mayorAuto && i >= 0) { E.ind.splice(i, 1); }
      E.mayorAuto = false;
    }
    var ev = evalRezago();
    var j = E.carencias.indexOf("edu");
    if (ev.estado === "si") {
      if (j < 0 && !E.eduManualOff) { E.carencias.push("edu"); E.eduAuto = true; }
    } else {
      E.eduManualOff = false;
    }
  }
  function notasEdad() {
    var out = [];
    var e = edadEfectiva();
    var mayor = E.ind.indexOf("mayor") >= 0;
    if (e != null && e >= 60 && E.mayorAuto && mayor) out.push({ tono: "info", t: "Coherencia: con " + e + " años se marcó automáticamente “Persona adulta mayor (tercera edad)” en los factores interseccionales." });
    if (e != null && e >= 60 && !mayor) out.push({ tono: "warn", t: "Nota de coherencia: la edad registrada (" + e + " años) corresponde a una persona adulta mayor, pero la casilla “Persona adulta mayor (tercera edad)” fue desmarcada manualmente. Revísalo antes de concluir el análisis." });
    if (e != null && e < 60 && mayor) out.push({ tono: "warn", t: "Nota de coherencia: la casilla “Persona adulta mayor (tercera edad)” está marcada, pero la edad registrada es de " + e + " años (menor de 60). Revisa la edad o la casilla." });
    var ev = evalRezago();
    var edu = E.carencias.indexOf("edu") >= 0;
    if (ev.estado === "si" && E.eduAuto && edu) out.push({ tono: "info", t: "Coherencia: la evaluación por cohorte de nacimiento y escolaridad indica rezago educativo, por lo que se marcó automáticamente la carencia “Rezago educativo”." });
    if (ev.estado === "si" && !edu) out.push({ tono: "warn", t: "Nota de coherencia: la evaluación por cohorte de nacimiento y escolaridad indica que sí hay rezago educativo, pero la carencia “Rezago educativo” fue desmarcada manualmente. Revísalo antes de concluir el análisis." });
    if (ev.estado === "no" && edu) out.push({ tono: "warn", t: "Nota de coherencia: la carencia “Rezago educativo” está marcada, pero la evaluación por cohorte de nacimiento y escolaridad de la persona solicitante indica que no actualiza rezago educativo. Revisa si la marca obedece al rezago educativo de otros integrantes del hogar o a otra constancia del expediente." });
    return out;
  }
  function notasHTML(arr) {
    return arr.map(function (n) { return '<p class="ox-res ox-coher ox-coher-' + n.tono + '">' + esc(n.t) + "</p>"; }).join("");
  }
  function edadResHTML() {
    var ev = evalRezago();
    var tono = ev.estado === "si" ? "si" : ev.estado === "no" ? "no" : "pend";
    var etq = ev.estado === "si" ? "Sí actualiza rezago educativo" : ev.estado === "no" ? "No actualiza rezago educativo" : ev.estado === "pend" ? "Falta la escolaridad" : "Sin edad registrada";
    var rec = "";
    if (ev.estado === "si") {
      rec += '<p class="ox-rec-roja"><span class="ox-rec-badge">Recomendación por cohorte</span> ' + (E.carencias.indexOf("edu") >= 0 ? "Preseleccionado automáticamente <strong>Rezago educativo (Indicador II del artículo 36 de la LGDS)</strong> porque la escolaridad capturada queda por debajo del mínimo obligatorio de su cohorte de nacimiento (≤ 1981 primaria; 1982–1997 secundaria; ≥ 1998 media superior)." : "Se desmarcó manualmente <strong>Rezago educativo (Indicador II)</strong> pese a que la escolaridad es inferior al mínimo obligatorio de su cohorte: verifica y aclara la inconsistencia en el expediente.") + "</p>";
    }
    var em = edadEfectiva();
    if (em != null && em >= 60) {
      rec += '<p class="ox-rec-roja"><span class="ox-rec-badge">Recomendación por edad</span> Edad de ' + em + ' años: se activó <strong>Persona adulta mayor (60 años o más)</strong> como factor de vulnerabilidad interseccional.</p>';
    }
    return '<p class="ox-res ox-estudio-linea"><span class="ox-coh-badge ox-coh-' + tono + '">' + etq + "</span> " + esc(ev.texto) + "</p>" + rec + notasHTML(notasEdad());
  }
  function edadHTML() {
    var e = edadEfectiva();
    return '<div class="ox-edad" id="ox-edad-bl"><p class="ox-desag-t ox-edad-t">Edad y escolaridad de la persona solicitante <span>(rezago educativo por cohorte de nacimiento)</span></p>' +
      '<div class="ox-edad-grid">' +
        '<label class="ox-campo"><span>Edad de la persona solicitante (años)</span><input type="number" id="ox-edad" min="0" max="110" step="1" inputmode="numeric" placeholder="Ej. 64" value="' + esc(E.edad) + '"></label>' +
        '<label class="ox-campo"><span>Año de nacimiento <small>(estimado o exacto del expediente)</small></span><input type="number" id="ox-anio" min="1900" max="' + ANIO_ACTUAL + '" step="1" inputmode="numeric" placeholder="Ej. 1962" value="' + esc(E.anioNac) + '"></label>' +
        '<label class="ox-campo"><span>Escolaridad de la persona solicitante</span><select id="ox-escolaridad-edad"><option value="">Sin registrar</option>' +
          ESCOLARIDAD.map(function (x) { return '<option value="' + x.id + '"' + (E.escolaridad === x.id ? " selected" : "") + ">" + esc(x.t) + "</option>"; }).join("") + "</select></label>" +
      "</div>" +
      '<label class="ox-check ox-check-mini ox-noasiste" id="ox-noasiste-lb"' + (e != null && e < 16 ? "" : " hidden") + '><input type="checkbox" id="ox-noasiste"' + (E.noAsiste ? " checked" : "") + '><span><strong>Menor de 16 años que no asiste a la escuela</strong></span></label>' +
      '<p class="ox-desag-nota">Reglas de rezago educativo por periodo de nacimiento (metodología multidimensional de la pobreza): nacida hasta 1981, si no cuenta al menos con primaria completa; nacida entre 1982 y 1997, si no cuenta al menos con secundaria completa; nacida a partir de 1998, si no cuenta al menos con educación media superior completa (o, en menores de 16 años, si no asiste a la escuela). El año estimado se calcula respecto de ' + ANIO_ACTUAL + " y puede corregirse si el expediente contiene el año exacto.</p>" +
      '<div class="ox-guia-res" id="ox-edad-res" aria-live="polite">' + edadResHTML() + "</div></div>";
  }
  function edadTexto() {
    var p = [];
    var e = edadNum(), a = anioEfectivo();
    if (e != null) p.push("edad: " + e + " años");
    if (a != null) p.push("año de nacimiento: " + a + (E.anioManual && anioNum() != null ? " (dato del expediente)" : " (estimado)"));
    if (E.escolaridad) p.push("escolaridad: " + txtDe(ESCOLARIDAD, E.escolaridad).toLowerCase());
    if (e != null && e < 16 && E.noAsiste) p.push("menor de 16 años que no asiste a la escuela");
    return p.join("; ");
  }

  /* ------------------------------------------------------------------ */
  /* Desglose individual de cada dependiente económico                    */
  /* ------------------------------------------------------------------ */
  var ESC_DEP_MEN = [
    { id: "sin", t: "Sin escolaridad / primera infancia" },
    { id: "pre", t: "Preescolar" },
    { id: "pri", t: "Primaria" },
    { id: "sec", t: "Secundaria" },
    { id: "med", t: "Media superior" },
    { id: "noasiste", t: "En edad escolar sin asistir a la escuela" },
    { id: "sindato", t: "Sin dato" }
  ];
  var ESC_DEP_MAY = [
    { id: "sin", t: "Sin escolaridad" },
    { id: "pinc", t: "Primaria incompleta" },
    { id: "pcom", t: "Primaria completa" },
    { id: "sinc", t: "Secundaria incompleta" },
    { id: "scom", t: "Secundaria completa" },
    { id: "med", t: "Media superior" },
    { id: "sup", t: "Superior" },
    { id: "sindato", t: "Sin dato" }
  ];
  function nuevoDep() { return { esc: "", ing: "", monto: "" }; }
  function ajustarDeps() {
    E.depsMen = E.depsMen || []; E.depsMay = E.depsMay || [];
    while (E.depsMen.length < (E.depMen || 0)) E.depsMen.push(nuevoDep());
    if (E.depsMen.length > (E.depMen || 0)) E.depsMen.length = E.depMen || 0;
    while (E.depsMay.length < (E.depMay || 0)) E.depsMay.push(nuevoDep());
    if (E.depsMay.length > (E.depMay || 0)) E.depsMay.length = E.depMay || 0;
    /* Los dependientes menores de edad no reportan ingresos propios: se limpia cualquier dato previo */
    E.depsMen.forEach(function (d) { d.ing = ""; d.monto = ""; d.tieneIng = false; });
  }
  function listaDeps() {
    ajustarDeps();
    return E.depsMen.map(function (d, i) { return { d: d, tipo: "men", k: i }; }).concat(E.depsMay.map(function (d, i) { return { d: d, tipo: "may", k: i }; }));
  }
  function fmtMXN(n) { return "$" + Math.round(n).toLocaleString("es-MX") + " MXN"; }
  function montoNum(d) { if (d.ing !== "si") return null; var n = numO(String(d.monto).replace(/[^0-9.]/g, "")); return n != null && n >= 0 ? n : null; }
  function resumenDeps() {
    var L = listaDeps();
    var conIng = L.filter(function (x) { return x.tipo === "may" && x.d.ing === "si"; });
    var suma = 0, sinMonto = 0;
    conIng.forEach(function (x) { var m = montoNum(x.d); if (m == null) sinMonto++; else suma += m; });
    var noAsisten = E.depsMen.filter(function (d) { return d.esc === "noasiste"; }).length;
    var sinEsc = L.filter(function (x) { return !x.d.esc; }).length;
    var sinResp = L.filter(function (x) { return x.tipo === "may" && !x.d.ing; }).length;
    return { total: L.length, men: E.depsMen.length, may: E.depsMay.length, conIng: conIng.length, suma: suma, sinMonto: sinMonto, noAsisten: noAsisten, sinEsc: sinEsc, sinResp: sinResp };
  }
  function depEtiqueta(x, n) { return "Dependiente " + n + " · " + (x.tipo === "men" ? "Menor de edad" : "Mayor de edad"); }
  function depTexto(x) {
    var ops = x.tipo === "men" ? ESC_DEP_MEN : ESC_DEP_MAY;
    var t = "nivel de estudios: " + (x.d.esc ? txtDe(ops, x.d.esc).toLowerCase() : "sin registrar");
    if (x.tipo === "men") return t;
    if (x.d.ing === "si") { var m = montoNum(x.d); t += "; reporta ingresos propios" + (m != null ? " por " + fmtMXN(m) + " mensuales" : " (monto mensual sin registrar)"); }
    else if (x.d.ing === "no") t += "; no reporta ingresos propios";
    else t += "; ingresos propios sin registrar";
    return t;
  }
  function resumenDepsTexto() {
    var r = resumenDeps();
    if (!r.total) return "";
    var t = plural(r.men, "dependiente menor de edad", "dependientes menores de edad") + " y " + plural(r.may, "dependiente mayor de edad", "dependientes mayores de edad") + "; " + (r.conIng === 1 ? "1 reporta" : r.conIng + " reportan") + " ingresos propios; suma mensual de ingresos reportados por dependientes: " + fmtMXN(r.suma);
    if (r.sinMonto) t += " (" + plural(r.sinMonto, "dependiente con ingresos sin monto registrado", "dependientes con ingresos sin monto registrado") + ")";
    return t;
  }
  function notasDeps() {
    var out = [];
    var r = resumenDeps();
    if (!r.total) return out;
    if (E.sustento && r.conIng > 0) out.push({ tono: "warn", t: "Nota de coherencia: se marcó que la persona solicitante era el principal o único sustento económico del hogar, pero " + (r.conIng === 1 ? "un dependiente económico reporta" : r.conIng + " dependientes económicos reportan") + " ingresos propios (" + fmtMXN(r.suma) + " mensuales en total). Precisa en el expediente si la persona solicitante era el principal sustento (con ingresos complementarios de dependientes) y no el único, y valora el ingreso per cápita conjunto del hogar frente a la LPEI y la LPI." });
    if (r.noAsisten > 0) out.push({ tono: "warn", t: "Rezago educativo del hogar: " + (r.noAsisten === 1 ? "un dependiente menor de edad está" : r.noAsisten + " dependientes menores de edad están") + " en edad escolar sin asistir a la escuela, lo que debe reflejarse en la valoración del rezago educativo del hogar." });
    if (r.suma > 0 && (E.lgdsIngreso === "lpei" || E.lgdsIngreso === "lpi")) out.push({ tono: "info", t: "Coherencia con el Indicador 1: los dependientes reportan " + fmtMXN(r.suma) + " mensuales; verifica que el ingreso corriente per cápita del hogar frente a la LPEI y la LPI incluya estos ingresos." });
    if (r.suma > 0 && E.riesgo && E.riesgo.indexOf("patrimonio") >= 0) out.push({ tono: "warn", t: "Coherencia con las variables de riesgo: hay inconsistencias patrimoniales marcadas y los dependientes reportan ingresos propios; contrasta ambos datos con el estudio socioeconómico." });
    return out;
  }
  function depCardHTML(x, n) {
    var ops = x.tipo === "men" ? ESC_DEP_MEN : ESC_DEP_MAY;
    var id = x.tipo + "-" + x.k;
    return '<div class="ox-dep-card" data-tipo="' + x.tipo + '" data-k="' + x.k + '"><p class="ox-dep-t">' + depEtiqueta(x, n) + "</p>" +
      '<div class="ox-dep-grid">' +
        '<label class="ox-campo"><span>Nivel de estudios / situación escolar</span><select class="ox-dep-esc" data-tipo="' + x.tipo + '" data-k="' + x.k + '" aria-label="Nivel de estudios: ' + depEtiqueta(x, n) + '"><option value="">Sin registrar</option>' +
          ops.map(function (o) { return '<option value="' + o.id + '"' + (x.d.esc === o.id ? " selected" : "") + ">" + esc(o.t) + "</option>"; }).join("") + "</select></label>" +
        (x.tipo === "men" ? "" : '<div class="ox-dep-ing"><span class="ox-dep-preg" id="ox-dep-preg-' + id + '">¿Reporta ingresos propios?</span><div class="ox-seg" role="radiogroup" aria-labelledby="ox-dep-preg-' + id + '">' +
          seg("ox-dep-ing-" + id, "no", "No", x.d.ing === "no") + seg("ox-dep-ing-" + id, "si", "Sí", x.d.ing === "si") + "</div></div>") +
        (x.tipo !== "men" && x.d.ing === "si" ? '<label class="ox-campo ox-dep-monto"><span>Monto mensual estimado (MXN)</span><input type="number" class="ox-dep-monto-in" data-tipo="' + x.tipo + '" data-k="' + x.k + '" min="0" step="1" inputmode="decimal" placeholder="$ 3,500" value="' + esc(x.d.monto) + '" aria-label="Monto mensual estimado: ' + depEtiqueta(x, n) + '"></label>' : "") +
      "</div></div>";
  }
  function depsListaHTML() {
    var L = listaDeps();
    if (!L.length) return "";
    return '<div class="ox-deps" id="ox-deps"><p class="ox-desag-t ox-edad-t">Desglose por dependiente económico <span>(nivel de estudios de cada uno e ingresos propios solo de los dependientes mayores de edad)</span></p>' +
      L.map(function (x, i) { return depCardHTML(x, i + 1); }).join("") + "</div>";
  }
  function depsResHTML() {
    var r = resumenDeps();
    if (!r.total) return "";
    return '<div class="ox-deps-res" id="ox-deps-res"><p class="ox-res ox-res-info"><strong>Resumen de dependientes económicos:</strong> ' + esc(resumenDepsTexto()) + ".</p>" + notasHTML(notasDeps()) + "</div>";
  }
  function depsFichaHTML() {
    var L = listaDeps();
    if (!L.length) return "";
    return '<div class="ox-deps-ficha" id="ox-deps-ficha"><p><strong>Desglose por dependiente económico:</strong></p>' +
      lista(L.map(function (x, i) { return esc(depEtiqueta(x, i + 1) + ": " + depTexto(x)) + "."; })) +
      '<p class="ox-res ox-res-info"><strong>Resumen de dependientes económicos:</strong> ' + esc(resumenDepsTexto()) + ".</p>" + notasHTML(notasDeps()) + "</div>";
  }
  function depsChecklistTexto() {
    var L = listaDeps();
    if (!L.length) return "";
    return " Desglose: " + L.map(function (x, i) { return depEtiqueta(x, i + 1) + ": " + depTexto(x); }).join(". ") + ". Resumen: " + resumenDepsTexto() + "." +
      notasDeps().map(function (n) { return " " + n.t; }).join("");
  }

  function eduDepsHTML() {
    var L = listaDeps();
    if (!L.length) return '<p class="ox-desag-nota">Registra los dependientes económicos en “Composición familiar” para desglosar aquí el nivel de estudios de cada uno.</p>';
    var r = resumenDeps();
    return '<ul class="ox-lista ox-edu-deps-lista">' + L.map(function (x, i) { var ops = x.tipo === "men" ? ESC_DEP_MEN : ESC_DEP_MAY; return "<li>" + esc(depEtiqueta(x, i + 1) + ": " + (x.d.esc ? txtDe(ops, x.d.esc).toLowerCase() : "nivel de estudios sin registrar")) + "</li>"; }).join("") + "</ul>" +
      (r.noAsisten > 0 ? '<p class="ox-res ox-coher ox-coher-warn">Rezago educativo del hogar: ' + (r.noAsisten === 1 ? "un dependiente menor de edad está" : r.noAsisten + " dependientes menores de edad están") + " en edad escolar sin asistir a la escuela.</p>" : "");
  }

  /* Desagregación del Indicador 1 · Bienestar económico */
  function ingresoDesagTexto() {
    var p = [];
    if (E.ambito) p.push("ámbito geográfico del umbral: " + txtDe(AMBITOS, E.ambito).toLowerCase());
    if (E.laboral) p.push("situación laboral o fuente de ingreso previa a la detención: " + txtDe(LABORAL, E.laboral).toLowerCase());
    if (E.respaldoIng.length) p.push("respaldo del ingreso en el expediente: " + listaDe(RESPALDO_ING, E.respaldoIng).map(function (t) { return t.toLowerCase(); }).join("; "));
    return p.join("; ");
  }
  function ingresoDesagHTML() {
    var abierto = !!(E.ambito || E.laboral || E.respaldoIng.length);
    return '<details class="ox-desag ox-desag-ing" id="ox-desag-ing"' + (abierto ? " open" : "") + '><summary>Desagregar parámetros del ingreso</summary>' +
      '<p class="ox-desag-nota">Las líneas LPEI y LPI varían según el ámbito rural o urbano en la metodología oficial de medición multidimensional de la pobreza.</p>' +
      '<div class="ox-desag-bl"><p class="ox-desag-t">Ámbito geográfico del umbral</p><div class="ox-seg" role="radiogroup" aria-label="Ámbito geográfico del umbral">' +
        AMBITOS.map(function (x) { return seg("ox-ambito", x.id, esc(x.t), E.ambito === x.id); }).join("") + "</div></div>" +
      '<div class="ox-desag-bl"><label class="ox-campo"><span>Situación laboral / fuente de ingreso previa a la detención</span><select id="ox-laboral"><option value="">Sin registrar</option>' +
        LABORAL.map(function (x) { return '<option value="' + x.id + '"' + (E.laboral === x.id ? " selected" : "") + ">" + esc(x.t) + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="ox-desag-bl"><p class="ox-desag-t">Respaldo del ingreso en el expediente</p><div class="ox-checks">' +
        RESPALDO_ING.map(function (x) { return '<label class="ox-check ox-check-mini"><input type="checkbox" name="ox-respaldo" value="' + x.id + '"' + (E.respaldoIng.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong></span></label>"; }).join("") + "</div></div>" +
      "</details>";
  }

  /* Sub-variables de carencias sociales y contexto territorial */
  function subDesagHTML(id) {
    var on = marcadoInd(id);
    var sel = E.sub[id] || [];
    var x = indDe(id);
    var n = sel.length + (id === "edu" && E.escolaridad ? 1 : 0);
    var vis = on || id === "edu";
    var h = '<details class="ox-desag ox-subvars" id="ox-sub-' + id + '"' + (vis ? "" : " hidden") + (n || (id === "edu" && (edadCapturada() || E.escolaridad)) ? " open" : "") + '><summary>' + (id === "edu" ? "Escolaridad y rezago educativo por cohorte" : "Desagregar variables") + ' <span class="ox-desag-cont" id="ox-sub-cont-' + id + '">' + (n ? "(" + n + ")" : "") + "</span></summary>";
    if (id === "edu") {
      h += '<div class="ox-desag-bl"><label class="ox-campo"><span>Escolaridad de la persona solicitante</span><select id="ox-escolaridad"><option value="">Sin registrar</option>' +
        ESCOLARIDAD.map(function (e) { return '<option value="' + e.id + '"' + (E.escolaridad === e.id ? " selected" : "") + ">" + esc(e.t) + "</option>"; }).join("") + "</select></label></div>" +
        '<div class="ox-guia-res ox-edu-res" id="ox-edu-res" aria-live="polite">' + edadResHTML() + "</div>" +
        '<p class="ox-desag-t">Nivel de estudios / situación escolar de los dependientes económicos</p>' +
        '<div class="ox-guia-res ox-edu-deps" id="ox-edu-deps">' + eduDepsHTML() + "</div>";
    }
    h += '<div class="ox-checks ox-checks-1">' + SUBVARS[id].map(function (s) {
      return '<label class="ox-check ox-check-mini"><input type="checkbox" name="ox-sub-' + id + '" value="' + s.id + '"' + (sel.indexOf(s.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(s.t) + "</strong></span></label>";
    }).join("") + "</div>";
    h += '<p class="ox-desag-nota">Sub-variables de “' + esc(x.t) + "” según consten en el expediente; sirven para precisar la carencia y no modifican por sí solas el conteo de las seis carencias.</p></details>";
    return h;
  }
  function indicadorItemHTML(x, nombre) {
    var arr = nombre === "ox-car" ? E.carencias : E.territorial;
    var extraRec = "";
    if (nombre === "ox-car" && x.id === "edu" && evalRezago().estado === "si") {
      extraRec = '<span class="ox-rec-inline"><strong>Recomendación por cohorte:</strong> escolaridad inferior al mínimo obligatorio de la cohorte de nacimiento (CONEVAL / INEGI).</span>';
    }
    return '<div class="ox-ind-item' + (extraRec ? " ox-rec-item" : "") + '"><label class="ox-check"><input type="checkbox" name="' + nombre + '" value="' + x.id + '"' + (arr.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong><i class="ox-lgds-n">' + x.n + "</i>" + esc(x.t) + "</strong><small>" + esc(x.d) + "</small>" + extraRec + "</span></label>" + subDesagHTML(x.id) + "</div>";
  }
  function subTextoInd(id) {
    var x = indDe(id), p = [];
    if (id === "edu" && E.escolaridad) p.push("escolaridad de la persona solicitante: " + txtDe(ESCOLARIDAD, E.escolaridad).toLowerCase());
    var sel = subMarcadas(id);
    if (sel.length) p.push((id === "edu" ? "dependientes económicos: " : "") + listaDe(SUBVARS[id], sel).map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join("; "));
    return p.length ? x.n + ". " + x.t + " — " + p.join("; ") : "";
  }
  function subDesagregadasLista() {
    return CARENCIAS.concat(TERRITORIALES).filter(function (x) { return marcadoInd(x.id); }).map(function (x) { return subTextoInd(x.id); }).filter(Boolean);
  }
  function actualizarContSub(id) {
    var c = document.getElementById("ox-sub-cont-" + id); if (!c) return;
    var n = (E.sub[id] || []).length + (id === "edu" && E.escolaridad ? 1 : 0);
    c.textContent = n ? "(" + n + ")" : "";
  }
  function mostrarSub(id) {
    var d = document.getElementById("ox-sub-" + id); if (!d) return;
    var on = marcadoInd(id);
    d.hidden = !(on || id === "edu");
    if (on) d.open = true;
  }

  /* Autoadscripción indígena: constatación en el expediente */
  function autoAplicaIII() { return E.supuesto === "III" && (E.hipIII.indexOf("etnico") >= 0 || E.ind.indexOf("indigena") >= 0); }
  function autoAplicaIV() { return E.supuesto === "IV" && E.ivAuto === "si"; }
  function autoAplica() { return autoAplicaIII() || autoAplicaIV(); }
  function autoEstatus() {
    var n = E.autoConst.length;
    if (n >= 2) return { etq: "Autoadscripción con respaldo documental en el expediente", tono: "ok", txt: "Constan " + n + " fuentes de constatación de la autoadscripción, lo que fortalece el análisis integral." };
    if (n === 1) return { etq: "Autoadscripción con una constancia de respaldo", tono: "ok", txt: "Consta una fuente de constatación de la autoadscripción en el expediente." };
    return { etq: "Autoadscripción manifestada, sin constancias adicionales marcadas", tono: "neutro", txt: "La falta de constancias no impide reconocer la autoadscripción; pueden recabarse si obran o pueden solicitarse a la entidad federativa o a la comunidad." };
  }
  function autoResHTML() {
    var a = autoEstatus();
    return '<p class="ox-res ox-estudio-linea"><span class="ox-estudio-badge ox-estudio-' + a.tono + '">' + esc(a.etq) + "</span> " + esc(a.txt) + "</p>";
  }
  function autoHTML() {
    return '<div class="ox-auto" id="ox-auto"><p class="ox-sub">Constatación de la autoadscripción indígena <span>(checklist de respaldo documental)</span></p>' +
      '<p class="ox-nota">' + esc(NOTA_AUTO) + "</p>" +
      '<div class="ox-checks">' + AUTO_CONST.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-auto-c" value="' + x.id + '"' + (E.autoConst.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>"; }).join("") + "</div>" +
      '<div class="ox-guia-res" id="ox-auto-res" aria-live="polite">' + autoResHTML() + "</div></div>";
  }
  function refrescarAuto(anclaSel, despues) {
    var cont = document.getElementById("ox-auto");
    var aplica = E.paso === 4 && !E.corte && autoAplica();
    if (aplica && !cont) { var a = panelFlujo.querySelector(anclaSel); if (a) a.insertAdjacentHTML(despues, autoHTML()); }
    else if (!aplica && cont) cont.remove();
  }
  function autoTexto() {
    return E.autoConst.length ? listaDe(AUTO_CONST, E.autoConst).join("; ") : "sin constancias de respaldo marcadas";
  }
  function autoFichaHTML() {
    if (!autoAplica()) return "";
    return '<div class="ox-desag-ficha" id="ox-auto-ficha"><p><strong>Constatación de la autoadscripción indígena:</strong> ' + esc(autoTexto()) + ".</p>" + autoResHTML() + '<p class="ox-ref">' + esc(NOTA_AUTO) + "</p></div>";
  }

  /* Variables de riesgo penal y financiero */
  function riesgoAplica() { return ["I", "II", "III", "IV", "V", "VI"].indexOf(E.supuesto) >= 0; }
  function riesgoIndicios() { return E.riesgo.filter(function (r) { return r !== "ninguno"; }); }
  function riesgoTodosDescartados() {
    var sel = infSeleccionados();
    return riesgoIndicios().length > 0 && sel.length > 0 && sel.every(function (x) { return infResDe(x.id) === "descarta"; });
  }
  var TXT_RIESGO_DESCARTADO = "Se constató que no se identificaron nexos con la delincuencia organizada, grupos generadores de violencia ni operaciones con recursos de procedencia ilícita (ORPI).";
  function riesgoResHTML() {
    if (riesgoTodosDescartados()) {
      return '<p class="ox-res ox-estudio-linea"><span class="ox-estudio-badge ox-estudio-ok">Nexos descartados</span> ' + esc(TXT_RIESGO_DESCARTADO) + "</p>";
    }
    if (riesgoIndicios().length) {
      var inf = E.informes.length ? " Informes marcados para corroboración: " + listaDe(INFORMES, E.informes).join("; ") + "." : " Todavía no se ha marcado ningún informe interinstitucional para corroboración.";
      return '<p class="ox-res ox-res-riesgo"><strong>Variables de riesgo detectadas: concatenar antes de resolver el fondo.</strong> Se detectaron en el expediente, en la causa penal o en fuentes de contexto: ' + esc(listaDe(RIESGOS, riesgoIndicios()).map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join("; ")) + ". Estas variables deben concatenarse con los estudios socioeconómicos, con los informes que se soliciten a la SSPC / SSC y Fiscalía (FGR) o a la SHCP / UIF, y con las causales de exclusión del artículo 2 (en particular, delincuencia organizada) antes de resolver el fondo." + esc(inf) + "</p>" +
        (E.riesgo.indexOf("prensa") >= 0 ? '<p class="ox-res ox-res-warn ox-prensa-nota"><strong>Datos abiertos públicos o comunicados de prensa:</strong> ' + esc(NOTA_PRENSA) + "</p>" : "");
    }
    if (E.riesgo.indexOf("ninguno") >= 0) return '<p class="ox-res ox-estudio-linea"><span class="ox-estudio-badge ox-estudio-ok">Sin variables de riesgo penal o financiero detectadas</span> El expediente y la causa penal no muestran indicios que deban concatenarse con el resto del análisis.</p>';
    return '<p class="ox-res">Marca las variables de riesgo detectadas o confirma que no se detectó ninguna.</p>';
  }
  /* Motor inteligente de alertas y preselecciones por correlación / cohorte */
  function computeAutoRecs() {
    var recs = { sspc: [], shcp: [], nuevoEstudio: [], edu: [], mayor: [], ivAcceso: [], indigena: [] };
    var alertas = [];
    function add(clave, disparador, accion, razon) {
      if (recs[clave].indexOf(razon) < 0) recs[clave].push(razon);
      alertas.push({ clave: clave, disparador: disparador, accion: accion, razon: razon });
    }
    var rDO = E.riesgo.indexOf("do") >= 0;
    var rPrensa = E.riesgo.indexOf("prensa") >= 0;
    var rOrpi = E.riesgo.indexOf("orpi") >= 0;
    var rPat = E.riesgo.indexOf("patrimonio") >= 0;
    if (rDO || rPrensa) {
      var dispDO = rDO && rPrensa ? "Indicios de delincuencia organizada / grupos delictivos y notas en datos abiertos o prensa" : rDO ? "Indicios de relación con delincuencia organizada o grupos generadores de violencia" : "Datos abiertos públicos o comunicados de prensa con presuntos vínculos delictivos";
      var razDO = "Preseleccionado como recomendación por indicios de delincuencia organizada o grupos generadores de violencia.";
      add("sspc", dispDO, "Informe a SSPC / SSC y Fiscalía (FGR) (inteligencia, seguridad pública y antecedentes ministeriales)", razDO);
    }
    if (rOrpi || rPat || rPrensa) {
      var dispOrpi = rOrpi ? "Indicios de ORPI (lavado de dinero)" : rPat ? "Inconsistencias patrimoniales o financieras frente a la pobreza alegada" : "Datos abiertos públicos o comunicados de prensa con mención de ORPI";
      var razOrpi = "Preseleccionado como recomendación por indicios de ORPI (lavado de dinero) o inconsistencias patrimoniales.";
      add("shcp", dispOrpi, "Informe a SHCP / UIF (inteligencia financiera / ORPI)", razOrpi);
    }
    if (E.supuesto === "III") {
      var cl = clasificarLGDS();
      var pob = E.hipIII.indexOf("pobreza") >= 0 || E.hipIII.indexOf("etnico") >= 0 || cl.clave === "extrema" || cl.clave === "moderada" || cl.clave === "carencias" || cl.clave === "ingresos";
      var infra = mediosInfra();
      var vol = volumenMedios();
      var volAlto = vol.capturado && vol.federal;
      if (infra.length && E.titularidad === "propia" && pob) {
        var razProp = "Preseleccionado como recomendación por infraestructura logística o vehículo a nombre propio incompatible con la pobreza o vulnerabilidad alegada.";
        add("shcp", "Infraestructura (" + mediosListaTxt() + ") a nombre propio + pobreza/vulnerabilidad alegada", "Informe a SHCP / UIF (verificación patrimonial y ORPI)", razProp);
        add("nuevoEstudio", "Infraestructura a nombre propio frente a pobreza/vulnerabilidad alegada", "Practicar un nuevo estudio socioeconómico en contraste", "Preseleccionado como recomendación para contrastar la titularidad patrimonial con la condición de pobreza o vulnerabilidad alegada.");
      }
      if (volAlto && infra.length) {
        var razVol = "Preseleccionado como recomendación por cantidad igual o superior al umbral federal del artículo 474 de la LGS con infraestructura logística.";
        add("shcp", "Cantidad ≥ umbral federal (art. 474 LGS) + infraestructura logística", "Informe a SHCP / UIF (verificación financiera)", razVol);
      }
      if (pob && (rPat || rOrpi)) {
        add("nuevoEstudio", "Inconsistencias patrimoniales / ORPI + pobreza o vulnerabilidad alegada", "Practicar un nuevo estudio socioeconómico en contraste", "Preseleccionado como recomendación para subsanar inconsistencias patrimoniales o financieras frente al estudio socioeconómico inicial.");
      }
      var ev = evalRezago();
      if (ev.estado === "si") {
        add("edu", "Cohorte de nacimiento y escolaridad capturada (CONEVAL / INEGI)", "Rezago educativo (Indicador II del artículo 36 de la LGDS)", "Activado por cohorte de nacimiento: la escolaridad queda por debajo del mínimo obligatorio (≤ 1981 primaria; 1982–1997 secundaria; ≥ 1998 media superior).");
      }
      var em = edadEfectiva();
      if (em != null && em >= 60) {
        add("mayor", "Edad capturada (" + em + " años)", "Persona adulta mayor (60 años o más)", "Activado automáticamente por edad ≥ 60 años como factor de vulnerabilidad interseccional.");
      }
    }
    if (E.supuesto === "IV") {
      var dispIV = E.ivAuto === "si" ? "Fracción IV + autoadscripción indígena confirmada" : "Selección de Fracción IV (personas indígenas)";
      add("ivAcceso", dispIV, "Verificación obligatoria de intérprete/traductor y defensor con conocimiento de lengua y cultura", "Recomendación obligatoria en Fracción IV: verificar expresamente en autos si existió intérprete y persona defensora con conocimiento de lengua y cultura.");
    }
    if (E.supuesto === "III" && E.hipIII.indexOf("etnico") >= 0) {
      add("indigena", "Inciso b) Persona perteneciente a pueblo o comunidad indígena o afromexicana", "Factor interseccional: Pertenencia a pueblo o comunidad indígena o afromexicana", "Correlación automática: al marcar el inciso b) de la Fracción III se activa también el factor interseccional de pertenencia indígena o afromexicana y los criterios de autoadscripción (Bloque C.3).");
    }
    return { recs: recs, alertas: alertas };
  }

  function applyAutoRecommendations() {
    var ar = computeAutoRecs();
    var recs = ar.recs;
    var cambioInf = false, cambioNuevo = false;
    ["sspc", "shcp"].forEach(function (id) {
      if (recs[id].length && !E.autoDismissed["inf_" + id] && E.informes.indexOf(id) < 0) {
        E.informes.push(id);
        cambioInf = true;
      }
    });
    if (E.supuesto === "III" && recs.nuevoEstudio.length && !E.autoDismissed.nuevoEstudio && !E.nuevoEstudio) {
      E.nuevoEstudio = true;
      cambioNuevo = true;
    }
    // Sync DOM if we are in Paso 4
    if (E.paso === 4 && !E.terminado && !E.corte) {
      var infDet = document.getElementById("ox-informes");
      if (infDet) {
        if (cambioInf || E.informes.length) infDet.open = true;
        var wrap = infDet.querySelector(".ox-checks");
        if (wrap) wrap.innerHTML = informesChecksHTML();
        refrescarInfRes();
        var rgr = document.getElementById("ox-riesgo-res"); if (rgr) rgr.innerHTML = riesgoResHTML();
      }
      var neWrap = document.getElementById("ox-nuevo-est");
      if (neWrap && E.supuesto === "III") {
        var neChk = document.getElementById("ox-nuevo-estudio");
        if (neChk) neChk.checked = !!E.nuevoEstudio;
        var neSub = document.getElementById("ox-nuevo-est-sub");
        if (neSub) neSub.hidden = !E.nuevoEstudio;
        neWrap.classList.toggle("ox-rec-item", recs.nuevoEstudio.length > 0);
        var neRecEl = neWrap.querySelector(".ox-rec-nuevo-slot");
        if (neRecEl) neRecEl.innerHTML = recs.nuevoEstudio.length ? '<span class="ox-rec-inline"><strong>Recomendación activada:</strong> ' + esc(recs.nuevoEstudio[0]) + "</span>" : "";
        var er = document.getElementById("ox-estudios-res"); if (er) er.innerHTML = estudiosResHTML();
        if (cambioNuevo) {
          var cz = document.getElementById("ox-contraste-zona");
          if (cz) cz.outerHTML = contrasteZonaHTML();
          else { var lg = document.getElementById("ox-lgds"); if (lg) lg.insertAdjacentHTML("afterend", contrasteZonaHTML()); }
        }
      }
      refrescarAutoAlertas();
    }
    if (recs.indigena && recs.indigena.length) {
      if (E.ind.indexOf("indigena") < 0) E.ind.push("indigena");
      var cbInd = panelFlujo.querySelector('input[name="ox-ind"][value="indigena"]');
      if (cbInd) {
        cbInd.checked = true;
        var lbInd = cbInd.closest(".ox-check");
        if (lbInd) lbInd.classList.add("ox-rec-item");
      }
    } else {
      var cbInd0 = panelFlujo.querySelector('input[name="ox-ind"][value="indigena"]');
      if (cbInd0 && cbInd0.closest(".ox-check")) cbInd0.closest(".ox-check").classList.remove("ox-rec-item");
    }
    return ar;
  }

  function autoAlertasBannerHTML() {
    var ar = computeAutoRecs();
    if (!ar.alertas.length) return "";
    return '<aside class="ox-auto-alertas" role="alert"><div class="ox-auto-al-cab"><span class="ox-auto-al-ico" aria-hidden="true">!</span><div><p class="ox-auto-al-t">Alertas de preselecciones inteligentes activas (' + ar.alertas.length + ')</p><p class="ox-auto-al-sub">El explorador detectó variables correlacionadas y activó o recomendó automáticamente las siguientes diligencias para evitar un análisis incompleto. Puedes desmarcar una casilla si justificadamente no aplica en el expediente.</p></div></div><ul class="ox-auto-al-lista">' +
      ar.alertas.map(function (a) {
        var desm = (a.clave === "sspc" || a.clave === "shcp") ? !!E.autoDismissed["inf_" + a.clave] : a.clave === "nuevoEstudio" ? !!E.autoDismissed.nuevoEstudio : false;
        return '<li><span class="ox-rec-badge">' + (desm ? "Desmarcada manualmente" : "Preseleccionada") + '</span> <strong>' + esc(a.accion) + '</strong> — <em>Disparador:</em> ' + esc(a.disparador) + '. <span class="ox-auto-al-raz">' + esc(a.razon) + "</span></li>";
      }).join("") + "</ul></aside>";
  }
  function refrescarAutoAlertas() {
    var el = document.getElementById("ox-auto-alertas");
    if (el) el.innerHTML = autoAlertasBannerHTML();
  }
  function informesChecksHTML() {
    var recs = computeAutoRecs().recs;
    return INFORMES.map(function (x) {
      var r = recs[x.id] || [];
      var badge = r.length ? '<span class="ox-rec-inline"><strong>Recomendación activada:</strong> ' + esc(r[0]) + "</span>" : "";
      return '<label class="ox-check' + (r.length ? " ox-rec-item" : "") + '"><input type="checkbox" name="ox-informe" value="' + x.id + '"' + (E.informes.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small>" + badge + "</span></label>";
    }).join("");
  }

  function riesgoHTML() {
    return '<div class="ox-guia ox-riesgo" id="ox-riesgo"><p class="ox-sub">Variables de riesgo penal y financiero <span>(concatenación con el expediente y la causa penal · verificación obligatoria)</span></p>' +
      '<p class="ox-lgds-intro">Este bloque responde a los casos en que, durante el análisis del expediente de la solicitud de Amnistía, se detectan inconsistencias en la solicitud y en los estudios socioeconómicos. Cuando ello ocurre, es necesario contrastar esas inconsistencias con las constancias de la causa penal, con datos abiertos públicos o comunicados de prensa y, en su caso, con los informes que se soliciten a la SSPC / SSC y Fiscalía (FGR) y a la SHCP / UIF, antes de concatenarlas con el resto del análisis.</p>' +
      '<div class="ox-checks ox-checks-1">' + RIESGOS.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-riesgo" value="' + x.id + '"' + (E.riesgo.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong></span></label>"; }).join("") +
      '<label class="ox-check"><input type="checkbox" name="ox-riesgo" value="ninguno"' + (E.riesgo.indexOf("ninguno") >= 0 ? " checked" : "") + '><span><strong>Sin variables de riesgo penal o financiero detectadas en el expediente</strong></span></label></div>' +
      '<details class="ox-desag ox-informes" id="ox-informes"' + (E.informes.length || riesgoIndicios().length ? " open" : "") + '><summary>Informes interinstitucionales para corroboración y concatenación</summary>' +
      '<div class="ox-checks ox-checks-1">' + informesChecksHTML() + "</div>" + infResultadosHTML() + "</details>" +
      '<div class="ox-guia-res" id="ox-riesgo-res" aria-live="polite">' + riesgoResHTML() + "</div></div>";
  }
  function riesgoTexto() {
    if (riesgoTodosDescartados()) return TXT_RIESGO_DESCARTADO;
    var t;
    if (riesgoIndicios().length) t = "variables detectadas: " + listaDe(RIESGOS, riesgoIndicios()).map(function (x) { return x.charAt(0).toLowerCase() + x.slice(1); }).join("; ");
    else if (E.riesgo.indexOf("ninguno") >= 0) t = "sin variables de riesgo penal o financiero detectadas en el expediente";
    else t = "sin revisión registrada";
    t += ". Informes interinstitucionales marcados: " + (E.informes.length ? listaDe(INFORMES, E.informes).join("; ") : "ninguno");
    var irt = infResultadosTexto(); if (irt) t += ". " + irt;
    return t;
  }
  function riesgoFichaHTML() {
    if (!riesgoAplica()) return "";
    if (riesgoTodosDescartados()) {
      return '<div class="ox-desag-ficha" id="ox-riesgo-ficha"><p><strong>Variables de riesgo penal y financiero:</strong> ' + esc(TXT_RIESGO_DESCARTADO) + "</p></div>";
    }
    var rt = riesgoTexto();
    return '<div class="ox-desag-ficha" id="ox-riesgo-ficha"><p><strong>Variables de riesgo penal y financiero:</strong> ' + esc(rt) + (/\.$/.test(rt) ? "" : ".") + "</p>" + riesgoResHTML() + "</div>";
  }


  /* ------------------------------------------------------------------ */
  /* Art. 9 · Amnistía Directa: variables de análisis                     */
  /* ------------------------------------------------------------------ */
  var AD_REQ = [
    { id: "elementos", t: "Aportación de elementos comprobables que resulten útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano", d: "Artículo 9, fracción I, de la Ley de Amnistía." },
    { id: "situacion", t: "Confirmación de la situación jurídica de la persona (acción penal en curso, proceso o sentencia)", d: "Artículo 9, fracción II, de la Ley de Amnistía." },
    { id: "comisiones", t: "Necesidad de crear comisiones especiales o grupos técnicos interinstitucionales para el análisis y la verificación del caso", d: "La Secretaría Técnica puede crear grupos de trabajo para integrar y verificar el expediente." },
    { id: "informacion", t: "Necesidad de solicitar información o corroboración a autoridades competentes", d: "FGR, PJF, SSPC, comisiones de búsqueda o de la verdad, CNDH, CEAV o fiscalías estatales." }
  ];
  var AD_REL = [
    { id: "medios", t: "Caso mencionado recurrentemente en medios de comunicación de alcance nacional o internacional" },
    { id: "mananera", t: "Caso referido o planteado en la conferencia matutina presidencial (“la mañanera”) o en la agenda pública del Ejecutivo Federal" },
    { id: "trascendente", t: "Caso cuyo esclarecimiento resulta trascendente conforme a los supuestos normativos", d: "Verdad de los hechos en asuntos de alto impacto institucional, violaciones graves a derechos humanos o cadenas de responsabilidad aún no esclarecidas." }
  ];
  var AD_EJEMPLOS = "Ejemplos orientadores de casos susceptibles de análisis: asuntos de grave trascendencia nacional con investigación abierta o comisión especial, y casos con cobertura recurrente en medios o planteados en conferencias oficiales en los que una persona procesada o sentenciada ofrezca información verificable para esclarecer la verdad de los hechos.";
  /* ------------------------------------------------------------------ */
  /* Art. 9 · Amnistía Directa: filtros de entrada y notoria improcedencia */
  /* ------------------------------------------------------------------ */
  var AD_COMP = [
    { id: "federal", t: "Delito del orden federal (juzgado federal o causa federal)", d: "La causa penal está radicada ante un juzgado o tribunal del orden federal." },
    { id: "comun", t: "Delito exclusivo del fuero común (juzgado local)", d: "La causa penal se sigue exclusivamente ante tribunales de una entidad federativa." },
    { id: "pendiente", t: "Sin constancia aún / por verificar", d: "Todavía no obra en el expediente la constancia que permita identificar el fuero de la causa." }
  ];
  var AD_ACCION = [
    { id: "si", t: "Sí (acción penal ejercida, proceso penal en curso o sentencia)", d: "Existe acción penal ejercida, proceso penal en curso o sentencia respecto de la persona interesada." },
    { id: "no", t: "No existe acción penal, proceso ni sentencia", d: "No consta que se haya ejercido acción penal ni que la persona esté procesada o sentenciada." },
    { id: "pendiente", t: "Sin constancia aún / por verificar", d: "Todavía no obra el informe de situación jurídica actualizada de la autoridad judicial, ministerial o penitenciaria." }
  ];
  var AD_FECHA = [
    { id: "antes", t: "Antes del 23 de abril de 2020 (antes de la entrada en vigor de la Ley de Amnistía)", d: "Hechos cometidos hasta el 22 de abril de 2020." },
    { id: "franja", t: "Entre el 23 de abril de 2020 (inclusive) y el 14 de junio de 2024 (franja intermedia entre la vigencia de la Ley y la del artículo 9)", d: "Hechos cometidos desde la entrada en vigor de la Ley de Amnistía y antes de la entrada en vigor del artículo 9." },
    { id: "vigor", t: "El 15 de junio de 2024 (misma fecha de entrada en vigor del artículo 9) o con posterioridad", d: "Hechos cometidos el mismo día en que entró en vigor la adición del artículo 9 o después." },
    { id: "pendiente", t: "Sin constancia de fecha de los hechos / por verificar", d: "Todavía no obran las constancias de la causa penal que precisen la fecha de comisión." }
  ];
  var AD_REINC = [
    { id: "no", t: "No es reincidente respecto del delito", d: "No hay condena previa por sentencia ejecutoria por el mismo delito en las condiciones del artículo 20 del Código Penal Federal." },
    { id: "si", t: "Sí es reincidente respecto del delito", d: "Hay condena previa por sentencia ejecutoria por el mismo delito, dentro del término legal." },
    { id: "pendiente", t: "Sin constancia de antecedentes penales federales (OADPRS) / por verificar", d: "Todavía no obra el informe de antecedentes penales del Órgano Administrativo Desconcentrado Prevención y Reinserción Social." }
  ];
  var AD_ATRIB = [
    { id: "idoneidad", t: "Idoneidad", d: "Que sea pertinente y adecuada para los fines de la investigación, garantizando que exista relación entre la información aportada y el hecho de relevancia nacional." },
    { id: "trascendencia", t: "Trascendencia", d: "Que aporte datos, indicios o elementos relevantes que permitan lograr avances en la investigación y el esclarecimiento de los hechos." },
    { id: "veracidad", t: "Veracidad", d: "Que los datos proporcionados coincidan con la realidad, fiel a la verdad, sin alteraciones, y basada en hechos reales y comprobados." },
    { id: "verificabilidad", t: "Verificabilidad", d: "Que la información pueda ser sometida a comprobación y de la cual pueda corroborarse su autenticidad." },
    { id: "oportunidad", t: "Oportunidad", d: "Que se presente en un momento en el que aún sea factible su uso para la investigación, el esclarecimiento de los hechos y, en su caso, la determinación de la probable responsabilidad." }
  ];
  var AD_REP = [
    { id: "si", t: "Sí se contemplaron", d: "El expediente prevé medidas de reparación del daño, garantías de no repetición y el respeto a los derechos de la víctima u ofendido." },
    { id: "parcial", t: "Se contemplaron parcialmente o están por definirse", d: "Hay medidas en estudio, pero aún no se precisan la reparación del daño o las garantías de no repetición." },
    { id: "no", t: "No se contemplaron", d: "No consta que se hayan previsto medidas de reparación del daño ni garantías de no repetición." },
    { id: "pendiente", t: "Sin constancia aún / por verificar", d: "Todavía no obra información suficiente sobre las víctimas u ofendidos y la reparación del daño." }
  ];
  var AD_NOTA_ART2 = "En Amnistía Directa (Reforma 2024) no aplica el artículo 2 de la Ley de Amnistía por disposición expresa del artículo 9, pero por técnica jurídica y competencia constitucional sí deben verificarse los siguientes filtros previos.";
  var AD_J = {
    comun: "Por el artículo 73, fracción XXII, de la Constitución Política de los Estados Unidos Mexicanos, una ley federal de Amnistía solo abarca delitos de competencia de los tribunales de la Federación; además, el Lineamiento Décimo Segundo, fracción II, de los Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa (DOF 04/06/2025) exige señalar la causa penal y el juzgado federal en que está radicada. Por ello, si el delito es exclusivo del fuero común, la solicitud de Amnistía Directa (Reforma 2024) resulta notoriamente improcedente.",
    accion: "El artículo 9, fracción II, de la Ley de Amnistía y el Lineamiento Décimo Sexto, fracción II, de los Lineamientos de Amnistía Directa (DOF 04/06/2025) exigen acreditar que se ha ejercido acción penal o que la persona se encuentra procesada o sentenciada. Si no existe acción penal, proceso ni sentencia, la solicitud de Amnistía Directa (Reforma 2024) resulta notoriamente improcedente.",
    vigor: "Los hechos cometidos el 15 de junio de 2024, misma fecha de entrada en vigor del artículo 9, o con posterioridad, son causal de notoria improcedencia. El artículo 1 de la Ley de Amnistía establece que solo comprende delitos cometidos antes de la fecha de entrada en vigor, por lo que el mismo día de inicio de vigencia y los posteriores quedan excluidos. La Suprema Corte de Justicia de la Nación ha sostenido que la Amnistía, por su naturaleza, no puede amparar delitos futuros ni operar como impunidad anticipada (tesis de Registro digital 313614, Primera Sala, 5a. Época). Además, el Lineamiento Décimo Noveno de los Lineamientos de Amnistía Directa (DOF 04/06/2025) prohíbe que la determinación sea incentivo para la impunidad.",
    franja: "Franja intermedia (del 23 de abril de 2020, inclusive, al 14 de junio de 2024): existe una tensión interpretativa. Bajo la regla literal del artículo 1, que exige hechos anteriores al 23 de abril de 2020, incluso los cometidos el propio 23 de abril de 2020 quedarían fuera, por lo que habría causal de improcedencia. Bajo la vigencia de la adición del artículo 9 (15 de junio de 2024), se argumentaría que la Amnistía Directa (Reforma 2024) abarca los hechos previos a esa reforma. Por tanto, esta franja no descarta automáticamente la solicitud, pero activa una alerta jurídica de motivación reforzada y riesgo de impugnación: la determinación debe explicar cuál de las dos lecturas adopta y por qué.",
    reinc: "La reincidencia opera como causal de notoria improcedencia por técnica jurídica. El artículo 9 únicamente declaró inaplicable de forma expresa el artículo 2 de la Ley de Amnistía, sin excluir el artículo 1, cuyo párrafo primero exige “siempre que no sean reincidentes respecto del delito por el que están indiciadas o sentenciadas”. Además, el Lineamiento Décimo Noveno (DOF 04/06/2025) prohíbe que la Amnistía Directa (Reforma 2024) sea incentivo para la impunidad o genere un ambiente de inseguridad.",
    reincDebate: "Nota técnica: como los Lineamientos de junio de 2025 (Décimo Sexto y Décimo Noveno) no enlistan literalmente la no reincidencia entre sus requisitos de procedencia, existe debate doctrinal y operativo sobre si, en casos excepcionales del artículo 9, la reincidencia debe operar como corte automático o como impedimento que exige motivación reforzada. En este explorador, marcar “Sí es reincidente respecto del delito” activa la improcedencia objetiva / notoria por lectura sistemática del artículo 1.",
    pendComp: "Sin constancia del fuero: la competencia federal queda como variable clave pendiente; se recomienda diferir la determinación hasta contar con las constancias de la causa penal y del juzgado en que está radicada.",
    pendAccion: "Sin constancia de la situación jurídica: la existencia de acción penal, proceso o sentencia queda como variable clave pendiente; se recomienda diferir la determinación hasta contar con el informe de situación jurídica actualizada.",
    pendFecha: "Sin constancia de la fecha de los hechos: la temporalidad queda como variable clave pendiente; se recomienda diferir la determinación hasta contar con las constancias de la causa penal que precisen la fecha de comisión.",
    pendReinc: "Sin constancia de antecedentes penales federales (OADPRS): la reincidencia queda como variable clave pendiente; se recomienda diferir la determinación hasta contar con la constancia del OADPRS."
  };
  function adEsDirecta() { return E.via === "directa" || E.supuesto === "AD"; }
  function adDuras() {
    var d = [];
    if (E.adComp === "comun") d.push({ k: "comun", t: "Competencia federal", txt: "el delito es exclusivo del fuero común (juzgado local), fuera de la competencia de los tribunales de la Federación", j: AD_J.comun });
    if (E.adAccion === "no") d.push({ k: "accion", t: "Acción penal, proceso o sentencia", txt: "no existe acción penal ejercida, proceso penal ni sentencia (artículo 9, fracción II)", j: AD_J.accion });
    if (E.adFecha === "vigor") d.push({ k: "vigor", t: "Vigencia / entrada en vigor", txt: "los hechos se cometieron el 15 de junio de 2024, misma fecha de entrada en vigor del artículo 9, o con posterioridad", j: AD_J.vigor });
    if (E.adReinc === "si") d.push({ k: "reinc", t: "Reincidencia respecto del delito", txt: "existe reincidencia respecto del delito (artículo 1, párrafo primero, aplicable por lectura sistemática, pues el artículo 9 solo inaplicó expresamente el artículo 2)", j: AD_J.reinc });
    return d;
  }
  function adCallout(tono, titulo, parrafos) {
    return '<div class="ox-ad-call ox-ad-call-' + tono + '" role="' + (tono === "no" ? "alert" : "note") + '"><p class="ox-ad-call-t">' + esc(titulo) + "</p>" + parrafos.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
  }
  function adJustCompHTML() {
    if (E.adComp === "comun") return adCallout("no", "Notoria improcedencia · fuero común", [AD_J.comun]);
    if (E.adComp === "pendiente") return adCallout("pend", "Variable clave pendiente · competencia federal", [AD_J.pendComp]);
    if (E.adComp === "federal") return adCallout("ok", "Competencia federal verificada", ["La causa penal corresponde a un juzgado o tribunal del orden federal, conforme al artículo 73, fracción XXII, constitucional y al Lineamiento Décimo Segundo, fracción II (DOF 04/06/2025)."]);
    return "";
  }
  function adJustAccionHTML() {
    if (E.adAccion === "no") return adCallout("no", "Notoria improcedencia · sin acción penal, proceso ni sentencia", [AD_J.accion]);
    if (E.adAccion === "pendiente") return adCallout("pend", "Variable clave pendiente · situación jurídica", [AD_J.pendAccion]);
    if (E.adAccion === "si") return adCallout("ok", "Situación jurídica comprendida", ["Consta acción penal ejercida, proceso penal en curso o sentencia, conforme al artículo 9, fracción II, de la Ley de Amnistía y al Lineamiento Décimo Sexto, fracción II (DOF 04/06/2025)."]);
    return "";
  }
  function adJustFechaHTML() {
    if (E.adFecha === "vigor") return adCallout("no", "Notoria improcedencia · hechos cometidos en la misma fecha de entrada en vigor del artículo 9 o con posterioridad", [AD_J.vigor]);
    if (E.adFecha === "franja") return adCallout("alerta", "Alerta jurídica · tensión interpretativa y motivación reforzada (no descarta automáticamente)", [AD_J.franja]);
    if (E.adFecha === "pendiente") return adCallout("pend", "Variable clave pendiente · fecha de comisión de los hechos", [AD_J.pendFecha]);
    if (E.adFecha === "antes") return adCallout("ok", "Temporalidad verificada", ["Los hechos son anteriores al 23 de abril de 2020, por lo que no se actualiza la causal de notoria improcedencia por vigencia ni la tensión interpretativa de la franja intermedia."]);
    return "";
  }
  function adJustReincHTML() {
    if (E.adReinc === "si") return adCallout("no", "Improcedencia objetiva / notoria · reincidencia respecto del delito", [AD_J.reinc, AD_J.reincDebate]);
    if (E.adReinc === "pendiente") return adCallout("pend", "Variable clave pendiente · antecedentes penales federales (OADPRS)", [AD_J.pendReinc]);
    if (E.adReinc === "no") return adCallout("ok", "Sin reincidencia respecto del delito", ["No se actualiza el requisito de no reincidencia del artículo 1, párrafo primero, de la Ley de Amnistía."]);
    return "";
  }
  function adGrupoHTML(letra, titulo, nombre, arr, val, just) {
    return '<fieldset class="ox-ad-filtro"><legend class="ox-sub">' + letra + ") " + esc(titulo) + "</legend>" +
      '<div class="ox-ops" role="radiogroup" aria-label="' + esc(titulo) + '">' + arr.map(function (x) { return opcion(nombre, x.id, esc(x.t), esc(x.d), val === x.id); }).join("") + "</div>" +
      '<div class="ox-ad-just" id="' + nombre + '-just" aria-live="polite">' + just() + "</div></fieldset>";
  }
  function pasoADFiltros() {
    return '<div id="ox-ad-filtros"><h4 class="ox-paso-t">Paso 1 de 3 · Filtros de entrada y notoria improcedencia (Amnistía Directa (Reforma 2024), artículo 9)</h4>' +
      '<p>Antes de pasar al análisis de fondo de la solicitud de Amnistía Directa (Reforma 2024), verifica los filtros previos de entrada. Registra lo que conste en el expediente; si alguna variable aún no tiene constancia, márcala como pendiente para que se refleje al cierre de la Ficha integral.</p>' +
      '<p class="ox-nota ox-ad-nota-art2"><strong>Nota previa.</strong> ' + esc(AD_NOTA_ART2) + "</p>" +
      adGrupoHTML("a", "Competencia federal (tribunales del orden federal)", "ox-ad-comp", AD_COMP, E.adComp, adJustCompHTML) +
      adGrupoHTML("b", "Existencia de acción penal, proceso o sentencia (artículo 9, fracción II)", "ox-ad-accion", AD_ACCION, E.adAccion, adJustAccionHTML) +
      adGrupoHTML("c", "Vigencia / entrada en vigor (fecha de comisión de los hechos)", "ox-ad-fecha", AD_FECHA, E.adFecha, adJustFechaHTML) +
      adGrupoHTML("d", "Reincidencia respecto del delito", "ox-ad-reinc", AD_REINC, E.adReinc, adJustReincHTML) +
      "</div>" + cambiarViaHTML("ordinaria");
  }
  function adFiltrosResumenHTML() {
    var d = adDuras();
    var filas = [
      ["a) Competencia federal", txtDe(AD_COMP, E.adComp, "Sin respuesta")],
      ["b) Acción penal, proceso o sentencia", txtDe(AD_ACCION, E.adAccion, "Sin respuesta")],
      ["c) Vigencia / fecha de comisión de los hechos", txtDe(AD_FECHA, E.adFecha, "Sin respuesta")],
      ["d) Reincidencia respecto del delito", txtDe(AD_REINC, E.adReinc, "Sin respuesta")]
    ];
    var h = '<div class="ox-ad-ficha" id="ox-ad-filtros-ficha"><p class="ox-sub">Filtros de entrada y notoria improcedencia aplicables a la Amnistía Directa (Reforma 2024) <span>(artículo 9)</span></p>';
    h += '<p class="ox-nota ox-ad-nota-art2">' + esc(AD_NOTA_ART2) + "</p>";
    h += '<ul class="ox-lista">' + filas.map(function (f) { return "<li><strong>" + esc(f[0]) + ":</strong> " + esc(f[1]) + ".</li>"; }).join("") + "</ul>";
    d.forEach(function (x) {
      h += adCallout("no", "Notoria improcedencia · " + x.t, x.k === "reinc" ? [x.j, AD_J.reincDebate] : [x.j]);
    });
    if (E.adFecha === "franja") h += adCallout("alerta", "Alerta jurídica · tensión interpretativa y motivación reforzada (no descarta automáticamente)", [AD_J.franja]);
    var pend = [];
    if (E.adComp === "pendiente") pend.push(AD_J.pendComp);
    if (E.adAccion === "pendiente") pend.push(AD_J.pendAccion);
    if (E.adFecha === "pendiente") pend.push(AD_J.pendFecha);
    if (E.adReinc === "pendiente") pend.push(AD_J.pendReinc);
    if (pend.length) h += adCallout("pend", "Variables clave pendientes de los filtros de entrada", pend);
    if (!d.length && E.adFecha !== "franja" && !pend.length && E.adComp === "federal" && E.adAccion === "si" && E.adFecha === "antes" && E.adReinc === "no") h += adCallout("ok", "Filtros de entrada superados", ["Competencia federal, acción penal, proceso o sentencia, hechos anteriores al 23 de abril de 2020 y ausencia de reincidencia respecto del delito."]);
    return h + "</div>";
  }
  function adAtribTxt() { return E.adAtrib.length ? listaDe(AD_ATRIB, E.adAtrib).join(", ") + " (" + E.adAtrib.length + " de 5)" : "ninguno marcado (0 de 5)"; }
  function adRepTxt() { return txtDe(AD_REP, E.adRep, "sin respuesta"); }
  function adLineamientosHTML() {
    return '<div class="ox-guia ox-ad ox-ad-lin" id="ox-ad-lin"><p class="ox-sub">Criterios oficiales de los Lineamientos de Amnistía Directa <span>(DOF 04/06/2025)</span></p>' +
      '<p class="ox-desag-t ox-edad-t">Atributos de la información aportada <span>(Lineamiento Décimo Noveno, fracción II)</span></p>' +
      '<div class="ox-checks ox-checks-1">' + AD_ATRIB.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-ad-atrib" value="' + x.id + '"' + (E.adAtrib.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>"; }).join("") + "</div>" +
      '<p class="ox-desag-t ox-edad-t">Derechos de las víctimas, reparación del daño y garantías de no repetición <span>(Lineamientos Cuarto y Vigésimo, fracción V)</span></p>' +
      '<p class="ox-lgds-intro">El procedimiento se rige por el respeto a los derechos de la víctima o del ofendido, y la resolución debe asegurar, en su caso, las medidas de reparación del daño, incluidas las garantías de no repetición. ¿Se contemplaron en el caso hipotético?</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Reparación del daño y garantías de no repetición">' + AD_REP.map(function (x) { return opcion("ox-ad-rep", x.id, esc(x.t), esc(x.d), E.adRep === x.id); }).join("") + "</div>" +
      '<div class="ox-guia-res" id="ox-ad-lin-res" aria-live="polite">' + adLinResHTML() + "</div></div>";
  }
  function adLinResHTML() {
    var n = E.adAtrib.length;
    var tono = n === 5 && E.adRep === "si" ? "ok" : E.adRep === "no" ? "alerta" : "neutro";
    var t = "Atributos de la información aportada verificados: " + adAtribTxt() + ".";
    if (n < 5) { var falt = AD_ATRIB.filter(function (x) { return E.adAtrib.indexOf(x.id) < 0; }).map(function (x) { return x.t.toLowerCase(); }); t += " Pendiente de verificar: " + falt.join(", ") + "."; }
    t += " Reparación del daño, garantías de no repetición y derechos de la víctima u ofendido: " + adRepTxt().charAt(0).toLowerCase() + adRepTxt().slice(1) + ".";
    if (E.adRep === "no") t += " Conforme al Lineamiento Vigésimo, fracción V, la resolución debe asegurar, en su caso, esas medidas; su ausencia debe valorarse y motivarse antes de determinar.";
    return '<p class="ox-res ox-estudio-linea"><span class="ox-estudio-badge ox-estudio-' + (tono === "alerta" ? "neutro" : tono) + '">' + esc(n + " de 5 atributos verificados") + "</span> " + esc(t) + "</p>";
  }
  function adLinFichaHTML() {
    return '<div class="ox-desag-ficha" id="ox-ad-lin-ficha"><p><strong>Atributos de la información aportada (Lineamiento Décimo Noveno, fracción II, DOF 04/06/2025):</strong> ' + esc(adAtribTxt()) + ".</p><p><strong>Derechos de las víctimas, reparación del daño y garantías de no repetición (Lineamientos Cuarto y Vigésimo, fracción V):</strong> " + esc(adRepTxt()) + ".</p>" + adLinResHTML() + "</div>";
  }

  function adResHTML() {
    var req = E.adReq, rel = E.adRel;
    var base = req.indexOf("elementos") >= 0 && req.indexOf("situacion") >= 0;
    var tono = base ? "ok" : "neutro";
    var etq = base ? "Requisitos del artículo 9, fracciones I y II, marcados" : req.length || rel.length ? "Verificación de requisitos del artículo 9 en curso" : "Sin variables de Amnistía Directa (Reforma 2024) marcadas";
    var t = "";
    if (req.length) t += "Requisitos y ruta operativa marcados: " + listaDe(AD_REQ, req).map(function (x) { return x.charAt(0).toLowerCase() + x.slice(1); }).join("; ") + ". ";
    if (rel.length) t += "Indicadores de relevancia pública marcados: " + listaDe(AD_REL, rel).map(function (x) { return x.charAt(0).toLowerCase() + x.slice(1); }).join("; ") + ". ";
    if (!req.length && !rel.length) t = "Marca los requisitos y los indicadores de relevancia pública que consten en el expediente de la solicitud de Amnistía Directa (Reforma 2024). ";
    if (!base) {
      var falt = [];
      if (req.indexOf("elementos") < 0) falt.push("la aportación de elementos comprobables útiles para conocer la verdad de los hechos (fracción I)");
      if (req.indexOf("situacion") < 0) falt.push("la confirmación de la situación jurídica (fracción II)");
      t += "Pendiente de verificar: " + falt.join(" y ") + ".";
    } else t += "La relevancia para el Estado Mexicano se valora en conjunto con los indicadores de relevancia pública y con la verificación de los elementos aportados.";
    if (req.indexOf("comisiones") >= 0 || req.indexOf("informacion") >= 0) t += " La ruta operativa marcada orienta la integración del expediente por la Secretaría Técnica.";
    return '<p class="ox-res ox-estudio-linea"><span class="ox-estudio-badge ox-estudio-' + tono + '">' + esc(etq) + "</span> " + esc(t) + "</p>";
  }
  function adHTML() {
    return '<div class="ox-guia ox-ad" id="ox-ad"><p class="ox-sub">Variables de análisis de Amnistía Directa (Reforma 2024) <span>(artículo 9 · caso hipotético)</span></p>' +
      '<p class="ox-lgds-intro">Registra los requisitos, la ruta operativa de verificación y los indicadores de relevancia pública e interés para el Estado Mexicano que consten en el expediente de la solicitud de Amnistía Directa (Reforma 2024).</p>' +
      '<p class="ox-desag-t ox-edad-t">Requisitos y ruta operativa de verificación</p>' +
      '<div class="ox-checks ox-checks-1">' + AD_REQ.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-ad-req" value="' + x.id + '"' + (E.adReq.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>"; }).join("") + "</div>" +
      '<p class="ox-desag-t ox-edad-t">Indicadores de relevancia pública e interés para el Estado Mexicano</p>' +
      '<div class="ox-checks ox-checks-1">' + AD_REL.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-ad-rel" value="' + x.id + '"' + (E.adRel.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong>" + (x.d ? "<small>" + esc(x.d) + "</small>" : "") + "</span></label>"; }).join("") + "</div>" +
      '<p class="ox-nota ox-ad-ej"><strong>Nota orientadora.</strong> ' + esc(AD_EJEMPLOS) + "</p>" +
      '<div class="ox-guia-res" id="ox-ad-res" aria-live="polite">' + adResHTML() + "</div></div>";
  }
  function adTexto() {
    var t = "requisitos y ruta operativa: " + (E.adReq.length ? listaDe(AD_REQ, E.adReq).map(function (x) { return x.charAt(0).toLowerCase() + x.slice(1); }).join("; ") : "ninguno marcado");
    t += ". Indicadores de relevancia pública: " + (E.adRel.length ? listaDe(AD_REL, E.adRel).map(function (x) { return x.charAt(0).toLowerCase() + x.slice(1); }).join("; ") : "ninguno marcado");
    return t;
  }
  function adFichaHTML() {
    return '<div class="ox-desag-ficha" id="ox-ad-ficha"><p><strong>Variables de análisis de Amnistía Directa (Reforma 2024, artículo 9):</strong> ' + esc(adTexto().charAt(0).toUpperCase() + adTexto().slice(1)) + ".</p>" + adResHTML() + '<p class="ox-ref">' + esc(AD_EJEMPLOS) + "</p></div>";
  }

  var HIPIII_INCISOS = [
    {
      g: "a",
      titulo: "Inciso a)",
      legal: "Quien los haya cometido se encuentre en situación de pobreza, o de extrema vulnerabilidad por su condición de exclusión y discriminación, por tener una discapacidad permanente, o cuando el delito se haya cometido por indicación de su cónyuge, concubinario o concubina, pareja sentimental, pariente consanguíneo o por afinidad sin limitación de grado, o por temor fundado, así como quien haya sido obligado por grupos de la delincuencia organizada a cometer el delito;"
    },
    {
      g: "b",
      titulo: "Inciso b)",
      legal: "Quien pertenezca a un pueblo o comunidad indígena o afromexicana, en términos del artículo 2 de la Constitución Política de los Estados Unidos Mexicanos, y se encuentre en alguna de las hipótesis mencionadas en el inciso anterior;"
    },
    {
      g: "c",
      titulo: "Inciso c)",
      legal: "Las personas consumidoras que hayan poseído narcóticos en cantidades superiores hasta en dos tantos a la dosis máxima de consumo personal e inmediato, a que se refiere el artículo 479 de la Ley General de Salud, siempre que no haya sido con fines de distribución o venta;"
    }
  ];

  function hipIIIHTML() {
    var grupos = HIPIII_INCISOS.map(function (inc) {
      var items = HIPIII.filter(function (x) { return x.g === inc.g; }).map(function (x) {
        return '<label class="ox-check"><input type="checkbox" name="ox-hip" value="' + x.id + '"' + (E.hipIII.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong><i class="ox-lgds-n">' + x.g + ")</i>" + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>";
      }).join("");
      return '<div class="ox-hip-grupo" data-inciso="' + inc.g + '"><p class="ox-hip-legal"><strong>' + inc.titulo + "</strong> " + esc(inc.legal) + '</p><div class="ox-checks">' + items + "</div></div>";
    }).join("");
    return '<div id="ox-hip"><p class="ox-sub">Desagregación de hipótesis de la Fracción III <span>(incisos a, b y c del artículo 1 · marca las que consten en el expediente)</span></p>' +
      grupos +
      pruebaHTML() + '<p class="ox-sub">Factores interseccionales <span>(opcionales; refuerzan la extrema vulnerabilidad y activan los criterios aplicables)</span></p><div class="ox-checks">' +
      INTERSEC.map(function (x) { var rI = x.id === "indigena" ? (computeAutoRecs().recs.indigena || []) : []; var bI = rI.length ? '<span class="ox-rec-inline"><strong>Preseleccionada por correlación:</strong> ' + esc(rI[0]) + "</span>" : ""; return '<label class="ox-check' + (rI.length ? " ox-rec-item" : "") + '"><input type="checkbox" name="ox-ind" value="' + x.id + '"' + (E.ind.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small>" + bI + "</span></label>"; }).join("") + "</div>" +
      '<div class="ox-desag ox-disc-wrap" id="ox-disc-wrap"' + (E.ind.indexOf("discapacidad") >= 0 ? "" : " hidden") + '><p class="ox-desag-t">Tipo de discapacidad <span>(marca una o más opciones)</span></p><div class="ox-checks">' +
      DISCAPACIDADES.map(function (d) { return '<label class="ox-check ox-check-mini"><input type="checkbox" name="ox-disc" value="' + d.id + '"' + ((E.discTipos || []).indexOf(d.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(d.t) + "</strong><small>" + esc(d.d) + "</small></span></label>"; }).join("") +
      "</div></div>" +
      "</div>" + hogarHTML() + (autoAplicaIII() ? autoHTML() : "");
  }


  /* Estatus probatorio de las hipótesis de indicación, temor fundado u obligación (fracción III, inciso a) */
  var HIP_PRUEBA = [
    { id: "indicacion", t: "Indicación de una persona cercana (cónyuge, concubinario o concubina, pareja sentimental o pariente)" },
    { id: "temor", t: "Temor fundado" },
    { id: "do", t: "Obligación por grupos de la delincuencia organizada" }
  ];
  var PRUEBA_OPS = [
    { id: "acreditado", t: "Acreditado sin discrepancia ni ambigüedad en el expediente", d: "Constancias consistentes y comprobables." },
    { id: "discrepancia", t: "Con discrepancia, ambigüedad o sin elementos comprobables suficientes", d: "Las constancias no son consistentes o no bastan para tener por acreditada la hipótesis." }
  ];
  function pruebaEstadoTxt(v) { return v === "acreditado" ? "acreditado sin discrepancia ni ambigüedad en el expediente (constancias consistentes y comprobables)" : v === "discrepancia" ? "con discrepancia, ambigüedad o sin elementos comprobables suficientes" : "sin estatus probatorio seleccionado"; }
  function pruebaHTML() {
    var sel = HIP_PRUEBA.filter(function (h) { return E.hipIII.indexOf(h.id) >= 0; });
    if (!sel.length) return "";
    return '<div class="ox-prueba" id="ox-prueba"><p class="ox-sub">Estatus probatorio de las hipótesis del inciso a) <span>(indicación de una persona cercana, temor fundado u obligación por grupos de la delincuencia organizada)</span></p>' +
      sel.map(function (h) {
        var v = E.prueba[h.id];
        return '<div class="ox-preg"><p class="ox-preg-t">' + esc(h.t) + '</p><div class="ox-ops" role="radiogroup" aria-label="Estatus probatorio: ' + esc(h.t) + '">' +
          PRUEBA_OPS.map(function (o) { return opcion("ox-prueba-" + h.id, o.id, esc(o.t), esc(o.d), v === o.id); }).join("") + "</div>" +
          '<div class="ox-guia-res" id="ox-prueba-res-' + h.id + '" aria-live="polite">' + pruebaResHTML(h.id) + "</div></div>";
      }).join("") + "</div>";
  }
  function pruebaResHTML(id) {
    var v = E.prueba[id];
    if (v === "acreditado") return '<p class="ox-res ox-res-ok"><strong>Acreditada sin discrepancia ni ambigüedad:</strong> las constancias del expediente son consistentes y comprobables, por lo que la hipótesis puede tenerse por acreditada en el análisis de fondo, sin perjuicio de la valoración integral del caso.</p>';
    if (v === "discrepancia") return '<p class="ox-res ox-res-warn"><strong>Advertencia práctica:</strong> con discrepancia, ambigüedad o sin elementos comprobables suficientes, esta hipótesis no puede darse por acreditada de forma automática. Conviene contrastar las actuaciones del expediente (declaraciones, constancias ministeriales y judiciales) o requerir información complementaria antes de pronunciarse sobre ella.</p>';
    return '<p class="ox-res">Selecciona el estatus probatorio de esta hipótesis.</p>';
  }
  function pruebaFichaHTML() {
    var sel = HIP_PRUEBA.filter(function (h) { return E.hipIII.indexOf(h.id) >= 0; });
    if (!sel.length) return "";
    return '<div class="ox-prueba-ficha" id="ox-prueba-ficha"><p><strong>Estatus probatorio de las hipótesis del inciso a):</strong></p>' + sel.map(function (h) {
      return "<p>" + esc(h.t) + ": " + esc(pruebaEstadoTxt(E.prueba[h.id])) + ".</p>" + (E.prueba[h.id] ? pruebaResHTML(h.id) : "");
    }).join("") + "</div>";
  }


  /* Checklist de constatación del estudio socioeconómico */
  var ESTUDIOS = [
    { id: "cereso", t: "Estudio socioeconómico emitido por el centro de readaptación / reinserción social (CEFERESO / CERESO)" },
    { id: "ifdp", t: "Estudio socioeconómico elaborado por el Instituto Federal de Defensoría Pública (IFDP)" },
    { id: "particular", t: "Estudio socioeconómico elaborado por particular", d: "Aportado por la persona solicitante o por la defensa privada." }
  ];
  function estudiosEstatus() {
    var n = E.estudios.length;
    if (n >= 2) return { etq: "Corroboración cruzada entre fuentes del expediente", tono: "ok", txt: "Los indicadores de pobreza y vulnerabilidad se acreditan y contrastan con " + n + " estudios socioeconómicos de fuentes distintas, lo que permite corroborarlos entre sí." };
    if (n === 1) return { etq: "Acreditado por una fuente — puede complementarse", tono: "warn", txt: "Los indicadores constan en un solo estudio socioeconómico; puede complementarse con otro estudio o con constancias de programas sociales o certificados de pobreza." };
    return { etq: "Pendiente de recabar estudio socioeconómico en la integración del expediente", tono: "neutro", txt: "Todavía no se ha marcado ningún estudio socioeconómico que acredite o contraste los indicadores de pobreza y vulnerabilidad." };
  }
  var NUEVO_EST_TXT = "Es necesario practicar un nuevo estudio socioeconómico porque el actual no identifica las variables necesarias del artículo 36 de la LGDS o presenta inconsistencias";
  var NUEVO_EST_A = [
    { id: "ifdp", t: "Instituto Federal de Defensoría Pública (IFDP)" },
    { id: "cereso", t: "CEFERESO / CERESO (centro penitenciario)" }
  ];
  function nuevoEstudioTexto() {
    if (!E.nuevoEstudio) return "";
    return NUEVO_EST_TXT + ". Instancia a la que se solicitaría: " + (E.nuevoEstudioA.length ? listaDe(NUEVO_EST_A, E.nuevoEstudioA).join("; ") : "sin instancia seleccionada") + ".";
  }
  function estudiosResHTML() {
    var e = estudiosEstatus();
    var h = '<p class="ox-res ox-estudio-linea"><span class="ox-estudio-badge ox-estudio-' + e.tono + '">' + esc(e.etq) + "</span> " + esc(e.txt) + "</p>";
    if (E.nuevoEstudio) h += '<p class="ox-res ox-res-warn ox-nuevo-est-alerta"><strong>Nuevo estudio socioeconómico necesario.</strong> ' + esc(nuevoEstudioTexto()) + " Mientras no se practique, los indicadores de pobreza y vulnerabilidad quedan pendientes de acreditación o contraste; si además hay inconsistencias, contrástalas en el bloque de variables de riesgo penal y financiero.</p>";
    return h;
  }
  function estudiosHTML() {
    return '<div class="ox-lgds-grupo ox-estudios" id="ox-estudios"><p class="ox-lgds-gt"><span>Constatación</span> Checklist de constatación del estudio socioeconómico en el expediente</p>' +
      '<p class="ox-lgds-intro">Indica con qué estudio o estudios se acreditan y contrastan los indicadores de pobreza y vulnerabilidad.</p>' +
      '<div class="ox-checks ox-checks-1">' + ESTUDIOS.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-estudio" value="' + x.id + '"' + (E.estudios.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong>" + (x.d ? "<small>" + esc(x.d) + "</small>" : "") + "</span></label>"; }).join("") + "</div>" +
      (function () { var rN = computeAutoRecs().recs.nuevoEstudio; return '<div class="ox-nuevo-est' + (rN.length ? " ox-rec-item" : "") + '" id="ox-nuevo-est"><label class="ox-check"><input type="checkbox" id="ox-nuevo-estudio"' + (E.nuevoEstudio ? " checked" : "") + '><span><strong>' + esc(NUEVO_EST_TXT) + '</strong><span class="ox-rec-nuevo-slot">' + (rN.length ? '<span class="ox-rec-inline"><strong>Recomendación activada:</strong> ' + esc(rN[0]) + "</span>" : "") + "</span></span></label>"; })() +
      '<div class="ox-nuevo-est-sub" id="ox-nuevo-est-sub"' + (E.nuevoEstudio ? "" : " hidden") + '><p class="ox-desag-t">Instancia a la que se solicitaría el nuevo estudio socioeconómico</p><div class="ox-checks">' +
        NUEVO_EST_A.map(function (x) { return '<label class="ox-check ox-check-mini"><input type="checkbox" name="ox-nuevo-est-a" value="' + x.id + '"' + (E.nuevoEstudioA.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong></span></label>"; }).join("") + "</div></div></div>" +
      '<div class="ox-guia-res" id="ox-estudios-res" aria-live="polite">' + estudiosResHTML() + "</div></div>";
  }
  function estudiosFichaHTML() {
    return '<div class="ox-estudios-ficha" id="ox-estudios-ficha"><p><strong>Constatación del estudio socioeconómico en el expediente:</strong> ' + (E.estudios.length ? esc(E.estudios.map(function (i) { return ESTUDIOS.filter(function (x) { return x.id === i; })[0].t; }).join("; ")) + "." : "ningún estudio marcado.") + "</p>" + (E.nuevoEstudio ? "<p><strong>Nuevo estudio socioeconómico:</strong> " + esc(nuevoEstudioTexto()) + "</p>" : "") + estudiosResHTML() + contrasteResumenHTML() + "</div>";
  }

  /* Fracción IV · catálogo de delitos federales y motivos de falta de acceso pleno */
  var DELITOS_IV = [
    { id: "vida", ex: true, t: "Homicidio y otros delitos contra la vida o la integridad corporal", d: "Causal de exclusión del artículo 2, salvo lo establecido en el artículo 1, fracciones I y II." },
    { id: "secuestro", ex: true, t: "Secuestro", d: "Excluido de manera expresa por el artículo 2." },
    { id: "armasfuego", ex: true, t: "Delitos cometidos con uso de armas de fuego", d: "Excluidos cuando se utilizaron armas de fuego en la comisión del delito." },
    { id: "do", ex: true, t: "Delincuencia organizada", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "feminicidio", ex: true, t: "Feminicidio", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "violacion", ex: true, t: "Violación", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "menores", ex: true, t: "Abuso o violencia sexual contra menores", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "trata", ex: true, t: "Trata de personas", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "desaparicion", ex: true, t: "Desaparición forzada de personas y desaparición cometida por particulares", d: "Delitos señalados en el artículo 19 constitucional, segundo párrafo." },
    { id: "hidrocarburos", ex: true, t: "Delitos en materia de hidrocarburos, petrolíferos o petroquímicos", d: "Delitos señalados en el artículo 19 constitucional, segundo párrafo." },
    { id: "extorsion", ex: true, t: "Extorsión", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "robocasa", ex: true, t: "Robo de casa habitación", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "robotransporte", ex: true, t: "Robo al transporte de carga", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "terrorismo", ex: true, t: "Terrorismo", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "armasuso", ex: true, t: "Delitos en materia de armas de fuego y explosivos de uso exclusivo del Ejército, la Armada y la Fuerza Aérea", d: "Delitos señalados en el artículo 19 constitucional, segundo párrafo." },
    { id: "precursores", ex: true, t: "Delitos relacionados con precursores químicos, drogas sintéticas, fentanilo y derivados", d: "Delitos señalados en el artículo 19 constitucional, segundo párrafo." },
    { id: "corrupcion", ex: true, t: "Corrupción: enriquecimiento ilícito y ejercicio abusivo de funciones", d: "Delitos señalados en el artículo 19 constitucional, segundo párrafo." },
    { id: "programas", ex: true, t: "Uso de programas sociales con fines electorales", d: "Delito señalado en el artículo 19 constitucional, segundo párrafo." },
    { id: "graves", ex: true, t: "Otros delitos graves del orden federal", d: "Categoría propia del sistema penal tradicional, referida por el artículo 2." },
    { id: "ambiental", ex: false, t: "Delitos ambientales o forestales federales", d: "Susceptible de análisis de fondo si no concurre una causal del artículo 2." },
    { id: "patrimonial", ex: false, t: "Delitos patrimoniales federales sin violencia", d: "Susceptible de análisis de fondo si no concurre una causal del artículo 2." },
    { id: "salud", ex: false, t: "Delitos contra la salud no excluidos", d: "La exclusión no se aplica a los casos que la propia fracción III comprende; valora también ese supuesto." },
    { id: "otro", ex: false, t: "Otro delito federal no comprendido en el artículo 2 ni en el artículo 19 constitucional", d: "Susceptible de análisis de fondo, previa verificación del delito concreto." }
  ];
  var MOTIVOS_IV = [
    { id: "defensor", t: "Falta de persona defensora con conocimiento de su lengua y cultura", d: "O defensa técnica deficiente durante el procedimiento." },
    { id: "interprete", t: "Falta de intérprete o traductor en su lengua y variante lingüística", d: "En alguna o en todas las etapas del procedimiento." },
    { id: "debido", t: "Violaciones al debido proceso constatables en el expediente", d: "Por ejemplo, falta de consideración de sus usos, costumbres y especificidades culturales; declaraciones rendidas sin intérprete ni defensa adecuada; falta de información comprensible de sus derechos; omisión de peritaje antropológico o cultural cuando resultaba necesario; o irregularidades procesales que afectaron su defensa." }
  ];
  function delitoIV() { return DELITOS_IV.filter(function (x) { return x.id === E.ivDelito; })[0] || null; }
  function ivResultadoHTML() {
    var d = delitoIV();
    var h = "";
    if (!d) h += '<p class="ox-res">Selecciona el delito federal del caso hipotético para revisar si encuadra en una causal de exclusión del artículo 2.</p>';
    else if (d.ex) h += '<p class="ox-res ox-res-alerta"><strong>Notoria improcedencia por causal de exclusión del artículo 2.</strong> El delito seleccionado (“' + esc(d.t) + '”) está comprendido en las causales de exclusión del artículo 2 de la Ley de Amnistía. La expresión “cualquier delito” de la fracción IV no es absoluta: la solicitud resulta improcedente aunque se trate de una persona indígena que no contó con intérprete o defensor con conocimiento de su lengua y cultura. Como referencia comparativa, el Registro digital 2025793 (II.3o.P.42 P (11a.)), que interpreta la Ley de Amnistía del Estado de México, sostiene que es improcedente conceder la Amnistía por delitos que atenten contra la vida, la libertad o la integridad personal, no obstante la calidad indígena y la falta de intérprete o de defensa especializada.</p>';
    else h += '<p class="ox-res ox-res-ok"><strong>Susceptible de análisis de fondo.</strong> El delito seleccionado (“' + esc(d.t) + '”) no aparece sombreado como excluido. Verifica en las constancias que no concurra otra causal del artículo 2 (por ejemplo, uso de armas de fuego en la comisión) y revisa los elementos de la fracción IV.</p>';
    var m = E.ivMotivos.length;
    if (E.ivAuto === "no") h += '<p class="ox-res ox-res-warn"><strong>Autoadscripción no identificada:</strong> primero debe reconocerse la pertenencia a un pueblo o comunidad indígena, a partir de la autoadscripción o de la sospecha fundada que obliga a verificarla de oficio (Registro digital 2005032).</p>';
    if (m) h += '<p class="ox-res ox-res-info"><strong>Motivos de falta de acceso pleno marcados: ' + m + " de 3.</strong> Comprueba en las constancias que la omisión afectó sustancialmente el derecho de defensa y el acceso pleno a la jurisdicción del Estado.</p>";
    else h += '<p class="ox-res">Marca los motivos por los que la persona no accedió plenamente a la jurisdicción del Estado.</p>';
    if (E.ivAfectacion === "no") h += '<p class="ox-res ox-res-warn"><strong>Afectación no acreditada:</strong> la fracción IV exige que la falta de intérprete o defensor haya impedido el acceso pleno a la jurisdicción del Estado; si la omisión no afectó la defensa, el supuesto no se actualiza.</p>';
    return h;
  }
  function ivHTML() {
    function tarjeta(x) {
      return '<label class="ox-del' + (x.ex ? " ox-del-ex" : " ox-del-ok") + (E.ivDelito === x.id ? " ox-del-on" : "") + '"><input type="radio" name="ox-iv-del" value="' + x.id + '"' + (E.ivDelito === x.id ? " checked" : "") + '><span class="ox-del-t">' + esc(x.t) + '</span><span class="ox-del-tag">' + (x.ex ? "Excluido · art. 2" : "Análisis de fondo") + '</span><small>' + esc(x.d) + "</small></label>";
    }
    var ex = DELITOS_IV.filter(function (x) { return x.ex; }).map(tarjeta).join("");
    var ok = DELITOS_IV.filter(function (x) { return !x.ex; }).map(tarjeta).join("");
    return '<div class="ox-guia" id="ox-iv">' +
      '<p class="ox-sub">Catálogo de delitos federales <span>(Fracción IV)</span></p>' +
      '<div class="ox-leyenda"><span class="ox-ley ox-ley-ex">Excluido · art. 2</span><span>Delitos comprendidos en las causales de exclusión del artículo 2: delitos contra la vida o la integridad corporal, secuestro, uso de armas de fuego, y delitos del artículo 19 constitucional, segundo párrafo, u otros delitos graves del orden federal.</span></div>' +
      '<div class="ox-leyenda"><span class="ox-ley ox-ley-ok">Análisis de fondo</span><span>Delitos federales no comprendidos en el artículo 2 ni en el artículo 19 constitucional, susceptibles de análisis de fondo.</span></div>' +
      '<div class="ox-delitos" role="radiogroup" aria-label="Catálogo de delitos federales">' + ex + ok + "</div>" +
      '<p class="ox-ref">Catálogo orientador elaborado con las causales del artículo 2 de la Ley de Amnistía y el listado del artículo 19 constitucional, segundo párrafo. El delito concreto debe verificarse en las constancias de la causa penal.</p>' +
      '<p class="ox-sub">Guía de determinación de la fracción IV <span>(4 puntos del expediente)</span></p>' +
      '<div class="ox-preg"><p class="ox-preg-t">1. Autoadscripción indígena acreditada o manifestada en el expediente o en la solicitud</p><div class="ox-seg" role="radiogroup" aria-label="Autoadscripción indígena">' +
        seg("ox-iv-auto", "si", "Sí", E.ivAuto === "si") + seg("ox-iv-auto", "no", "No", E.ivAuto === "no") + "</div><small>La autoadscripción no requiere documentos oficiales ni registro previo (1a./J. 57/2022 (11a.), Registro digital 2024732).</small></div>" +
      (autoAplicaIV() ? autoHTML() : "") +
      '<p class="ox-rec-roja"><span class="ox-rec-badge">Recomendación obligatoria · Fracción IV</span> Al analizar el supuesto de persona indígena, es indispensable verificar expresamente en las actuaciones judiciales si existió <strong>intérprete o traductor</strong> y <strong>persona defensora con conocimiento de la lengua y la cultura</strong>.</p>' +
      '<div class="ox-preg"><p class="ox-preg-t">2 y 3. Motivos de falta de acceso pleno a la jurisdicción del Estado</p><div class="ox-checks ox-checks-1">' +
        MOTIVOS_IV.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-iv-mot" value="' + x.id + '"' + (E.ivMotivos.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>"; }).join("") + "</div></div>" +
      '<div class="ox-preg"><p class="ox-preg-t">¿La omisión afectó sustancialmente el derecho de defensa y el acceso pleno a la jurisdicción del Estado?</p><div class="ox-seg" role="radiogroup" aria-label="Afectación al derecho de defensa">' +
        seg("ox-iv-afec", "si", "Sí", E.ivAfectacion === "si") + seg("ox-iv-afec", "no", "No", E.ivAfectacion === "no") + "</div></div>" +
      '<div class="ox-preg"><p class="ox-preg-t">4. Verificación expresa de que el delito no encuadra en las causales de exclusión del artículo 2</p><small>Se verifica con el delito seleccionado en el catálogo. Si el delito está excluido, la calidad indígena y la falta de intérprete o de defensa no tornan procedente la Amnistía (Registro digital 2025793, criterio orientador y comparativo).</small></div>' +
      '<div class="ox-guia-res" id="ox-iv-res" aria-live="polite">' + ivResultadoHTML() + "</div>" +
      "</div>";
  }
  function seg(nombre, valor, txt, marcado) {
    return '<label class="ox-seg-op' + (marcado ? " ox-seg-on" : "") + (esExclusion(nombre, valor) ? " ox-es-exclusion" : "") + '"><input type="radio" name="' + nombre + '" value="' + valor + '"' + (marcado ? " checked" : "") + "><span>" + txt + "</span></label>";
  }

  /* Fracción V */
  function vAlertas() {
    var a = [];
    if (E.vViolencia === "si") a.push("el robo no fue simple y sin violencia, pues se cometió con violencia");
    if (E.vViolencia === "agravado") a.push("no se trata de robo simple, sino de una modalidad agravada o calificada");
    if (E.vPena === "excede") a.push("la pena privativa de libertad que amerita excede de cuatro años");
    return a;
  }
  function vResultadoHTML() {
    var a = vAlertas();
    if (a.length) return '<p class="ox-res ox-res-alerta"><strong>Improcedencia en el análisis de fondo.</strong> El supuesto de la fracción V no se actualiza porque ' + esc(a.join(", y porque ")) + '. El artículo 1, fracción V, exige robo simple y sin violencia que no amerite pena privativa de la libertad de más de cuatro años. Puedes corregir la selección o continuar para revisar el resto de la ruta.</p>';
    if (E.vViolencia === "si-simple" && E.vPena === "noexcede") return '<p class="ox-res ox-res-ok"><strong>Requisitos de fondo satisfechos.</strong> Se trata de robo simple y sin violencia, y la pena privativa de libertad no excede de cuatro años.</p>';
    return '<p class="ox-res">Responde los dos requisitos de fondo de la fracción V.</p>';
  }
  function vHTML() {
    return '<div class="ox-guia" id="ox-v"><p class="ox-sub">Guía de determinación de la fracción V <span>(robo simple sin violencia)</span></p>' +
      '<div class="ox-preg"><p class="ox-preg-t">¿Fue robo simple sin violencia?</p><div class="ox-seg" role="radiogroup" aria-label="Robo simple sin violencia">' +
        seg("ox-v-viol", "si-simple", "Sí, robo simple sin violencia", E.vViolencia === "si-simple") + seg("ox-v-viol", "si", "No, hubo violencia", E.vViolencia === "si") + seg("ox-v-viol", "agravado", "No, modalidad agravada", E.vViolencia === "agravado") + "</div></div>" +
      '<div class="ox-preg"><p class="ox-preg-t">¿La pena privativa de libertad no excede de 4 años?</p><div class="ox-seg" role="radiogroup" aria-label="Pena privativa de libertad">' +
        seg("ox-v-pena", "noexcede", "Sí, no excede de 4 años", E.vPena === "noexcede") + seg("ox-v-pena", "excede", "No, excede de 4 años", E.vPena === "excede") + "</div></div>" +
      '<div class="ox-guia-res" id="ox-v-res" aria-live="polite">' + vResultadoHTML() + "</div></div>";
  }

  /* Fracción I (Aborto) y Fracción II (Homicidio en razón de parentesco) */
  var MOD_I = [
    { id: "madre", t: "Madre del producto del embarazo", d: "Artículo 1, fracción I, inciso a), de la Ley de Amnistía." },
    { id: "salud", t: "Personal médico, parteras o personal de servicios de salud", d: "Que haya auxiliado sin violencia y con el consentimiento de la madre (inciso b)." },
    { id: "familiar", t: "Familiares que auxiliaron a la madre", d: "Artículo 1, fracción I, inciso c), de la Ley de Amnistía." },
    { id: "otra", t: "No corresponde a ninguna de las modalidades del artículo 1, fracción I", d: "Improcedencia objetiva: la calidad o modalidad imputada queda fuera del supuesto." }
  ];
  function iResultadoHTML() {
    if (E.iModalidad === "otra") return '<p class="ox-res ox-res-alerta"><strong>Improcedencia en el análisis de fondo.</strong> La modalidad imputada no corresponde a las previstas en el artículo 1, fracción I, de la Ley de Amnistía.</p>';
    if (E.iModalidad && E.iConst) return '<p class="ox-res ox-res-ok"><strong>Elementos materiales de la fracción I constatados.</strong> Modalidad verificada en la causa penal: ' + esc(txtDe(MOD_I, E.iModalidad)) + ".</p>";
    return '<p class="ox-res">Selecciona la modalidad imputada y confirma su verificación en las constancias de la causa penal.</p>';
  }
  function iHTML() {
    return '<div class="ox-guia" id="ox-i"><p class="ox-sub">Guía de determinación de la fracción I <span>(aborto · constatación de modalidad y causa penal)</span></p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Modalidad del supuesto de la fracción I">' +
      MOD_I.map(function (x) { return opcion("ox-i-mod", x.id, esc(x.t), esc(x.d), E.iModalidad === x.id); }).join("") + "</div>" +
      '<div class="ox-checks ox-checks-1"><label class="ox-check"><input type="checkbox" id="ox-i-const"' + (E.iConst ? " checked" : "") + '><span><strong>Se verificó en las constancias de la causa penal el tipo penal de aborto y la calidad/modalidad imputada</strong></span></label></div>' +
      '<div class="ox-guia-res" id="ox-i-res" aria-live="polite">' + iResultadoHTML() + "</div></div>";
  }
  var MOD_II = [
    { id: "madre", t: "Madre del producto del embarazo por homicidio en razón de parentesco respecto del producto", d: "Artículo 1, fracción II, de la Ley de Amnistía." },
    { id: "otra", t: "No corresponde al supuesto del artículo 1, fracción II", d: "Improcedencia objetiva: el delito o la calidad de la persona imputada queda fuera del supuesto." }
  ];
  function iiResultadoHTML() {
    if (E.iiModalidad === "otra") return '<p class="ox-res ox-res-alerta"><strong>Improcedencia en el análisis de fondo.</strong> El delito o la calidad de la persona imputada no encuadra en el artículo 1, fracción II, de la Ley de Amnistía.</p>';
    if (E.iiModalidad === "madre" && E.iiConst) return '<p class="ox-res ox-res-ok"><strong>Elementos materiales de la fracción II constatados.</strong> Se verificó en autos la modalidad prevista en el artículo 1, fracción II.</p>';
    return '<p class="ox-res">Confirma el encuadramiento del delito y su verificación en las constancias de la causa penal.</p>';
  }
  function iiHTML() {
    return '<div class="ox-guia" id="ox-ii"><p class="ox-sub">Guía de determinación de la fracción II <span>(homicidio en razón de parentesco · constatación en causa penal)</span></p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Encuadramiento de la fracción II">' +
      MOD_II.map(function (x) { return opcion("ox-ii-mod", x.id, esc(x.t), esc(x.d), E.iiModalidad === x.id); }).join("") + "</div>" +
      '<div class="ox-checks ox-checks-1"><label class="ox-check"><input type="checkbox" id="ox-ii-const"' + (E.iiConst ? " checked" : "") + '><span><strong>Se verificó en las constancias de la causa penal el tipo penal de homicidio en razón de parentesco respecto del producto del embarazo</strong></span></label></div>' +
      '<div class="ox-guia-res" id="ox-ii-res" aria-live="polite">' + iiResultadoHTML() + "</div></div>";
  }

  /* Fracción VI */
  var NEG_VI = [
    { id: "terrorismo", t: "Se trata de terrorismo" },
    { id: "vida", t: "En los hechos se produjo la privación de la vida" },
    { id: "lesiones", t: "En los hechos se produjeron lesiones graves a otra persona" },
    { id: "armas", t: "Se emplearon o utilizaron armas de fuego" }
  ];
  function viResultadoHTML() {
    if (E.viPolitico === "no") return '<p class="ox-res ox-res-alerta"><strong>Improcedencia en el análisis de fondo.</strong> El supuesto de la fracción VI exige sedición o invitación/instigación/incitación formando parte de grupos impulsados por razones políticas.</p>';
    if (E.viNeg.length) return '<p class="ox-res ox-res-alerta"><strong>Improcedencia o exclusión en el análisis de fondo.</strong> El supuesto de la fracción VI no se actualiza porque ' + esc(E.viNeg.map(function (i) { return NEG_VI.filter(function (x) { return x.id === i; })[0].t.toLowerCase(); }).join("; ")) + '. El artículo 1, fracción VI, exige que no se trate de terrorismo y que en los hechos no se haya producido la privación de la vida, lesiones graves a otra persona o se hayan empleado o utilizado armas de fuego; además, el artículo 2 excluye los delitos contra la vida o la integridad corporal y los cometidos con uso de armas de fuego. Puedes corregir la selección o continuar.</p>';
    if (E.viPolitico === "si" && E.viNinguno) return '<p class="ox-res ox-res-ok"><strong>Requisitos positivos y negativos satisfechos.</strong> Se acredita el móvil político / grupo y no concurre terrorismo, privación de la vida, lesiones graves ni armas de fuego.</p>';
    return '<p class="ox-res">Confirma el móvil político / grupo y marca si concurre o no alguna circunstancia excluyente.</p>';
  }
  function viHTML() {
    return '<div class="ox-guia" id="ox-vi"><p class="ox-sub">Guía de determinación de la fracción VI <span>(sedición · móvil político y requisitos negativos de fondo)</span></p>' +
      '<div class="ox-preg"><p class="ox-preg-t">¿Se acredita sedición o invitación/instigación/incitación formando parte de grupos impulsados por razones políticas?</p><div class="ox-seg" role="radiogroup" aria-label="Móvil político y grupo">' +
      seg("ox-vi-pol", "si", "Sí, consta en la causa penal", E.viPolitico === "si") + seg("ox-vi-pol", "no", "No se acredita", E.viPolitico === "no") + "</div></div>" +
      '<div class="ox-checks ox-checks-1">' + NEG_VI.map(function (x) { return '<label class="ox-check ox-es-exclusion"><input type="checkbox" name="ox-vi" value="' + x.id + '"' + (E.viNeg.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong></span></label>"; }).join("") +
      '<label class="ox-check"><input type="checkbox" id="ox-vi-ninguno"' + (E.viNinguno ? " checked" : "") + '><span><strong>No concurre ninguna de las circunstancias anteriores</strong></span></label></div>' +
      '<div class="ox-guia-res" id="ox-vi-res" aria-live="polite">' + viResultadoHTML() + "</div></div>";
  }


  /* Contexto material e infraestructura del hecho (fracción III, posesión o transporte) */
  var MEDIOS = [
    { id: "vehiculo", t: "Vehículo automotor particular" },
    { id: "trailer", t: "Tráiler o transporte de carga pesada" },
    { id: "almacen", t: "Almacén, bodega o inmueble específico" },
    { id: "lancha", t: "Lancha o embarcación (marítima o fluvial)" },
    { id: "otro", t: "Otro medio de transporte o logística especializada" },
    { id: "ninguno", t: "Sin medio de transporte ni infraestructura logística (posesión o traslado personal/peatonal)", d: "Excluyente con las opciones anteriores." }
  ];
  var TITULARIDAD = [
    { id: "propia", t: "A nombre de la persona solicitante (propiedad acreditada en el expediente)" },
    { id: "tercero", t: "Propiedad de un tercero, empresa, arrendado o prestado" },
    { id: "sindato", t: "Sin titularidad acreditada o sin dato en la causa penal" }
  ];
  function mediosInfra() { return E.medios.filter(function (m) { return m !== "ninguno"; }); }
  function mediosSinInfra() { return E.medios.indexOf("ninguno") >= 0; }
  function mediosListaTxt() { return listaDe(MEDIOS, mediosInfra()).map(function (t) { return t.charAt(0).toLowerCase() + t.slice(1); }).join("; "); }
  function titularidadTxt() { return E.titularidad ? txtDe(TITULARIDAD, E.titularidad) : "sin titularidad seleccionada"; }
  /* Volumen: veces el umbral de competencia federal por cantidad (×1,000 la dosis máxima, art. 474 LGS) */
  function volumenMedios() {
    var d = calcularDosis();
    if (d.otro || d.vacio) return { capturado: false, federal: false, multiple: false, veces: null, mg: null, tabletas: false };
    var umbral = d.tabletas ? 200000 : (d.n.u === "g" ? d.n.dosis * 1000 : d.n.dosis) * 1000;
    var veces = umbral > 0 ? d.mg / umbral : 0;
    return { capturado: true, federal: veces >= 1, multiple: veces >= 3, veces: veces, mg: d.mg, tabletas: !!d.tabletas };
  }
  function vecesTxt(v) {
    if (v == null) return "";
    if (v >= 10) return Math.round(v).toLocaleString("es-MX");
    return (Math.round(v * 10) / 10).toLocaleString("es-MX");
  }
  function volumenFrase(vol) {
    if (!vol.capturado || !vol.federal) return "";
    var t = "la cantidad capturada en el verificador de dosis (" + (cantidadCapturadaTxt() || fmtMg(vol.mg)) + (vol.tabletas ? " por unidad" : "") + ") es igual o superior al umbral de competencia federal por cantidad del artículo 474 de la Ley General de Salud";
    if (vol.multiple) t += " (equivale a " + vecesTxt(vol.veces) + " veces ese umbral)";
    return t;
  }
  function mediosNotas() {
    var out = [];
    var infra = mediosInfra();
    var vol = volumenMedios();
    var volTxt = volumenFrase(vol);
    if (mediosSinInfra()) {
      out.push({ tono: "ok", badge: "Sin infraestructura logística relevante registrada en la causa penal", t: "La causa penal registra posesión o traslado personal o peatonal, sin medio de transporte ni infraestructura logística identificada." + (volTxt ? " No obstante, " + volTxt + "; conviene contrastar ese volumen con los estudios socioeconómicos y con los indicadores de pobreza o extrema vulnerabilidad, sin prejuzgar el resultado del análisis." : "") });
      return out;
    }
    if (!infra.length) {
      if (volTxt) out.push({ tono: "info", t: "Nota técnica de profundización contextual: " + volTxt.charAt(0).toUpperCase() + volTxt.slice(1) + ". Conviene revisar en la causa penal si se identificó algún medio de transporte o inmueble y cuál es su titularidad, y contrastar el volumen con los estudios socioeconómicos y con los indicadores de pobreza o extrema vulnerabilidad, sin prejuzgar el resultado del análisis." });
      return out;
    }
    var base = "Medios o inmuebles identificados: " + mediosListaTxt() + ".";
    if (volTxt) base += " Además, " + volTxt + ".";
    if (E.titularidad === "propia") {
      out.push({ tono: "info", t: "Nota técnica de profundización contextual: " + base + " Como el bien consta a nombre de la persona solicitante, conviene contrastar la propiedad del bien" + (volTxt ? " y el volumen del narcótico" : "") + " con los estudios socioeconómicos y con los indicadores de pobreza o extrema vulnerabilidad, para verificar la coherencia material del expediente, sin prejuzgar el resultado del análisis." });
    } else if (E.titularidad === "tercero" || E.titularidad === "sindato") {
      out.push({ tono: "info", t: "Nota técnica de profundización contextual: " + base + " La titularidad registrada es: " + titularidadTxt().charAt(0).toLowerCase() + titularidadTxt().slice(1) + ". La existencia de infraestructura logística" + (volTxt ? " o de volúmenes elevados" : "") + " amerita revisar en la causa penal cuál fue el grado real de participación o subordinación de la persona solicitante (por ejemplo, si fungía como chofer, velador, custodio o persona en situación de vulnerabilidad o coacción, frente a quien ostentaba el control logístico o financiero), sin presumir ni descartar de antemano el supuesto." });
    } else {
      out.push({ tono: "info", t: "Nota técnica de profundización contextual: " + base + " Selecciona la titularidad jurídica del medio o inmueble para orientar la profundización: si consta a nombre de la persona solicitante, se contrasta con los estudios socioeconómicos; si es de un tercero o no hay dato, se revisa el grado real de participación o subordinación en la causa penal." });
    }
    return out;
  }
  function mediosResHTML() {
    var notas = mediosNotas();
    if (!notas.length) return '<p class="ox-res">Marca los medios o inmuebles identificados en la causa penal, o la opción de posesión o traslado personal, para obtener la valoración contextual.</p>';
    return notas.map(function (n) {
      if (n.badge) return '<div class="ox-medios-badge-fila"><span class="ox-medios-badge">' + esc(n.badge) + '</span></div><p class="ox-res ox-res-ok">' + esc(n.t) + "</p>";
      return '<p class="ox-res ox-res-' + n.tono + '">' + esc(n.t) + "</p>";
    }).join("");
  }
  function mediosTitHTML() {
    var vis = mediosInfra().length > 0;
    return '<div class="ox-medios-tit" id="ox-medios-tit"' + (vis ? "" : " hidden") + '><p class="ox-desag-t">2. Titularidad jurídica del medio o inmueble</p>' +
      '<div class="ox-ops ox-medios-tit-ops" role="radiogroup" aria-label="Titularidad jurídica del medio o inmueble">' +
      TITULARIDAD.map(function (x) { return opcion("ox-titular", x.id, esc(x.t), "", E.titularidad === x.id); }).join("") + "</div></div>";
  }
  function mediosHTML() {
    return '<div class="ox-medios" id="ox-medios">' +
      '<p class="ox-sub">Contexto material e infraestructura del hecho <span>(posesión o transporte)</span></p>' +
      '<p class="ox-medios-intro">Estas variables son elementos objetivos de la causa penal que permiten profundizar en la coherencia contextual entre el modo de comisión, la titularidad de los bienes utilizados y las condiciones socioeconómicas o de vulnerabilidad alegadas, sin prejuzgar el resultado del análisis.</p>' +
      '<p class="ox-desag-t">1. Medios o inmuebles identificados en la causa penal</p>' +
      '<div class="ox-checks">' + MEDIOS.map(function (x) { return '<label class="ox-check' + (x.id === "ninguno" ? " ox-medio-ninguno" : "") + '"><input type="checkbox" name="ox-medio" value="' + x.id + '"' + (E.medios.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong>" + (x.d ? "<small>" + esc(x.d) + "</small>" : "") + "</span></label>"; }).join("") + "</div>" +
      mediosTitHTML() +
      '<p class="ox-desag-t">3. Valoración contextual</p>' +
      '<div class="ox-medios-res" id="ox-medios-res" aria-live="polite">' + mediosResHTML() + "</div>" +
      "</div>";
  }
  function actualizarMedios() {
    var tit = document.getElementById("ox-medios-tit");
    if (tit) {
      tit.hidden = !mediosInfra().length;
      tit.querySelectorAll('input[name="ox-titular"]').forEach(function (x) { x.checked = x.value === E.titularidad; x.closest(".ox-op").classList.toggle("ox-op-on", x.checked); });
    }
    var r = document.getElementById("ox-medios-res"); if (r) r.innerHTML = mediosResHTML();
  }
  function mediosRegistrado() { return E.medios.length > 0; }
  function mediosTexto() {
    var t;
    if (mediosSinInfra()) t = "sin medio de transporte ni infraestructura logística (posesión o traslado personal/peatonal)";
    else if (mediosInfra().length) t = "medios o inmuebles identificados: " + mediosListaTxt() + "; titularidad jurídica: " + titularidadTxt().charAt(0).toLowerCase() + titularidadTxt().slice(1);
    else t = "sin registro de medios, inmuebles ni infraestructura en el recorrido";
    var vol = volumenFrase(volumenMedios());
    if (vol) t += "; " + vol;
    return t;
  }
  function mediosFichaHTML() {
    return '<div class="ox-medios-ficha" id="ox-medios-ficha"><p class="ox-sub">Contexto material e infraestructura del hecho (posesión o transporte)</p>' +
      "<p><strong>Registro en la causa penal:</strong> " + esc(mediosTexto()) + ".</p>" +
      (mediosRegistrado() || volumenFrase(volumenMedios()) ? mediosResHTML() : "") + "</div>";
  }

  function paso4() {
    var ops = SUPUESTOS.filter(function (s) { return s.id !== "AD"; }).map(function (s) { return opcion("ox-sup", s.id, esc(s.nombre), esc(s.desc), !s.deshab && E.supuesto === s.id, "radio", !!s.deshab); }).join("");
    var extra = "";
    if (E.supuesto === "I") {
      extra = iHTML();
    } else if (E.supuesto === "II") {
      extra = iiHTML();
    } else if (E.supuesto === "III") {
      extra = hipIIIHTML() + dosisHTML() + mediosHTML() + lgdsHTML() + contrasteZonaHTML();
    } else if (E.supuesto === "IV") {
      extra = ivHTML();
    } else if (E.supuesto === "V") {
      extra = vHTML();
    } else if (E.supuesto === "VI") {
      extra = viHTML();
    } else if (E.supuesto === "AD") {
      extra = adHTML() + '<p class="ox-nota"><strong>Trámite propio.</strong> La Amnistía Directa (Reforma 2024) sigue el procedimiento previsto en la Ley de Amnistía con su reforma del 14 de junio de 2024 y en los Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa, publicados en el Diario Oficial de la Federación el 4 de junio de 2025. La determinación favorable no sigue la ruta de Calificación judicial de las solicitudes ordinarias: se remite a la Consejería Jurídica y es suscrita por la persona titular del Ejecutivo Federal.</p>';
    }
    if (riesgoAplica()) extra += riesgoHTML();
    if (E.via === "directa") {
      return '<h4 class="ox-paso-t">Paso 2 de 3 · Análisis de fondo, relevancia e información aportada (Lineamientos DOF 04/06/2025)</h4>' +
        '<p>La Amnistía Directa (Reforma 2024) es una facultad exclusiva de la persona titular del Poder Ejecutivo Federal. Por su naturaleza excepcional y su trámite propio, este análisis de fondo se realiza con las variables específicas del artículo 9 y con los criterios de los Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa (DOF 04/06/2025), y no con la selección de las Fracciones I a VI del artículo 1. Los filtros previos de entrada se revisaron en el paso anterior.</p>' +
        extra.replace('<p class="ox-nota"><strong>Trámite propio.</strong>', adLineamientosHTML() + '<p class="ox-nota"><strong>Trámite propio.</strong>') + cambiarViaHTML("ordinaria");
    }
    return '<h4 class="ox-paso-t">Paso 4 · Selección de supuesto aplicable (artículo 1, fracciones I a VI)</h4>' +
      '<p>El cuarto elemento de estudio son los supuestos de la Ley. Conviene analizarlos de manera individual, porque de cada uno se desprenden variables distintas para su determinación.</p>' +
      '<div id="ox-auto-alertas" aria-live="polite">' + autoAlertasBannerHTML() + "</div>" +
      '<div class="ox-ops" role="radiogroup" aria-label="Supuesto aplicable">' + ops + "</div>" + extra + cambiarViaHTML("directa");
  }
  function paso5() {
    return '<h4 class="ox-paso-t">' + (E.via === "directa" ? "Paso 3 de 3 · Situación procesal actual y Ficha integral" : "Paso 5 · Situación procesal actual y salida integral") + '</h4>' +
      '<p>La situación jurídica de la persona orienta el órgano competente, la ejecución y los efectos que deben ordenarse. ¿Cuál es la situación procesal actual en el caso hipotético?</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Situación procesal actual">' +
      opcion("ox-sit", "privada", "a) Persona privada de la libertad (sentenciada o procesada)", "La consecuencia inmediata de la Amnistía es que debe recobrar su inmediata libertad.", E.situacion === "privada") +
      opcion("ox-sit", "profuga", "b) Persona sujeta a proceso o indiciada, pero prófuga (artículo 3, fracción I)", "Conocen los Juzgados de Distrito de Procesos Penales Federales o las y los jueces de control o de enjuiciamiento (Acuerdo General 21/2020, artículo 37).", E.situacion === "profuga") +
      opcion("ox-sit", "anticipada", "c) Cambio de situación jurídica: libertad anticipada ya obtenida", "La Calificación podría declararse sin materia en lo relativo a la excarcelación, pero no debe omitirse el pronunciamiento sobre los antecedentes penales.", E.situacion === "anticipada") +
      "</div>" + cierreHTML();
  }

  function navHTML(opts) {
    opts = opts || {};
    return '<div class="ox-nav">' +
      (E.volverFicha && !E.terminado && !E.corte ? '<button type="button" class="ox-btn ox-btn-pri ox-btn-volver-ficha" data-ox="volver-ficha">← Volver a la Ficha integral</button>' : "") +
      (opts.atras !== false ? '<button type="button" class="ox-btn ox-btn-sec" data-ox="atras"' + (opts.atrasOff ? " disabled" : "") + ">← Volver atrás</button>" : "") +
      (opts.continuar ? '<button type="button" class="ox-btn ox-btn-pri" data-ox="continuar"' + (opts.contOff ? " disabled" : "") + ">" + (opts.contTxt || "Continuar →") + "</button>" : "") +
      '<button type="button" class="ox-btn ox-btn-reset" data-ox="reiniciar">Reiniciar recorrido</button>' +
      "</div>";
  }

  function puedeContinuar() {
    if (E.paso === 0) return !!E.via;
    if (E.paso === 1) return !!E.competencia;
    if (E.paso === 2) return !!E.temporalidad;
    if (E.paso === 3) return !!E.reinc;
    if (E.paso === 6) return !!(E.adComp && E.adAccion && E.adFecha && E.adReinc);
    if (E.paso === 4) return !!E.supuesto;
    if (E.paso === 5) return !!E.situacion;
    return false;
  }

  function evaluarCorte() {
    if (E.paso === 1 && E.competencia === "comun") return { paso: 1, tipo: "comun" };
    if (E.paso === 1 && E.competencia === "extranjero") return { paso: 1, tipo: "extranjero" };
    if (E.paso === 2 && E.temporalidad === "despues") return { paso: 2, tipo: "temporalidad" };
    if (E.paso === 3 && (E.reinc === "si" || E.excl.length)) return { paso: 3, tipo: "exclusion" };
    return null;
  }

  function avanzar() {
    if (!puedeContinuar()) return;
    if (E.paso === 0) { E.paso = E.via === "directa" ? 6 : 1; if (E.via === "directa") E.supuesto = "AD"; renderFlujo(true); return; }
    if (E.paso === 6) {
      if (adDuras().length) { E.corte = { paso: 6, tipo: "ad" }; renderFlujo(true); return; }
      E.paso = 4; renderFlujo(true); return;
    }
    var c = evaluarCorte();
    if (c) { E.corte = c; renderFlujo(true); return; }
    if (E.paso === 5) { E.terminado = true; renderFlujo(true); return; }
    E.paso += 1;
    renderFlujo(true);
  }
  function atras() {
    if (E.corte) { E.paso = E.corte.paso; E.corte = null; renderFlujo(true); return; }
    if (E.terminado) { E.terminado = false; E.paso = 5; renderFlujo(true); return; }
    if (E.via === "directa" && E.paso === 4) { E.paso = 6; renderFlujo(true); return; }
    if (E.paso === 6) { E.paso = 0; renderFlujo(true); return; }
    if (E.paso > 1) { E.paso -= 1; renderFlujo(true); return; }
    if (E.paso === 1) { E.paso = 0; renderFlujo(true); }
  }
  function reiniciar() { E = estadoInicial(); renderFlujo(true); }

  /* Ficha integral */
  function criteriosSupuesto() {
    var s = E.supuesto, k = [];
    if (s === "I" || s === "II") k = k.concat(["c2011430", "c2008545", "c2009998", "c2015678", "c2024635", "interBelem"]);
    if (s === "III") {
      k = k.concat(["c172545", "c159820", "c166608", "c166607"]);
      if (E.ind.indexOf("genero") >= 0 || E.ind.indexOf("mujer") >= 0) k = k.concat(["c2011430", "c2008545", "c2009998", "c2024635", "interBelem"]);
      if (E.ind.indexOf("mayor") >= 0 || E.ind.indexOf("dependientes") >= 0 || E.ind.indexOf("discapacidad") >= 0) k = k.concat(["interBrasilia"]);
      if (E.ind.indexOf("migrante") >= 0) k = k.concat(["c2024801", "c2015593", "c2007979", "c2030786", "interOC16", "interOC18"]);
      if (E.ind.indexOf("indigena") >= 0 || E.hipIII.indexOf("etnico") >= 0) k = k.concat(["c2024732", "c2005032", "interOIT", "interFernandez"]);
      if (E.hipIII.indexOf("indicacion") >= 0 || E.hipIII.indexOf("temor") >= 0) k = k.concat(["c2011430", "c2008545", "c2024635", "interBelem"]);
      if (E.territorial.length) k = k.concat(["interFernandez", "interBrasilia"]);
      k.push("ar637");
    }
    if (s === "IV") k = k.concat(["c2024732", "c2010506", "c2005030", "c2005031", "c2005028", "c2005029", "c2005032", "c2025793", "interOIT", "interRosendo", "interFernandez", "interCADH"]);
    if (s === "V" || s === "VI" || s === "AD") k = k.concat(["interBrasilia"]);
    return k.filter(function (x, i, a) { return a.indexOf(x) === i; });
  }

  function corteInfo() {
    var c = E.corte;
    if (c.tipo === "ad") {
      var dd = adDuras();
      return {
        titulo: "Filtros de entrada de la Amnistía Directa (Reforma 2024): " + dd.map(function (x) { return x.t.charAt(0).toLowerCase() + x.t.slice(1); }).join("; "),
        texto: "En el caso hipotético de Amnistía Directa (Reforma 2024) se actualiza lo siguiente: " + dd.map(function (x) { return x.txt; }).join("; ") + ". Este filtro de entrada cierra la procedencia de plano, por lo que la solicitud se determina como notoriamente improcedente y no permite entrar al análisis de fondo del artículo 9.",
        fund: dd.map(function (x) { return x.j; }).concat(dd.some(function (x) { return x.k === "reinc"; }) ? [AD_J.reincDebate] : []),
        crit: dd.some(function (x) { return x.k === "vigor"; }) ? ["c313614"] : dd.some(function (x) { return x.k === "reinc"; }) ? ["c2005042", "c2003736"] : []
      };
    }
    if (c.tipo === "comun") return {
      titulo: "Falta de competencia federal: fuero común o sentencia estatal",
      texto: "Si la causa penal o la sentencia corresponde a tribunales de una entidad federativa (fuero común) y no a tribunales del orden federal, la solicitud ante la Comisión de Amnistía federal resulta notoriamente improcedente; en su caso, corresponde acudir al ámbito estatal si la entidad cuenta con Ley de Amnistía local.",
      fund: ["Artículo 1 de la Ley de Amnistía: el beneficio se decreta respecto de causas seguidas ante los tribunales del orden federal.", "Regla procesal de cierre del manual (Bloque A): si no se acredita la competencia federal, la solicitud se determina como notoriamente improcedente y no permite entrar al análisis de fondo."],
      crit: []
    };
    if (c.tipo === "extranjero") return {
      titulo: "Sentencia dictada en el extranjero ejecutada en México por traslado internacional",
      texto: "Cuando una persona fue condenada por tribunales extranjeros y trasladada para compurgar la pena en territorio nacional, la solicitud debe resolverse como notoriamente improcedente. El traslado transfiere únicamente la ejecución material de la sanción y no convierte la condena en una sentencia dictada por tribunales federales mexicanos conforme al artículo 1 de la Ley de Amnistía. En el caso de Estados Unidos, el Tratado bilateral sobre Ejecución de Sentencias Penales (1976) reserva expresamente al Estado Trasladante la facultad de conceder Amnistía o indulto y la jurisdicción exclusiva para modificar o dejar sin efectos sus sentencias (artículos V, párrafo 2, y VI). Quedan a salvo los beneficios preliberacionales ante el juez de ejecución penal, en términos de la Ley Nacional de Ejecución Penal, o la gestión de clemencia ante el Estado sentenciador.",
      fund: ["Artículo 1 de la Ley de Amnistía.", "Tratado entre México y los Estados Unidos sobre Ejecución de Sentencias Penales (1976), artículos V, párrafo 2, y VI.", "Regla procesal de cierre del manual (Bloque A)."],
      crit: []
    };
    if (c.tipo === "temporalidad") return {
      titulo: "Hechos posteriores a la entrada en vigor de la Ley de Amnistía",
      texto: "La Amnistía es una de las causas que extinguen la acción penal, pero no produce efectos sino en cuanto a los hechos pasados. Si se pretende invocar la Amnistía respecto de hechos ocurridos después de la entrada en vigor de la Ley (23 de abril de 2020), la solicitud resulta notoriamente improcedente, pues aplicarla a hechos posteriores desnaturalizaría la figura y sus efectos.",
      fund: ["Artículo 1 de la Ley de Amnistía: delitos cometidos antes de la fecha de entrada en vigor de la Ley (hasta el 22 de abril de 2020).", "Regla procesal de cierre del manual (Bloque A)."],
      crit: ["c313614"]
    };
    var motivos = [];
    if (E.reinc === "si") motivos.push("reincidencia respecto del delito por el que se solicita la Amnistía");
    E.excl.forEach(function (id) { var x = EXCLUSIONES.filter(function (y) { return y.id === id; })[0]; if (x) motivos.push(x.t.toLowerCase().replace(/^delitos/, "delitos")); });
    return {
      titulo: "Reincidencia o causal de exclusión del artículo 2",
      texto: "En el caso hipotético se actualiza " + motivos.join("; ") + ". Cualquiera de estos impedimentos cierra la procedencia de plano y no permite entrar al análisis de fondo de la solicitud, por lo que ésta se determina como notoriamente improcedente." + (E.excl.indexOf("vida") >= 0 ? " La exclusión por delitos contra la vida o la integridad corporal admite como salvedad los supuestos del artículo 1, fracciones I y II." : "") + (E.supuesto === "IV" || E.excl.length ? " Tratándose de personas indígenas, la expresión “cualquier delito” de la fracción IV no es absoluta: si el delito está excluido por el artículo 2, la solicitud resulta improcedente aunque no se haya contado con intérprete o defensor con conocimiento de la lengua y la cultura." : ""),
      fund: ["Artículo 1 de la Ley de Amnistía (requisito de no reincidencia) y artículo 20 del Código Penal Federal.", "Artículo 2 de la Ley de Amnistía (causales de exclusión).", "Regla procesal de cierre del manual (Bloque A)."],
      crit: (E.reinc === "si" ? ["c2005042", "c2005918", "c2003736"] : []).concat(["c2025793"])
    };
  }

  function bloque(n, titulo, html, badgeHtml) {
    return '<details class="ox-ficha-bl" data-ox-bl="' + n + '"><summary class="ox-ficha-bl-sum"><span class="ox-ficha-bl-tit"><span class="ox-ficha-bl-n" aria-hidden="true">' + n + "</span>" + titulo + "</span>" + (badgeHtml ? '<span class="ox-bl-badges">' + badgeHtml + "</span>" : "") + '</summary><div class="ox-ficha-bl-body">' + html + "</div></details>";
  }


  /* Guía de cotejo documental integrada automáticamente durante el recorrido (Bloque 2 de la Ficha integral) */
  function cotejoGrupos() {
    var s = E.supuesto;
    var pjf = [
      "Copia certificada de la causa penal o sentencia correspondiente de tribunales del orden federal.",
      "Cómputo de la pena.",
      "Constancia de firmeza y de la situación procesal actual."
    ];
    if (s === "IV") pjf.push("Actas y constancias del proceso sobre la asistencia de intérprete o traductor y de persona defensora con conocimiento de la lengua y cultura, así como sobre los motivos de falta de acceso pleno a la jurisdicción del Estado.");
    if (s === "III") pjf.push("Se constata tipo y peso de narcótico.");
    if (s === "V") pjf.push("Constancias que precisen si el robo fue simple y sin violencia, y la pena privativa de libertad que amerita.");
    if (s === "VI") pjf.push("Constancias que permitan verificar que no se trató de terrorismo y que no hubo privación de la vida, lesiones graves ni uso de armas de fuego.");
    var ifdp = ["Ficha jurídica.", "Estudios socioeconómicos de trabajo social" + (s === "III" ? " (clave para acreditar los 9 indicadores del artículo 36 de la LGDS y la vulnerabilidad)." : ".")];
    var cereso = ["Ficha jurídica.", "Estudios socioeconómicos de trabajo social" + (s === "III" ? ", útiles para ubicar el ingreso, las seis carencias sociales y el contexto territorial." : ".")];
    var loc = ["Información complementaria, constancias de programas sociales o registros locales, cuando sea necesario."];
    if (s === "III") loc.push("Certificados de pobreza emitidos por autoridades municipales o estatales.");
    if (s === "III" && E.nuevoEstudio) {
      var inst = E.nuevoEstudioA.length ? listaDe(NUEVO_EST_A, E.nuevoEstudioA).join("; ") : "IFDP o CEFERESO / CERESO";
      var nuevo = "Nuevo estudio socioeconómico, por practicarse porque el actual no identifica las variables necesarias del artículo 36 de la LGDS o presenta inconsistencias. Instancia: " + inst + ".";
      if (E.nuevoEstudioA.indexOf("ifdp") >= 0 && E.nuevoEstudioA.length === 1) ifdp.push(nuevo);
      else if (E.nuevoEstudioA.indexOf("cereso") >= 0 && E.nuevoEstudioA.indexOf("ifdp") < 0) cereso.push(nuevo);
      else if (E.nuevoEstudioA.indexOf("ifdp") >= 0) ifdp.push(nuevo);
      else if (E.nuevoEstudioA.indexOf("cereso") >= 0) cereso.push(nuevo);
      else loc.push(nuevo);
    }
    var grupos = [
      { id: "pjf", t: "Poder Judicial Federal (juzgados penales o de ejecución)", items: pjf },
      { id: "oadprs", t: "OADPRS", items: ["Se constata con oficio de respuesta del OADPRS que confirma el dato sobre reincidencia.", "Estatus jurídico actualizado."] },
      { id: "cereso", t: "CEFERESOs / CERESOs", items: cereso },
      { id: "ifdp", t: "IFDP (Instituto Federal de Defensoría Pública)", items: ifdp },
      { id: "local", t: "Dependencias estatales o locales", items: loc }
    ];
    if (autoAplica()) grupos.push({ id: "auto", t: "Constancias de autoadscripción indígena", items: ["Actuaciones de la causa penal donde conste la autoadscripción (declaraciones, actas de audiencia, sentencia o dictamen).", "Constancia remitida por la entidad federativa (gobierno estatal, instituto estatal de pueblos indígenas o autoridad municipal).", "Constancia comunitaria, de autoridad tradicional o asamblea comunitaria, o constancia del INPI."] });
    if (riesgoAplica() && riesgoIndicios().length) {
      grupos.push({ id: "sspc", t: "SSPC / SSC y Fiscalía (FGR)", items: ["Informe de inteligencia, seguridad pública y causas o antecedentes ministeriales sobre vinculación con grupos delictivos."] });
      grupos.push({ id: "shcp", t: "SHCP / UIF (Secretaría de Hacienda y Crédito Público)", items: ["Informe financiero o fiscal ante posibles indicios de lavado de dinero / ORPI."] });
    }
    return grupos;
  }
  function cotejoAutoSet() {
    var m = {};
    var s = E.supuesto;
    var esFed = E.competencia === "federal" || E.adComp === "federal";
    var tieneSit = !!E.situacion;
    var tieneReinc = E.reinc === "no" || E.reinc === "si" || E.adReinc === "no" || E.adReinc === "si";
    if (esFed) m["pjf-0"] = true;
    if (tieneSit) { m["pjf-1"] = true; m["pjf-2"] = true; m["oadprs-1"] = true; }
    if (s === "III") {
      var d = calcularDosis();
      if (!d.vacio || d.otro) m["pjf-3"] = true;
    } else if (s === "IV") {
      if (E.ivMotivos.length > 0 || !!E.ivAfectacion) m["pjf-3"] = true;
    } else if (s === "V") {
      if (!!E.vRobo && !!E.vPena) m["pjf-3"] = true;
    } else if (s === "VI") {
      if (E.viExcl.length > 0 || !!E.viConducta) m["pjf-3"] = true;
    }
    if (tieneReinc) m["oadprs-0"] = true;
    var estCereso = E.estudios.indexOf("cereso") >= 0;
    var estIfdp = E.estudios.indexOf("ifdp") >= 0;
    var nuevoOk = E.metNuevo === "favorable" || E.metNuevo === "desfavorable" || (E.contrasteOn && !!E.nsClasif);
    if (estCereso) { m["cereso-0"] = true; m["cereso-1"] = true; }
    if (E.nuevoEstudio && E.nuevoEstudioA.indexOf("cereso") >= 0 && nuevoOk) m["cereso-2"] = true;
    if (estIfdp) { m["ifdp-0"] = true; m["ifdp-1"] = true; }
    if (E.nuevoEstudio && E.nuevoEstudioA.indexOf("ifdp") >= 0 && nuevoOk) m["ifdp-2"] = true;
    var tieneLoc = E.estudios.indexOf("otro") >= 0 || E.territorial.length > 0 || (E.respaldoIng && E.respaldoIng.length > 0 && E.respaldoIng.indexOf("sin") < 0);
    if (tieneLoc) { m["local-0"] = true; m["local-1"] = true; }
    if (E.auto && E.auto.length) {
      if (E.auto.indexOf("causa") >= 0) m["auto-0"] = true;
      if (E.auto.indexOf("entidad") >= 0) m["auto-1"] = true;
      if (E.auto.indexOf("comunidad") >= 0 || E.auto.indexOf("inpi") >= 0) m["auto-2"] = true;
    }
    if (infResDe("sspc") === "descarta" || infResDe("sspc") === "reporta") m["sspc-0"] = true;
    if (infResDe("shcp") === "descarta" || infResDe("shcp") === "reporta") m["shcp-0"] = true;
    return m;
  }
  function cotejoHTML() {
    var grupos = cotejoGrupos();
    var autoM = cotejoAutoSet();
    var total = 0, marc = 0;
    var h = '<p>Esta guía se integra automáticamente conforme capturas la información durante el recorrido. Si el expediente requiere constancias adicionales, el plazo de integración puede ampliarse hasta por dos meses.</p><div class="ox-cotejo" id="ox-cotejo">';
    grupos.forEach(function (g) {
      h += '<section class="ox-cot-g"><h6>' + esc(g.t) + "</h6><ul>";
      g.items.forEach(function (it, k) {
        var id = g.id + "-" + k; total++;
        var on = !!autoM[id] || E.cotejo.indexOf(id) >= 0; if (on) marc++;
        h += '<li class="' + (on ? "ox-cot-ok" : "ox-cot-pend") + '"><span class="ox-cot-ico" aria-hidden="true">' + (on ? "✓" : "○") + '</span><span class="ox-cot-txt">' + esc(it) + '</span> <span class="ox-cot-est">' + (on ? "Constatada" : "Pendiente") + "</span></li>";
      });
      h += "</ul></section>";
    });
    h += '</div><p class="ox-cot-prog" id="ox-cot-prog" aria-live="polite">Constancias integradas automáticamente durante el recorrido: ' + marc + " de " + total + ".</p>";
    return h;
  }


  /* Checklist de verificación del caso hipotético (visible en pantalla y en la impresión) */
  var EST = { ok: "[✓] Cumplido", no: "[✗] No cumplido / Exclusión", pend: "[ ] Pendiente", na: "No aplica" };
  function filaChk(req, est, con) { return { req: req, est: est, con: con }; }
  function checklistFilas() {
    var corte = E.corte ? E.corte.tipo : null;
    var pasoCorte = E.corte ? E.corte.paso : 99;
    var F = [];
    if (adEsDirecta()) return checklistFilasAD(F);
    // competencia
    if (corte === "comun") F.push(filaChk("Competencia federal (artículo 1)", EST.no, "Causa o sentencia de tribunales de una entidad federativa (fuero común)."));
    else if (corte === "extranjero") F.push(filaChk("Competencia federal (artículo 1)", EST.no, "Sentencia dictada en el extranjero y ejecutada en México por traslado internacional."));
    else F.push(filaChk("Competencia federal (artículo 1)", E.competencia === "federal" ? EST.ok : EST.pend, E.competencia === "federal" ? "Causa seguida ante tribunales del orden federal, según las constancias de la causa penal." : "Sin respuesta."));
    // temporalidad
    if (pasoCorte < 2) F.push(filaChk("Temporalidad de los hechos (hasta el 22 de abril de 2020)", EST.na, "El recorrido se detuvo antes de revisar la temporalidad."));
    else if (corte === "temporalidad") F.push(filaChk("Temporalidad de los hechos (hasta el 22 de abril de 2020)", EST.no, "Hechos posteriores a la entrada en vigor de la Ley de Amnistía (Registro digital 313614)."));
    else F.push(filaChk("Temporalidad de los hechos (hasta el 22 de abril de 2020)", E.temporalidad === "antes" ? EST.ok : EST.pend, E.temporalidad === "antes" ? "Apartados de la imputación o de los hechos materia de la acusación donde se refieren las circunstancias de tiempo y lugar." : "Sin respuesta."));
    // reincidencia y exclusiones
    if (pasoCorte < 3) F.push(filaChk("Reincidencia y causales de exclusión (artículo 2)", EST.na, "El recorrido se detuvo antes de revisar la reincidencia y las exclusiones."));
    else if (corte === "exclusion") {
      var mot = [];
      if (E.reinc === "si") mot.push("reincidencia respecto del delito (informe de antecedentes penales del OADPRS y sentencias ejecutorias)");
      E.excl.forEach(function (id) { var x = EXCLUSIONES.filter(function (y) { return y.id === id; })[0]; if (x) mot.push(x.t.toLowerCase()); });
      F.push(filaChk("Reincidencia y causales de exclusión (artículo 2)", EST.no, "Se actualiza: " + mot.join("; ") + "."));
    } else F.push(filaChk("Reincidencia y causales de exclusión (artículo 2)", E.reinc === "no" ? EST.ok : EST.pend, E.reinc === "no" ? "Informe de antecedentes penales del OADPRS y constancias de la causa penal: sin reincidencia ni causal de exclusión marcada." : "Sin respuesta."));
    // supuesto y fondo
    var sup = SUPUESTOS.filter(function (s) { return s.id === E.supuesto; })[0];
    if (corte) F.push(filaChk("Supuesto y elementos de fondo (artículo 1)", EST.na, "La notoria improcedencia impide entrar al análisis de fondo."));
    else if (!sup) F.push(filaChk("Supuesto y elementos de fondo (artículo 1)", EST.pend, "Sin supuesto seleccionado."));
    else {
      var est = EST.ok, con = sup.nombre + ".";
      if (E.supuesto === "III") {
        var d = calcularDosis();
        con += d.otro ? " Narcótico no contemplado en la tabla del artículo 479 de la Ley General de Salud (competencia federal cualquiera que sea la cantidad, artículo 474, fracción III; no aplica el cálculo de dos tantos del inciso c)." + (d.vacio ? "" : " Cantidad capturada: " + cantidadCapturadaTxt() + ".") : d.vacio ? " Sin cantidad capturada en el verificador de dosis." : " Verificador de dosis (artículos 474 y 479 de la Ley General de Salud): cantidad capturada " + (cantidadCapturadaTxt() || fmtMg(d.mg)) + (d.tabletas ? " por unidad" : "") + ".";
        if (E.hipIII.length) con += " Hipótesis marcadas: " + E.hipIII.map(function (i) { var x = HIPIII.filter(function (y) { return y.id === i; })[0]; return x.g + ") " + x.t.toLowerCase(); }).join("; ") + ".";
      }
      if (E.supuesto === "IV") {
        var dv = delitoIV();
        if (dv && dv.ex) { est = EST.no; con += " Delito del catálogo: " + dv.t + " (Excluido · art. 2; referencia comparativa Registro digital 2025793)."; }
        else if (dv) con += " Delito del catálogo: " + dv.t + " (susceptible de análisis de fondo).";
        else { est = EST.pend; con += " Sin delito seleccionado en el catálogo."; }
      }
      if (E.supuesto === "V") {
        var va = vAlertas();
        con += " Robo simple sin violencia: " + (E.vViolencia === "si-simple" ? "sí" : E.vViolencia === "si" ? "no, hubo violencia" : E.vViolencia === "agravado" ? "no, modalidad agravada" : "sin respuesta") + "; pena no mayor de cuatro años: " + (E.vPena === "noexcede" ? "sí" : E.vPena === "excede" ? "no, excede de 4 años" : "sin respuesta") + ".";
        if (va.length) est = EST.no; else if (!(E.vViolencia && E.vPena)) est = EST.pend;
      }
      if (E.supuesto === "VI") {
        if (E.viNeg.length) { est = EST.no; con += " Circunstancias concurrentes: " + E.viNeg.map(function (i) { return NEG_VI.filter(function (y) { return y.id === i; })[0].t.toLowerCase(); }).join("; ") + "."; }
        else if (E.viNinguno) con += " No concurre terrorismo, privación de la vida, lesiones graves ni uso de armas de fuego.";
        else { est = EST.pend; con += " Requisitos negativos sin respuesta."; }
      }
      if (E.supuesto === "AD") con += " Vía de Amnistía Directa (Reforma 2024), con trámite propio.";
      F.push(filaChk("Supuesto y elementos de fondo (artículo 1)", est, con));
    }
    // contexto material e infraestructura (fracción III)
    if (!corte && E.supuesto === "III") {
      var estM = !mediosRegistrado() ? EST.pend : (mediosInfra().length && !E.titularidad) ? EST.pend : EST.ok;
      var conM = mediosTexto().charAt(0).toUpperCase() + mediosTexto().slice(1) + ".";
      mediosNotas().forEach(function (n) { conM += " " + (n.badge ? n.badge + ". " : "") + n.t; });
      conM += " Constatación: constancias de aseguramiento, cadena de custodia y dictámenes de la causa penal" + (mediosInfra().length ? ", y registros de propiedad, posesión, arrendamiento o uso del medio o inmueble." : ".");
      F.push(filaChk("Contexto material e infraestructura del hecho (Fracción III, posesión o transporte)", estM, conM));
    }
    // LGDS e interseccional
    if (corte || E.supuesto !== "III") F.push(filaChk("Indicadores del artículo 36 de la LGDS y vulnerabilidad interseccional", EST.na, corte ? "No se analiza el fondo por notoria improcedencia." : "Se valora en la Fracción III · Delitos contra la salud."));
    else {
      var cl = clasificarLGDS();
      var e1 = (cl.clave === "extrema" || cl.clave === "moderada") && !E.nuevoEstudio ? EST.ok : EST.pend;
      if (E.nuevoEstudio && contrasteCargado()) { e1 = EST.ok; }
      var c1 = lgdsResumenTexto();
      if (E.estudios.length) c1 += " Estudios socioeconómicos: " + E.estudios.map(function (i) { return ESTUDIOS.filter(function (x) { return x.id === i; })[0].t.replace("Estudio socioeconómico ", "estudio socioeconómico "); }).join("; ") + " (" + estudiosEstatus().etq + ").";
      else c1 += " " + estudiosEstatus().etq + ".";
      if (E.nuevoEstudio) c1 += " " + nuevoEstudioTexto();
      if (E.nuevoEstudio) c1 += contrasteActivo() ? " " + contrasteTexto() + (contrasteCargado() ? " Nuevo estudio socioeconómico: cumplido." : " Nuevo estudio socioeconómico: pendiente de cargar variables.") : " Contraste con el nuevo estudio socioeconómico: pendiente de cargar.";
      if (E.ind.length) c1 += " Factores interseccionales: " + intersecTxt().join("; ") + ".";
      if (E.territorial.length) c1 += " Contexto territorial: " + E.territorial.length + " de 2 indicadores.";
      var idg = ingresoDesagTexto();
      if (idg) c1 += " Desagregación del ingreso: " + idg + ".";
      var sd = subDesagregadasLista();
      if (sd.length) c1 += " Sub-variables desagregadas: " + sd.join(" | ") + ".";
      F.push(filaChk("Indicadores del artículo 36 de la LGDS y vulnerabilidad interseccional", e1, c1));
    }
    // composición familiar y dependientes
    if (!corte && E.supuesto === "III") {
      var estH = totalDep() > 0 ? EST.ok : hogarCapturado() ? EST.ok : EST.pend;
      var conH = hogarCapturado() ? hogarTexto().charAt(0).toUpperCase() + hogarTexto().slice(1) + "." : "Sin datos de estado civil ni dependientes registrados.";
      if (edadTexto()) conH += " Edad y escolaridad: " + edadTexto() + ". " + evalRezago().texto + notasEdad().map(function (n) { return " " + n.t; }).join("");
      conH += depsChecklistTexto();
      conH += " Constatación: " + (E.estudios.length ? E.estudios.map(function (i) { return ESTUDIOS.filter(function (x) { return x.id === i; })[0].t.charAt(0).toLowerCase() + ESTUDIOS.filter(function (x) { return x.id === i; })[0].t.slice(1); }).join("; ") + " y ficha jurídica." : "estudio socioeconómico y ficha jurídica.");
      F.push(filaChk("Composición familiar, estado civil y dependientes económicos", estH, conH));
    }
    // autoadscripción
    if (!corte && (E.supuesto === "III" || E.supuesto === "IV")) {
      if (autoAplica()) {
        var ea = E.autoConst.length ? EST.ok : EST.pend;
        F.push(filaChk("Constatación de la autoadscripción indígena", ea, (E.autoConst.length ? "Respaldo documental: " : "") + autoTexto().charAt(0).toUpperCase() + autoTexto().slice(1) + ". " + autoEstatus().etq + ". La autoadscripción no exige documentos oficiales (1a./J. 57/2022 (11a.), Registro digital 2024732)."));
      } else F.push(filaChk("Constatación de la autoadscripción indígena", EST.na, E.supuesto === "III" ? "No se marcó la pertenencia a pueblo o comunidad indígena o afromexicana (inciso b o factor interseccional)." : "La autoadscripción indígena no se marcó como acreditada o manifestada."));
    }
    // riesgo penal y financiero
    if (!corte && riesgoAplica()) {
      var er = riesgoIndicios().length ? EST.pend : E.riesgo.indexOf("ninguno") >= 0 ? EST.ok : EST.pend;
      var cr = riesgoTexto().charAt(0).toUpperCase() + riesgoTexto().slice(1) + ".";
      if (riesgoIndicios().length) cr += " Deben concatenarse con los estudios socioeconómicos, los informes de SSPC / SSC y Fiscalía (FGR), o de SHCP / UIF y las causales de exclusión del artículo 2 (en particular, delincuencia organizada) antes de resolver el fondo.";
      if (E.riesgo.indexOf("prensa") >= 0 && cr.indexOf(NOTA_PRENSA) < 0) cr += " " + NOTA_PRENSA;
      if (infSeleccionados().length) {
        var sels = infSeleccionados();
        if (sels.some(function (x) { return infResDe(x.id) === "reporta"; })) er = EST.no;
        else if (sels.every(function (x) { return infResDe(x.id) === "descarta"; })) er = EST.ok;
      }
      F.push(filaChk("Variables de riesgo penal y financiero (concatenación con el expediente)", er, cr));
    }
    // control probatorio
    var hp = HIP_PRUEBA.filter(function (h) { return E.hipIII.indexOf(h.id) >= 0; });
    if (corte || E.supuesto !== "III" || !hp.length) F.push(filaChk("Control probatorio en indicación, temor fundado u obligación (fracción III, inciso a)", EST.na, corte ? "No se analiza el fondo por notoria improcedencia." : "No se marcó alguna de esas hipótesis del inciso a)."));
    else {
      var alguno = hp.some(function (h) { return E.prueba[h.id] === "discrepancia"; });
      var todos = hp.every(function (h) { return E.prueba[h.id] === "acreditado"; });
      F.push(filaChk("Control probatorio en indicación, temor fundado u obligación (fracción III, inciso a)", todos ? EST.ok : alguno ? EST.pend : EST.pend, hp.map(function (h) { return h.t + ": " + pruebaEstadoTxt(E.prueba[h.id]) + (E.prueba[h.id] === "discrepancia" ? " (requiere contrastar actuaciones o requerir información complementaria)" : ""); }).join(". ") + "."));
    }
    // acceso pleno IV
    if (corte || E.supuesto !== "IV") F.push(filaChk("Acceso pleno a la jurisdicción del Estado y violaciones procesales (Fracción IV)", EST.na, corte ? "No se analiza el fondo por notoria improcedencia." : "Corresponde a la Fracción IV · Personas indígenas."));
    else {
      var dv2 = delitoIV();
      var e4 = EST.pend;
      if (dv2 && dv2.ex) e4 = EST.no;
      else if (E.ivAuto === "si" && E.ivMotivos.length && E.ivAfectacion === "si") e4 = EST.ok;
      else if (E.ivAuto === "no" || E.ivAfectacion === "no") e4 = EST.no;
      var c4 = "Autoadscripción indígena: " + (E.ivAuto === "si" ? "acreditada o manifestada" : E.ivAuto === "no" ? "no identificada" : "sin respuesta") + ". Motivos: " + (E.ivMotivos.length ? E.ivMotivos.map(function (i) { return MOTIVOS_IV.filter(function (y) { return y.id === i; })[0].t.toLowerCase(); }).join("; ") : "ninguno marcado") + ". Afectación sustancial a la defensa: " + (E.ivAfectacion === "si" ? "sí" : E.ivAfectacion === "no" ? "no acreditada" : "sin respuesta") + ". Constatación: actas y constancias del juzgado sobre intérprete o traductor y persona defensora.";
      if (dv2 && dv2.ex) c4 += " Delito excluido por el artículo 2.";
      F.push(filaChk("Acceso pleno a la jurisdicción del Estado y violaciones procesales (Fracción IV)", e4, c4));
    }
    // situación procesal
    if (corte) F.push(filaChk("Situación procesal actual", EST.na, "El recorrido se detuvo por notoria improcedencia."));
    else F.push(filaChk("Situación procesal actual", E.situacion ? EST.ok : EST.pend, E.situacion === "privada" ? "Persona privada de la libertad: debe recobrar su inmediata libertad y aplicarse todos los efectos de la Amnistía." : E.situacion === "profuga" ? "Persona sujeta a proceso o indiciada, pero prófuga (artículo 3, fracción I)." : E.situacion === "anticipada" ? "Libertad anticipada ya obtenida: la Calificación no debe omitir pronunciarse sobre la cancelación de los antecedentes penales. El Amparo en Revisión 637/2023 (Registro digital 34038) consideró constitucional el artículo 27, fracción V, inciso G), de la Ley Nacional de Ejecución Penal, sin pronunciarse sobre la Amnistía." : "Sin respuesta."));
    if (!corte) filasCierre(F);
    // Amnistía Directa
    if (!corte && E.supuesto === "AD") {
      var adBase = E.adReq.indexOf("elementos") >= 0 && E.adReq.indexOf("situacion") >= 0;
      F.push(filaChk("Variables de análisis de Amnistía Directa (Reforma 2024, artículo 9)", adBase ? EST.ok : EST.pend, adTexto().charAt(0).toUpperCase() + adTexto().slice(1) + "."));
    }
    // cotejo
    if (corte) F.push(filaChk("Documentos de la lista de cotejo institucional", EST.na, "La integración se limita a constatar el filtro de entrada."));
    else if (E.supuesto === "AD") F.push(filaChk("Documentos de la lista de cotejo institucional", EST.na, "La Amnistía Directa (Reforma 2024) sigue su propio trámite de integración."));
    else {
      var grupos = cotejoGrupos(), tot = 0, marc = [];
      grupos.forEach(function (g) { g.items.forEach(function (it, k) { tot++; if (metCot(g.id + "-" + k)) marc.push(g.t + ": " + it); }); });
      F.push(filaChk("Documentos de la lista de cotejo institucional", marc.length === tot ? EST.ok : EST.pend, marc.length ? "Revisadas " + marc.length + " de " + tot + " constancias: " + marc.join(" ") : "Ninguna constancia marcada como revisada (0 de " + tot + ")."));
    }
    F.push(metricaFilaChk());
    return F;
  }
  function filasCierre(F) {
    var ordinaria = E.via !== "directa" && E.supuesto !== "AD";
    var ep = E.pluralidad === "sinconst" ? EST.pend : E.pluralidad ? EST.ok : EST.pend;
    F.push(filaChk("Pluralidad de causas / concurso de delitos", ep, (E.pluralidad ? txtDe(PLURAL, E.pluralidad) : "Sin respuesta.") + (E.pluralidad && !/\.$/.test(txtDe(PLURAL, E.pluralidad)) ? "." : "") + (E.pluralidad === "otras" ? " " + NOTA_PLURAL_OTRAS : E.pluralidad === "sinconst" ? " " + NOTA_PLURAL_SINCONST : "") + " Constatación: informe del OADPRS y constancias del Poder Judicial de la Federación."));
    F.push(filaChk("Cambio de situación jurídica (libertad anticipada / pena compurgada)", cambioSJ() ? EST.ok : EST.na, cambioSJ() ? (E.situacion === "anticipada" ? "Libertad anticipada ya obtenida. " : "") + (E.compurgada ? "Pena compurgada. " : "") + NOTA_CAMBIO_SJ : "No se registró libertad anticipada ni pena compurgada."));
  }
  function checklistFilasAD(F) {
    var corte = !!E.corte;
    function est3(v, malo, bueno) { return v === malo ? EST.no : v === bueno ? EST.ok : EST.pend; }
    var c;
    // a) competencia
    c = E.adComp === "comun" ? "Delito exclusivo del fuero común (juzgado local). " + AD_J.comun : E.adComp === "federal" ? "Causa radicada ante juzgado o tribunal del orden federal. Constatación: constancias de la causa penal y del juzgado federal (Lineamiento Décimo Segundo, fracción II)." : E.adComp === "pendiente" ? AD_J.pendComp : "Sin respuesta.";
    F.push(filaChk("Competencia federal en Amnistía Directa (Reforma 2024) (artículo 73, fracción XXII, constitucional)", est3(E.adComp, "comun", "federal"), c));
    // b) acción penal
    c = E.adAccion === "no" ? "No existe acción penal, proceso ni sentencia. " + AD_J.accion : E.adAccion === "si" ? "Acción penal ejercida, proceso penal en curso o sentencia. Constatación: informe de situación jurídica actualizada de la autoridad penitenciaria o judicial competente." : E.adAccion === "pendiente" ? AD_J.pendAccion : "Sin respuesta.";
    F.push(filaChk("Acción penal, proceso o sentencia (artículo 9, fracción II)", est3(E.adAccion, "no", "si"), c));
    // c) vigencia
    var ef = E.adFecha === "vigor" ? EST.no : E.adFecha === "antes" ? EST.ok : EST.pend;
    c = E.adFecha === "vigor" ? "Hechos cometidos el 15 de junio de 2024 (misma fecha de entrada en vigor del artículo 9) o con posterioridad. " + AD_J.vigor : E.adFecha === "franja" ? "Hechos entre el 23 de abril de 2020 (inclusive) y el 14 de junio de 2024. " + AD_J.franja : E.adFecha === "antes" ? "Hechos anteriores al 23 de abril de 2020. Constatación: apartados de la imputación o de los hechos donde se refieren las circunstancias de tiempo." : E.adFecha === "pendiente" ? AD_J.pendFecha : "Sin respuesta.";
    var ff = filaChk("Vigencia / entrada en vigor (fecha de comisión de los hechos)", ef, c);
    if (E.adFecha === "franja") ff.estTxt = "Alerta · motivación reforzada";
    F.push(ff);
    // d) reincidencia
    c = E.adReinc === "si" ? "Sí es reincidente respecto del delito. " + AD_J.reinc + " " + AD_J.reincDebate : E.adReinc === "no" ? "No es reincidente respecto del delito. Constatación: informe de antecedentes penales del OADPRS." : E.adReinc === "pendiente" ? AD_J.pendReinc : "Sin respuesta.";
    F.push(filaChk("Reincidencia respecto del delito (artículo 1, párrafo primero; artículo 9 no lo excluyó)", est3(E.adReinc, "si", "no"), c));
    // fondo
    if (corte) F.push(filaChk("Análisis de fondo de la Amnistía Directa (Reforma 2024, artículo 9)", EST.na, "La notoria improcedencia impide entrar al análisis de fondo."));
    else {
      var adBase = E.adReq.indexOf("elementos") >= 0 && E.adReq.indexOf("situacion") >= 0;
      F.push(filaChk("Variables de análisis de Amnistía Directa (Reforma 2024, artículo 9)", adBase ? EST.ok : EST.pend, adTexto().charAt(0).toUpperCase() + adTexto().slice(1) + "."));
      var ea = E.adAtrib.length === 5 ? EST.ok : EST.pend;
      F.push(filaChk("Atributos de la información aportada (Lineamiento Décimo Noveno, fracción II)", ea, "Atributos verificados: " + adAtribTxt() + ". Idoneidad, trascendencia, veracidad, verificabilidad y oportunidad."));
      var er = E.adRep === "si" ? EST.ok : E.adRep === "no" ? EST.no : EST.pend;
      F.push(filaChk("Derechos de las víctimas, reparación del daño y garantías de no repetición (Lineamientos Cuarto y Vigésimo, fracción V)", er, "Registro: " + adRepTxt() + ". Constatación: constancias sobre la víctima u ofendido y, en su caso, medidas de reparación del daño y garantías de no repetición previstas en la resolución."));
      F.push(filaChk("Situación procesal actual", E.situacion ? EST.ok : EST.pend, E.situacion === "privada" ? "Persona privada de la libertad: debe recobrar su inmediata libertad y aplicarse todos los efectos de la Amnistía." : E.situacion === "profuga" ? "Persona sujeta a proceso o indiciada, pero prófuga." : E.situacion === "anticipada" ? "Libertad anticipada ya obtenida: no debe omitirse el pronunciamiento sobre los antecedentes penales." : "Sin respuesta."));
      filasCierre(F);
    }
    F.push(filaChk("Documentos de la lista de cotejo institucional", EST.na, corte ? "La integración se limita a constatar el filtro de entrada." : "La Amnistía Directa (Reforma 2024) sigue su propio trámite de integración."));
    F.push(metricaFilaChk());
    return F;
  }

  function checklistHTML() {
    var filas = checklistFilas();
    return '<details class="ox-chk" id="ox-chk"><summary>Checklist de verificación del caso hipotético (' + filas.length + ' criterios)</summary>' +
      '<div class="ox-chk-wrap"><table class="ox-chk-tabla"><thead><tr><th scope="col">Requisito / Criterio analizado</th><th scope="col">Estatus</th><th scope="col">Con qué se constató</th></tr></thead><tbody>' +
      filas.map(function (f) { var cls = f.est === EST.ok ? "ok" : f.est === EST.no ? "no" : f.est === EST.pend ? "pend" : "na"; return '<tr><th scope="row">' + esc(f.req) + '</th><td class="ox-chk-' + cls + '">' + esc(f.estTxt ? f.est.charAt(0) + f.est.charAt(1) + f.est.charAt(2) + " " + f.estTxt : f.est) + "</td><td>" + esc(f.con) + "</td></tr>"; }).join("") +
      "</tbody></table></div></details>";
  }


  /* ------------------------------------------------------------------ */
  /* GEN-37 · Contraste del nuevo estudio socioeconómico, resultados por  */
  /* informe complementario y variables de cierre procesal                */
  /* ------------------------------------------------------------------ */
  function nsInicial() { return { instancia: "", ambito: "", ingreso: "", carencias: [], territorial: [], dep: "", sustento: "", inconsistencias: "" }; }
  var NS_INST = [
    { id: "ifdp", t: "Instituto Federal de Defensoría Pública (IFDP)" },
    { id: "cereso", t: "CEFERESO / CERESO (centro penitenciario)" },
    { id: "otra", t: "Otra autoridad competente" }
  ];
  var NS_DEP = [
    { id: "si", t: "Sí confirma dependientes económicos" },
    { id: "no", t: "No confirma dependientes económicos" },
    { id: "sindato", t: "Sin dato en el nuevo estudio" }
  ];
  var NS_SUST = [
    { id: "si", t: "Sí, era principal o único sustento" },
    { id: "no", t: "No era principal ni único sustento" },
    { id: "sindato", t: "Sin dato en el nuevo estudio" }
  ];
  var NS_INC = [
    { id: "si", t: "Sí, subsanó las inconsistencias previas" },
    { id: "parcial", t: "Las subsanó solo parcialmente" },
    { id: "no", t: "No subsanó las inconsistencias previas" },
    { id: "na", t: "No se habían detectado inconsistencias previas" }
  ];
  var INF_RES = {
    shcp: [
      { id: "pendiente", t: "Pendiente de respuesta" },
      { id: "descarta", t: "Sin hallazgos / descarta ORPI y movimientos incompatibles" },
      { id: "reporta", t: "Reporta indicios de ORPI (operaciones con recursos de procedencia ilícita) o movimientos financieros incompatibles" }
    ],
    sspc: [
      { id: "pendiente", t: "Pendiente de respuesta" },
      { id: "descarta", t: "Sin hallazgos / descarta vínculos con grupos generadores de violencia o delincuencia organizada" },
      { id: "reporta", t: "Reporta vínculos, investigaciones o antecedentes ministeriales por delincuencia organizada o grupos generadores de violencia" }
    ]
  };
  var INF_CORTO = { sspc: "SSPC / SSC y Fiscalía (FGR)", shcp: "SHCP / UIF" };
  var PLURAL = [
    { id: "unica", t: "Causa penal única (solo el delito analizado)", d: "No se identifican otras causas penales ni delitos en concurso." },
    { id: "otras", t: "Existen otras causas penales (fuero común o federal, por delito distinto) o concurso con delitos no comprendidos", d: "No constituye reincidencia respecto del delito por el que se solicita la Amnistía ni vuelve improcedente la solicitud sobre la causa analizada; sí delimita el alcance práctico de la resolución." },
    { id: "sinconst", t: "Sin constancia de causas paralelas (por verificar en OADPRS / PJF)", d: "Falta constancia para conocer si existen otras causas vigentes." }
  ];
  var NOTA_PLURAL_OTRAS = "Tener otra causa penal en el fuero común o en el fuero federal por un delito distinto no constituye reincidencia respecto del delito por el que se solicita la Amnistía, por lo que no vuelve improcedente la solicitud sobre la causa analizada. Sí determina el alcance práctico de la resolución: la Amnistía únicamente surte efectos respecto de los delitos comprendidos en los supuestos previstos por la Ley de Amnistía y no se extiende a las demás causas penales (del fuero común o federal) ni a otros delitos en concurso no comprendidos; por ello, extingue la acción penal o la sanción únicamente respecto de la causa amnistiada y no implica necesariamente la libertad inmediata si persiste la privación de la libertad por la otra causa.";
  var NOTA_PLURAL_SINCONST = "Mientras no se cuente con constancia del OADPRS o del Poder Judicial de la Federación sobre causas paralelas, queda por verificar si existen otras causas vigentes; esa falta de constancia delimita el alcance de los efectos, pero no incide por sí sola en la procedencia de la causa analizada.";
  var NOTA_CAMBIO_SJ = "El cambio de situación jurídica (libertad anticipada obtenida o pena compurgada) no hace improcedente la solicitud de Amnistía, pues subsiste el interés jurídico para la eliminación de los antecedentes penales, conforme a los efectos plenos de la Amnistía (tesis con Registro digital 330276 sobre la naturaleza jurídica y los efectos de la Amnistía). El Amparo en Revisión 637/2023 (Registro digital 34038, SCJN) consideró constitucional el artículo 27, fracción V, inciso G), de la Ley Nacional de Ejecución Penal, que excluye la cancelación, para efectos de la constancia, por el solo cumplimiento de la pena en delitos graves, y no se pronunció sobre la Amnistía.";

  function contrasteAplica() { return E.supuesto === "III" && E.via !== "directa" && E.nuevoEstudio; }
  function contrasteActivo() { return contrasteAplica() && !!E.contrasteOn; }
  function contrasteCargado() {
    if (!contrasteActivo() || MET_MODO_ANTES) return false;
    var n = E.ns || {};
    return !!(n.instancia || n.ingreso || (n.carencias && n.carencias.length) || n.inconsistencias || n.dep || n.sustento || n.ambito || (n.territorial && n.territorial.length));
  }
  var MET_MODO_ANTES = false;

  function claveClas(ing, n) {
    var bajo = ing === "lpei" || ing === "lpi";
    if (!ing && n === 0) return "sin";
    if (ing === "lpei" && n >= 3) return "extrema";
    if (bajo && n >= 1) return "moderada";
    if (bajo && n === 0) return "ingresos";
    if (n >= 1) return "carencias";
    return "nopobre";
  }
  function etiquetaCortaClas(k) {
    return { extrema: "Pobreza extrema", moderada: "Pobreza moderada", carencias: "Vulnerable por carencias", ingresos: "Vulnerable por ingresos", nopobre: "No pobre ni vulnerable", sin: "Sin datos suficientes" }[k] || k;
  }
  function rangoVuln(k) { return { extrema: 5, moderada: 4, carencias: 3, ingresos: 2, nopobre: 1, sin: 0 }[k] || 0; }
  function ingresoCorto(id) {
    return { lpei: "Inferior a la LPEI", lpi: "Inferior a la LPI (sin ubicarse bajo la LPEI)", sobre: "Superior a la LPI", sindato: "Sin dato de ingreso" }[id] || "Sin selección";
  }
  function nombresCar(arr) { return arr.length ? arr.map(function (i) { return txtDe(CARENCIAS, i); }).join("; ") : "ninguna"; }
  function nsInstTxt() { return E.ns.instancia ? txtDe(NS_INST, E.ns.instancia) : "sin instancia registrada"; }

  function contrasteFilas() {
    var n = E.ns;
    var ki = claveClas(E.lgdsIngreso, E.carencias.length);
    var kn = claveClas(n.ingreso, n.carencias.length);
    function badge(igual, subsanado) { return igual ? "Confirmado" : subsanado ? "Subsanado" : "Cambió"; }
    var filas = [];
    filas.push({ c: "Clasificación", i: etiquetaCortaClas(ki), n: etiquetaCortaClas(kn), b: badge(ki === kn, (ki === "sin" || ki === "ingresos") && rangoVuln(kn) > rangoVuln(ki)) });
    var ingN = n.ingreso ? ingresoCorto(n.ingreso) + (n.ambito ? " · ámbito " + txtDe(AMBITOS, n.ambito).toLowerCase() : "") : "Sin selección";
    var ingI = ingresoCorto(E.lgdsIngreso) + (E.ambito ? " · ámbito " + txtDe(AMBITOS, E.ambito).toLowerCase() : "");
    filas.push({ c: "Ingreso / línea de bienestar (Indicador 1)", i: ingI, n: ingN, b: !n.ingreso ? "Pendiente" : badge(n.ingreso === E.lgdsIngreso && (!n.ambito || n.ambito === E.ambito), (!E.lgdsIngreso || E.lgdsIngreso === "sindato") && n.ingreso !== "sindato") });
    var mismas = E.carencias.length === n.carencias.length && E.carencias.every(function (x) { return n.carencias.indexOf(x) >= 0; });
    filas.push({ c: "Total de carencias sociales (Indicadores II a VII)", i: E.carencias.length + " de 6: " + nombresCar(E.carencias), n: n.carencias.length + " de 6: " + nombresCar(n.carencias), b: badge(mismas, E.carencias.length === 0 && n.carencias.length > 0) });
    CARENCIAS.forEach(function (x) {
      var a = E.carencias.indexOf(x.id) >= 0, b = n.carencias.indexOf(x.id) >= 0;
      filas.push({ c: "Carencia · " + x.n + " · " + x.t, i: a ? "Acreditada" : "No acreditada", n: b ? "Acreditada" : "No acreditada", b: badge(a === b, false), det: true });
    });
    var ti = E.territorial.length ? listaDe(TERRITORIALES, E.territorial).join("; ") : "ninguno";
    var tn = n.territorial.length ? listaDe(TERRITORIALES, n.territorial).join("; ") : "ninguno";
    filas.push({ c: "Contexto territorial (Indicadores VIII y IX)", i: ti, n: tn, b: badge(ti === tn, E.territorial.length === 0 && n.territorial.length > 0) });
    var di = (totalDep() > 0 ? plural(totalDep(), "dependiente económico", "dependientes económicos") : "sin dependientes registrados") + (E.sustento ? "; principal o único sustento" : "; sin marca de principal sustento");
    var dn = (n.dep ? txtDe(NS_DEP, n.dep) : "sin respuesta") + (n.sustento ? "; " + txtDe(NS_SUST, n.sustento).toLowerCase() : "");
    var depIgual = (n.dep === "si") === (totalDep() > 0) && (n.sustento === "si") === !!E.sustento;
    filas.push({ c: "Dependientes económicos y sustento", i: di, n: dn, b: (!n.dep && !n.sustento) ? "Pendiente" : badge(depIgual, false) });
    var incI = riesgoIndicios().length ? "Inconsistencias o indicios registrados: " + listaDe(RIESGOS, riesgoIndicios()).length : E.nuevoEstudio ? "Variables del artículo 36 de la LGDS no identificadas o inconsistencias por contrastar" : "Sin inconsistencias registradas";
    filas.push({ c: "Inconsistencias previas", i: incI, n: n.inconsistencias ? txtDe(NS_INC, n.inconsistencias) : "sin respuesta", b: !n.inconsistencias ? "Pendiente" : n.inconsistencias === "si" || n.inconsistencias === "na" ? "Subsanado" : n.inconsistencias === "parcial" ? "Cambió" : "No subsanado" });
    return filas;
  }
  function badgeCls(b) { return b === "Subsanado" ? "sub" : b === "Confirmado" ? "conf" : b === "Pendiente" ? "pend" : b === "No subsanado" ? "nosub" : "camb"; }
  function contrasteTablaHTML() {
    var filas = contrasteFilas();
    return '<div class="ox-ct-tabla-wrap"><table class="ox-ct-tabla" id="ox-ct-tabla"><caption>Contraste: registro inicial en gris vs. nuevo estudio socioeconómico</caption>' +
      '<thead><tr><th scope="col">Variable</th><th scope="col">Estudio inicial</th><th scope="col">Nuevo estudio</th><th scope="col">Estado</th></tr></thead><tbody>' +
      filas.map(function (f) { return '<tr' + (f.det ? ' class="ox-ct-det"' : "") + '><th scope="row">' + esc(f.c) + '</th><td class="ox-ct-ini">' + esc(f.i) + '</td><td class="ox-ct-nue">' + esc(f.n) + '</td><td><span class="ox-ct-badge ox-ct-' + badgeCls(f.b) + '">' + esc(f.b) + "</span></td></tr>"; }).join("") +
      "</tbody></table></div>";
  }
  function contrasteTexto() {
    if (!contrasteActivo()) return "";
    var f = contrasteFilas();
    var t = "Contraste entre registro inicial y nuevo estudio socioeconómico. Instancia que practicó el nuevo estudio: " + nsInstTxt() + ". ";
    t += f.filter(function (x) { return !x.det; }).map(function (x) { return x.c + ": estudio inicial “" + x.i + "” vs. nuevo estudio “" + x.n + "” (" + x.b + ")"; }).join(". ") + ".";
    t += " Detalle de carencias en el nuevo estudio: " + nombresCar(E.ns.carencias) + ".";
    if (contrasteCargado()) t += " La métrica al cierre calcula el porcentaje definitivo con las variables del nuevo estudio socioeconómico.";
    else t += " El nuevo estudio aún no registra variables; la métrica mantiene pendiente su resultado.";
    return t;
  }
  function contrasteResumenHTML() {
    if (!E.nuevoEstudio || E.supuesto !== "III") return "";
    if (!contrasteActivo()) return '<p class="ox-res ox-res-warn"><strong>Contraste con nuevo estudio socioeconómico:</strong> todavía no se han cargado los resultados del nuevo estudio en contraste.</p>';
    return '<div class="ox-ct-ficha" id="ox-ct-ficha"><p><strong>Contraste entre registro inicial y nuevo estudio socioeconómico:</strong> ' + esc(contrasteTexto().replace(/^Contraste entre registro inicial y nuevo estudio socioeconómico\.\s*/, "")) + "</p>" + contrasteTablaHTML() + "</div>";
  }
  function nsRadios(nombre, arr, val, titulo) {
    return '<div class="ox-ns-g"><p class="ox-desag-t">' + esc(titulo) + '</p><div class="ox-ops" role="radiogroup" aria-label="' + esc(titulo) + '">' + arr.map(function (x) { return opcion(nombre, x.id, esc(x.t), x.d ? esc(x.d) : "", val === x.id); }).join("") + "</div></div>";
  }
  function nsClasHTML() {
    var n = E.ns;
    var k = claveClas(n.ingreso, n.carencias.length);
    return '<p class="ox-res ox-ns-clas"><strong>Clasificación resultante automática del nuevo estudio:</strong> <span class="ox-lgds-badge">' + esc(etiquetaCortaClas(k)) + "</span> Ingreso: " + esc(ingresoCorto(n.ingreso)) + ". Carencias sociales acreditadas: " + n.carencias.length + " de 6. Calculada con la misma lógica multidimensional derivada del artículo 36 de la LGDS.</p>";
  }
  function contrasteZonaHTML() {
    if (E.supuesto !== "III" || E.via === "directa") return "";
    if (!E.nuevoEstudio) return "";
    var h = '<div class="ox-contraste-zona" id="ox-contraste-zona">';
    if (!E.contrasteOn) {
      h += '<button type="button" class="ox-btn ox-btn-pri ox-ct-cargar" data-ox="ct-cargar">Cargar resultados del nuevo estudio socioeconómico en contraste</button>' +
        '<p class="ox-lgds-intro">Al cargarlos, el registro inicial queda en gris como referencia de solo lectura y se abre la captura de las nuevas variables obtenidas, que se contrastan fila por fila con las iniciales.</p></div>';
      return h;
    }
    var n = E.ns;
    h += '<div class="ox-ct-barra"><span class="ox-ref-etiqueta">Registro inicial (referencia · solo lectura)</span><button type="button" class="ox-btn ox-btn-sec ox-btn-mini" data-ox="ct-editar">Volver a editar registro inicial</button></div>';
    h += '<section class="ox-ns" id="ox-ns" aria-labelledby="ox-ns-t"><p class="ox-ficha-kicker">Segunda valoración</p><h5 id="ox-ns-t">Nuevo estudio socioeconómico (segunda valoración en contraste)</h5>' +
      '<p class="ox-lgds-intro">Captura las variables tal como resulten del nuevo estudio socioeconómico practicado. Estas variables sustituyen a las del registro inicial para calcular el porcentaje definitivo de procedencia en la métrica al cierre de la Ficha integral.</p>' +
      nsRadios("ox-ns-inst", NS_INST, n.instancia, "Instancia que practicó el nuevo estudio") +
      '<div class="ox-ns-g"><p class="ox-desag-t">Nuevo ingreso y línea de bienestar (Indicador 1)</p><div class="ox-seg" role="radiogroup" aria-label="Ámbito rural o urbano del nuevo estudio">' + AMBITOS.map(function (x) { return seg("ox-ns-ambito", x.id, esc(x.t), n.ambito === x.id); }).join("") + "</div>" +
      '<div class="ox-ops" role="radiogroup" aria-label="Nuevo ingreso y línea de bienestar">' + INGRESOS.map(function (x) { return opcion("ox-ns-ing", x.id, esc(x.t), "", n.ingreso === x.id); }).join("") + "</div></div>" +
      '<div class="ox-ns-g"><p class="ox-desag-t">Las 6 carencias sociales del artículo 36 de la LGDS (Indicadores II a VII) acreditadas en el nuevo estudio</p><div class="ox-checks ox-checks-1">' +
        CARENCIAS.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-ns-car" value="' + x.id + '"' + (n.carencias.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong><i class="ox-lgds-n">' + x.n + "</i> " + esc(x.t) + "</strong></span></label>"; }).join("") + "</div></div>" +
      '<div class="ox-ns-g"><p class="ox-desag-t">Contexto territorial / cohesión social (Indicadores VIII y IX)</p><div class="ox-checks ox-checks-1">' +
        TERRITORIALES.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-ns-terr" value="' + x.id + '"' + (n.territorial.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong><i class="ox-lgds-n">' + x.n + "</i> " + esc(x.t) + "</strong></span></label>"; }).join("") + "</div></div>" +
      nsRadios("ox-ns-dep", NS_DEP, n.dep, "Dependientes económicos confirmados") +
      nsRadios("ox-ns-sust", NS_SUST, n.sustento, "Principal o único sustento confirmado") +
      nsRadios("ox-ns-inc", NS_INC, n.inconsistencias, "Resolución de inconsistencias previas") +
      '<div id="ox-ns-clas" aria-live="polite">' + nsClasHTML() + "</div>" +
      '<div id="ox-ct-tabla-wrap" aria-live="polite">' + contrasteTablaHTML() + "</div>" +
      "</section></div>";
    return h;
  }
  function aplicarReferenciaGris() {
    var on = contrasteActivo() && E.paso === 4 && !E.terminado && !E.corte;
    ["ox-hogar", "ox-lgds"].forEach(function (id) {
      var box = document.getElementById(id);
      if (!box) return;
      box.classList.toggle("ox-ref-gris", on);
      var et = box.querySelector(":scope > .ox-ref-etiqueta");
      if (on && !et) { var p = document.createElement("p"); p.className = "ox-ref-etiqueta"; p.textContent = "Registro inicial (referencia · solo lectura)"; box.insertBefore(p, box.firstChild); }
      if (!on && et) et.remove();
      box.querySelectorAll("input, select, textarea, button").forEach(function (c) {
        if (on) { if (!c.disabled) { c.disabled = true; c.setAttribute("data-ct-dis", "1"); } }
        else if (c.getAttribute("data-ct-dis")) { c.disabled = false; c.removeAttribute("data-ct-dis"); }
      });
      if (on) box.setAttribute("aria-disabled", "true"); else box.removeAttribute("aria-disabled");
    });
  }
  function refrescarContraste() {
    var c = document.getElementById("ox-ns-clas"); if (c) c.innerHTML = nsClasHTML();
    var t = document.getElementById("ox-ct-tabla-wrap"); if (t) t.innerHTML = contrasteTablaHTML();
    panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); });
    panelFlujo.querySelectorAll(".ox-seg-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-seg-on", i && i.checked); });
  }

  /* Resultados por informe complementario */
  function infSeleccionados() { return INFORMES.filter(function (x) { return E.informes.indexOf(x.id) >= 0; }); }
  function infResDe(id) { return (E.infRes && E.infRes[id]) || "pendiente"; }
  function infConResultado() { return infSeleccionados().some(function (x) { var r = infResDe(x.id); return r === "descarta" || r === "reporta"; }); }
  function infResTxt(id) { return txtDe(INF_RES[id], infResDe(id), "Pendiente de respuesta"); }
  function infResultadosHTML() {
    var sel = infSeleccionados();
    if (!sel.length) return "";
    return '<div class="ox-inf-res" id="ox-inf-res"><p class="ox-ref-etiqueta ox-inf-ref">Solicitud registrada (referencia): ' + esc(sel.map(function (x) { return INF_CORTO[x.id]; }).join("; ")) + "</p>" +
      '<p class="ox-desag-t">Resultado específico de cada informe recibido</p>' +
      '<p class="ox-lgds-intro">Cuando se reciba el oficio de respuesta, registra su resultado por autoridad. Cada informe pendiente sigue como variable por despejar en la métrica al cierre; el resultado registrado se refleja en la Ficha integral, el resumen copiable y el checklist.</p>' +
      sel.map(function (x) {
        return '<div class="ox-inf-aut" data-aut="' + x.id + '"><p class="ox-inf-aut-t">' + esc(x.t) + '</p><div class="ox-ops" role="radiogroup" aria-label="Resultado del informe: ' + esc(INF_CORTO[x.id]) + '">' +
          INF_RES[x.id].map(function (o) { return opcion("ox-inf-res-" + x.id, o.id, esc(o.t), "", infResDe(x.id) === o.id); }).join("") + "</div></div>";
      }).join("") + "</div>";
  }
  function infResultadosTexto() {
    var sel = infSeleccionados();
    if (!sel.length) return "";
    return "Resultado de los informes complementarios: " + sel.map(function (x) { return INF_CORTO[x.id] + ": " + infResTxt(x.id); }).join("; ") + ".";
  }
  function refrescarInfRes() {
    var cont = document.getElementById("ox-informes");
    if (!cont) return;
    var prev = document.getElementById("ox-inf-res");
    var html = infResultadosHTML();
    if (prev) { if (html) prev.outerHTML = html; else prev.remove(); }
    else if (html) cont.insertAdjacentHTML("beforeend", html);
  }

  /* Variables de cierre procesal */
  function cambioSJ() { return E.situacion === "anticipada" || !!E.compurgada; }
  function cierreHTML() {
    var h = '<div class="ox-cierre" id="ox-cierre"><p class="ox-sub">Variables de cierre del análisis <span>(alcance de los efectos · no modifican por sí solas la procedencia)</span></p>';
    h += nsRadios("ox-plural", PLURAL, E.pluralidad, "Pluralidad de causas / concurso de delitos");
    if (E.pluralidad === "otras") h += '<p class="ox-res ox-res-info ox-plural-nota"><strong>Nota jurídica:</strong> ' + esc(NOTA_PLURAL_OTRAS) + "</p>";
    else if (E.pluralidad === "sinconst") h += '<p class="ox-res ox-res-warn ox-plural-nota"><strong>Nota jurídica:</strong> ' + esc(NOTA_PLURAL_SINCONST) + "</p>";
    h += '<label class="ox-check ox-compurgada"><input type="checkbox" id="ox-compurgada"' + (E.compurgada ? " checked" : "") + '><span><strong>Cambio de situación jurídica: la pena ya fue compurgada</strong><small>Márcala si la persona ya compurgó la pena, aunque no haya obtenido libertad anticipada.</small></span></label>';
    if (cambioSJ()) h += '<p class="ox-res ox-res-info ox-cambio-nota"><strong>Cambio de situación jurídica:</strong> ' + esc(NOTA_CAMBIO_SJ) + "</p>";
    h += "</div>";
    return h;
  }
  function cierreTexto() {
    var t = [];
    t.push("Pluralidad de causas / concurso de delitos: " + (E.pluralidad ? txtDe(PLURAL, E.pluralidad) : "sin respuesta") + "." + (E.pluralidad === "otras" ? " " + NOTA_PLURAL_OTRAS : E.pluralidad === "sinconst" ? " " + NOTA_PLURAL_SINCONST : ""));
    t.push("Pena compurgada: " + (E.compurgada ? "sí" : "no marcada") + "." + (cambioSJ() ? " " + NOTA_CAMBIO_SJ : ""));
    return t;
  }
  function cierreFichaHTML() {
    if (E.corte) return "";
    return '<div class="ox-cierre-ficha" id="ox-cierre-ficha">' + cierreTexto().map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>";
  }
  function refrescarCierre() {
    var c = document.getElementById("ox-cierre");
    if (!c) return;
    c.outerHTML = cierreHTML();
    panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); });
  }

  /* ------------------------------------------------------------------ */
  /* Métrica analítica de probabilidad de determinación                  */
  /* (Procedente vs. Improcedente) · cierre de la Ficha integral          */
  /* ------------------------------------------------------------------ */
  var MET_INF = [
    { id: "pendiente", t: "Aún no se reciben o no se han contrastado" },
    { id: "descarta", t: "Recibidos: no confirman las inconsistencias o los vínculos señalados" },
    { id: "confirma", t: "Recibidos: confirman las inconsistencias o los vínculos señalados" }
  ];
  var MET_NUEVO = [
    { id: "pendiente", t: "Aún no se practica" },
    { id: "favorable", t: "Practicado: identifica las variables del artículo 36 de la LGDS y resulta coherente con la vulnerabilidad alegada" },
    { id: "desfavorable", t: "Practicado: no respalda la vulnerabilidad alegada o confirma inconsistencias" }
  ];
  var MET_AD = [
    { id: "pendiente", t: "Aún no concluyen o no se han recibido" },
    { id: "verificados", t: "Concluidos: los elementos aportados resultaron comprobables y útiles para conocer la verdad de los hechos" },
    { id: "no", t: "Concluidos: los elementos aportados no resultaron comprobables o útiles" }
  ];
  var MET_NOTA = "Nota metodológica: esta métrica es una ponderación analítica orientativa, construida con filtros normativos, suficiencia documental y consistencia probatoria del expediente, para apoyar el estudio del caso. Los porcentajes expresan el peso relativo de los elementos registrados en este recorrido y no constituyen una probabilidad estadística. No sustituye la valoración colegiada de la Comisión de Amnistía ni el control jurisdiccional, y se consulta únicamente al cierre de la Ficha integral, después de registrar y revisar las variables del expediente.";
  var MET_ESTADOS = {
    objetiva: "Improcedencia objetiva / notoria",
    diferir: "Diferir / requerir constancias antes de determinar",
    procedente: "Tendencia favorable a Procedencia",
    improcedente: "Tendencia favorable a Improcedencia"
  };

  function metCot(id) { return !!cotejoAutoSet()[id] || E.cotejo.indexOf(id) >= 0; }
  function metCotIV() { return E.supuesto === "IV" && metCot("pjf-3"); }
  function metMinus(t) { return t ? t.charAt(0).toLowerCase() + t.slice(1) : ""; }
  function metNum(n) { return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n) + " %"; }

  /* Modelo aditivo: logit(p) = Σ pesos. Cada peso w equivale, desde el punto
     neutral de 50 %, a un desplazamiento de 100·(σ(w) − 0.5) puntos. */
  function metSig(x) { return 1 / (1 + Math.exp(-x)); }
  function metProb(suma) { return Math.round(100 * metSig(suma)); }
  function metPesoPP(w) { return Math.round(Math.abs(100 * (metSig(w) - 0.5))); }

  function metAnalisis() {
    var ovBak = null, ovOn = contrasteCargado();
    if (ovOn) {
      ovBak = { lgdsIngreso: E.lgdsIngreso, carencias: E.carencias, territorial: E.territorial, ambito: E.ambito, depMen: E.depMen, depMay: E.depMay, sustento: E.sustento };
      var nn = E.ns;
      if (nn.ingreso) E.lgdsIngreso = nn.ingreso;
      E.carencias = (nn.carencias || []).slice();
      E.territorial = (nn.territorial || []).slice();
      if (nn.ambito) E.ambito = nn.ambito;
      if (nn.dep === "no") { E.depMen = 0; E.depMay = 0; }
      else if (nn.dep === "si" && ((E.depMen || 0) + (E.depMay || 0)) === 0) E.depMen = 1;
      if (nn.sustento === "si") E.sustento = true; else if (nn.sustento === "no") E.sustento = false;
    }
    try { return metAnalisisNucleo(ovOn); }
    finally { if (ovBak) { Object.keys(ovBak).forEach(function (k) { E[k] = ovBak[k]; }); } }
  }
  function metAnalisisNucleo(ovOn) {
    var s = E.supuesto;
    var pre = ovOn ? "Nuevo estudio socioeconómico · " : "";
    var F = [];      // factores {lado: "pro"|"imp", t, w}
    var P = [];      // pendientes
    var C = [];      // variables críticas {ok, critica}
    var duras = [];  // filtros objetivos
    var via = [];
    var alertas = []; // alertas críticas abiertas
    function pro(t, w) { if (w) F.push({ lado: "pro", t: t, w: Math.abs(w) }); }
    function imp(t, w) { if (w) F.push({ lado: "imp", t: t, w: Math.abs(w) }); }
    function crit(ok, critica) { C.push({ ok: !!ok, critica: critica !== false }); }
    function pend(o) { P.push(o); }

    // ---- Filtros de entrada y notoria improcedencia (Amnistía Directa) ----
    if (s === "AD") {
      adDuras().forEach(function (x) {
        duras.push(x.txt);
        if (x.k === "comun") via.push("Si las constancias muestran que la causa está radicada ante un juzgado federal, puede corregirse la competencia registrada.");
        if (x.k === "reinc") via.push("Si el informe de antecedentes penales del OADPRS muestra que no se reúnen las condiciones del artículo 20 del Código Penal Federal, puede revisarse la respuesta sobre reincidencia. " + AD_J.reincDebate);
      });
    }

    // ---- Filtros objetivos de entrada (vía ordinaria) ----
    if (s !== "AD" && E.competencia === "comun") { duras.push("la causa penal o la sentencia corresponde a tribunales de una entidad federativa (fuero común), fuera de la competencia federal del artículo 1"); via.push("Si las constancias muestran que la causa fue atraída o conocida por autoridades federales, puede corregirse la competencia registrada y rehacerse el recorrido."); }
    if (s !== "AD" && E.competencia === "extranjero") { duras.push("se trata de una sentencia dictada en el extranjero y ejecutada en México por traslado internacional, fuera del supuesto del artículo 1"); }
    if (s !== "AD" && E.temporalidad === "despues") { duras.push("los hechos son posteriores a la entrada en vigor de la Ley de Amnistía (a partir del 23 de abril de 2020; Registro digital 313614)"); }
    if (s !== "AD" && E.reinc === "si") { duras.push("existe reincidencia respecto del delito por el que se solicita la Amnistía (artículo 1 y artículo 20 del Código Penal Federal)"); via.push("Si el informe de antecedentes penales del OADPRS muestra que no se reúnen las condiciones del artículo 20 del Código Penal Federal (por ejemplo, por haber transcurrido el término de prescripción de la pena), puede revisarse la respuesta sobre reincidencia."); }
    if (s !== "AD" && E.excl.length) {
      duras.push("se actualiza una causal de exclusión del artículo 2: " + listaDe(EXCLUSIONES, E.excl).map(metMinus).join("; "));
      if (E.excl.indexOf("vida") >= 0) via.push("La exclusión por delitos contra la vida o la integridad corporal admite como salvedad los supuestos del artículo 1, fracciones I y II.");
      if (E.excl.indexOf("art19") >= 0) via.push("La exclusión referida a delitos del artículo 19 constitucional no se aplica a los casos que la propia fracción III del artículo 1 comprende; si el delito es de los comprendidos en esa fracción, puede revisarse la causal marcada.");
    }
    if (!E.corte && s === "IV") { var dv = delitoIV(); if (dv && dv.ex) { duras.push("el delito seleccionado en el catálogo de la fracción IV (“" + dv.t + "”) está comprendido en las causales de exclusión del artículo 2"); via.push("La calidad indígena y la falta de intérprete o de defensa no tornan procedente la Amnistía cuando el delito está excluido (Registro digital 2025793, criterio orientador y comparativo). Si la clasificación jurídica del delito en las constancias es distinta, puede revisarse la selección del catálogo."); } }
    if (!E.corte && s === "V") { var va = vAlertas(); if (va.length) { duras.push("no se reúnen los requisitos de fondo de la fracción V: " + va.join("; ")); via.push("Si las constancias de la causa penal acreditan que el robo fue simple y sin violencia y que la pena no excede de cuatro años, puede revisarse la respuesta; de lo contrario, puede valorarse si otro supuesto resulta aplicable."); } }
    if (!E.corte && s === "I" && E.iModalidad === "otra") { duras.push("la modalidad imputada no corresponde a ninguna de las previstas en el artículo 1, fracción I (aborto)"); }
    if (!E.corte && s === "II" && E.iiModalidad === "otra") { duras.push("el delito o la calidad de la persona imputada no encuadra en el artículo 1, fracción II (homicidio en razón de parentesco respecto del producto del embarazo)"); }
    if (!E.corte && s === "VI" && E.viPolitico === "no") { duras.push("no se acredita sedición ni participación en grupos impulsados por razones políticas (artículo 1, fracción VI)"); }
    if (!E.corte && s === "VI" && E.viNeg.length) { duras.push("concurre una circunstancia que excluye la fracción VI: " + E.viNeg.map(function (i) { return metMinus(txtDe(NEG_VI, i)); }).join("; ")); }

    var base = { F: F, P: P, C: C, duras: duras, via: via, alertas: alertas };
    if (duras.length) return base;

    // ---- Filtros comunes superados (vía ordinaria) ----
    if (s !== "AD") {
    if (E.competencia === "federal") pro("Competencia federal confirmada (artículo 1)", 0.15);
    if (E.temporalidad === "antes") pro("Hechos anteriores a la entrada en vigor de la Ley", 0.1);
    if (E.reinc === "no" && !E.excl.length) pro("Sin reincidencia ni causales de exclusión del artículo 2", 0.2);
    crit(E.competencia === "federal"); crit(E.temporalidad === "antes"); crit(E.reinc === "no");
    }

    // ---- Constancias troncales (lista de cotejo institucional) ----
    if (s !== "AD") {
      var cSent = metCot("pjf-0"), cFirm = metCot("pjf-2"), cAnt = metCot("oadprs-0"), cEst = metCot("oadprs-1");
      if (cSent) pro("Sentencia definitiva o auto de vinculación / situación jurídica en el expediente (cotejo)", 0.1);
      else pend({ v: "Sentencia definitiva o auto de vinculación a proceso y situación jurídica actualizada", c: "Copia certificada del Poder Judicial de la Federación (se marca como revisada en la guía de cotejo documental)", fav: { t: "constancia que confirma la competencia federal y la situación jurídica", ap: [["pro", "Sentencia o auto de vinculación revisado en el cotejo", 0.1]] }, des: { t: "la constancia revela un fuero distinto o una situación no comprendida", ap: [["imp", "Constancia judicial con fuero o situación no comprendida", 0.9]] }, clave: true });
      crit(cSent || cFirm);
      if (cAnt) pro("Informe de antecedentes penales del OADPRS revisado (reincidencia)", 0.1);
      else pend({ v: "Constancia de antecedentes penales federales (reincidencia)", c: "Informe de antecedentes penales del OADPRS (se marca como revisado en la guía de cotejo documental)", fav: { t: "sin reincidencia respecto del delito", ap: [["pro", "Antecedentes penales revisados en el cotejo", 0.1]] }, des: { t: "acredita reincidencia respecto del delito", ap: [["imp", "Reincidencia acreditada", 2.6]] }, clave: true });
      crit(cAnt);
      crit(cEst || !!E.situacion, false);
    }

    // ---- Fracción III ----
    if (s === "III") {
      var d = calcularDosis();
      crit(!d.vacio || d.otro, false);
      if (!d.vacio && !d.otro && !d.federal) { imp("Competencia federal no confirmada por cantidad en el verificador de dosis (artículo 474 de la Ley General de Salud)", 0.5); alertas.push("competencia federal por cantidad"); }
      var hp = HIP_PRUEBA.filter(function (h) { return E.hipIII.indexOf(h.id) >= 0; });
      var otrasHip = E.hipIII.filter(function (h) { return h !== "pobreza" && h !== "etnico"; });
      var cl = clasificarLGDS();
      var estudioOk = E.estudios.length > 0 && !E.nuevoEstudio;
      var nuevoResuelto = E.nuevoEstudio && (E.metNuevo === "favorable" || E.metNuevo === "desfavorable");
      var pobrezaAlegada = E.hipIII.indexOf("pobreza") >= 0 || E.hipIII.indexOf("etnico") >= 0 || cl.clave === "extrema" || cl.clave === "moderada" || cl.clave === "carencias" || cl.clave === "ingresos";

      if (!E.hipIII.length) {
        pend({ v: "Hipótesis de la fracción III aplicable (incisos a, b o c)", c: "Constancias de la causa penal y del expediente que ubiquen el caso en alguna hipótesis de la fracción III", fav: { t: "se identifica y acredita alguna hipótesis", ap: [["pro", "Hipótesis de la fracción III identificada", 0.5]] }, des: { t: "no se ubica el caso en ninguna hipótesis", ap: [["imp", "Sin hipótesis de la fracción III", 0.9]] } });
        crit(false);
      } else crit(true);

      // pobreza / vulnerabilidad
      if (pobrezaAlegada || !otrasHip.length) {
        if (cl.clave === "extrema") pro(pre + "Pobreza extrema conforme a los indicadores del artículo 36 de la LGDS", 0.9);
        else if (cl.clave === "moderada") pro(pre + "Pobreza multidimensional (moderada) conforme a los indicadores del artículo 36 de la LGDS", 0.65);
        else if (cl.clave === "carencias") pro(pre + "Vulnerabilidad por carencias sociales (artículo 36 de la LGDS)", 0.35);
        else if (cl.clave === "ingresos") pro(pre + "Vulnerabilidad por ingresos, con carencias sociales por documentar", 0.15);
        else if (cl.clave === "nopobre" && E.lgdsIngreso === "sobre") imp(pre + "Ingreso superior a la LPI sin carencias sociales registradas", 0.45);
        if (E.territorial.length) pro("Contexto territorial de marginación o aislamiento (indicadores VIII y IX)", 0.1);
        var ni = E.ind.length; if (ni) pro("Factores de vulnerabilidad interseccional (" + ni + ")", Math.min(0.3, 0.1 * ni));
        if (totalDep() > 0 && E.sustento) pro("Dependientes económicos y condición de principal sustento del hogar", 0.1);

        if (E.nuevoEstudio && ovOn) {
          pro("Nuevo estudio socioeconómico cargado en contraste (" + nsInstTxt() + "): la ponderación socioeconómica proviene de sus variables, con lo que se agota el filtro y la sugerencia de nuevo estudio", 0.2);
          if (E.ns.inconsistencias === "si") pro("Nuevo estudio socioeconómico: subsanó las inconsistencias detectadas en la solicitud y el estudio anterior", 0.25);
          else if (E.ns.inconsistencias === "parcial") { imp("Nuevo estudio socioeconómico: subsanó solo parcialmente las inconsistencias previas", 0.3); }
          else if (E.ns.inconsistencias === "no") { imp("Nuevo estudio socioeconómico: no subsanó las inconsistencias detectadas en la solicitud y el estudio anterior", 0.7); alertas.push("inconsistencias previas no subsanadas por el nuevo estudio socioeconómico"); }
          crit(true);
        } else if (E.nuevoEstudio) {
          if (!MET_MODO_ANTES && E.metNuevo === "favorable") pro("Nuevo estudio socioeconómico practicado y coherente con la vulnerabilidad alegada", 0.5);
          else if (!MET_MODO_ANTES && E.metNuevo === "desfavorable") { imp("Nuevo estudio socioeconómico que no respalda la vulnerabilidad alegada o confirma inconsistencias", 0.8); alertas.push("resultado del nuevo estudio socioeconómico"); }
          else {
            pend({ v: "Nuevo estudio socioeconómico (el actual no identifica las variables del artículo 36 de la LGDS o presenta inconsistencias)", c: "Nuevo estudio del " + (E.nuevoEstudioA.length ? listaDe(NUEVO_EST_A, E.nuevoEstudioA).join(" o ") : "IFDP o CEFERESO / CERESO"), fav: { t: "acredita vulnerabilidad y coherencia", ap: [["set", "metNuevo", "favorable"]] }, des: { t: "no respalda la vulnerabilidad o confirma inconsistencias", ap: [["set", "metNuevo", "desfavorable"]] }, clave: true });
            crit(false);
          }
        } else if (!E.estudios.length) {
          pend({ v: "Estudio socioeconómico completo con los indicadores del artículo 36 de la LGDS", c: "Estudio socioeconómico del IFDP o del CEFERESO / CERESO, o constancias de programas sociales o certificados de pobreza", fav: { t: "acredita vulnerabilidad", ap: [["push", "estudios", "ifdp"], ["set", "lgdsIngreso", E.lgdsIngreso && E.lgdsIngreso !== "sindato" ? E.lgdsIngreso : "lpi"], ["union", "carencias", E.carencias.length ? [] : ["segsoc"]]] }, des: { t: "acredita solvencia o inconsistencia", ap: [["push", "estudios", "ifdp"], ["set", "lgdsIngreso", "sobre"], ["set", "carencias", []]] }, clave: true });
          crit(false);
        } else {
          if (E.estudios.length >= 2) pro("Indicadores socioeconómicos corroborados por estudios de fuentes distintas", 0.3);
          else pro("Indicadores socioeconómicos acreditados por un estudio socioeconómico", 0.15);
          crit(true);
        }
        if (E.nuevoEstudio && !nuevoResuelto) { /* ya pendiente */ }
        if (!E.nuevoEstudio && E.estudios.length && (cl.clave === "sin" || E.lgdsIngreso === "sindato" || !E.lgdsIngreso)) {
          pend({ v: "Dato de ingreso y carencias sociales del artículo 36 de la LGDS", c: "Ampliación del estudio socioeconómico o constancias de ingreso y condiciones del hogar", fav: { t: "ubica a la persona en pobreza o vulnerabilidad", ap: [["set", "lgdsIngreso", "lpi"], ["union", "carencias", ["segsoc"]]] }, des: { t: "ubica a la persona fuera de la pobreza y sin carencias", ap: [["set", "lgdsIngreso", "sobre"], ["set", "carencias", []]] } });
          crit(false, false);
        }
      } else if (E.estudios.length) { pro("Estudio socioeconómico en el expediente", 0.1); }

      // hipótesis de coacción / indicación
      hp.forEach(function (h) {
        var v = E.prueba[h.id];
        if (v === "acreditado") pro(h.t + ": acreditada sin discrepancia ni ambigüedad", 0.55);
        else if (v === "discrepancia") { imp(h.t + ": con discrepancia, ambigüedad o sin elementos comprobables suficientes", 0.35); }
        if (v !== "acreditado") {
          pend({ v: "Estatus probatorio: " + metMinus(h.t), c: "Declaraciones, constancias ministeriales y judiciales de la causa penal, o información complementaria", fav: { t: "queda acreditada sin discrepancia", ap: [["obj", "prueba", h.id, "acreditado"]] }, des: { t: "persiste la discrepancia o no hay elementos comprobables", ap: v === "discrepancia" ? [["imp", "Discrepancia confirmada: " + metMinus(h.t), 0.3]] : [["obj", "prueba", h.id, "discrepancia"]] }, clave: v !== "discrepancia" });
        }
        crit(v === "acreditado" || v === "discrepancia");
      });

      // inciso b
      if (E.hipIII.indexOf("etnico") >= 0 || E.ind.indexOf("indigena") >= 0) {
        if (E.autoConst.length) pro("Autoadscripción indígena con respaldo documental en el expediente", 0.15);
        crit(true, false);
      }
      // inciso c
      if (E.hipIII.indexOf("consumidor") >= 0) {
        if (d.otro) { imp("Inciso c) no aplicable: el narcótico no está contemplado en la tabla del artículo 479 de la Ley General de Salud, por lo que no hay dosis de referencia para el límite de dos tantos; valora los incisos a) o b)", 0.3); alertas.push("inciso c) no aplicable por narcótico fuera de la tabla del artículo 479"); }
        else if (d.vacio) pend({ v: "Cantidad y tipo de narcótico para el inciso c) (personas consumidoras)", c: "Se constata tipo y peso de narcótico", fav: { t: "cantidad dentro de hasta dos tantos de la dosis", ap: [["pro", "Cantidad compatible con el inciso c)", 0.4]] }, des: { t: "cantidad superior a dos tantos", ap: [["imp", "Cantidad fuera del límite del inciso c)", 0.4]] } });
        else if (d.doble) pro("Cantidad dentro del límite de hasta dos tantos de la dosis (inciso c, personas consumidoras)", 0.45);
        else if (d.sobreDoble) imp("Cantidad superior al doble de la dosis del artículo 479, fuera del límite del inciso c)", 0.3);
        crit(!d.vacio || d.otro);
      }

      // contexto material e infraestructura
      var infra = mediosInfra();
      var vol = volumenMedios();
      var volAlto = vol.capturado && vol.federal;
      if (mediosSinInfra()) { pro("Sin medio de transporte ni infraestructura logística (posesión o traslado personal)", volAlto ? 0.1 : 0.25); crit(true); }
      else if (!infra.length) {
        pend({ v: "Contexto material e infraestructura del hecho (medio de transporte, almacén, embarcación o posesión personal)", c: "Constancias de aseguramiento, cadena de custodia y dictámenes de la causa penal", fav: { t: "posesión o traslado personal sin infraestructura logística", ap: [["push", "medios", "ninguno"]] }, des: { t: "infraestructura logística a nombre de la persona solicitante", ap: [["push", "medios", "vehiculo"], ["set", "titularidad", "propia"]] } });
        crit(false, false);
      } else if (E.titularidad === "propia") {
        imp("Medio o inmueble a nombre de la persona solicitante (" + mediosListaTxt() + "), sujeto a contraste con los estudios socioeconómicos", volAlto ? 0.6 : 0.3);
        if (volAlto && (cl.clave === "extrema" || cl.clave === "moderada")) imp("Titularidad propia combinada con cantidad igual o superior al umbral del artículo 474 de la Ley General de Salud, frente a la pobreza registrada", 0.3);
        crit(true);
      } else if (E.titularidad === "tercero") { pro("Medio o inmueble de un tercero, empresa, arrendado o prestado (participación subordinada por revisar)", 0.2); crit(true); }
      else {
        pend({ v: "Titularidad del medio o inmueble identificado (" + mediosListaTxt() + ")", c: "Constancia registral o de aseguramiento, y registros de propiedad, posesión, arrendamiento o uso", fav: { t: "pertenece a un tercero, con participación subordinada", ap: [["set", "titularidad", "tercero"]] }, des: { t: "está a nombre de la persona solicitante sin coherencia socioeconómica", ap: [["set", "titularidad", "propia"]] }, clave: true });
        crit(false);
      }
      if (volAlto && mediosSinInfra()) { /* nota contextual, sin peso adicional */ }
    }

    // ---- Fracciones I y II ----
    if (s === "I") {
      if (E.iModalidad && E.iModalidad !== "otra") { pro("Modalidad de la fracción I identificada (" + txtDe(MOD_I, E.iModalidad) + ")", 0.4); crit(true); }
      else { pend({ v: "Modalidad imputada del supuesto de la fracción I (madre, personal de salud o familiar)", c: "Constancias de la causa penal y escrito de solicitud", fav: { t: "corresponde a una modalidad de la fracción I", ap: [["set", "iModalidad", "madre"]] }, des: { t: "no corresponde a las modalidades del supuesto", ap: [["set", "iModalidad", "otra"]] }, clave: true }); crit(false); }
      if (E.iConst) { pro("Tipo penal de aborto y calidad/modalidad verificados en la causa penal", 0.35); crit(true); }
      else { pend({ v: "Verificación en la causa penal del tipo penal de aborto y su modalidad", c: "Constancias certificadas de la causa penal", fav: { t: "constancias acreditan el tipo y modalidad", ap: [["set", "iConst", true]] }, des: { t: "constancias no acreditan el supuesto", ap: [["imp", "Tipo penal no acreditado", 0.7]] }, clave: true }); crit(false); }
    }
    if (s === "II") {
      if (E.iiModalidad === "madre") { pro("Encuadramiento de la fracción II identificado (madre del producto del embarazo)", 0.4); crit(true); }
      else { pend({ v: "Encuadramiento en el supuesto de la fracción II (madre del producto del embarazo)", c: "Constancias de la causa penal y escrito de solicitud", fav: { t: "corresponde al supuesto de la fracción II", ap: [["set", "iiModalidad", "madre"]] }, des: { t: "no encuadra en la fracción II", ap: [["set", "iiModalidad", "otra"]] }, clave: true }); crit(false); }
      if (E.iiConst) { pro("Tipo penal de homicidio en razón de parentesco verificado en la causa penal", 0.35); crit(true); }
      else { pend({ v: "Verificación en la causa penal del delito de homicidio en razón de parentesco", c: "Constancias certificadas de la causa penal", fav: { t: "constancias acreditan el tipo penal", ap: [["set", "iiConst", true]] }, des: { t: "constancias no acreditan el supuesto", ap: [["imp", "Tipo penal no acreditado", 0.7]] }, clave: true }); crit(false); }
    }

    // ---- Fracción IV ----
    if (s === "IV") {
      var d4 = delitoIV();
      if (d4) { pro("Delito no comprendido en las causales de exclusión del artículo 2", 0.3); crit(true); }
      else { pend({ v: "Delito federal del caso y su verificación frente al artículo 2", c: "Constancias de la causa penal (clasificación jurídica del delito)", fav: { t: "delito no excluido", ap: [["set", "ivDelito", "otro"]] }, des: { t: "delito comprendido en el artículo 2", ap: [["set", "ivDelito", "graves"]] }, clave: true }); crit(false); }
      if (E.ivAuto === "si") { pro("Autoadscripción indígena acreditada o manifestada", 0.3); if (E.autoConst.length) pro("Autoadscripción con respaldo documental", 0.1); crit(true); }
      else if (E.ivAuto === "no") { imp("Autoadscripción indígena no identificada", 0.6); crit(true); }
      else { pend({ v: "Autoadscripción indígena", c: "Manifestación en la solicitud, actuaciones de la causa penal o entrevista de trabajo social", fav: { t: "se reconoce la pertenencia indígena", ap: [["set", "ivAuto", "si"]] }, des: { t: "no se identifica pertenencia indígena", ap: [["set", "ivAuto", "no"]] }, clave: true }); crit(false); }
      if (E.ivMotivos.length) { pro("Motivos de falta de acceso pleno a la jurisdicción (" + E.ivMotivos.length + " de 3)", 0.2 + 0.1 * Math.min(2, E.ivMotivos.length - 1)); }
      if (E.ivAfectacion === "si") pro("Afectación sustancial al derecho de defensa y al acceso pleno a la jurisdicción", 0.5);
      else if (E.ivAfectacion === "no") { imp("La omisión no afectó sustancialmente el derecho de defensa", 0.9); alertas.push("afectación a la defensa no acreditada"); }
      if (metCotIV()) pro("Actas y constancias del proceso sobre intérprete y defensa revisadas (cotejo)", 0.15);
      if (!E.ivMotivos.length || !E.ivAfectacion || !metCotIV()) {
        var faltaAf = !E.ivAfectacion;
        pend({ v: "Constancia de acceso a la jurisdicción: intérprete o traductor y persona defensora con conocimiento de la lengua y cultura", c: "Actas y constancias del juzgado sobre la asistencia de intérprete o traductor y de persona defensora, y su efecto en la defensa", fav: { t: "acredita la omisión y su afectación sustancial a la defensa", ap: (E.ivMotivos.length ? [] : [["push", "ivMotivos", "interprete"]]).concat(faltaAf ? [["set", "ivAfectacion", "si"]] : [["pro", "Constancias procesales revisadas", 0.15]]).concat(metCotIV() ? [] : [["push", "cotejo", "pjf-3"]]) }, des: { t: "muestra que sí se garantizó intérprete y defensa, o que la omisión no afectó la defensa", ap: [["set", "ivAfectacion", "no"]] }, clave: true });
        crit(false);
      } else crit(true);
    }

    // ---- Fracción V ----
    if (s === "V") {
      if (E.vViolencia === "si-simple") pro("Robo simple y sin violencia", 0.45); 
      else if (!E.vViolencia) { pend({ v: "Carácter simple y sin violencia del robo", c: "Constancias de la causa penal sobre la modalidad del robo", fav: { t: "robo simple y sin violencia", ap: [["set", "vViolencia", "si-simple"]] }, des: { t: "robo con violencia o modalidad agravada", ap: [["set", "vViolencia", "si"]] }, clave: true }); }
      crit(!!E.vViolencia);
      if (E.vPena === "noexcede") pro("Pena privativa de libertad que no excede de cuatro años", 0.4);
      else if (!E.vPena) { pend({ v: "Pena privativa de libertad que amerita el robo", c: "Sentencia o constancias que precisen la pena prevista o impuesta", fav: { t: "pena no mayor de cuatro años", ap: [["set", "vPena", "noexcede"]] }, des: { t: "pena mayor de cuatro años", ap: [["set", "vPena", "excede"]] }, clave: true }); }
      crit(!!E.vPena);
    }

    // ---- Fracción VI ----
    if (s === "VI") {
      if (E.viPolitico === "si") { pro("Móvil político / participación en grupos impulsados por razones políticas acreditado", 0.35); crit(true); }
      else { pend({ v: "Móvil político y pertenencia a grupos impulsados por razones políticas (fracción VI)", c: "Constancias de la causa penal sobre el contexto y móvil de los hechos", fav: { t: "se acredita móvil político y grupo", ap: [["set", "viPolitico", "si"]] }, des: { t: "no se acredita móvil político", ap: [["set", "viPolitico", "no"]] }, clave: true }); crit(false); }
      if (E.viNinguno) { pro("Requisitos negativos de la fracción VI satisfechos", 0.6); crit(true); }
      else { pend({ v: "Requisitos negativos de la fracción VI (terrorismo, privación de la vida, lesiones graves o armas de fuego)", c: "Constancias de la causa penal sobre las circunstancias de los hechos", fav: { t: "no concurre ninguna circunstancia negativa", ap: [["set", "viNinguno", true]] }, des: { t: "concurre alguna circunstancia negativa", ap: [["push", "viNeg", "armas"]] }, clave: true }); crit(false); }
    }

    // ---- Amnistía Directa: filtros de entrada superados o pendientes ----
    if (s === "AD") {
      if (E.adComp === "federal") { pro("Competencia federal confirmada (juzgado federal; artículo 73, fracción XXII, constitucional)", 0.15); crit(true); }
      else { pend({ v: "Competencia federal: constancia del juzgado federal en que está radicada la causa (Lineamiento Décimo Segundo, fracción II)", c: "Constancias de la causa penal y del juzgado federal", fav: { t: "causa radicada ante juzgado federal", ap: [["set", "adComp", "federal"]] }, des: { t: "delito exclusivo del fuero común", ap: [["set", "adComp", "comun"]] }, clave: true }); crit(false); }
      if (E.adAccion === "si") { pro("Acción penal ejercida, proceso penal en curso o sentencia (artículo 9, fracción II)", 0.15); crit(true); }
      else { pend({ v: "Existencia de acción penal, proceso o sentencia (artículo 9, fracción II)", c: "Informe de situación jurídica actualizada de la autoridad penitenciaria o judicial competente", fav: { t: "existe acción penal, proceso o sentencia", ap: [["set", "adAccion", "si"]] }, des: { t: "no existe acción penal, proceso ni sentencia", ap: [["set", "adAccion", "no"]] }, clave: true }); crit(false); }
      if (E.adFecha === "antes") { pro("Hechos anteriores al 23 de abril de 2020 (sin tensión de vigencia)", 0.1); crit(true); }
      else if (E.adFecha === "franja") { imp("Hechos en la franja intermedia (23 de abril de 2020 al 14 de junio de 2024): tensión interpretativa que exige motivación reforzada", 0.6); alertas.push("franja intermedia de vigencia (23/04/2020 al 14/06/2024): motivación reforzada y riesgo de impugnación"); crit(true); }
      else { pend({ v: "Fecha de comisión de los hechos (vigencia / entrada en vigor)", c: "Constancias de la causa penal sobre las circunstancias de tiempo de los hechos", fav: { t: "hechos anteriores al 23 de abril de 2020", ap: [["set", "adFecha", "antes"]] }, des: { t: "hechos del 15 de junio de 2024 o posteriores", ap: [["set", "adFecha", "vigor"]] }, clave: true }); crit(false); }
      if (E.adReinc === "no") { pro("Sin reincidencia respecto del delito (artículo 1, párrafo primero)", 0.15); crit(true); }
      else { pend({ v: "Constancia de antecedentes penales federales (OADPRS) sobre reincidencia", c: "Informe de antecedentes penales del OADPRS y sentencias ejecutorias previas", fav: { t: "no es reincidente respecto del delito", ap: [["set", "adReinc", "no"]] }, des: { t: "sí es reincidente respecto del delito", ap: [["set", "adReinc", "si"]] }, clave: true }); crit(false); }
    }

    // ---- Amnistía Directa ----
    if (s === "AD") {
      if (E.adReq.indexOf("elementos") >= 0) pro("Aportación de elementos comprobables útiles para conocer la verdad de los hechos (artículo 9, fracción I)", 0.7);
      else { pend({ v: "Aportación de elementos comprobables útiles para conocer la verdad de los hechos (artículo 9, fracción I)", c: "Escrito de solicitud y elementos aportados por la persona interesada o peticionaria", fav: { t: "se aportan elementos comprobables", ap: [["push", "adReq", "elementos"]] }, des: { t: "no se aportan elementos comprobables", ap: [["imp", "Sin elementos comprobables aportados", 0.9]] }, clave: true }); }
      crit(E.adReq.indexOf("elementos") >= 0);
      if (E.adReq.indexOf("situacion") >= 0) pro("Situación jurídica de la persona confirmada (artículo 9, fracción II)", 0.3);
      else { pend({ v: "Confirmación de la situación jurídica de la persona (artículo 9, fracción II)", c: "Constancia de la autoridad judicial o ministerial sobre la acción penal, el proceso o la sentencia", fav: { t: "situación jurídica confirmada", ap: [["push", "adReq", "situacion"]] }, des: { t: "situación jurídica no comprendida", ap: [["imp", "Situación jurídica no confirmada", 0.4]] }, clave: true }); }
      crit(E.adReq.indexOf("situacion") >= 0);
      if (E.adRel.length) pro("Indicadores de relevancia pública e interés para el Estado Mexicano (" + E.adRel.length + ")", Math.min(0.6, 0.25 * E.adRel.length));
      else { pend({ v: "Relevancia del caso para el Estado Mexicano", c: "Constancias de contexto: cobertura pública, referencias oficiales o carácter esclarecedor del caso", fav: { t: "se acredita la relevancia", ap: [["push", "adRel", "trascendente"]] }, des: { t: "no se acredita relevancia para el Estado Mexicano", ap: [["imp", "Relevancia no acreditada", 0.6]] } }); }
      crit(E.adRel.length > 0, false);
      var nAt = E.adAtrib.length;
      if (nAt === 5) pro("Información aportada con los cinco atributos del Lineamiento Décimo Noveno, fracción II (idoneidad, trascendencia, veracidad, verificabilidad y oportunidad)", 0.5);
      else if (nAt > 0) {
        pro("Atributos de la información aportada verificados (" + nAt + " de 5)", 0.1 * nAt);
        pend({ v: "Atributos restantes de la información aportada (Lineamiento Décimo Noveno, fracción II)", c: "Verificación de la información aportada: " + AD_ATRIB.filter(function (x) { return E.adAtrib.indexOf(x.id) < 0; }).map(function (x) { return x.t.toLowerCase(); }).join(", "), fav: { t: "se verifican los cinco atributos", ap: [["set", "adAtrib", ["idoneidad", "trascendencia", "veracidad", "verificabilidad", "oportunidad"]]] }, des: { t: "la información no reúne los atributos", ap: [["set", "adAtrib", []], ["imp", "Información aportada que no reúne los atributos del Lineamiento Décimo Noveno", 0.8]] } });
      } else { pend({ v: "Atributos de la información aportada (idoneidad, trascendencia, veracidad, verificabilidad y oportunidad)", c: "Verificación de la información aportada conforme al Lineamiento Décimo Noveno, fracción II", fav: { t: "se verifican los cinco atributos", ap: [["set", "adAtrib", ["idoneidad", "trascendencia", "veracidad", "verificabilidad", "oportunidad"]]] }, des: { t: "la información no reúne los atributos", ap: [["imp", "Información aportada que no reúne los atributos del Lineamiento Décimo Noveno", 0.8]] } }); }
      crit(nAt === 5, false);
      if (E.adRep === "si") { pro("Medidas de reparación del daño, garantías de no repetición y derechos de la víctima u ofendido contemplados", 0.3); crit(true, false); }
      else if (E.adRep === "parcial") { imp("Reparación del daño y garantías de no repetición contempladas solo parcialmente o por definirse", 0.2); crit(false, false); }
      else if (E.adRep === "no") { imp("Sin medidas contempladas de reparación del daño ni garantías de no repetición (Lineamiento Vigésimo, fracción V)", 0.6); alertas.push("reparación del daño y garantías de no repetición no contempladas"); crit(true, false); }
      else { pend({ v: "Reparación del daño, garantías de no repetición y derechos de la víctima u ofendido", c: "Constancias sobre la víctima u ofendido y medidas previstas (Lineamientos Cuarto y Vigésimo, fracción V)", fav: { t: "se contemplaron las medidas", ap: [["set", "adRep", "si"]] }, des: { t: "no se contemplaron las medidas", ap: [["set", "adRep", "no"]] } }); crit(false, false); }
      if (E.adReq.indexOf("comisiones") >= 0 || E.adReq.indexOf("informacion") >= 0) {
        if (E.metAdVerif === "verificados") pro("Verificación concluida: elementos comprobables y útiles", 0.5);
        else if (E.metAdVerif === "no") { imp("Verificación concluida: elementos no comprobables o no útiles", 1.8); alertas.push("verificación de los elementos aportados"); }
        else { pend({ v: "Resultado de las comisiones especiales, grupos técnicos o informes solicitados a autoridades competentes", c: "Informe de la comisión o grupo técnico, o respuesta de la autoridad competente (FGR, PJF, SSPC, comisiones de búsqueda o de la verdad, CNDH, CEAV o fiscalías estatales)", fav: { t: "los elementos resultan comprobables y útiles", ap: [["set", "metAdVerif", "verificados"]] }, des: { t: "los elementos no resultan comprobables o útiles", ap: [["set", "metAdVerif", "no"]] }, clave: true }); crit(false); }
      }
    }

    // ---- Variables de riesgo penal y financiero ----
    if (riesgoAplica()) {
      var ind = riesgoIndicios();
      if (ind.length) {
        imp("Inconsistencias o indicios de riesgo penal o financiero por contrastar (" + ind.length + ")", 0.35 + (E.riesgo.indexOf("prensa") >= 0 ? 0.05 : 0));
        var authsM = infSeleccionados();
        if (ovOn && E.ns.inconsistencias === "si") pro("Inconsistencias previas subsanadas por el nuevo estudio socioeconómico", 0.2);
        if (authsM.length) {
          authsM.forEach(function (a) {
            var rr = MET_MODO_ANTES ? "pendiente" : infResDe(a.id);
            var corto = INF_CORTO[a.id];
            if (rr === "descarta") { pro("Informe de " + corto + ": sin hallazgos, descarta los vínculos o indicios señalados", 0.45); crit(true); }
            else if (rr === "reporta") { imp("Informe de " + corto + ": " + metMinus(txtDe(INF_RES[a.id], "reporta")), a.id === "shcp" ? 1.1 : 1.2); alertas.push("informe de " + corto + " con hallazgos"); crit(true); }
            else {
              pend({ v: "Resultado del informe de " + corto, c: "Oficio de respuesta de " + corto + " y contraste con las constancias de la causa penal", fav: { t: "sin hallazgos / descarta", ap: [["obj", "infRes", a.id, "descarta"]] }, des: { t: a.id === "shcp" ? "reporta ORPI o movimientos incompatibles" : "reporta vínculos con grupos generadores de violencia o delincuencia organizada", ap: [["obj", "infRes", a.id, "reporta"]] }, clave: true });
              crit(false);
            }
          });
        } else if (!MET_MODO_ANTES && E.metInf === "descarta") pro("Informes complementarios recibidos que no confirman las inconsistencias o los vínculos señalados", 0.6);
        else if (!MET_MODO_ANTES && E.metInf === "confirma") { imp("Informes complementarios que confirman las inconsistencias o los vínculos señalados", 1.2); alertas.push("inconsistencias confirmadas por informes"); }
        else {
          pend({ v: "Informes complementarios ante inconsistencias (SSPC / SSC y Fiscalía (FGR), o SHCP / UIF)", c: "Solicitud y oficio de respuesta institucional, con contraste frente a las constancias de la causa penal", fav: { t: "descarta vínculos o inconsistencias", ap: [["set", "metInf", "descarta"]] }, des: { t: "confirma estructura financiera o delictiva", ap: [["set", "metInf", "confirma"]] }, clave: true });
          crit(false);
        }
      } else if (E.riesgo.indexOf("ninguno") >= 0) { pro("Sin variables de riesgo penal o financiero detectadas en el expediente", 0.2); crit(true, false); }
      else {
        pend({ v: "Revisión de variables de riesgo penal y financiero e inconsistencias", c: "Contraste de la solicitud y los estudios socioeconómicos con la causa penal", fav: { t: "sin inconsistencias detectadas", ap: [["push", "riesgo", "ninguno"]] }, des: { t: "se detectan inconsistencias", ap: [["push", "riesgo", "patrimonio"]] } });
        crit(false, false);
      }
    }
    if (s !== "AD") crit(!!E.situacion, false);
    // ---- Variables de cierre procesal (no penalizan la procedencia) ----
    if (E.pluralidad === "sinconst") {
      pend({ v: "Constancia de causas paralelas o concurso de delitos (OADPRS / PJF)", c: "Informe del OADPRS y constancias del Poder Judicial de la Federación sobre otras causas penales vigentes", fav: { t: "causa penal única", ap: [["set", "pluralidad", "unica"]] }, des: { t: "existen otras causas por delito distinto (no es reincidencia; solo delimita los efectos y no implica necesariamente libertad inmediata)", ap: [["set", "pluralidad", "otras"]] } });
    }
    return base;
  }

  function metSuma(F) { return F.reduce(function (a, f) { return a + (f.lado === "pro" ? f.w : -f.w); }, 0); }

  function metAplicar(ap) {
    ap.forEach(function (a) {
      if (a[0] === "set") E[a[1]] = Array.isArray(a[2]) ? a[2].slice() : a[2];
      else if (a[0] === "push") { if (E[a[1]].indexOf(a[2]) < 0) E[a[1]] = E[a[1]].concat([a[2]]); }
      else if (a[0] === "union") { a[2].forEach(function (x) { if (E[a[1]].indexOf(x) < 0) E[a[1]] = E[a[1]].concat([x]); }); }
      else if (a[0] === "obj") { E[a[1]] = Object.assign({}, E[a[1]]); E[a[1]][a[2]] = a[3]; }
    });
  }
  function metSimular(ap) {
    var guarda = E;
    E = JSON.parse(JSON.stringify(guarda));
    try {
      metAplicar(ap);
      var extra = ap.filter(function (a) { return a[0] === "pro" || a[0] === "imp"; }).reduce(function (acc, a) { return acc + (a[0] === "pro" ? a[2] : -a[2]); }, 0);
      var an = metAnalisis();
      if (an.duras.length) return 4;
      return metProb(metSuma(an.F) + extra);
    } finally { E = guarda; }
  }


  function metEscenarioTodos(lista, lado) {
    var guarda = E;
    E = JSON.parse(JSON.stringify(guarda));
    try {
      lista.forEach(function (x) { metAplicar(lado === "fav" ? x.fav.ap : x.des.ap); });
      var extra = 0;
      lista.forEach(function (x) { (lado === "fav" ? x.fav.ap : x.des.ap).forEach(function (a) { if (a[0] === "pro") extra += a[2]; if (a[0] === "imp") extra -= a[2]; }); });
      var an = metAnalisis();
      if (an.duras.length) return 4;
      return metProb(metSuma(an.F) + extra);
    } finally { E = guarda; }
  }
  function conOverlayNS(fn) {
    if (!contrasteCargado()) return fn(false);
    var bak = { lgdsIngreso: E.lgdsIngreso, carencias: E.carencias, territorial: E.territorial, depMen: E.depMen, depMay: E.depMay, sustento: E.sustento };
    var ini = { lgdsIngreso: E.lgdsIngreso, carencias: E.carencias.slice() };
    var nn = E.ns;
    if (nn.ingreso) E.lgdsIngreso = nn.ingreso;
    E.carencias = (nn.carencias || []).slice();
    E.territorial = (nn.territorial || []).slice();
    if (nn.dep === "no") { E.depMen = 0; E.depMay = 0; }
    else if (nn.dep === "si" && ((E.depMen || 0) + (E.depMay || 0)) === 0) E.depMen = 1;
    if (nn.sustento === "si") E.sustento = true; else if (nn.sustento === "no") E.sustento = false;
    try { return fn(true, ini); } finally { Object.keys(bak).forEach(function (k) { E[k] = bak[k]; }); }
  }
  function metConsistencia() {
    return conOverlayNS(function (cargado, ini) {
      var c = [], v = 100;
      function baja(t, pts) { c.push({ t: t, pts: pts }); v -= pts; }
      var cl = clasificarLGDS();
      if (E.supuesto === "III") {
        var infra = mediosInfra();
        if (E.titularidad === "propia" && infra.length && (cl.clave === "extrema" || cl.clave === "moderada")) baja("pobreza registrada (" + etiquetaCortaClas(cl.clave).toLowerCase() + ") frente a " + mediosListaTxt() + " a nombre de la persona solicitante", 20);
        var rd = resumenDeps();
        if (E.sustento && rd.conIng > 0) baja("dependientes económicos con ingresos propios frente a la marca de principal o único sustento", 12);
        var ev = evalRezago();
        var edu = E.carencias.indexOf("edu") >= 0;
        if ((ev.estado === "si" && !edu && !E.noAsiste) || (ev.estado === "no" && edu)) baja("alerta de coherencia entre rezago educativo y cohorte de nacimiento / escolaridad", 8);
      }
      var subs = cargado && E.ns.inconsistencias === "si";
      if (riesgoAplica() && riesgoIndicios().length) {
        var auths = infSeleccionados();
        var reporta = auths.some(function (a) { return infResDe(a.id) === "reporta"; }) || (!auths.length && E.metInf === "confirma");
        var todosDesc = (auths.length > 0 && auths.every(function (a) { return infResDe(a.id) === "descarta"; })) || (!auths.length && E.metInf === "descarta");
        if (reporta) baja("informe complementario que reporta ORPI, delincuencia organizada o grupos generadores de violencia", 25);
        else if (!todosDesc && !subs) baja("inconsistencias en la solicitud o en los estudios socioeconómicos sin subsanar", 15);
      }
      if (cargado && E.ns.inconsistencias === "no") baja("el nuevo estudio socioeconómico no subsanó las inconsistencias previas", 12);
      else if (cargado && E.ns.inconsistencias === "parcial") baja("el nuevo estudio socioeconómico subsanó solo parcialmente las inconsistencias previas", 6);
      if (cargado && ini) {
        var ki = claveClas(ini.lgdsIngreso, ini.carencias.length);
        if (Math.abs(rangoVuln(ki) - rangoVuln(cl.clave)) >= 3) baja("diferencia amplia entre la clasificación del estudio inicial (" + etiquetaCortaClas(ki).toLowerCase() + ") y la del nuevo estudio (" + etiquetaCortaClas(cl.clave).toLowerCase() + "), que conviene motivar", 8);
      }
      if (!c.length) v = 100;
      v = Math.max(10, Math.min(100, v));
      return { valor: v, contradicciones: c };
    });
  }
  function metAntes() {
    var guardaC = E.contrasteOn, guardaM = E.metNuevo, guardaI = E.metInf, guardaR = E.infRes;
    MET_MODO_ANTES = true;
    E.contrasteOn = false; E.metNuevo = ""; E.metInf = ""; E.infRes = {};
    try {
      var an = metAnalisis();
      if (an.duras.length) return null;
      return metProb(metSuma(an.F));
    } finally { MET_MODO_ANTES = false; E.contrasteOn = guardaC; E.metNuevo = guardaM; E.metInf = guardaI; E.infRes = guardaR; }
  }

  function evalObligatorias() {
    var s = E.supuesto;
    var recs = computeAutoRecs().recs;
    var total = 0;
    var pend = [];
    function req(ok, item) {
      total++;
      if (!ok) pend.push(item);
    }
    if (s !== "AD") {
      // Transversales ordinaria
      req(metCot("pjf-0") || metCot("pjf-2"), {
        id: "cot-pjf-0",
        v: "Sentencia definitiva o auto de vinculación a proceso (constancia judicial troncal)",
        c: "Copia certificada del Poder Judicial de la Federación en la guía de cotejo documental.",
        accion: { tipo: "cotejo", cotId: "pjf-0", etiqueta: "Marcar sentencia / auto de vinculación como recibido y revisado" }
      });
      req(metCot("oadprs-0"), {
        id: "cot-oadprs-0",
        v: "Constancia de antecedentes penales federales (verificación de no reincidencia)",
        c: "Informe oficial de antecedentes penales del OADPRS en la guía de cotejo documental.",
        accion: { tipo: "cotejo", cotId: "oadprs-0", etiqueta: "Marcar informe de antecedentes penales del OADPRS como revisado" }
      });
      // Riesgo penal y financiero + informes
      var rInd = riesgoIndicios();
      if (rInd.length) {
        var auths = infSeleccionados();
        if (auths.length) {
          auths.forEach(function (a) {
            var rr = infResDe(a.id);
            req(rr === "descarta" || rr === "reporta", {
              id: "inf-" + a.id,
              v: "Resultado del informe interinstitucional de " + INF_CORTO[a.id],
              c: "Oficio de respuesta de " + INF_CORTO[a.id] + " (indicar si descarta hallazgos o reporta ORPI / grupos generadores de violencia).",
              accion: { tipo: "inf", infId: a.id },
              autoMotivo: recs[a.id] && recs[a.id].length ? recs[a.id][0] : ""
            });
          });
        } else {
          req(E.metInf === "descarta" || E.metInf === "confirma", {
            id: "met-inf",
            v: "Resultado de informes complementarios ante inconsistencias detectadas",
            c: "Respuesta de SSPC / SSC y Fiscalía (FGR), o de SHCP / UIF, o contraste con la causa penal.",
            accion: { tipo: "metInf" }
          });
        }
      } else {
        req(E.riesgo.indexOf("ninguno") >= 0, {
          id: "riesgo-confirm",
          v: "Verificación de variables de riesgo penal y financiero",
          c: "Confirmar en el Paso 4 si existen inconsistencias/indicios o si no se detectó ninguna variable de riesgo.",
          accion: { tipo: "ir", paso: 4, ancla: "ox-riesgo", btnTxt: "Completar este bloque" }
        });
      }
    }

    if (s === "I") {
      req(!!E.iModalidad && E.iModalidad !== "otra", {
        id: "i-mod",
        v: "Modalidad del supuesto de la fracción I (madre, personal de salud o familiar)",
        c: "Selección de la modalidad imputada en el bloque de la fracción I.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-i", btnTxt: "Completar este bloque" }
      });
      req(!!E.iConst, {
        id: "i-const",
        v: "Constatación en la causa penal del tipo penal de aborto y la calidad imputada",
        c: "Casilla de verificación de constancias en el bloque de la fracción I.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-i", btnTxt: "Completar este bloque" }
      });
    }

    if (s === "II") {
      req(E.iiModalidad === "madre", {
        id: "ii-mod",
        v: "Encuadramiento de la fracción II (madre del producto del embarazo)",
        c: "Selección del supuesto en el bloque de la fracción II.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ii", btnTxt: "Completar este bloque" }
      });
      req(!!E.iiConst, {
        id: "ii-const",
        v: "Constatación en la causa penal del homicidio en razón de parentesco",
        c: "Casilla de verificación de constancias en el bloque de la fracción II.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ii", btnTxt: "Completar este bloque" }
      });
    }

    if (s === "III") {
      var d = calcularDosis();
      req(!d.vacio || d.otro, {
        id: "iii-dosis",
        v: "Verificador de dosis: sustancia y cantidad acreditada en la causa penal (arts. 474 y 479 LGS)",
        c: "Dictamen pericial de química forense sobre tipo de narcótico y peso neto.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-dosis", btnTxt: "Completar este bloque" }
      });
      var infra = mediosInfra();
      req(mediosRegistrado(), {
        id: "iii-medios",
        v: "Contexto material e infraestructura del hecho (medio de transporte, almacén o posesión personal)",
        c: "Constancias de aseguramiento y cadena de custodia de la causa penal.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-medios", btnTxt: "Completar este bloque" }
      });
      if (infra.length) {
        req(E.titularidad === "propia" || E.titularidad === "tercero", {
          id: "iii-titularidad",
          v: "Titularidad jurídica del medio o inmueble identificado (" + mediosListaTxt() + ")",
          c: "Constancia registral, de propiedad, arrendamiento o aseguramiento (propia o de tercero).",
          accion: { tipo: "ir", paso: 4, ancla: "ox-medios", btnTxt: "Completar este bloque" }
        });
      }
      req(E.hipIII.length > 0, {
        id: "iii-hip",
        v: "Hipótesis normativa aplicable de la fracción III (incisos a, b o c)",
        c: "Ubicación del caso en al menos una hipótesis del artículo 1, fracción III.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-hip", btnTxt: "Completar este bloque" }
      });
      HIP_PRUEBA.filter(function (h) { return E.hipIII.indexOf(h.id) >= 0; }).forEach(function (h) {
        req(E.prueba[h.id] === "acreditado" || E.prueba[h.id] === "discrepancia", {
          id: "iii-prueba-" + h.id,
          v: "Verificación probatoria de la hipótesis: " + h.t,
          c: "Constancias de la causa penal que confirmen o descarten discrepancia o ambigüedad.",
          accion: { tipo: "ir", paso: 4, ancla: "ox-prueba", btnTxt: "Completar este bloque" }
        });
      });
      var cl = clasificarLGDS();
      var otrasHip = E.hipIII.filter(function (h) { return h !== "pobreza" && h !== "etnico"; });
      var pob = E.hipIII.indexOf("pobreza") >= 0 || E.hipIII.indexOf("etnico") >= 0 || cl.clave === "extrema" || cl.clave === "moderada" || cl.clave === "carencias" || cl.clave === "ingresos";
      if (pob || !otrasHip.length) {
        if (E.nuevoEstudio) {
          req(contrasteCargado(), {
            id: "iii-nuevo-est",
            v: "Carga del nuevo estudio socioeconómico en contraste (registro inicial en gris vs. nuevas variables)",
            c: "Nuevo estudio socioeconómico (IFDP o CEFERESO / CERESO) con ingreso y carencias del artículo 36 de la LGDS.",
            accion: { tipo: "contraste" },
            autoMotivo: recs.nuevoEstudio.length ? recs.nuevoEstudio[0] : ""
          });
        } else {
          req(E.estudios.length > 0, {
            id: "iii-estudios",
            v: "Estudio socioeconómico practicado en el expediente (IFDP, CEFERESO / CERESO o particular)",
            c: "Constancia del estudio socioeconómico con los indicadores del artículo 36 de la LGDS.",
            accion: { tipo: "ir", paso: 4, ancla: "ox-estudios", btnTxt: "Completar este bloque" }
          });
          req(!!E.lgdsIngreso && E.lgdsIngreso !== "sindato" && cl.clave !== "sin", {
            id: "iii-lgds",
            v: "Evaluación de ingreso (LPEI / LPI) y carencias sociales del artículo 36 de la LGDS",
            c: "Captura del nivel de ingreso y evaluación de las 6 carencias del artículo 36 de la LGDS.",
            accion: { tipo: "ir", paso: 4, ancla: "ox-lgds", btnTxt: "Completar este bloque" }
          });
        }
      }
    }

    if (s === "IV") {
      req(!!delitoIV(), {
        id: "iv-delito",
        v: "Delito federal seleccionado y verificado frente a las exclusiones del artículo 2",
        c: "Clasificación jurídica del delito en la causa penal.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-iv", btnTxt: "Completar este bloque" }
      });
      req(E.ivAuto === "si" || E.ivAuto === "no", {
        id: "iv-auto",
        v: "Autoadscripción indígena acreditada o manifestada",
        c: "Manifestación en la solicitud, actuaciones de la causa penal o entrevista de trabajo social.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-iv", btnTxt: "Completar este bloque" }
      });
      req(E.ivMotivos.length > 0 && (E.ivAfectacion === "si" || E.ivAfectacion === "no"), {
        id: "iv-acceso",
        v: "Verificación de falta de acceso pleno a la jurisdicción (intérprete y defensor con conocimiento de lengua y cultura)",
        c: "Motivos de omisión y valoración de su afectación sustancial al derecho de defensa.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-iv", btnTxt: "Completar este bloque" },
        autoMotivo: recs.ivAcceso.length ? recs.ivAcceso[0] : ""
      });
      req(metCotIV(), {
        id: "cot-pjf-3",
        v: "Constancia judicial sobre asistencia de intérprete y persona defensora (guía de cotejo)",
        c: "Actas y constancias del juzgado federal sobre intérprete y defensa adecuada.",
        accion: { tipo: "cotejo", cotId: "pjf-3", etiqueta: "Marcar constancia judicial de intérprete y defensa como revisada" }
      });
    }

    if (s === "V") {
      req(!!E.vViolencia, {
        id: "v-viol",
        v: "Confirmación de robo simple sin violencia (artículo 1, fracción V)",
        c: "Constancias de la causa penal sobre la modalidad del robo.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-v", btnTxt: "Completar este bloque" }
      });
      req(!!E.vPena, {
        id: "v-pena",
        v: "Confirmación de pena privativa de libertad no mayor a cuatro años",
        c: "Sentencia o constancias que precisen la pena aplicable.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-v", btnTxt: "Completar este bloque" }
      });
    }

    if (s === "VI") {
      req(E.viPolitico === "si", {
        id: "vi-pol",
        v: "Confirmación de móvil político / participación en grupos impulsados por razones políticas",
        c: "Constancias de la causa penal sobre el móvil y contexto del delito de sedición.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-vi", btnTxt: "Completar este bloque" }
      });
      req(!!E.viNinguno, {
        id: "vi-neg",
        v: "Confirmación de requisitos negativos (sin terrorismo, privación de la vida, lesiones graves ni armas de fuego)",
        c: "Constancias de la causa penal que descarten las exclusiones de la fracción VI.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-vi", btnTxt: "Completar este bloque" }
      });
    }

    if (s === "AD") {
      req(E.adComp === "federal", {
        id: "ad-comp",
        v: "Constancia de competencia federal (juzgado federal, Lineamiento Décimo Segundo, fracción II)",
        c: "Constancia de la causa penal radicada ante un juzgado federal.",
        accion: { tipo: "ir", paso: 6, ancla: "ox-ad-filtros", btnTxt: "Completar en Paso 1" }
      });
      req(E.adAccion === "si", {
        id: "ad-accion",
        v: "Constancia de acción penal ejercida, proceso penal o sentencia (artículo 9, fracción II)",
        c: "Informe de situación jurídica actualizada de la autoridad judicial o penitenciaria.",
        accion: { tipo: "ir", paso: 6, ancla: "ox-ad-filtros", btnTxt: "Completar en Paso 1" }
      });
      req(E.adFecha === "antes" || E.adFecha === "franja", {
        id: "ad-fecha",
        v: "Constancia de fecha de comisión de los hechos (vigencia / entrada en vigor)",
        c: "Constancias de la causa penal sobre las circunstancias de tiempo de los hechos.",
        accion: { tipo: "ir", paso: 6, ancla: "ox-ad-filtros", btnTxt: "Completar en Paso 1" }
      });
      req(E.adReinc === "no", {
        id: "ad-reinc",
        v: "Constancia de antecedentes penales federales del OADPRS sobre reincidencia",
        c: "Informe del OADPRS y verificación de sentencias ejecutorias previas.",
        accion: { tipo: "ir", paso: 6, ancla: "ox-ad-filtros", btnTxt: "Completar en Paso 1" }
      });
      req(E.adReq.indexOf("elementos") >= 0, {
        id: "ad-elem",
        v: "Aportación de elementos comprobables útiles para conocer la verdad de los hechos (artículo 9, fracción I)",
        c: "Escrito de solicitud y elementos probatorios aportados por la persona interesada.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ad", btnTxt: "Completar este bloque" }
      });
      req(E.adReq.indexOf("situacion") >= 0, {
        id: "ad-sit",
        v: "Confirmación documental de la situación jurídica en análisis de fondo (artículo 9, fracción II)",
        c: "Constancia judicial o ministerial en el bloque de Amnistía Directa (Reforma 2024).",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ad", btnTxt: "Completar este bloque" }
      });
      req(E.adRel.length > 0, {
        id: "ad-rel",
        v: "Relevancia del caso para el Estado Mexicano",
        c: "Indicadores de relevancia pública, trascendencia o carácter esclarecedor del caso.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ad", btnTxt: "Completar este bloque" }
      });
      req(E.adAtrib.length === 5, {
        id: "ad-atrib",
        v: "Evaluación completa de los cinco atributos de la información aportada (Lineamiento Décimo Noveno, fracción II)",
        c: "Confirmar idoneidad, trascendencia, veracidad, verificabilidad y oportunidad (" + E.adAtrib.length + " de 5 marcados).",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ad-lin", btnTxt: "Completar este bloque" }
      });
      req(!!E.adRep, {
        id: "ad-rep",
        v: "Reparación del daño, garantías de no repetición y derechos de la víctima u ofendido",
        c: "Verificación conforme a los Lineamientos Cuarto y Vigésimo, fracción V.",
        accion: { tipo: "ir", paso: 4, ancla: "ox-ad-lin", btnTxt: "Completar este bloque" }
      });
      if (E.adReq.indexOf("comisiones") >= 0 || E.adReq.indexOf("informacion") >= 0) {
        req(E.metAdVerif === "verificados" || E.metAdVerif === "no", {
          id: "ad-verif",
          v: "Resultado de la verificación de comisiones especiales o informes solicitados",
          c: "Conclusión oficial sobre si los elementos aportados resultaron comprobables y útiles.",
          accion: { tipo: "adVerif" }
        });
      }
    }

    var despejadas = total - pend.length;
    var cobertura = total ? Math.round(100 * despejadas / total) : 100;
    return { total: total, despejadas: despejadas, cobertura: cobertura, pendientes: pend };
  }

  function computeDecisionMetric(state) {
    var guarda = E;
    if (state && state !== E) E = state;
    try {
      var an = metAnalisis();
      var suma = metSuma(an.F);
      var p = metProb(suma);
      var totalC = an.C.length, okC = an.C.filter(function (c) { return c.ok; }).length;
      var suf = totalC ? Math.round(100 * okC / totalC) : 0;
      var clavePend = an.P.filter(function (x) { return x.clave; }).length;
      var estado, recom;
      var sentido = p >= 50 ? "procedente" : "improcedente";
      if (an.duras.length) {
        estado = "objetiva";
        p = 0; // notoria improcedencia / improcedencia objetiva: 0 % Procedente / 100 % Improcedente
        suf = Math.max(suf, 0);
        recom = "Improcedencia objetiva / notoria: " + an.duras.join("; ") + ". La probabilidad estimada de improcedencia es alta porque un filtro objetivo cierra la procedencia de plano." + (an.via.length ? " Vía excepcional o de revisión: " + an.via.join(" ") : "");
      } else {
        if (suf < 65 || clavePend > 0) {
          estado = "diferir";
          var n = an.P.length;
          recom = "Hasta en tanto no se obtengan constancias o información que despejen " + n + " variable" + (n === 1 ? "" : "s") + " pendiente" + (n === 1 ? "" : "s") + ", se recomienda diferir la determinación y requerir integración documental (sentido preliminar actual: " + sentido + ", " + (sentido === "procedente" ? p : 100 - p) + " %).";
        } else if (p >= 65 && !an.alertas.length) {
          estado = "procedente";
          recom = "Listo para determinación: con suficiencia documental suficiente y peso favorable dominante, la tendencia es favorable a la procedencia (" + p + " %). La determinación corresponde a " + (E.supuesto === "AD" ? "la persona titular del Ejecutivo Federal, a propuesta de la Comisión de Amnistía" : "la Comisión de Amnistía") + ".";
        } else if (p < 50) {
          estado = "improcedente";
          recom = "Listo para determinación: con suficiencia documental suficiente, el peso desfavorable o las inconsistencias no despejadas orientan una tendencia favorable a la improcedencia (" + (100 - p) + " %)." + (an.alertas.length ? " Alertas abiertas: " + an.alertas.join("; ") + "." : "");
        } else if (p >= 65 && an.alertas.length && !an.P.length) {
          estado = "diferir";
          recom = "Aunque el peso de los elementos registrados es favorable a la procedencia (" + p + " %), se recomienda diferir la determinación hasta motivar y despejar las alertas jurídicas abiertas: " + an.alertas.join("; ") + ".";
        } else {
          estado = "diferir";
          recom = "Hasta en tanto no se obtengan constancias o información que despejen " + (an.P.length ? an.P.length + " variable" + (an.P.length === 1 ? "" : "s") + " pendiente" + (an.P.length === 1 ? "" : "s") : "los elementos que mantienen el resultado en zona intermedia") + ", se recomienda diferir la determinación y profundizar el análisis (sentido preliminar actual: " + sentido + ", " + (sentido === "procedente" ? p : 100 - p) + " %).";
        }
      }
      if (estado !== "objetiva" && an.alertas.indexOf("franja intermedia de vigencia (23/04/2020 al 14/06/2024): motivación reforzada y riesgo de impugnación") >= 0) recom += " Alerta jurídica: los hechos se ubican en la franja intermedia (del 23 de abril de 2020, inclusive, al 14 de junio de 2024), por lo que la determinación exige motivación reforzada sobre la fecha de corte aplicable y presenta riesgo de impugnación.";
      if (estado !== "objetiva" && E.pluralidad === "otras") recom += " Alcance de los efectos: " + NOTA_PLURAL_OTRAS;
      if (estado !== "objetiva" && E.pluralidad === "sinconst") recom += " " + NOTA_PLURAL_SINCONST;
      if (estado !== "objetiva" && cambioSJ()) recom += " " + NOTA_CAMBIO_SJ;
      var whatIf = estado === "objetiva" ? [] : an.P.map(function (x) {
        var pf = metSimular(x.fav.ap), pd = metSimular(x.des.ap);
        return { variable: x.v, constancia: x.c, favTxt: x.fav.t, desTxt: x.des.t, fav: pf - p, des: p - pd, clave: !!x.clave };
      });
      whatIf.forEach(function (w) { w.amplitud = Math.abs(w.fav) + Math.abs(w.des); });
      whatIf.sort(function (a, b) { return b.amplitud - a.amplitud; });
      whatIf.forEach(function (w, i) { w.prioridad = i + 1; });
      var rango;
      if (estado === "objetiva") rango = { min: 0, max: 0, cerrado: true, texto: "Intervalo cerrado en 0 %: un filtro objetivo de notoria improcedencia determina la improcedencia de plano, sin margen ni brecha (0 % Procedente / 100 % Improcedente)." };
      else if (!an.P.length) rango = { min: p, max: p, cerrado: true, texto: "Intervalo cerrado / estabilizado: no quedan variables pendientes que puedan mover la estimación (" + p + " % Procedente)." };
      else {
        var pF = metEscenarioTodos(an.P, "fav"), pD = metEscenarioTodos(an.P, "des");
        var mn = Math.min(p, pF, pD), mx = Math.max(p, pF, pD);
        rango = { min: mn, max: mx, cerrado: false, texto: "Con " + an.P.length + " variable" + (an.P.length === 1 ? "" : "s") + " pendiente" + (an.P.length === 1 ? "" : "s") + ", la procedencia puede moverse entre " + mn + " % y " + mx + " % (si todas se despejaran en contra vs. todas a favor)." };
      }
      var consist = metConsistencia();
      var evolucion = null;
      if (!MET_MODO_ANTES && estado !== "objetiva") {
        var fuentes = [];
        if (contrasteCargado()) fuentes.push("nuevo estudio socioeconómico");
        if (riesgoAplica() && infConResultado()) fuentes.push("informes complementarios");
        if (!fuentes.length && E.supuesto === "III" && E.nuevoEstudio && (E.metNuevo === "favorable" || E.metNuevo === "desfavorable")) fuentes.push("resultado del nuevo estudio socioeconómico");
        if (!fuentes.length && riesgoAplica() && riesgoIndicios().length && !infSeleccionados().length && (E.metInf === "descarta" || E.metInf === "confirma")) fuentes.push("informes complementarios");
        if (fuentes.length) {
          var pa = metAntes();
          if (pa != null) {
            var dl = p - pa;
            evolucion = { antes: pa, despues: p, delta: dl, fuentes: fuentes, texto: "Valoración inicial: " + pa + " % Procedente → Valoración tras " + fuentes.join(" e ") + ": " + p + " % Procedente (" + (dl > 0 ? "+" : dl < 0 ? "−" : "") + Math.abs(dl) + " punto" + (Math.abs(dl) === 1 ? "" : "s") + ")." };
          }
        }
      }
      var ob = an.duras.length ? { total: 0, despejadas: 0, cobertura: 100, pendientes: [] } : evalObligatorias();
      var completo = an.duras.length > 0 || ob.pendientes.length === 0;
      var obligList = ob.pendientes.map(function (o, idx) {
        return {
          id: o.id,
          prioridad: idx + 1,
          variable: o.v,
          constancia: o.c,
          accion: o.accion,
          autoMotivo: o.autoMotivo || ""
        };
      });
      if (!completo) {
        estado = "incompleto";
        var nOb = obligList.length;
        recom = "No se puede emitir una determinación porcentual mientras falten " + nOb + " variable" + (nOb === 1 ? "" : "s") + " obligatoria" + (nOb === 1 ? "" : "s") + " por despejar (" + ob.despejadas + " de " + ob.total + " cubiertas, " + ob.cobertura + " %). El expediente debe permanecer en etapa de requerimiento de información e integración documental hasta completar la Ruta interactiva de despeje progresivo.";
      }
      return {
        completo: completo,
        obligTotal: ob.total,
        obligDespejadas: ob.despejadas,
        obligCobertura: ob.cobertura,
        obligatoriasPendientes: obligList,
        rango: completo ? rango : null,
        consistencia: consist.valor,
        contradicciones: consist.contradicciones,
        evolucion: completo ? evolucion : null,
        probProcedente: completo ? p : null,
        probImprocedente: completo ? (100 - p) : null,
        suficiencia: suf,
        estado: estado,
        estadoDeterminacion: completo ? MET_ESTADOS[estado] : "Análisis preliminar · Expediente en integración (sin resultado definitivo)",
        recomendacion: recom,
        factoresProcedencia: an.F.filter(function (f) { return f.lado === "pro"; }).map(function (f) { return { etiqueta: f.t, peso: metPesoPP(f.w) }; }),
        factoresImprocedencia: an.F.filter(function (f) { return f.lado === "imp"; }).map(function (f) { return { etiqueta: f.t, peso: metPesoPP(f.w) }; }),
        pendientes: whatIf,
        alertas: an.alertas,
        duras: an.duras
      };
    } finally { E = guarda; }
  }

  function metComplementosHTML() {
    var h = "";
    function grupo(nombre, titulo, ops, val) {
      return '<div class="ox-met-comp-g"><p class="ox-desag-t">' + esc(titulo) + '</p><div class="ox-ops" role="radiogroup" aria-label="' + esc(titulo) + '">' +
        ops.map(function (o) { return opcion(nombre, o.id, esc(o.t), "", (val || "pendiente") === o.id); }).join("") + "</div></div>";
    }
    if (!E.corte && riesgoAplica() && riesgoIndicios().length) {
      if (infSeleccionados().length) h += '<div class="ox-met-comp-g ox-met-comp-ref"><p class="ox-desag-t">Resultado de los informes complementarios por autoridad</p><p class="ox-res ox-res-info">' + esc(infResultadosTexto()) + '</p><button type="button" class="ox-btn ox-btn-sec ox-btn-mini" data-ox="ir-informes">Ir al Paso 4 para registrar el resultado de cada informe (SSPC / SSC y Fiscalía (FGR), o SHCP / UIF)</button></div>';
      else h += grupo("ox-met-inf", "Resultado de los informes complementarios ante inconsistencias (SSPC / SSC y Fiscalía (FGR), o SHCP / UIF)", MET_INF, E.metInf);
    }
    if (!E.corte && E.supuesto === "III" && E.nuevoEstudio) {
      if (contrasteCargado()) h += '<div class="ox-met-comp-g ox-met-comp-ref"><p class="ox-desag-t">Nuevo estudio socioeconómico en contraste</p><p class="ox-res ox-res-ok">Cargado: la métrica toma directamente las variables del nuevo estudio socioeconómico (' + esc(nsInstTxt()) + '), por lo que no se usa el control simple de resultado.</p></div>';
      else {
        h += '<div class="ox-met-comp-g"><button type="button" class="ox-btn ox-btn-sec ox-btn-mini" data-ox="ir-contraste">Ir al Paso 4 para cargar el contraste del nuevo estudio socioeconómico</button></div>';
        h += grupo("ox-met-nuevo", "Resultado del nuevo estudio socioeconómico (control simple de respaldo, si no se carga el contraste estructurado)", MET_NUEVO, E.metNuevo);
      }
    }
    if (!E.corte && E.supuesto === "AD" && (E.adReq.indexOf("comisiones") >= 0 || E.adReq.indexOf("informacion") >= 0)) h += grupo("ox-met-ad", "Resultado de las comisiones especiales o de la información solicitada a autoridades competentes", MET_AD, E.metAdVerif);
    if (!h) return "";
    return '<div class="ox-met-comp" id="ox-met-comp"><p class="ox-sub">Despeje de variables complementarias <span>(registra el resultado cuando la constancia o el informe ya obra en el expediente)</span></p>' + h + "</div>";
  }

  function metImpactoTxt(w) {
    var a = [];
    if (w.fav > 0) a.push("+" + w.fav + " % a Procedencia"); else if (w.fav < 0) a.push(Math.abs(w.fav) + " % hacia Improcedencia"); else a.push("sin cambio relevante");
    var b;
    if (w.des > 0) b = "+" + w.des + " % a Improcedencia"; else if (w.des < 0) b = Math.abs(w.des) + " % hacia Procedencia"; else b = "sin cambio relevante";
    return { fav: w.favTxt + ": " + a[0], des: w.desTxt + ": " + b };
  }

  function despejeAccionHTML(o) {
    var ac = o.accion;
    if (!ac) return "";
    if (ac.tipo === "cotejo") {
      return '<div class="ox-despeje-acc"><label class="ox-check ox-despeje-chk"><input type="checkbox" name="ox-desp-cot" value="' + esc(ac.cotId) + '"><span><strong>' + esc(ac.etiqueta) + "</strong></span></label></div>";
    }
    if (ac.tipo === "inf") {
      var ops = INF_RES[ac.infId] || [];
      return '<div class="ox-despeje-acc"><p class="ox-despeje-acc-t">Registrar resultado del oficio recibido de ' + esc(INF_CORTO[ac.infId]) + ':</p><div class="ox-ops" role="radiogroup" aria-label="Resultado del informe de ' + esc(INF_CORTO[ac.infId]) + '">' +
        ops.map(function (x) { return opcion("ox-desp-inf-" + ac.infId, x.id, esc(x.t), "", infResDe(ac.infId) === x.id); }).join("") + "</div></div>";
    }
    if (ac.tipo === "metInf") {
      return '<div class="ox-despeje-acc"><p class="ox-despeje-acc-t">Registrar resultado de los informes complementarios:</p><div class="ox-ops" role="radiogroup" aria-label="Resultado de los informes complementarios">' +
        MET_INF.map(function (x) { return opcion("ox-met-inf", x.id, esc(x.t), "", (E.metInf || "pendiente") === x.id); }).join("") + "</div></div>";
    }
    if (ac.tipo === "adVerif") {
      return '<div class="ox-despeje-acc"><p class="ox-despeje-acc-t">Registrar conclusión de la verificación:</p><div class="ox-ops" role="radiogroup" aria-label="Resultado de la verificación en Amnistía Directa (Reforma 2024)">' +
        MET_AD.map(function (x) { return opcion("ox-met-ad", x.id, esc(x.t), "", (E.metAdVerif || "pendiente") === x.id); }).join("") + "</div></div>";
    }
    if (ac.tipo === "contraste") {
      return '<div class="ox-despeje-acc"><button type="button" class="ox-btn ox-btn-pri ox-btn-mini" data-ox="ir-contraste-auto">Abrir contraste del nuevo estudio socioeconómico (inicial en gris → nuevas variables)</button></div>';
    }
    if (ac.tipo === "ir") {
      return '<div class="ox-despeje-acc"><button type="button" class="ox-btn ox-btn-sec ox-btn-mini" data-ox="ir-bloque" data-paso="' + ac.paso + '" data-ancla="' + esc(ac.ancla) + '">' + esc(ac.btnTxt || "Completar este bloque") + "</button></div>";
    }
    return "";
  }

  function metricaHTML() {
    var m = computeDecisionMetric(E);
    if (m.estado === "incompleto") {
      var h0 = '<details class="ox-metrica ox-metrica-det ox-met-incompleto" id="ox-metrica" aria-labelledby="ox-met-t">';
      h0 += '<summary class="ox-met-sum"><span class="ox-met-sum-head"><span class="ox-ficha-kicker">Cierre de la Ficha integral · Etapa 1: Análisis preliminar</span><strong id="ox-met-t">Métrica analítica y ruta de despeje</strong></span><span class="ox-met-pills"><span class="ox-met-pill pend">Cobertura ' + m.obligCobertura + ' % (' + m.obligDespejadas + '/' + m.obligTotal + ')</span><span class="ox-met-pill pend">' + m.obligatoriasPendientes.length + ' pendiente' + (m.obligatoriasPendientes.length === 1 ? '' : 's') + '</span></span></summary><div class="ox-met-body">';
      h0 += '<div class="ox-met-barras"><div class="ox-met-fila"><p class="ox-met-lbl"><span>Cobertura de variables obligatorias despejadas</span><span class="ox-met-suf-badge">' + m.obligDespejadas + " de " + m.obligTotal + " (" + m.obligCobertura + " %)</span></p>" +
        '<div class="ox-met-suf ox-met-cob" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + m.obligCobertura + '" aria-label="Cobertura de variables obligatorias"><span style="width:' + m.obligCobertura + '%"></span></div></div></div>';
      h0 += '<div class="ox-met-callout ox-met-callout-incompleto" role="status"><p class="ox-met-estado"><strong>Estado del análisis:</strong> <span class="ox-met-estado-badge">' + esc(m.estadoDeterminacion) + '</span></p><p>' + esc(m.recomendacion) + '</p><p><strong>Regla metodológica:</strong> para evitar resultados porcentuales a medias o engañosos, el explorador bloquea la barra de probabilidad definitiva hasta que se cubran las <strong>' + m.obligatoriasPendientes.length + ' variables obligatorias pendientes</strong> (salvo que sobrevenga una causal de notoria improcedencia, la cual cierra de plano en 0 % Procedente / 100 % Improcedente).</p></div>';
      h0 += '<div class="ox-despeje" id="ox-despeje"><p class="ox-met-col-t">Ruta interactiva de despeje progresivo <small>(despeja cada variable pendiente para liberar el resultado definitivo)</small></p><div class="ox-despeje-lista">';
      h0 += m.obligatoriasPendientes.map(function (o) {
        return '<article class="ox-despeje-card' + (o.autoMotivo ? " ox-despeje-rec" : "") + '">' +
          '<div class="ox-despeje-cab"><span class="ox-met-prio">#' + o.prioridad + '</span><h6>' + esc(o.variable) + '</h6></div>' +
          '<p class="ox-despeje-con"><strong>Constancia o información por recabar:</strong> ' + esc(o.constancia) + "</p>" +
          (o.autoMotivo ? '<p class="ox-rec-roja"><span class="ox-rec-badge">Preselección recomendada</span> ' + esc(o.autoMotivo) + "</p>" : "") +
          despejeAccionHTML(o) + "</article>";
      }).join("");
      h0 += '</div></div><p class="ox-met-nota">' + esc(MET_NOTA) + "</p></div></details>";
      return h0;
    }
    var h = '<details class="ox-metrica ox-metrica-det ox-met-' + m.estado + '" id="ox-metrica" aria-labelledby="ox-met-t">';
    h += '<summary class="ox-met-sum"><span class="ox-met-sum-head"><span class="ox-ficha-kicker">Cierre de la Ficha integral</span><strong id="ox-met-t">Métrica analítica de probabilidad de determinación</strong></span><span class="ox-met-pills"><span class="ox-met-pill proc">Procedente ' + m.probProcedente + ' %</span><span class="ox-met-pill impr">Improcedente ' + m.probImprocedente + ' %</span><span class="ox-met-pill suf">Suficiencia ' + m.suficiencia + ' %</span></span></summary><div class="ox-met-body">';
    h += '<div class="ox-met-barras">' +
      '<div class="ox-met-fila"><p class="ox-met-lbl"><span>Procedente <strong>' + m.probProcedente + ' %</strong></span><span>Improcedente <strong>' + m.probImprocedente + ' %</strong></span></p>' +
      '<div class="ox-met-doble" role="img" aria-label="Procedente ' + m.probProcedente + ' %, Improcedente ' + m.probImprocedente + ' %"><span class="ox-met-pro" style="width:' + m.probProcedente + '%"></span><span class="ox-met-imp" style="width:' + m.probImprocedente + '%"></span></div></div>' +
      '<div class="ox-met-fila"><p class="ox-met-lbl"><span>Suficiencia documental / despeje de variables</span><span class="ox-met-suf-badge">' + m.suficiencia + ' %</span></p>' +
      '<div class="ox-met-suf" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + m.suficiencia + '" aria-label="Suficiencia documental"><span style="width:' + m.suficiencia + '%"></span></div></div>' +
      '<div class="ox-met-fila"><p class="ox-met-lbl"><span>Consistencia probatoria <small>(contradicciones internas del expediente)</small></span><span class="ox-met-suf-badge ox-met-cons-badge">' + m.consistencia + ' %</span></p>' +
      '<div class="ox-met-suf ox-met-cons" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + m.consistencia + '" aria-label="Consistencia probatoria"><span style="width:' + m.consistencia + '%"></span></div>' +
      (m.contradicciones.length ? '<ul class="ox-met-contr">' + m.contradicciones.map(function (c) { return "<li>" + esc(c.t.charAt(0).toUpperCase() + c.t.slice(1)) + " (−" + c.pts + " puntos)</li>"; }).join("") + "</ul>" : '<p class="ox-met-contr-ok">Sin contradicciones internas abiertas registradas.</p>') + "</div>" +
      '<div class="ox-met-fila ox-met-rango" id="ox-met-rango"><p class="ox-met-lbl"><span>Rango de incertidumbre de la procedencia</span><span class="ox-met-suf-badge">' + (m.rango.cerrado ? "Cerrado" : m.rango.min + " % – " + m.rango.max + " %") + '</span></p><p class="ox-met-rango-t">' + esc(m.rango.texto) + "</p></div>" +
      "</div>";
    if (m.evolucion) h += '<div class="ox-met-evol" id="ox-met-evol"><p class="ox-met-col-t">Evolución del análisis (Antes vs. Después)</p><p>' + esc(m.evolucion.texto) + "</p></div>";
    h += '<div class="ox-met-callout" role="status"><p class="ox-met-estado"><strong>Recomendación de sentido:</strong> <span class="ox-met-estado-badge">' + esc(m.estadoDeterminacion) + "</span></p><p>" + esc(m.recomendacion) + "</p></div>";
    h += metComplementosHTML();
    h += '<div class="ox-met-cols">' +
      '<div class="ox-met-col ox-met-col-pro"><p class="ox-met-col-t">Elementos que fortalecen Procedencia</p>' + (m.factoresProcedencia.length ? "<ul>" + m.factoresProcedencia.map(function (f) { return "<li><span>" + esc(f.etiqueta) + '</span> <strong class="ox-met-w-pro">+' + f.peso + " %</strong></li>"; }).join("") + "</ul>" : "<p>Sin elementos favorables registrados.</p>") + "</div>" +
      '<div class="ox-met-col ox-met-col-imp"><p class="ox-met-col-t">Elementos de riesgo / Improcedencia</p>' + (m.factoresImprocedencia.length ? "<ul>" + m.factoresImprocedencia.map(function (f) { return "<li><span>" + esc(f.etiqueta) + '</span> <strong class="ox-met-w-imp">+' + f.peso + " % hacia improcedencia</strong></li>"; }).join("") + "</ul>" : (m.duras.length ? "<ul>" + m.duras.map(function (x) { return "<li><span>Filtro objetivo: " + esc(x) + "</span></li>"; }).join("") + "</ul>" : "<p>Sin elementos de riesgo registrados.</p>")) + "</div>" +
      "</div>";
    if (m.estado !== "objetiva") {
      h += '<p class="ox-met-col-t ox-met-pend-t">Variables pendientes de despejar e impacto estimado <small>(ordenadas por prioridad de diligencia: mayor amplitud de impacto primero)</small></p>';
      if (m.pendientes.length) {
        h += '<div class="ox-met-tabla-wrap"><table class="ox-met-tabla"><thead><tr><th scope="col">Variable pendiente</th><th scope="col">Constancia / información requerida</th><th scope="col">Impacto si se despeja a favor / en contra</th></tr></thead><tbody>' +
          m.pendientes.map(function (w) { var t = metImpactoTxt(w); return '<tr><th scope="row"><span class="ox-met-prio">#' + w.prioridad + "</span> " + esc(w.variable) + (w.clave ? ' <em class="ox-met-clave">clave</em>' : "") + "</th><td>" + esc(w.constancia) + '</td><td><span class="ox-met-w-pro">' + esc(t.fav) + '</span><br><span class="ox-met-w-imp">' + esc(t.des) + "</span></td></tr>"; }).join("") +
          "</tbody></table></div>";
      } else h += "<p>No quedan variables pendientes registradas para este supuesto.</p>";
      h += '<p class="ox-ref">Los impactos se calculan con el mismo modelo de pesos: cada uno es la diferencia entre la probabilidad actual y la que resultaría al registrar el desenlace favorable o desfavorable de esa variable. El peso de cada elemento (+X %) es su efecto sobre la probabilidad desde el punto neutral de 50 %.</p>';
    }
    h += '<p class="ox-met-nota">' + esc(MET_NOTA) + "</p>";
    h += "</div></details>";
    return h;
  }
  function refrescarMetrica() {
    var fichaEl = document.getElementById("ox-ficha");
    if (!fichaEl) return;
    var ab = document.activeElement;
    var foco = ab && ab.name ? { n: ab.name, v: ab.value } : null;
    var chkEl = document.getElementById("ox-chk");
    var abierto = chkEl ? chkEl.open : false;
    var metEl = document.getElementById("ox-metrica");
    var metAbierto = metEl ? metEl.open : false;
    var blsAbiertos = [];
    fichaEl.querySelectorAll("details.ox-ficha-bl[open]").forEach(function (x) { blsAbiertos.push(x.getAttribute("data-ox-bl")); });
    fichaEl.outerHTML = fichaHTML();
    var chkN = document.getElementById("ox-chk");
    if (chkN) chkN.open = abierto;
    var metN = document.getElementById("ox-metrica");
    if (metN) metN.open = metAbierto;
    var fN = document.getElementById("ox-ficha");
    if (fN) blsAbiertos.forEach(function (k) { var b = fN.querySelector('details.ox-ficha-bl[data-ox-bl="' + k + '"]'); if (b) b.open = true; });
    if (foco) { var f = panelFlujo.querySelector('input[name="' + foco.n + '"][value="' + foco.v + '"]'); if (f) f.focus({ preventScroll: true }); }
  }
  function metricaFilaChk() {
    var m = computeDecisionMetric(E);
    if (m.estado === "incompleto") {
      var nOb = m.obligatoriasPendientes.length;
      var fInc = filaChk(
        "Métrica analítica de determinación y completitud documental",
        EST.pend,
        "Sin determinación definitiva hasta despejar " + nOb + " variable" + (nOb === 1 ? "" : "s") + " obligatoria" + (nOb === 1 ? "" : "s") + " (" + m.obligDespejadas + " de " + m.obligTotal + " cubiertas, " + m.obligCobertura + " %). Diligencias requeridas: " + m.obligatoriasPendientes.map(function (o) { return "#" + o.prioridad + " " + o.variable + " (" + o.constancia + ")"; }).join("; ") + "."
      );
      fInc.estTxt = "Análisis preliminar · Pendiente de despejar " + nOb + " variable" + (nOb === 1 ? "" : "s");
      return fInc;
    }
    var est = (m.estado === "objetiva" || m.estado === "improcedente") ? EST.no : m.estado === "procedente" ? EST.ok : EST.pend;
    var etq = m.estado === "objetiva" ? "Improcedencia objetiva" : m.estado === "diferir" ? "Diferir hasta despejar " + m.pendientes.length + " variable" + (m.pendientes.length === 1 ? "" : "s") : m.estado === "improcedente" ? "Listo para determinación · tendencia a Improcedencia" : "Listo para determinación";
    var con = "Procedente " + m.probProcedente + " % · Improcedente " + m.probImprocedente + " % · Suficiencia documental " + m.suficiencia + " % · Consistencia probatoria " + m.consistencia + " %. " + m.rango.texto + " " + (m.evolucion ? m.evolucion.texto + " " : "") + m.estadoDeterminacion + ". ";
    if (m.pendientes.length && m.estado !== "objetiva") con += "Constancias faltantes por prioridad de diligencia: " + m.pendientes.map(function (w) { var t = metImpactoTxt(w); return "#" + w.prioridad + " " + w.variable + " (" + w.constancia + "; " + t.fav + " / " + t.des + ")"; }).join("; ") + ".";
    else if (m.estado === "objetiva") con += m.duras.join("; ") + ".";
    else con += "Sin constancias faltantes registradas.";
    var f = filaChk("Métrica analítica de determinación y suficiencia documental", est, con);
    f.estTxt = etq;
    return f;
  }

  function fichaHTML() {
    var corte = !!E.corte;
    var info = corte ? corteInfo() : null;
    var sup = SUPUESTOS.filter(function (s) { return s.id === E.supuesto; })[0];
    var ad = !corte && E.supuesto === "AD";
    var h = '<div class="ox-ficha" id="ox-ficha">';
    h += '<div class="ox-ficha-cab"><p class="ox-ficha-kicker">Ficha integral del recorrido</p><h4>' + (corte ? "Caso hipotético detenido en el paso " + (E.via === "directa" ? 1 : E.corte.paso) : "Caso hipotético completo") + '</h4><p class="ox-ficha-via"><strong>Tipo de procedimiento:</strong> ' + (E.via === "directa" || E.supuesto === "AD" ? "Amnistía Directa (Reforma 2024, artículo 9 de la Ley de Amnistía)" : "Amnistía (2020)") + "</p></div>";
    h += checklistHTML();

    // 1 dictamen
    var mF = computeDecisionMetric(E);
    var d;
    if (corte) d = '<p class="ox-dictamen ox-dict-no"><strong>Notoriamente improcedente.</strong> ' + esc(info.titulo) + ".</p><p>" + esc(info.texto) + "</p>" + lista(info.fund.map(esc));
    else if (mF.estado === "incompleto") {
      var nPendB1 = mF.obligatoriasPendientes.length;
      var encB1 = '<p class="ox-dictamen ox-dict-prelim"><strong>Análisis preliminar · Pendiente de integración (sin determinación definitiva).</strong> El caso hipotético superó los filtros previos de entrada, pero faltan <strong>' + nPendB1 + " variable" + (nPendB1 === 1 ? "" : "s") + " obligatoria" + (nPendB1 === 1 ? "" : "s") + "</strong> por despejar (" + mF.obligDespejadas + " de " + mF.obligTotal + " cubiertas, " + mF.obligCobertura + " %). Utiliza la <strong>Ruta interactiva de despeje progresivo</strong> al final de esta ficha para recabar e incorporar la información faltante antes de emitir una determinación orientadora.</p>";
      if (ad) d = encB1 + adFiltrosResumenHTML() + adFichaHTML() + adLinFichaHTML();
      else d = encB1 + "<p><strong>Supuesto preliminar seleccionado:</strong> " + esc(sup.nombre) + ". " + esc(sup.desc) + "</p>";
    } else if (ad) d = adFiltrosResumenHTML() + adFichaHTML() + adLinFichaHTML() + '<p class="ox-dictamen ox-dict-ad"><strong>Amnistía Directa (Reforma 2024, artículo 9).</strong> El caso hipotético se plantea por la vía de la Amnistía Directa (Reforma 2024), facultad exclusiva del titular del Poder Ejecutivo Federal para personas que aporten elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano. Su análisis de fondo se realiza conforme a los criterios para el análisis de fondo de esa vía.</p>';
    else d = '<p class="ox-dictamen ox-dict-si"><strong>Procedente para análisis de fondo.</strong> El caso hipotético acredita la competencia federal, se refiere a hechos anteriores a la entrada en vigor de la Ley, no presenta reincidencia ni causales de exclusión del artículo 2, y se ubica en el supuesto: <strong>' + esc(sup.nombre) + "</strong>.</p><p>" + esc(sup.desc) + "</p>";
    if (!corte && E.supuesto === "I") d += '<div class="ox-guia-res" id="ox-i-ficha"><p><strong>Modalidad de la fracción I:</strong> ' + esc(E.iModalidad ? txtDe(MOD_I, E.iModalidad) : "sin selección") + ". <strong>Constatación en causa penal:</strong> " + (E.iConst ? "verificada" : "pendiente") + ".</p></div>";
    if (!corte && E.supuesto === "II") d += '<div class="ox-guia-res" id="ox-ii-ficha"><p><strong>Encuadramiento de la fracción II:</strong> ' + esc(E.iiModalidad ? txtDe(MOD_II, E.iiModalidad) : "sin selección") + ". <strong>Constatación en causa penal:</strong> " + (E.iiConst ? "verificada" : "pendiente") + ".</p></div>";
    if (!corte && E.supuesto === "III") {
      d += '<div class="ox-dosis-res">' + resultadoDosisHTML() + "</div>";
      d += mediosFichaHTML();
      if (E.hipIII.length) d += "<p><strong>Hipótesis de la fracción III marcadas:</strong> " + E.hipIII.map(function (i) { var x = HIPIII.filter(function (y) { return y.id === i; })[0]; return esc(x.g + ") " + x.t); }).join("; ") + ".</p>";
      d += pruebaFichaHTML();
      var cl = clasificarLGDS();
      d += '<div class="ox-lgds-ficha" id="ox-lgds-ficha"><p class="ox-sub">Pobreza y vulnerabilidad · 9 indicadores del artículo 36 de la LGDS</p><div class="ox-lgds-badge-fila"><span class="ox-lgds-badge ox-lgds-' + cl.tono + '">' + esc(cl.etiqueta) + '</span><span class="ox-lgds-cont">' + cl.n + ' de 6 carencias</span></div><p>' + esc(lgdsResumenTexto()) + "</p><p>" + esc(cl.texto) + "</p>" +
        (E.carencias.length ? lista(E.carencias.map(function (i) { var x = CARENCIAS.filter(function (y) { return y.id === i; })[0]; return "Carencia · fracción " + x.n + ": " + esc(x.t); })) : "") +
        (E.territorial.length ? lista(E.territorial.map(function (i) { var x = TERRITORIALES.filter(function (y) { return y.id === i; })[0]; return "Contexto territorial · fracción " + x.n + ": " + esc(x.t); })) : "") +
        refuerzosLGDS().map(function (x) { return '<p class="ox-res ox-res-info">' + esc(x) + "</p>"; }).join("") + "</div>";
      d += estudiosFichaHTML();
      if (E.ind.length) d += "<p><strong>Factores de vulnerabilidad interseccional marcados:</strong> " + intersecTxt().map(esc).join("; ") + ". Estos factores se suman al análisis de extrema vulnerabilidad por exclusión y discriminación y activan los criterios del bloque siguiente.</p>";
      d += hogarFichaHTML();
      d += autoFichaHTML();
    }
    if (!corte && E.supuesto === "IV") {
      var dv = delitoIV();
      d += '<div class="ox-guia-res" id="ox-iv-ficha"><p><strong>Delito federal seleccionado en el catálogo:</strong> ' + (dv ? esc(dv.t) + (dv.ex ? ' <span class="ox-ley ox-ley-ex">Excluido · art. 2</span>' : ' <span class="ox-ley ox-ley-ok">Análisis de fondo</span>') : "sin selección") + ".</p>" +
        "<p><strong>Autoadscripción indígena:</strong> " + (E.ivAuto === "si" ? "acreditada o manifestada en el expediente o en la solicitud." : E.ivAuto === "no" ? "no identificada." : "sin respuesta.") + "</p>" +
        "<p><strong>Motivos de falta de acceso pleno a la jurisdicción del Estado:</strong> " + (E.ivMotivos.length ? "" : "ninguno marcado.") + "</p>" + (E.ivMotivos.length ? lista(E.ivMotivos.map(function (i) { return esc(MOTIVOS_IV.filter(function (y) { return y.id === i; })[0].t); })) : "") +
        "<p><strong>Afectación sustancial al derecho de defensa:</strong> " + (E.ivAfectacion === "si" ? "sí." : E.ivAfectacion === "no" ? "no acreditada." : "sin respuesta.") + "</p>" + ivResultadoHTML() + autoFichaHTML() + "</div>";
    }
    if (!corte && E.supuesto === "V") d += '<div class="ox-guia-res" id="ox-v-ficha"><p><strong>Guía de determinación de la fracción V:</strong> robo simple sin violencia: ' + esc(E.vViolencia === "si-simple" ? "sí" : E.vViolencia === "si" ? "no, hubo violencia" : E.vViolencia === "agravado" ? "no, modalidad agravada" : "sin respuesta") + "; pena privativa de libertad no mayor de cuatro años: " + esc(E.vPena === "noexcede" ? "sí" : E.vPena === "excede" ? "no, excede de 4 años" : "sin respuesta") + ".</p>" + vResultadoHTML() + "</div>";
    if (!corte && E.supuesto === "VI") d += '<div class="ox-guia-res" id="ox-vi-ficha"><p><strong>Guía de determinación de la fracción VI (sedición):</strong> ' + (E.viNeg.length ? "circunstancias concurrentes: " + esc(E.viNeg.map(function (i) { return NEG_VI.filter(function (y) { return y.id === i; })[0].t.toLowerCase(); }).join("; ")) + "." : E.viNinguno ? "no concurre ninguna circunstancia negativa." : "sin respuesta.") + "</p>" + viResultadoHTML() + "</div>";
    if (!corte) d += riesgoFichaHTML();
    if (!corte && E.pluralidad === "otras") d += '<p class="ox-destacado ox-destacado-alerta"><strong>Alcance de los efectos por otras causas penales o concurso:</strong> ' + esc(NOTA_PLURAL_OTRAS) + "</p>";
    var b1Badge = corte
      ? '<span class="ox-bl-badge impr">Notoriamente improcedente</span>'
      : mF.estado === "incompleto"
        ? '<span class="ox-bl-badge pend">Preliminar · ' + mF.obligCobertura + ' % cobertura</span>'
        : ad
          ? '<span class="ox-bl-badge suf">Amnistía Directa (Reforma 2024)</span>'
          : '<span class="ox-bl-badge ' + (mF.probProcedente >= 50 ? 'proc' : 'impr') + '">Procedente ' + mF.probProcedente + ' % · Improcedente ' + mF.probImprocedente + ' %</span>';
    h += bloque(1, "Dictamen orientador", d, b1Badge);

    // 2 expediente
    if (corte && E.corte.tipo === "ad") h += bloque(2, "Integración del expediente (fuentes a requerir)", "<p>Como el filtro de entrada cierra la procedencia de plano, la integración se limita a constatar ese filtro con las constancias correspondientes.</p>" + lista(["Constancias de la causa penal y del juzgado federal en que está radicada (competencia y fecha de comisión de los hechos).", "Informe de la situación jurídica actualizada emitido por la autoridad penitenciaria o judicial competente (acción penal, proceso o sentencia).", "Informe de antecedentes penales del OADPRS (reincidencia respecto del delito)."].map(esc)));
    else if (corte) h += bloque(2, "Integración del expediente (fuentes a requerir)", "<p>Como el impedimento cierra la procedencia de plano, la integración se limita a constatar el filtro de entrada con las constancias correspondientes.</p>" + lista((E.corte.tipo === "comun" || E.corte.tipo === "extranjero" ? ["Copia certificada del último testimonio procesal de la causa penal o de la sentencia, para constatar la autoridad que la dictó.", "Poder Judicial de la Federación y juzgados que conozcan de la causa o del expediente de ejecución penal."] : E.corte.tipo === "temporalidad" ? ["Testimonios o constancias certificadas del expediente penal, en los apartados de la imputación o de los hechos materia de la acusación donde se refieren las circunstancias de tiempo y lugar."] : ["Informe o documental pública de Prevención y Reinserción Social (OADPRS) sobre antecedentes penales y situación jurídica actual.", "Copias autorizadas de las sentencias condenatorias y de los autos que las declaran ejecutoriadas, si hay antecedentes por el mismo delito.", "Constancias de la causa penal para identificar el delito y las circunstancias de su comisión."]).map(esc)));
    else if (ad) h += bloque(2, "Integración del expediente (trámite de Amnistía Directa (Reforma 2024))", lista(EXPEDIENTE_AD.map(esc)));
    else h += bloque(2, "Guía de cotejo documental por institución", cotejoHTML());

    // 3 criterios
    var ck = corte ? info.crit : criteriosSupuesto();
    h += bloque(3, "Criterios judiciales e interamericanos aplicables", ck.length ? critHTML(ck) : "<p>El corte se funda directamente en el artículo 1 de la Ley de Amnistía y, en su caso, en el tratado de traslado internacional; los criterios de valoración del fondo no se analizan porque la regla procesal de cierre impide entrar a él.</p>", ck.length ? '<span class="ox-bl-badge suf">' + ck.length + ' criterio' + (ck.length === 1 ? '' : 's') + '</span>' : '<span class="ox-bl-badge">Base legal directa</span>');

    // 4 competencia y calificación
    var c4 = "";
    if (corte) c4 = "<p>Al determinarse la notoria improcedencia, la solicitud no se remite para su Calificación judicial. Si la determinación de la Comisión de Amnistía es negativa, quedan a salvo las vías de impugnación del bloque siguiente.</p>";
    else if (ad) c4 = "<p>La Amnistía Directa (Reforma 2024) no sigue la ruta de Calificación judicial de las solicitudes ordinarias: si la Comisión de Amnistía aprueba el proyecto favorable, lo remite a la Consejería Jurídica, que lo valida y lo remite al Ejecutivo Federal para su suscripción. Después se notifica la resolución y se remite a la autoridad judicial para su cumplimiento y ejecución.</p>";
    else {
      c4 = "<p><strong>Competencia (Acuerdo General 21/2020 del CJF, arts. 37 y 38).</strong> " + (E.situacion === "profuga" ? "En casos de personas sujetas a proceso o indiciadas prófugas (art. 3, fracc. I), conocen los Juzgados de Distrito de Procesos Penales Federales o las juezas y jueces de control o enjuiciamiento de los Centros de Justicia Penal Federal." : "Conocen de forma prioritaria los Juzgados Especializados en Ejecución con competencia nacional (CDMX), los Juzgados de Procesos Penales Federales y las juezas y jueces de Distrito Especializados en Ejecución de los 41 Centros de Justicia Penal Federal.") + "</p>";
      c4 += "<p><strong>Calificación judicial.</strong> Aprobada la procedencia por la Comisión de Amnistía, el expediente se remite al juzgado federal competente para confirmar la Amnistía y ordenar su ejecución inmediata con todos sus efectos.</p>";
    }
    h += bloque(4, "Competencia jurisdiccional y Calificación", c4, '<span class="ox-bl-badge">' + (corte ? "Sin remisión judicial" : ad ? "Ejecutivo Federal" : "Juzgado federal competente") + "</span>");

    // 5 impugnación y efectos (si proyecta > 50 % favorable, se omiten vías de impugnación y jurisprudencia relacionada)
    var favMayor = !corte && mF && mF.completo && typeof mF.probProcedente === "number" && mF.probProcedente > 50;
    var c5 = favMayor ? "" : critHTML(["c2029343", "c2026770", "c2026769"]);
    if (!corte) {
      if (!favMayor) c5 += critHTML(["c330276"]);
      if (E.situacion === "privada") c5 += '<p class="ox-destacado"><strong>Persona privada de la libertad:</strong> la acción inmediata es que debe recobrar su inmediata libertad, y el órgano jurisdiccional debe ordenar que se apliquen todos los efectos de la Amnistía, entre ellos la eliminación de los antecedentes penales.</p>';
      if (E.situacion === "profuga") c5 += '<p class="ox-destacado"><strong>Persona sujeta a proceso o indiciada, pero prófuga:</strong> si la persona está sujeta a proceso, se ordena a la Fiscalía General de la República el desistimiento de la acción penal, y deben aplicarse todos los efectos de la Amnistía, entre ellos la eliminación de los antecedentes penales.</p>';
      if (E.situacion === "anticipada") c5 += '<p class="ox-destacado ox-destacado-alerta"><strong>Cambio de situación jurídica por libertad anticipada:</strong> la Calificación de la Amnistía podría declararse sin materia en lo relativo a la excarcelación. Sin embargo, ello no es óbice para que el órgano jurisdiccional se pronuncie sobre la procedencia de la Amnistía y sobre la cancelación de los antecedentes penales. Esta cuestión cobra total relevancia, especialmente en delitos contra la salud. Si la Calificación queda sin materia sin pronunciarse sobre la Amnistía, podría no haber una resolución judicial que la conceda, por lo que podría no actualizarse el supuesto del artículo 27, fracción V, inciso J), de la Ley Nacional de Ejecución Penal, que ordena cancelar, para efectos de la constancia de antecedentes penales, la información cuando se concede la Amnistía. Si, además, la libertad anticipada obedeció al cumplimiento de una pena por delito grave, el inciso G) del mismo precepto excluye la cancelación por el solo cumplimiento de la pena. El Pleno de la SCJN, en el <strong>Amparo en Revisión 637/2023 (Registro digital 34038, SCJN)</strong>, consideró constitucional ese inciso G), sin pronunciarse sobre el inciso J) ni sobre la Amnistía. En ese caso, si ninguna autoridad ordena expresamente la cancelación, esos antecedentes podrían subsistir.</p>' + (favMayor ? "" : critHTML(["ar637"]));
      if (E.pluralidad === "otras") c5 += '<p class="ox-destacado ox-destacado-alerta"><strong>Pluralidad de causas / concurso de delitos:</strong> ' + esc(NOTA_PLURAL_OTRAS) + "</p>";
      else if (E.pluralidad === "sinconst") c5 += '<p class="ox-destacado"><strong>Pluralidad de causas / concurso de delitos:</strong> ' + esc(NOTA_PLURAL_SINCONST) + "</p>";
      if (E.compurgada && E.situacion !== "anticipada") c5 += '<p class="ox-destacado ox-destacado-alerta"><strong>Cambio de situación jurídica por pena compurgada:</strong> ' + esc(NOTA_CAMBIO_SJ) + "</p>";
    } else c5 = "<p>Si la Comisión de Amnistía determina la notoria improcedencia o no resuelve, la persona puede controvertir esa negativa.</p>" + c5;
    h += bloque(5, favMayor ? "Efectos plenos de la Amnistía" : "Vías de impugnación y efectos plenos", c5, '<span class="ox-bl-badge ' + (favMayor ? "proc" : "pend") + '">' + (favMayor ? "Efectos plenos" : "Impugnación y efectos") + "</span>");


    h += metricaHTML();

    h += '<div class="ox-ficha-acc"><button type="button" class="ox-btn ox-btn-pri" data-ox="copiar">Copiar resumen</button><button type="button" class="ox-btn ox-btn-sec" data-ox="imprimir">Imprimir ficha</button><span class="ox-copiado" id="ox-copiado" role="status" aria-live="polite"></span></div>';
    h += "</div>";
    return h;
  }

  function fichaTexto() {
    var tmp = document.createElement("div");
    tmp.innerHTML = fichaHTML();
    var f = tmp.querySelector("#ox-ficha");
    var acc = f.querySelector(".ox-ficha-acc"); if (acc) acc.remove();
    f.querySelectorAll(".ox-despeje-acc").forEach(function (x) { x.remove(); });
    var lineas = ["FICHA INTEGRAL DEL RECORRIDO · 3.3 Explorador interactivo de Operatividad", "JUSTICIACONLEYDEAMNISTÍA · carácter pedagógico y orientador; no sustituye un dictamen oficial ni una resolución de la Comisión de Amnistía o del Poder Judicial Federal.", ""];
    Array.prototype.forEach.call(f.children, function (el) {
      if (el.classList.contains("ox-ficha-cab")) { lineas.push(el.querySelector("h4").textContent.trim(), ""); return; }
      Array.prototype.forEach.call(el.querySelectorAll("h5, h6, p, li, tr"), function (n) {
        var t = n.textContent.replace(/\s+/g, " ").trim();
        if (!t) return;
        if (n.tagName === "TR") { lineas.push("  " + Array.prototype.map.call(n.children, function (c) { return c.textContent.replace(/\s+/g, " ").trim(); }).join(" | ")); return; }
        if (n.tagName === "H5") lineas.push("", t.replace(/^(\d)\s*/, "$1. "));
        else if (n.tagName === "H6") lineas.push("  " + t + ":");
        else if (n.tagName === "LI") lineas.push("  • " + t);
        else lineas.push(t);
      });
    });
    return lineas.join("\n");
  }

  function copiar(btn) {
    var txt = fichaTexto();
    var aviso = document.getElementById("ox-copiado");
    function ok() { if (aviso) { aviso.textContent = "Resumen copiado al portapapeles"; aviso.classList.add("ox-copiado-on"); setTimeout(function () { aviso.classList.remove("ox-copiado-on"); aviso.textContent = ""; }, 2200); } }
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = txt; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.left = "-9999px"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) { if (aviso) aviso.textContent = "No fue posible copiar automáticamente"; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
  }

  function imprimir() {
    var chk = document.getElementById("ox-chk"); if (chk) chk.open = true;
    document.body.classList.add("ox-imprimiendo");
    var limpiar = function () { document.body.classList.remove("ox-imprimiendo"); window.removeEventListener("afterprint", limpiar); };
    var cerrados = [];
    panelFlujo.querySelectorAll("#ox-ficha details").forEach(function (d) { if (!d.open) { d.open = true; cerrados.push(d); } });
    var limpiarOrig = limpiar;
    limpiar = function () { cerrados.forEach(function (d) { d.open = false; }); limpiarOrig(); };
    window.addEventListener("afterprint", limpiar);
    window.print();
    setTimeout(limpiar, 1500);
  }

  var turnoNavegacion = 0;
  var anclaCampo = null;

  function referenciaCampo(c) {
    if (c.getClientRects().length && c.getBoundingClientRect().height > 1) return c;
    return c.closest("label") || c;
  }
  function candidatosCampo(a) {
    return Array.prototype.filter.call(panelFlujo.querySelectorAll("input, select, textarea"), function (c) {
      return c.tagName === a.tag && c.name === a.name &&
        ((c.type === "radio" || c.type === "checkbox") ? c.value === a.valor : true);
    });
  }
  function buscarCampo(a) {
    if (a.el.isConnected && panelFlujo.contains(a.el)) return a.el;
    if (a.id) {
      var porId = document.getElementById(a.id);
      if (porId && panelFlujo.contains(porId)) return porId;
    }
    return candidatosCampo(a)[a.indice] || null;
  }
  function mantenerCampo(a) {
    if (!a || a !== anclaCampo) return;
    var c = buscarCampo(a);
    if (!c) return;
    a.el = c;
    var ref = referenciaCampo(c);
    if (!ref.getClientRects().length) return;
    var diferencia = ref.getBoundingClientRect().top - a.top;
    if (Math.abs(diferencia) >= 1) {
      window.scrollTo({ left: window.scrollX, top: Math.max(0, window.scrollY + diferencia), behavior: "instant" });
    }
  }

  ["wheel", "touchstart", "pointerdown"].forEach(function (tipo) {
    window.addEventListener(tipo, function () { anclaCampo = null; }, { passive: true, capture: true });
  });

  ["input", "change", "click"].forEach(function (tipo) {
    panelFlujo.addEventListener(tipo, function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("[data-ox]")) { anclaCampo = null; return; }
      var campo = t.closest("input, select, textarea");
      var etiqueta = tipo === "click" ? t.closest("label") : null;
      if (!campo && etiqueta) campo = etiqueta.control;
      if (!campo && !etiqueta) return;
      turnoNavegacion++;
      if (!campo || !panelFlujo.contains(campo)) return;
      if (anclaCampo && anclaCampo.pendiente && buscarCampo(anclaCampo) === campo) return;

      var a = { el: campo, id: campo.id, tag: campo.tagName, name: campo.name, valor: campo.value, indice: 0, pendiente: true };
      var ref = referenciaCampo(campo);
      var r = ref.getBoundingClientRect();
      if (!ref.getClientRects().length || r.bottom < 0 || r.top > window.innerHeight) return;
      a.top = r.top;
      a.indice = Math.max(0, candidatosCampo(a).indexOf(campo));
      anclaCampo = a;
      Promise.resolve().then(function () { mantenerCampo(a); });
      requestAnimationFrame(function () {
        mantenerCampo(a);
        requestAnimationFrame(function () { mantenerCampo(a); a.pendiente = false; });
      });
      setTimeout(function () {
        mantenerCampo(a);
        if (anclaCampo === a) anclaCampo = null;
      }, 150);
    }, true);
  });

  function subirA(el) {
    if (!el) return;
    var topbar = document.querySelector("header.topbar") || document.querySelector(".tabs");
    var offset = (topbar ? topbar.getBoundingClientRect().height : 0) + 16;
    var y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  function renderFlujo(foco) {
    var html = progresoHTML();
    if (E.corte) {
      var info = corteInfo();
      html += '<div class="ox-corte" role="alert"><p class="ox-corte-k">Corte del recorrido · Paso ' + (E.via === "directa" ? 1 : E.corte.paso) + '</p><p class="ox-corte-t">Notoriamente improcedente</p><p>' + esc(info.texto) + "</p></div>";
      html += fichaHTML();
      html += navHTML({ continuar: false });
    } else if (E.terminado) {
      html += fichaHTML();
      html += navHTML({ continuar: false });
    } else {
      var banVolv = E.volverFicha ? '<div class="ox-volver-banner"><span><strong>Despeje de variable pendiente:</strong> completa este bloque y regresa a la Ficha integral para actualizar la cobertura.</span><button type="button" class="ox-btn ox-btn-pri ox-btn-mini" data-ox="volver-ficha">← Volver a la Ficha integral</button></div>' : "";
      html += '<div class="ox-paso">' + banVolv + (E.paso === 0 ? pasoVia() : E.paso === 6 ? pasoADFiltros() : [paso1, paso2, paso3, paso4, paso5][E.paso - 1]()) + "</div>";
      html += navHTML({ atrasOff: E.paso === 0, continuar: true, contOff: !puedeContinuar(), contTxt: E.paso === 5 ? "Ver ficha integral →" : "Continuar →" });
    }
    var vista = [E.via, E.paso, E.supuesto, E.corte ? "corte" : "", E.terminado ? "fin" : ""].join("|");
    var conservar = !foco && panelFlujo.childNodes.length > 0;
    var yAnterior = window.scrollY;
    var xAnterior = window.scrollX;
    var claveDetalles = function (lista) {
      var cuenta = Object.create(null);
      return Array.prototype.map.call(lista, function (d) {
        var resumen = d.querySelector(":scope > summary");
        var base = d.id ? "#" + d.id : d.className + "|" + (resumen ? resumen.textContent.trim() : "");
        cuenta[base] = (cuenta[base] || 0) + 1;
        return base + "|" + cuenta[base];
      });
    };
    var abiertosAntes = Object.create(null);
    if (conservar && panelFlujo._vista === vista) {
      var anteriores = panelFlujo.querySelectorAll("details");
      claveDetalles(anteriores).forEach(function (k, i) { if (anteriores[i].open) abiertosAntes[k] = true; });
    }
    panelFlujo.innerHTML = html;
    panelFlujo._vista = vista;
    if (conservar) {
      var nuevos = panelFlujo.querySelectorAll("details");
      claveDetalles(nuevos).forEach(function (k, i) { if (abiertosAntes[k] && !nuevos[i].open) nuevos[i].open = true; });
    }
    aplicarReferenciaGris();
    if (conservar && (window.scrollY !== yAnterior || window.scrollX !== xAnterior)) {
      window.scrollTo({ left: xAnterior, top: yAnterior, behavior: "instant" });
    }
    var turno = ++turnoNavegacion;
    if (foco) {
      anclaCampo = null;
      var dest = panelFlujo.querySelector(".ox-prog") || panelFlujo.querySelector(".ox-paso, .ox-corte, .ox-ficha") || panelFlujo;
      var t = panelFlujo.querySelector(".ox-paso-t, .ox-corte-t, .ox-ficha-cab h4");
      if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (turno === turnoNavegacion) subirA(dest); }); });
    }
  }


  function actualizarLGDS() {
    var r = document.getElementById("ox-lgds-res"); if (r) r.innerHTML = lgdsResultadoHTML();
    var c2 = document.getElementById("ox-car-cont2"); if (c2) c2.textContent = E.carencias.length + " de 6 carencias";
  }
  function actualizarIV() { var r = document.getElementById("ox-iv-res"); if (r) r.innerHTML = ivResultadoHTML(); panelFlujo.querySelectorAll(".ox-seg-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-seg-on", i && i.checked); }); }
  function actualizarV() { var r = document.getElementById("ox-v-res"); if (r) r.innerHTML = vResultadoHTML(); panelFlujo.querySelectorAll(".ox-seg-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-seg-on", i && i.checked); }); }
  function actualizarVI() { var r = document.getElementById("ox-vi-res"); if (r) r.innerHTML = viResultadoHTML(); }

  function refrescarCoherencia() {
    sincronizarEdad();
    var er = document.getElementById("ox-edad-res"); if (er) er.innerHTML = edadResHTML();
    var ed = document.getElementById("ox-edu-res"); if (ed) ed.innerHTML = edadResHTML();
    var dp = document.getElementById("ox-edu-deps"); if (dp) dp.innerHTML = eduDepsHTML();
    var mc = panelFlujo.querySelector('input[name="ox-ind"][value="mayor"]'); if (mc) mc.checked = E.ind.indexOf("mayor") >= 0;
    var ec = panelFlujo.querySelector('input[name="ox-car"][value="edu"]');
    if (ec && ec.checked !== (E.carencias.indexOf("edu") >= 0)) { ec.checked = E.carencias.indexOf("edu") >= 0; mostrarSub("edu"); }
    var c2 = document.getElementById("ox-car-cont2"); if (c2) c2.textContent = E.carencias.length + " de 6 carencias";
    ["ox-escolaridad", "ox-escolaridad-edad"].forEach(function (id) { var s = document.getElementById(id); if (s && s.value !== E.escolaridad) s.value = E.escolaridad; });
    actualizarContSub("edu");
    var na = document.getElementById("ox-noasiste-lb"); var ef = edadEfectiva(); if (na) na.hidden = !(ef != null && ef < 16);
  }
  function refrescarDeps(reconstruir) {
    var w = document.getElementById("ox-deps-wrap"); if (!w) return;
    if (reconstruir) w.innerHTML = depsListaHTML() + depsResHTML();
    else { var r = document.getElementById("ox-deps-res"); var h = depsResHTML(); if (r) r.outerHTML = h; else if (h) w.insertAdjacentHTML("beforeend", h); }
    var dp = document.getElementById("ox-edu-deps"); if (dp) dp.innerHTML = eduDepsHTML();
  }
  function depDe(el) {
    var tipo = el.getAttribute("data-tipo"), k = parseInt(el.getAttribute("data-k"), 10);
    var arr = tipo === "men" ? E.depsMen : E.depsMay;
    return arr && arr[k] ? arr[k] : null;
  }
  function actualizarHogar() {
    var hr = document.getElementById("ox-hogar-res"); if (hr) hr.innerHTML = hogarResHTML();
    sincronizarDependientes();
    refrescarDeps(false);
    var dc = panelFlujo.querySelector('input[name="ox-ind"][value="dependientes"]'); if (dc) dc.checked = E.ind.indexOf("dependientes") >= 0;
    actualizarLGDS();
  }
  function cambiarDep(clave, delta) {
    var k = clave === "men" ? "depMen" : "depMay";
    E[k] = Math.max(0, Math.min(15, (E[k] || 0) + delta));
    var v = document.getElementById("ox-val-" + clave); if (v) v.textContent = E[k];
    panelFlujo.querySelectorAll('.ox-step-btn[data-clave="' + clave + '"]').forEach(function (b) {
      var d = parseInt(b.getAttribute("data-delta"), 10);
      b.disabled = d < 0 ? E[k] <= 0 : E[k] >= 15;
    });
    ajustarDeps();
    actualizarHogar();
    refrescarDeps(true);
  }

  panelFlujo.addEventListener("change", function (ev) {
    var el = ev.target;
    if (el.name === "ox-comp") E.competencia = el.value;
    else if (el.name === "ox-temp") E.temporalidad = el.value;
    else if (el.name === "ox-reinc") E.reinc = el.value;
    else if (el.name === "ox-excl") { E.excl = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-excl"]:checked'), function (x) { return x.value; }); }
    else if (el.name === "ox-sup") {
      E.supuesto = el.value; renderFlujo(false);
      var s = panelFlujo.querySelector('input[name="ox-sup"][value="' + el.value + '"]');
      if (s) s.focus({ preventScroll: true });
      return;
    }
    else if (el.name === "ox-ind") {
      E.ind = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ind"]:checked'), function (x) { return x.value; });
      if (el.value === "dependientes") E.depAuto = false;
      if (el.value === "mayor") { E.mayorAuto = false; var em = edadEfectiva(); E.mayorManualOff = !el.checked && em != null && em >= 60; }
      var dw = document.getElementById("ox-disc-wrap");
      if (dw) {
        var onDisc = E.ind.indexOf("discapacidad") >= 0;
        dw.hidden = !onDisc;
        if (!onDisc) {
          E.discTipos = [];
          dw.querySelectorAll('input[name="ox-disc"]').forEach(function (x) { x.checked = false; });
        }
      }
      sincronizarDependientes();
      var dc = panelFlujo.querySelector('input[name="ox-ind"][value="dependientes"]'); if (dc) dc.checked = E.ind.indexOf("dependientes") >= 0;
      refrescarCoherencia();
      actualizarLGDS(); refrescarAuto("#ox-hogar", "afterend"); return;
    }
    else if (el.name === "ox-disc") {
      E.discTipos = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-disc"]:checked'), function (x) { return x.value; });
      actualizarLGDS(); return;
    }
    else if (el.name === "ox-car") {
      E.carencias = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-car"]:checked'), function (x) { return x.value; });
      if (el.value === "edu") { E.eduAuto = false; E.eduManualOff = !el.checked && evalRezago().estado === "si"; }
      mostrarSub(el.value); refrescarCoherencia(); actualizarLGDS(); return;
    }
    else if (el.name === "ox-terr") { E.territorial = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-terr"]:checked'), function (x) { return x.value; }); mostrarSub(el.value); actualizarLGDS(); return; }
    else if (el.id === "ox-civil") { E.civil = el.value; actualizarHogar(); return; }
    else if (el.id === "ox-sustento") { E.sustento = el.checked; actualizarHogar(); return; }
    else if (el.id === "ox-noasiste") { E.noAsiste = el.checked; refrescarCoherencia(); actualizarLGDS(); actualizarHogar(); return; }
    else if (el.id === "ox-edad" || el.id === "ox-anio") { aplicarEdad(el); refrescarAutoAlertas(); return; }
    else if (el.name === "ox-ambito") { E.ambito = el.value; panelFlujo.querySelectorAll(".ox-seg-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-seg-on", i && i.checked); }); actualizarLGDS(); return; }
    else if (el.id === "ox-laboral") { E.laboral = el.value; actualizarLGDS(); return; }
    else if (el.name === "ox-respaldo") {
      var rr = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-respaldo"]:checked'), function (x) { return x.value; });
      if (el.value === "sin" && el.checked) rr = ["sin"]; else if (el.checked) rr = rr.filter(function (v) { return v !== "sin"; });
      E.respaldoIng = rr;
      panelFlujo.querySelectorAll('input[name="ox-respaldo"]').forEach(function (x) { x.checked = rr.indexOf(x.value) >= 0; });
      actualizarLGDS(); return;
    }
    else if (el.id === "ox-escolaridad" || el.id === "ox-escolaridad-edad") { E.escolaridad = el.value; refrescarCoherencia(); actualizarLGDS(); actualizarHogar(); refrescarAutoAlertas(); return; }
    else if (el.classList.contains("ox-dep-esc")) { var dd = depDe(el); if (dd) dd.esc = el.value; refrescarDeps(false); actualizarHogar(); actualizarLGDS(); return; }
    else if (el.name && el.name.indexOf("ox-dep-ing-") === 0) {
      var partes = el.name.slice(11).split("-");
      var arrD = partes[0] === "men" ? E.depsMen : E.depsMay;
      var dep = partes[0] === "men" ? null : arrD[parseInt(partes[1], 10)];
      if (dep) { dep.ing = el.value; if (el.value !== "si") dep.monto = ""; }
      refrescarDeps(true); actualizarHogar(); actualizarLGDS();
      var foco = panelFlujo.querySelector('.ox-dep-monto-in[data-tipo="' + partes[0] + '"][data-k="' + partes[1] + '"]'); if (foco) foco.focus({ preventScroll: true });
      return;
    }
    else if (el.name === "ox-ad-comp" || el.name === "ox-ad-accion" || el.name === "ox-ad-fecha" || el.name === "ox-ad-reinc") {
      var mapaAD = { "ox-ad-comp": ["adComp", adJustCompHTML], "ox-ad-accion": ["adAccion", adJustAccionHTML], "ox-ad-fecha": ["adFecha", adJustFechaHTML], "ox-ad-reinc": ["adReinc", adJustReincHTML] };
      E[mapaAD[el.name][0]] = el.value;
      panelFlujo.querySelectorAll('input[name="' + el.name + '"]').forEach(function (x) { var l = x.closest(".ox-op"); if (l) l.classList.toggle("ox-op-on", x.checked); });
      var jAD = document.getElementById(el.name + "-just"); if (jAD) jAD.innerHTML = mapaAD[el.name][1]();
      var cAD = panelFlujo.querySelector('[data-ox="continuar"]'); if (cAD) cAD.disabled = !puedeContinuar();
      return;
    }
    else if (el.name === "ox-ad-atrib") { E.adAtrib = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ad-atrib"]:checked'), function (x) { return x.value; }); var alr = document.getElementById("ox-ad-lin-res"); if (alr) alr.innerHTML = adLinResHTML(); return; }
    else if (el.name === "ox-ad-rep") { E.adRep = el.value; panelFlujo.querySelectorAll('input[name="ox-ad-rep"]').forEach(function (x) { var l = x.closest(".ox-op"); if (l) l.classList.toggle("ox-op-on", x.checked); }); var alr2 = document.getElementById("ox-ad-lin-res"); if (alr2) alr2.innerHTML = adLinResHTML(); return; }
    else if (el.name === "ox-ad-req") { E.adReq = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ad-req"]:checked'), function (x) { return x.value; }); var adr = document.getElementById("ox-ad-res"); if (adr) adr.innerHTML = adResHTML(); return; }
    else if (el.name === "ox-ad-rel") { E.adRel = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ad-rel"]:checked'), function (x) { return x.value; }); var adl = document.getElementById("ox-ad-res"); if (adl) adl.innerHTML = adResHTML(); return; }
    else if (el.name && el.name.indexOf("ox-sub-") === 0) {
      var sid = el.name.slice(7);
      E.sub[sid] = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="' + el.name + '"]:checked'), function (x) { return x.value; });
      actualizarContSub(sid); actualizarLGDS(); return;
    }
    else if (el.name === "ox-auto-c") { E.autoConst = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-auto-c"]:checked'), function (x) { return x.value; }); var ar = document.getElementById("ox-auto-res"); if (ar) ar.innerHTML = autoResHTML(); return; }
    else if (el.name === "ox-riesgo") {
      var rg = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-riesgo"]:checked'), function (x) { return x.value; });
      if (el.value === "ninguno" && el.checked) rg = ["ninguno"]; else if (el.checked) rg = rg.filter(function (v) { return v !== "ninguno"; });
      E.riesgo = rg;
      panelFlujo.querySelectorAll('input[name="ox-riesgo"]').forEach(function (x) { x.checked = rg.indexOf(x.value) >= 0; });
      var inf = document.getElementById("ox-informes"); if (inf && riesgoIndicios().length) inf.open = true;
      applyAutoRecommendations();
      var rgr = document.getElementById("ox-riesgo-res"); if (rgr) rgr.innerHTML = riesgoResHTML();
      refrescarDeps(false);
      return;
    }
    else if (el.name === "ox-informe") {
      E.informes = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-informe"]:checked'), function (x) { return x.value; });
      if (!el.checked) E.autoDismissed["inf_" + el.value] = true; else delete E.autoDismissed["inf_" + el.value];
      if (E.infRes[el.value] && E.informes.indexOf(el.value) < 0) delete E.infRes[el.value];
      refrescarInfRes();
      var rgi = document.getElementById("ox-riesgo-res"); if (rgi) rgi.innerHTML = riesgoResHTML();
      refrescarAutoAlertas();
      return;
    }
    else if (el.name && el.name.indexOf("ox-inf-res-") === 0) { E.infRes[el.name.slice(11)] = el.value; panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); }); var rgi2 = document.getElementById("ox-riesgo-res"); if (rgi2) rgi2.innerHTML = riesgoResHTML(); return; }
    else if (el.name && el.name.indexOf("ox-ns-") === 0) {
      if (el.name === "ox-ns-inst") E.ns.instancia = el.value;
      else if (el.name === "ox-ns-ambito") E.ns.ambito = el.value;
      else if (el.name === "ox-ns-ing") E.ns.ingreso = el.value;
      else if (el.name === "ox-ns-car") E.ns.carencias = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ns-car"]:checked'), function (x) { return x.value; });
      else if (el.name === "ox-ns-terr") E.ns.territorial = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ns-terr"]:checked'), function (x) { return x.value; });
      else if (el.name === "ox-ns-dep") E.ns.dep = el.value;
      else if (el.name === "ox-ns-sust") E.ns.sustento = el.value;
      else if (el.name === "ox-ns-inc") E.ns.inconsistencias = el.value;
      refrescarContraste(); return;
    }
    else if (el.name === "ox-plural") { E.pluralidad = el.value; refrescarCierre(); return; }
    else if (el.id === "ox-compurgada") { E.compurgada = el.checked; refrescarCierre(); return; }
    else if (el.name === "ox-lgds-ing") { E.lgdsIngreso = el.value; refrescarDeps(false); panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); }); actualizarLGDS(); applyAutoRecommendations(); return; }
    else if (el.name === "ox-estudio") { E.estudios = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-estudio"]:checked'), function (x) { return x.value; }); var er = document.getElementById("ox-estudios-res"); if (er) er.innerHTML = estudiosResHTML(); return; }
    else if (el.id === "ox-nuevo-estudio") { E.nuevoEstudio = el.checked; if (!el.checked) { E.autoDismissed.nuevoEstudio = true; E.nuevoEstudioA = []; E.contrasteOn = false; } else delete E.autoDismissed.nuevoEstudio; renderFlujo(false); var ne = document.getElementById("ox-nuevo-estudio"); if (ne) ne.focus({ preventScroll: true }); return; }
    else if (el.name === "ox-nuevo-est-a") { E.nuevoEstudioA = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-nuevo-est-a"]:checked'), function (x) { return x.value; }); var er3 = document.getElementById("ox-estudios-res"); if (er3) er3.innerHTML = estudiosResHTML(); return; }
    else if (el.name === "ox-medio") {
      var mm = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-medio"]:checked'), function (x) { return x.value; });
      if (el.value === "ninguno" && el.checked) mm = ["ninguno"]; else if (el.checked) mm = mm.filter(function (v) { return v !== "ninguno"; });
      E.medios = mm;
      if (!mediosInfra().length) E.titularidad = "";
      panelFlujo.querySelectorAll('input[name="ox-medio"]').forEach(function (x) { x.checked = mm.indexOf(x.value) >= 0; });
      actualizarMedios();
      return;
    }
    else if (el.name === "ox-titular") { E.titularidad = el.value; actualizarMedios(); applyAutoRecommendations(); return; }
    else if (el.name === "ox-hip") {
      E.hipIII = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-hip"]:checked'), function (x) { return x.value; });
      Object.keys(E.prueba).forEach(function (k) { if (E.hipIII.indexOf(k) < 0) delete E.prueba[k]; });
      var cont = document.getElementById("ox-prueba");
      var nuevo = pruebaHTML();
      if (cont) { if (nuevo) cont.outerHTML = nuevo; else cont.remove(); }
      else if (nuevo) { var anc = panelFlujo.querySelector('input[name="ox-hip"]').closest(".ox-checks"); anc.insertAdjacentHTML("afterend", nuevo); }
      refrescarAuto("#ox-hogar", "afterend");
      applyAutoRecommendations();
      return;
    }
    else if (el.name && el.name.indexOf("ox-prueba-") === 0) {
      var hid = el.name.slice(10); E.prueba[hid] = el.value;
      var pr = document.getElementById("ox-prueba-res-" + hid); if (pr) pr.innerHTML = pruebaResHTML(hid);
      panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); });
      return;
    }
    else if (el.name === "ox-iv-del") { E.ivDelito = el.value; panelFlujo.querySelectorAll(".ox-del").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-del-on", i && i.checked); }); actualizarIV(); return; }
    else if (el.name === "ox-iv-auto") { E.ivAuto = el.value; actualizarIV(); refrescarAuto('.ox-preg:has(input[name="ox-iv-auto"])', "afterend"); refrescarAutoAlertas(); return; }
    else if (el.name === "ox-iv-afec") { E.ivAfectacion = el.value; actualizarIV(); }
    else if (el.name === "ox-iv-mot") { E.ivMotivos = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-iv-mot"]:checked'), function (x) { return x.value; }); actualizarIV(); return; }
    else if (el.name === "ox-v-viol") { E.vViolencia = el.value; actualizarV(); }
    else if (el.name === "ox-v-pena") { E.vPena = el.value; actualizarV(); }
    else if (el.name === "ox-i-mod") { E.iModalidad = el.value; panelFlujo.querySelectorAll('input[name="ox-i-mod"]').forEach(function (x) { var l = x.closest(".ox-op"); if (l) l.classList.toggle("ox-op-on", x.checked); }); var ir1 = document.getElementById("ox-i-res"); if (ir1) ir1.innerHTML = iResultadoHTML(); return; }
    else if (el.id === "ox-i-const") { E.iConst = el.checked; var ir2 = document.getElementById("ox-i-res"); if (ir2) ir2.innerHTML = iResultadoHTML(); return; }
    else if (el.name === "ox-ii-mod") { E.iiModalidad = el.value; panelFlujo.querySelectorAll('input[name="ox-ii-mod"]').forEach(function (x) { var l = x.closest(".ox-op"); if (l) l.classList.toggle("ox-op-on", x.checked); }); var iir1 = document.getElementById("ox-ii-res"); if (iir1) iir1.innerHTML = iiResultadoHTML(); return; }
    else if (el.id === "ox-ii-const") { E.iiConst = el.checked; var iir2 = document.getElementById("ox-ii-res"); if (iir2) iir2.innerHTML = iiResultadoHTML(); return; }
    else if (el.name === "ox-vi-pol") { E.viPolitico = el.value; panelFlujo.querySelectorAll('input[name="ox-vi-pol"]').forEach(function (x) { var l = x.closest(".ox-seg-op"); if (l) l.classList.toggle("ox-seg-on", x.checked); }); actualizarVI(); return; }
    else if (el.name === "ox-desp-cot") {
      if (el.checked && E.cotejo.indexOf(el.value) < 0) E.cotejo.push(el.value);
      else if (!el.checked) E.cotejo = E.cotejo.filter(function (v) { return v !== el.value; });
      refrescarMetrica();
      return;
    }
    else if (el.name && el.name.indexOf("ox-desp-inf-") === 0) {
      E.infRes[el.name.slice(12)] = el.value;
      refrescarMetrica();
      return;
    }
    else if (el.name === "ox-vi") { E.viNeg = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-vi"]:checked'), function (x) { return x.value; }); if (E.viNeg.length) E.viNinguno = false; var nn = document.getElementById("ox-vi-ninguno"); if (nn) nn.checked = E.viNinguno; actualizarVI(); return; }
    else if (el.id === "ox-vi-ninguno") { E.viNinguno = el.checked; if (el.checked) { E.viNeg = []; panelFlujo.querySelectorAll('input[name="ox-vi"]').forEach(function (x) { x.checked = false; }); } actualizarVI(); return; }
    else if (el.name === "ox-cot") {
      E.cotejo = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-cot"]:checked'), function (x) { return x.value; });
      panelFlujo.querySelectorAll('input[name="ox-cot"]').forEach(function (x) { var st = x.closest("li").querySelector(".ox-cot-est"); if (st) st.textContent = x.checked ? "Revisada" : "Pendiente"; });
      var pg = document.getElementById("ox-cot-prog"); if (pg) pg.textContent = "Constancias revisadas: " + E.cotejo.length + " de " + panelFlujo.querySelectorAll('input[name="ox-cot"]').length + ".";
      var chkEl = document.getElementById("ox-chk"); if (chkEl) { var abierto = chkEl.open; chkEl.outerHTML = checklistHTML(); document.getElementById("ox-chk").open = abierto; }
      refrescarMetrica();
      return;
    }
    else if (el.name === "ox-met-inf") { E.metInf = el.value; refrescarMetrica(); return; }
    else if (el.name === "ox-met-nuevo") { E.metNuevo = el.value; refrescarMetrica(); return; }
    else if (el.name === "ox-met-ad") { E.metAdVerif = el.value; refrescarMetrica(); return; }
    else if (el.name === "ox-via") { if (E.via !== el.value) { var nv = el.value; E = estadoInicial(); E.via = nv; } renderFlujo(false); var vv = panelFlujo.querySelector('input[name="ox-via"][value="' + el.value + '"]'); if (vv) vv.focus({ preventScroll: true }); return; }
    else if (el.name === "ox-sit") { E.situacion = el.value; refrescarCierre(); }
    else if (el.id === "ox-narc") { E.narc = el.value; E.forma = "polvo"; renderFlujo(false); var n = document.getElementById("ox-narc"); if (n) n.focus({ preventScroll: true }); return; }
    else if (el.id === "ox-forma") { E.forma = el.value; }
    else if (el.id === "ox-unidad") { E.unidad = el.value; normalizarCapturaCantidad(); }
    else if (el.id === "ox-cant") { E.cantidad = el.value; normalizarCapturaCantidad(); }
    if (el.closest(".ox-dosis")) { var r = document.getElementById("ox-dosis-res"); if (r) r.innerHTML = resultadoDosisHTML(); actualizarMedios(); applyAutoRecommendations(); }
    panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); });
    var c = panelFlujo.querySelector('[data-ox="continuar"]'); if (c) c.disabled = !puedeContinuar();
  });
  function aplicarEdad(el) {
    if (el.id === "ox-edad") {
      E.edad = el.value;
      var e = edadNum();
      if (el.value === "") { if (!E.anioManual) E.anioNac = ""; }
      else if (e != null) { E.anioNac = String(ANIO_ACTUAL - e); E.anioManual = false; }
      var ai = document.getElementById("ox-anio"); if (ai && ai.value !== E.anioNac) ai.value = E.anioNac;
    } else {
      E.anioNac = el.value;
      E.anioManual = el.value !== "";
      var a = anioNum();
      if (a != null) { E.edad = String(ANIO_ACTUAL - a); var ei = document.getElementById("ox-edad"); if (ei) ei.value = E.edad; }
      else if (el.value === "") { E.edad = ""; var e2 = document.getElementById("ox-edad"); if (e2) e2.value = ""; }
    }
    var ef = edadEfectiva(); if (!(ef != null && ef < 16)) E.noAsiste = false;
    refrescarCoherencia(); actualizarLGDS(); actualizarHogar();
  }
  /* Al terminar la captura (change) o salir del campo, si el valor es ≥ 1,000 pasa a la unidad superior */
  function normalizarCapturaCantidad() {
    var v = parseFloat(String(E.cantidad).replace(",", "."));
    if (!(v >= 1000)) return false;
    var n = normalizarCantidad(v, E.unidad);
    if (n.u === E.unidad) return false;
    E.cantidad = String(n.v); E.unidad = n.u;
    var inp = document.getElementById("ox-cant"); if (inp && inp.value !== E.cantidad) inp.value = E.cantidad;
    var sel = document.getElementById("ox-unidad"); if (sel) sel.value = E.unidad;
    return true;
  }
  panelFlujo.addEventListener("focusout", function (ev) {
    if (ev.target && ev.target.id === "ox-cant") {
      E.cantidad = ev.target.value;
      normalizarCapturaCantidad();
      var r = document.getElementById("ox-dosis-res"); if (r) r.innerHTML = resultadoDosisHTML(); actualizarMedios(); applyAutoRecommendations();
    }
  });
  panelFlujo.addEventListener("keydown", function (ev) {
    if (ev.target && ev.target.id === "ox-cant" && ev.key === "Enter") { ev.preventDefault(); ev.target.blur(); }
  });
  panelFlujo.addEventListener("input", function (ev) {
    if (ev.target.id === "ox-cant") { E.cantidad = ev.target.value; var r = document.getElementById("ox-dosis-res"); if (r) r.innerHTML = resultadoDosisHTML(); actualizarMedios(); }
    else if (ev.target.id === "ox-edad" || ev.target.id === "ox-anio") { aplicarEdad(ev.target); }
    else if (ev.target.classList && ev.target.classList.contains("ox-dep-monto-in")) { var dm = ev.target.getAttribute("data-tipo") === "men" ? null : depDe(ev.target); if (dm) dm.monto = ev.target.value; refrescarDeps(false); actualizarLGDS(); }
  });
  panelFlujo.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ox]"); if (!b) return;
    var a = b.getAttribute("data-ox");
    if (a === "ct-cargar") { E.contrasteOn = true; E.contrasteSnap = JSON.parse(JSON.stringify({ lgdsIngreso: E.lgdsIngreso, carencias: E.carencias, territorial: E.territorial, ambito: E.ambito, depMen: E.depMen, depMay: E.depMay, sustento: E.sustento, estudios: E.estudios })); renderFlujo(false); var z = document.getElementById("ox-ns"); if (z) requestAnimationFrame(function () { subirA(z); }); return; }
    if (a === "ct-editar") { E.contrasteOn = false; renderFlujo(false); var zb = document.getElementById("ox-contraste-zona"); if (zb) requestAnimationFrame(function () { subirA(zb); }); return; }
    if (a === "ir-contraste" || a === "ir-informes") { E.volverFicha = true; E.terminado = false; E.paso = 4; renderFlujo(false); var zt = document.getElementById(a === "ir-contraste" ? "ox-contraste-zona" : "ox-informes"); if (zt) { if (zt.tagName === "DETAILS") zt.open = true; requestAnimationFrame(function () { subirA(zt); }); } return; }
    if (a === "ir-contraste-auto") {
      E.volverFicha = true; E.terminado = false; E.paso = 4;
      if (!E.contrasteOn) {
        E.contrasteOn = true;
        E.contrasteSnap = JSON.parse(JSON.stringify({ lgdsIngreso: E.lgdsIngreso, carencias: E.carencias, territorial: E.territorial, ambito: E.ambito, depMen: E.depMen, depMay: E.depMay, sustento: E.sustento, estudios: E.estudios }));
      }
      renderFlujo(false);
      var zns = document.getElementById("ox-ns"); if (zns) requestAnimationFrame(function () { subirA(zns); });
      return;
    }
    if (a === "ir-bloque") {
      var pDest = parseInt(b.getAttribute("data-paso"), 10) || 4;
      var ancla = b.getAttribute("data-ancla");
      E.volverFicha = true; E.terminado = false; E.paso = pDest;
      renderFlujo(false);
      if (ancla) {
        var zb2 = document.getElementById(ancla);
        if (zb2) {
          var det = zb2.closest("details"); if (det) det.open = true;
          if (zb2.tagName === "DETAILS") zb2.open = true;
          requestAnimationFrame(function () { subirA(zb2); });
        }
      }
      return;
    }
    if (a === "volver-ficha") {
      E.volverFicha = false;
      if (E.via === "directa" && adDuras().length) { E.corte = { paso: 6, tipo: "ad" }; E.terminado = false; renderFlujo(true); return; }
      if (E.via !== "directa") {
        if (E.competencia === "comun") { E.corte = { paso: 1, tipo: "comun" }; E.terminado = false; renderFlujo(true); return; }
        if (E.competencia === "extranjero") { E.corte = { paso: 1, tipo: "extranjero" }; E.terminado = false; renderFlujo(true); return; }
        if (E.temporalidad === "despues") { E.corte = { paso: 2, tipo: "temporalidad" }; E.terminado = false; renderFlujo(true); return; }
        if (E.reinc === "si" || E.excl.length) { E.corte = { paso: 3, tipo: "exclusion" }; E.terminado = false; renderFlujo(true); return; }
      }
      E.terminado = true; renderFlujo(false);
      var zm = document.getElementById("ox-metrica"); if (zm) { if (zm.tagName === "DETAILS") zm.open = true; requestAnimationFrame(function () { subirA(zm); }); }
      return;
    }
    if (a === "dep") { cambiarDep(b.getAttribute("data-clave"), parseInt(b.getAttribute("data-delta"), 10)); return; }
    if (a === "via-directa" || a === "via-ordinaria") { var vd = a === "via-directa" ? "directa" : "ordinaria"; E = estadoInicial(); E.via = vd; E.paso = vd === "directa" ? 6 : 1; if (vd === "directa") E.supuesto = "AD"; renderFlujo(true); return; }
    if (a === "continuar") avanzar();
    else if (a === "atras") atras();
    else if (a === "reiniciar") reiniciar();
    else if (a === "copiar") copiar(b);
    else if (a === "imprimir") imprimir();
  });

  /* ------------------------------------------------------------------ */
  /* Vista 2 · Matriz de operatividad                                    */
  /* ------------------------------------------------------------------ */
  var FILTROS_COMUNES = "Competencia federal y situación jurídica (artículo 1); fecha de comisión anterior a la entrada en vigor (hasta el 22 de abril de 2020); ausencia de reincidencia respecto del delito; y ausencia de causales de exclusión del artículo 2.";
  var IMPUG = ["c2029343", "c2026770", "c2026769"];
  var M = {
    I: {
      f1: { q: "Verificar la competencia federal, la temporalidad, la no reincidencia y que no se actualice una causal de exclusión. El artículo 2 excluye los delitos contra la vida o la integridad corporal, salvo lo establecido en el artículo 1, fracciones I y II.", a: ["Persona solicitante y constancias certificadas de la causa penal.", "Juzgados federales que conozcan de la causa.", "OADPRS, para antecedentes penales."], f: ["Artículos 1 y 2 de la Ley de Amnistía.", "Registro digital 313614 (temporalidad)."], s: "Si falla un filtro, la solicitud se determina como notoriamente improcedente; si se superan, se analiza el supuesto de aborto." },
      f2: { q: "Identificar si el delito de aborto se imputa a la madre, al personal de servicios de la salud que auxilió sin violencia y con el consentimiento de la madre, o a los familiares que auxiliaron. Valorar el contexto de relaciones de dependencia, presión o violencia.", a: ["Constancias de la causa penal.", "Estudios socioeconómicos o dictámenes psicológicos, si hay indicios de violencia familiar."], f: ["Artículo 1, fracción I, de la Ley de Amnistía.", "Perspectiva de género: 1a./J. 22/2016 (10a.), Registro digital 2011430.", "Convención de Belém do Pará."], s: "En materia federal no se han registrado causas penales por este delito, por lo que el supuesto ha resultado inoperante en ese ámbito." },
      f3: { q: "Reunir las constancias procesales que acrediten la modalidad imputada y la situación jurídica.", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente.", "Lineamientos para el procedimiento de atención de las solicitudes de Amnistía."], s: "Con el expediente integrado se elabora el proyecto fundado y motivado." },
      f4: { q: "Identificar el órgano jurisdiccional federal que tramita y resuelve la solicitud y seguir el macroproceso para las Calificaciones de Amnistía.", a: ["Secretaría Técnica de la Comisión de Amnistía.", "Comisión de Amnistía.", "Juzgado federal competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38.", "Artículos 3 y 7 de la Ley de Amnistía."], s: "Si la Comisión determina la procedencia, la somete a la Calificación de un juez federal." },
      f5: { q: "Revisar las vías frente a una negativa o negativa ficta y los efectos plenos de la Amnistía.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276"]), s: "Efectos plenos: inmediata libertad, en su caso, y eliminación de los antecedentes penales." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ).", "Dependencias federales y estatales."], f: ["Artículo 8 de la Ley de Amnistía.", "Artículo 18 constitucional y artículos 4 y 207 de la LNEP."], s: "Vinculación interinstitucional y acompañamiento postpenal." }
    },
    II: {
      f1: { q: "Verificar la competencia federal, la temporalidad, la no reincidencia y las causales de exclusión. El artículo 2 excluye los delitos contra la vida o la integridad corporal, salvo lo establecido en el artículo 1, fracciones I y II.", a: ["Constancias certificadas de la causa penal.", "OADPRS, para antecedentes penales."], f: ["Artículos 1 y 2 de la Ley de Amnistía.", "Registro digital 313614 (temporalidad)."], s: "Si falla un filtro, notoria improcedencia; si se superan, se analiza el supuesto." },
      f2: { q: "Verificar que el sujeto pasivo sea el producto de la concepción en cualquier momento de la preñez, en los mismos supuestos de la fracción I, y valorar el contexto de relaciones asimétricas de poder.", a: ["Constancias de la causa penal.", "Estudios socioeconómicos o dictámenes psicológicos."], f: ["Artículo 1, fracción II, de la Ley de Amnistía.", "1a./J. 22/2016 (10a.), Registro digital 2011430.", "Convención de Belém do Pará."], s: "Comparte la misma situación de inoperancia en el ámbito federal que el delito de aborto." },
      f3: { q: "Reunir las constancias procesales que acrediten el supuesto y la situación jurídica.", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente."], s: "Con el expediente integrado se elabora el proyecto fundado y motivado." },
      f4: { q: "Identificar el órgano jurisdiccional federal competente y seguir el macroproceso para las Calificaciones de Amnistía.", a: ["Secretaría Técnica y Comisión de Amnistía.", "Juzgado federal competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38."], s: "La determinación favorable se somete a la Calificación de un juez federal." },
      f5: { q: "Revisar las vías de impugnación y los efectos plenos.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276"]), s: "Efectos plenos: inmediata libertad, en su caso, y eliminación de los antecedentes penales." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ)."], f: ["Artículo 8 de la Ley de Amnistía."], s: "Vinculación interinstitucional y acompañamiento postpenal." }
    },
    III: {
      f1: { q: "Verificar la competencia federal, también respecto de la cantidad del narcótico (artículo 474 de la Ley General de Salud), la temporalidad y la no reincidencia. La exclusión del artículo 2 no se aplica a los casos que la propia fracción III comprende.", a: ["Constancias de la causa penal con la cantidad y el tipo de narcótico.", "OADPRS, para antecedentes penales."], f: ["Artículos 1 y 2 de la Ley de Amnistía.", "Artículos 474 y 479 de la Ley General de Salud.", "Registro digital 313614 (temporalidad)."], s: "Si falla un filtro, notoria improcedencia; si se superan, se identifican la conducta y el inciso aplicable." },
      f2: { q: "Identificar la conducta (producir, transportar, traficar, comerciar, suministrar, poseer, entre otras) y el inciso: a) pobreza o extrema vulnerabilidad, indicación de una persona cercana, temor fundado u obligación por la delincuencia organizada; b) pueblo o comunidad indígena o afromexicana; c) personas consumidoras, con cantidades superiores a la dosis del artículo 479 hasta en dos tantos. Valorar la pobreza con los 9 indicadores del artículo 36 de la LGDS: ingreso corriente per cápita frente a la LPI y la LPEI, seis carencias sociales y dos indicadores de contexto territorial. Hay pobreza cuando el ingreso es inferior a la LPI y existe al menos una carencia social, y pobreza extrema cuando el ingreso es inferior a la LPEI y existen 3 o más carencias. Considerar además los factores interseccionales (pertenencia indígena o afromexicana, persona adulta mayor, mujer, dependientes económicos, violencia familiar o relación asimétrica de poder y condición migrante) y el mínimo vital.", a: ["Constancias de programas sociales y certificados de pobreza.", "Peritajes socioeconómicos de trabajo social de los centros de reinserción social o de la Defensoría Pública.", "Dictamen de cantidad y tipo de narcótico."], f: ["Artículo 1, fracción III, de la Ley de Amnistía.", "Artículo 36 de la LGDS (9 indicadores).", "Mínimo vital: Registros digitales 172545 y 159820.", "P./J. 85/2009 y P./J. 86/2009 (Registros digitales 166608 y 166607)."], s: "Si se acredita alguno de los incisos, se elabora un proyecto de procedencia; si no, de improcedencia." },
      f3: { q: "Integrar las constancias procesales, los antecedentes y los estudios socioeconómicos que acrediten la pobreza, la vulnerabilidad o la calidad de persona consumidora. Ordenar los datos del estudio socioeconómico del IFDP o de los centros penitenciarios conforme a los 9 indicadores del artículo 36 de la LGDS, para distinguir pobreza (ingreso inferior a la LPI y al menos 1 carencia social) de pobreza extrema (ingreso inferior a la LPEI y 3 o más carencias sociales).", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente."], s: "Si el expediente no está completo, se amplía el plazo, hasta por dos meses." },
      f4: { q: "Identificar el órgano jurisdiccional federal competente y seguir el macroproceso para las Calificaciones de Amnistía (prevención de 72 h en el auto inicial).", a: ["Secretaría Técnica y Comisión de Amnistía.", "Juzgado de Ejecución de Sentencias u órgano competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38.", "Artículos 3 y 7 de la Ley de Amnistía."], s: "La Calificación confirma o no la determinación de la Comisión de Amnistía." },
      f5: { q: "Revisar las vías de impugnación y los efectos plenos, en especial la eliminación de los antecedentes penales, que cobra relevancia en delitos contra la salud.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276", "ar637"]), s: "Si hubo libertad anticipada, la Calificación no debe omitir pronunciarse sobre la cancelación de antecedentes. El Amparo en Revisión 637/2023 (Registro digital 34038) consideró constitucional el artículo 27, fracción V, inciso G), de la Ley Nacional de Ejecución Penal, sin pronunciarse sobre la Amnistía." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ).", "STPS, SEP, IMSS, SS, INEA, entre otras."], f: ["Artículo 8 de la Ley de Amnistía.", "Artículos 4 y 207 de la LNEP."], s: "Vinculación con trabajo, capacitación, educación, salud y deporte." }
    },
    IV: {
      f1: { q: "Verificar la competencia federal, la temporalidad y la no reincidencia, y revisar las causales de exclusión del artículo 2 de la Ley de Amnistía: la expresión “cualquier delito” no es absoluta, pues si el delito está excluido (por ejemplo, delincuencia organizada, homicidio, secuestro o uso de armas de fuego), la solicitud resulta improcedente aunque la persona sea indígena y no haya contado con intérprete o defensor.", a: ["Constancias certificadas de la causa penal, para identificar el delito.", "OADPRS, para antecedentes penales."], f: ["Artículos 1, fracción IV, y 2 de la Ley de Amnistía.", "Registro digital 2025793 (criterio orientador y comparativo desde la Ley de Amnistía del Estado de México).", "Registro digital 313614 (temporalidad)."], s: "Si se actualiza una exclusión del artículo 2, notoria improcedencia; si no, se analiza el fondo." },
      f2: { q: "Reconocer la pertenencia a un pueblo o comunidad indígena a partir de la autoadscripción y comprobar que durante el proceso no se garantizó intérprete o defensor con conocimiento de la lengua y la cultura, y que esa omisión afectó sustancialmente el derecho de defensa.", a: ["Constancias del proceso penal sobre intérprete y defensa.", "Constancia de la comunidad, registro del INPI o reconocimiento jurisdiccional, sin que sean indispensables."], f: ["Artículo 2o., apartado A, fracción VIII, constitucional.", "1a./J. 57/2022 (11a.), Registro digital 2024732.", "1a./J. 60/2013 (10a.) y 1a./J. 59/2013 (10a.).", "Convenio 169 de la OIT; casos Rosendo Cantú y Fernández Ortega vs. México."], s: "En este supuesto no se juzga sólo la conducta, sino la legitimidad del procedimiento penal." },
      f3: { q: "Integrar las constancias del proceso que permitan verificar la asistencia de intérprete o defensor con conocimiento de la lengua y la cultura.", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente."], s: "Con el expediente integrado se elabora el proyecto fundado y motivado." },
      f4: { q: "Identificar el órgano jurisdiccional federal competente y seguir el macroproceso para las Calificaciones de Amnistía.", a: ["Secretaría Técnica y Comisión de Amnistía.", "Juzgado federal competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38."], s: "La determinación favorable se somete a la Calificación de un juez federal." },
      f5: { q: "Revisar las vías de impugnación y los efectos plenos.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276"]), s: "Efectos plenos: inmediata libertad, en su caso, y eliminación de los antecedentes penales." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social, considerando su lengua y contexto comunitario.", a: ["Secretaría de Gobernación (UASJ).", "Sistemas Estatales de Reinserción."], f: ["Artículo 8 de la Ley de Amnistía."], s: "Vinculación interinstitucional y acompañamiento postpenal." }
    },
    V: {
      f1: { q: "Verificar la competencia federal, la temporalidad, la no reincidencia y las causales de exclusión del artículo 2, en especial el uso de violencia o de armas de fuego.", a: ["Constancias certificadas de la causa penal.", "OADPRS, para antecedentes penales."], f: ["Artículos 1 y 2 de la Ley de Amnistía.", "Registro digital 313614 (temporalidad)."], s: "Si falla un filtro, notoria improcedencia; si se superan, se analiza el supuesto." },
      f2: { q: "Verificar que se trate de robo simple y sin violencia, y que no amerite pena privativa de la libertad de más de cuatro años.", a: ["Sentencia o constancias que precisen la modalidad y la pena."], f: ["Artículo 1, fracción V, de la Ley de Amnistía."], s: "Si el robo fue con violencia o la pena excede cuatro años, el supuesto no se actualiza." },
      f3: { q: "Reunir las constancias que acrediten la modalidad del robo y la pena.", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente."], s: "Con el expediente integrado se elabora el proyecto fundado y motivado." },
      f4: { q: "Identificar el órgano jurisdiccional federal competente y seguir el macroproceso para las Calificaciones de Amnistía.", a: ["Secretaría Técnica y Comisión de Amnistía.", "Juzgado federal competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38."], s: "La determinación favorable se somete a la Calificación de un juez federal." },
      f5: { q: "Revisar las vías de impugnación y los efectos plenos.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276"]), s: "Efectos plenos: inmediata libertad, en su caso, y eliminación de los antecedentes penales." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ)."], f: ["Artículo 8 de la Ley de Amnistía."], s: "Vinculación interinstitucional y acompañamiento postpenal." }
    },
    VI: {
      f1: { q: "Verificar la competencia federal, la temporalidad, la no reincidencia y las causales de exclusión del artículo 2.", a: ["Constancias certificadas de la causa penal.", "OADPRS, para antecedentes penales."], f: ["Artículos 1 y 2 de la Ley de Amnistía.", "Registro digital 313614 (temporalidad)."], s: "Si falla un filtro, notoria improcedencia; si se superan, se analiza el supuesto." },
      f2: { q: "Verificar que se trate de sedición, o de invitar, instigar o incitar a cometerla formando parte de grupos impulsados por razones políticas, siempre que no se trate de terrorismo y que no se haya producido la privación de la vida, lesiones graves o el uso de armas de fuego.", a: ["Constancias de la causa penal sobre los hechos y su contexto."], f: ["Artículo 1, fracción VI, de la Ley de Amnistía."], s: "Si concurre terrorismo, privación de la vida, lesiones graves o armas de fuego, el supuesto no se actualiza." },
      f3: { q: "Reunir las constancias que acrediten los hechos y la ausencia de las condiciones excluyentes del supuesto.", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente."], s: "Con el expediente integrado se elabora el proyecto fundado y motivado." },
      f4: { q: "Identificar el órgano jurisdiccional federal competente y seguir el macroproceso para las Calificaciones de Amnistía.", a: ["Secretaría Técnica y Comisión de Amnistía.", "Juzgado federal competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38."], s: "La determinación favorable se somete a la Calificación de un juez federal." },
      f5: { q: "Revisar las vías de impugnación y los efectos plenos.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276"]), s: "Efectos plenos: inmediata libertad, en su caso, y eliminación de los antecedentes penales." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ)."], f: ["Artículo 8 de la Ley de Amnistía."], s: "Vinculación interinstitucional y acompañamiento postpenal." }
    },
    AD: {
      f1: { q: "Revisar los requisitos formales mínimos en la evaluación preliminar. Si aplica, se previene por única vez y la persona debe contestar en 5 días hábiles; si no contesta o no cumple lo prevenido, se desecha la solicitud.", a: ["Persona interesada, familiar, representante legal u organismo público de derechos humanos.", "Secretaría Técnica de la Comisión de Amnistía."], f: ["Artículo 9 de la Ley de Amnistía (reforma del 14 de junio de 2024).", "Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa (4 de junio de 2024)."], s: "Si se cumplen los requisitos de procedencia, se emite el acuerdo de admisión y se notifica." },
      f2: { q: "Valorar si la persona aporta elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano; la Amnistía Directa (Reforma 2024) puede otorgarse por cualquier delito.", a: ["Elementos aportados por la persona interesada o peticionaria.", "Información de autoridades competentes, en vía de colaboración."], f: ["Artículo 9 de la Ley de Amnistía.", "Criterios para el análisis de fondo de los Lineamientos de Amnistía Directa."], s: "La Secretaría Técnica elabora el proyecto de resolución y lo turna a la Comisión de Amnistía." },
      f3: { q: "Integrar un expediente por cada solicitud; pueden crearse grupos de trabajo.", a: EXPEDIENTE_AD, f: ["Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa."], s: "Con el expediente integrado se realiza el análisis de fondo." },
      f4: { q: "La Comisión de Amnistía delibera y vota. Si aprueba el proyecto favorable, lo remite a la Consejería Jurídica, que lo valida y lo remite al Ejecutivo Federal para su suscripción; no sigue la ruta de Calificación judicial de las solicitudes ordinarias.", a: ["Comisión de Amnistía.", "Consejería Jurídica.", "Persona titular del Poder Ejecutivo Federal.", "Poder Judicial Federal, para el cumplimiento y la ejecución."], f: ["Artículo 9 de la Ley de Amnistía.", "Diagrama de flujo de Ley de Amnistía Directa (Reforma 2024) (3.2.2)."], s: "La autoridad judicial ejecuta lo resuelto (liberación, cierre del proceso, entre otros efectos)." },
      f5: { q: "Revisar los efectos de la Amnistía y las vías para controvertir una determinación negativa.", a: ["Persona interesada.", "Autoridad judicial."], f: ["c330276"].concat(IMPUG), s: "Efectos plenos: inmediata libertad, en su caso, y eliminación de los antecedentes penales." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ)."], f: ["Artículo 8 de la Ley de Amnistía."], s: "Vinculación interinstitucional y acompañamiento postpenal." }
    }
  };
  var CORTOS = {
    f1: "Filtros de entrada", f2: "Fondo y vulnerabilidad", f3: "Integración del expediente", f4: "Competencia y Calificación", f5: "Impugnación y efectos", f6: "Reinserción social"
  };

  var sel = { fila: "III", fase: "f2" };
  var filtroFila = "todas", filtroFase = "todas";

  function matrizHTML() {
    var filasOpt = '<option value="todas">Todos los supuestos</option>' + SUPUESTOS.map(function (s) { return '<option value="' + s.id + '"' + (filtroFila === s.id ? " selected" : "") + ">" + esc(s.corto + " · " + s.nombre.split(" · ")[1]) + "</option>"; }).join("");
    var fasesOpt = '<option value="todas">Todas las fases</option>' + FASES.map(function (f, i) { return '<option value="' + f.id + '"' + (filtroFase === f.id ? " selected" : "") + ">" + (i + 1) + ". " + esc(f.nombre) + "</option>"; }).join("");
    var filas = SUPUESTOS.filter(function (s) { return filtroFila === "todas" || filtroFila === s.id; });
    var fases = FASES.filter(function (f) { return filtroFase === "todas" || filtroFase === f.id; });
    var head = '<tr><th scope="col" class="ox-mx-esq">Supuesto \\ Fase</th>' + fases.map(function (f) { var i = FASES.indexOf(f) + 1; return '<th scope="col"><span>' + i + "</span>" + esc(f.nombre) + "</th>"; }).join("") + "</tr>";
    var body = filas.map(function (s) {
      return '<tr><th scope="row"><strong>' + esc(s.corto) + "</strong><small>" + esc(s.nombre.split(" · ")[1]) + "</small></th>" + fases.map(function (f) {
        var on = sel.fila === s.id && sel.fase === f.id;
        var cel = M[s.id][f.id];
        return '<td><button type="button" class="ox-celda' + (on ? " ox-celda-on" : "") + '" data-fila="' + s.id + '" data-fase="' + f.id + '" aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(s.nombre + " × " + f.nombre) + '"><span class="ox-celda-f" aria-hidden="true">' + esc(CORTOS[f.id]) + '</span><span class="ox-celda-t">' + esc(cel.s) + "</span></button></td>";
      }).join("") + "</tr>";
    }).join("");
    return '<p class="ox-intro">La matriz cruza los supuestos del artículo 1, fracciones I a VI, y la Amnistía Directa (Reforma 2024) del artículo 9 con las seis fases de la operatividad. Selecciona cualquier celda para desplegar el detalle del cruce.</p>' +
      '<div class="ox-filtros"><label class="ox-campo"><span>Supuesto</span><select id="ox-fil-fila">' + filasOpt + '</select></label><label class="ox-campo"><span>Fase</span><select id="ox-fil-fase">' + fasesOpt + '</select></label><button type="button" class="ox-btn ox-btn-sec ox-btn-mini" id="ox-fil-reset">Ver todo</button></div>' +
      '<p class="ox-desliza" aria-hidden="true">↔ Desliza la matriz horizontalmente para ver todas las fases.</p>' +
      '<div class="ox-mx-wrap" tabindex="0" role="region" aria-label="Matriz de operatividad"><table class="ox-mx"><thead>' + head + "</thead><tbody>" + body + "</tbody></table></div>" +
      '<div class="ox-movil" id="ox-movil"></div>' +
      '<div class="ox-detalle" id="ox-detalle" aria-live="polite"></div>';
  }

  function movilHTML() {
    var s = SUPUESTOS.filter(function (x) { return x.id === sel.fila; })[0];
    return '<label class="ox-campo ox-campo-ancho"><span>Supuesto a consultar</span><select id="ox-mov-sup">' + SUPUESTOS.map(function (x) { return '<option value="' + x.id + '"' + (x.id === sel.fila ? " selected" : "") + ">" + esc(x.nombre) + "</option>"; }).join("") + "</select></label>" +
      '<div class="ox-mov-cards">' + FASES.map(function (f, i) {
        var on = sel.fase === f.id;
        return '<button type="button" class="ox-celda ox-mov-card' + (on ? " ox-celda-on" : "") + '" data-fila="' + s.id + '" data-fase="' + f.id + '" aria-pressed="' + (on ? "true" : "false") + '"><span class="ox-celda-f">' + (i + 1) + " · " + esc(f.nombre) + '</span><span class="ox-celda-t">' + esc(M[s.id][f.id].s) + "</span></button>";
      }).join("") + "</div>";
  }

  function detalleHTML() {
    var s = SUPUESTOS.filter(function (x) { return x.id === sel.fila; })[0];
    var f = FASES.filter(function (x) { return x.id === sel.fase; })[0];
    var c = M[sel.fila][sel.fase];
    function bl(t, contenido) { return '<section class="ox-det-bl"><h6>' + t + "</h6>" + contenido + "</section>"; }
    return '<div class="ox-det-cab"><p class="ox-ficha-kicker">Panel de detalle desagregado</p><h4>' + esc(s.nombre) + ' <span aria-hidden="true">×</span> ' + esc(f.nombre) + "</h4></div>" +
      '<div class="ox-det-grid">' +
      bl("Qué se verifica en este cruce", "<p>" + esc(c.q) + "</p>") +
      bl("Actores y fuentes de información", lista(c.a.map(esc))) +
      bl("Fundamento legal y criterios aplicables (SCJN / Corte IDH / CJF)", lista(c.f.map(function (x) { var cc = CRIT[x]; return cc ? esc(cc.clave + " · " + cc.tipo + ": " + (cc.cita === false ? cc.rubro : "“" + cc.rubro + "”")) : esc(x); }))) +
      bl("Salida procesal / impacto práctico", "<p>" + esc(c.s) + "</p>") +
      "</div>";
  }

  function renderMatriz() {
    panelMatriz.innerHTML = matrizHTML();
    panelMatriz.querySelector("#ox-movil").innerHTML = movilHTML();
    panelMatriz.querySelector("#ox-detalle").innerHTML = detalleHTML();
  }
  function actualizarSeleccion() {
    panelMatriz.querySelectorAll(".ox-celda").forEach(function (b) {
      var on = b.getAttribute("data-fila") === sel.fila && b.getAttribute("data-fase") === sel.fase;
      b.classList.toggle("ox-celda-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    panelMatriz.querySelector("#ox-detalle").innerHTML = detalleHTML();
  }

  panelMatriz.addEventListener("click", function (ev) {
    var b = ev.target.closest(".ox-celda");
    if (b) { sel.fila = b.getAttribute("data-fila"); sel.fase = b.getAttribute("data-fase"); actualizarSeleccion(); return; }
    if (ev.target.id === "ox-fil-reset") { filtroFila = "todas"; filtroFase = "todas"; renderMatriz(); }
  });
  panelMatriz.addEventListener("change", function (ev) {
    if (ev.target.id === "ox-fil-fila") { filtroFila = ev.target.value; if (filtroFila !== "todas") sel.fila = filtroFila; renderMatriz(); }
    else if (ev.target.id === "ox-fil-fase") { filtroFase = ev.target.value; if (filtroFase !== "todas") sel.fase = filtroFase; renderMatriz(); }
    else if (ev.target.id === "ox-mov-sup") { sel.fila = ev.target.value; panelMatriz.querySelector("#ox-movil").innerHTML = movilHTML(); actualizarSeleccion(); var m = document.getElementById("ox-mov-sup"); if (m) m.focus({ preventScroll: true }); }
  });

  renderFlujo(false);
  renderMatriz();
})();
