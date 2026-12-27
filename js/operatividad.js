/* 3.3 Explorador interactivo de operatividad de la Ley de Amnistía.
   Datos tomados exclusivamente del manual pedagógico (3.1, bloques A–D y C.1–C.9)
   y de los diagramas de flujo de los macroprocesos (3.2). */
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
    c2005918: { id: "2005918", tipo: "Jurisprudencia · Primera Sala", clave: "1a./J. 21/2014 (10a.) · Registro digital 2005918", rubro: "DERECHO PENAL DE ACTO. RAZONES POR LAS CUALES LA CONSTITUCIÓN POLÍTICA DE LOS ESTADOS UNIDOS MEXICANOS SE DECANTA POR DICHO PARADIGMA", uso: "La persona no debe valorarse por la etiqueta de «reincidente» en abstracto, sino por los hechos concretos y los requisitos objetivos de la Ley." },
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
    { id: "mda", nombre: "MDA, metilendioxianfetamina", dosis: 40, u: "mg", dosisTxt: "40 mg en polvo, granulado o cristal", dobleTxt: "80 mg", fedTxt: "≥ 40 g (40,000 mg)", tabletas: true },
    { id: "mdma", nombre: "MDMA, dl-34-metilendioxi-n-dimetilfeniletilamina", dosis: 40, u: "mg", dosisTxt: "40 mg en polvo, granulado o cristal", dobleTxt: "80 mg", fedTxt: "≥ 40 g (40,000 mg)", tabletas: true },
    { id: "meta", nombre: "Metanfetamina", dosis: 40, u: "mg", dosisTxt: "40 mg en polvo, granulado o cristal", dobleTxt: "80 mg", fedTxt: "≥ 40 g (40,000 mg)", tabletas: true },
    { id: "otro", nombre: "Narcótico no contemplado en la tabla del artículo 479", otro: true }
  ];
  var UNIDADES = { ug: 0.001, mg: 1, g: 1000, kg: 1000000 };

  var SUPUESTOS = [
    { id: "I", corto: "Fracción I", nombre: "Fracción I · Aborto", desc: "Delito de aborto, en cualquiera de sus modalidades, previsto en el Código Penal Federal, imputado a la madre del producto del embarazo interrumpido; al personal de servicios de la salud que auxilió en la interrupción, sin violencia y con el consentimiento de la madre; o a los familiares de la madre que auxiliaron. En materia federal no se han registrado causas penales por este delito, por lo que el supuesto ha resultado inoperante en ese ámbito." },
    { id: "II", corto: "Fracción II", nombre: "Fracción II · Homicidio por razón de parentesco", desc: "Procede cuando el sujeto pasivo sea el producto de la concepción en cualquier momento de la preñez, en los mismos supuestos de la fracción I. Comparte la misma situación de inoperancia en el ámbito federal que el delito de aborto." },
    { id: "III", corto: "Fracción III", nombre: "Fracción III · Delitos contra la salud", desc: "Comprende los delitos contra la salud de los artículos 194, fracciones I y II, 195, 195 Bis y 198 del Código Penal Federal, siempre que sean de competencia federal en términos del artículo 474 de la Ley General de Salud, en los incisos a) pobreza o extrema vulnerabilidad y demás hipótesis, b) pueblo o comunidad indígena o afromexicana y c) personas consumidoras." },
    { id: "IV", corto: "Fracción IV", nombre: "Fracción IV · Personas indígenas (tomando en consideración las causales de exclusión del artículo 2 de la Ley de Amnistía)", desc: "Procede por cualquier delito (tomando en consideración las causales de exclusión del artículo 2 de la Ley de Amnistía) cuando, durante su proceso, la persona perteneciente a un pueblo o comunidad indígena no accedió plenamente a la jurisdicción del Estado, por no habérsele garantizado el derecho a contar con intérpretes o defensores que tuvieran conocimiento de su lengua y cultura." },
    { id: "V", corto: "Fracción V", nombre: "Fracción V · Robo simple sin violencia", desc: "Procede por el delito de robo simple y sin violencia, siempre que no amerite pena privativa de la libertad de más de cuatro años." },
    { id: "VI", corto: "Fracción VI", nombre: "Fracción VI · Sedición", desc: "Procede por el delito de sedición, o por invitar, instigar o incitar a cometerlo formando parte de grupos impulsados por razones políticas, siempre que no se trate de terrorismo y que en los hechos no se haya producido la privación de la vida, lesiones graves a otra persona o se hayan empleado o utilizado armas de fuego." },
    { id: "AD", corto: "Art. 9", nombre: "Art. 9 · Amnistía Directa", desc: "Facultad exclusiva del titular del Poder Ejecutivo Federal, adicionada por la reforma publicada el 14 de junio de 2024, para otorgar de manera directa la Amnistía por cualquier delito a personas que aporten elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano." }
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
    "Órgano Administrativo Desconcentrado Prevención y Readaptación Social (OADPRS): antecedentes penales y estatus jurídico, útiles para revisar el requisito de no reincidencia.",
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
      return '<article class="ox-crit"><p class="ox-crit-meta"><span>' + esc(c.tipo) + '</span><span class="ox-reg">' + esc(c.clave) + '</span></p><p class="ox-crit-rubro">' + (c.cita === false ? esc(c.rubro) : '«' + esc(c.rubro) + '»') + '</p><p>' + esc(c.uso) + "</p>" + (c.enlace ? '<p class="ox-crit-link"><a href="' + c.enlace + '" target="_blank" rel="noopener">Consultar el Acuerdo General 21/2020 (PDF oficial del CJF)</a></p>' : "") + "</article>";
    }).join("") + "</div>";
  }
  function critTexto(keys) {
    return keys.map(function (k) { var c = CRIT[k]; return "- " + c.clave + " · " + c.tipo + ": " + (c.cita === false ? c.rubro : "«" + c.rubro + "»") + ". " + c.uso; }).join("\n");
  }
  function fmtMg(mg) {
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
      paso: 1, corte: null, terminado: false,
      competencia: null, temporalidad: null,
      reinc: null, excl: [],
      supuesto: null,
      narc: "cannabis", forma: "polvo", cantidad: "", unidad: "g", mpf: false, ind: [],
      situacion: null
    };
  }
  var E = estadoInicial();
  var vista = "flujo";

  /* ------------------------------------------------------------------ */
  /* Estructura                                                          */
  /* ------------------------------------------------------------------ */
  var cuerpo = raiz.querySelector(".det-sub-body");
  cuerpo.innerHTML =
    '<p class="ox-intro">Este explorador permite consultar la operatividad de la Ley de Amnistía de forma interactiva, con la misma información del manual pedagógico (3.1) y de los diagramas de flujo de los macroprocesos (3.2). Ofrece dos vistas: un <strong>recorrido guiado</strong> que desagrega, paso a paso, los filtros y el desenlace de un caso hipotético, y una <strong>matriz de operatividad</strong> que cruza cada supuesto del artículo 1 y la Amnistía Directa del artículo 9 con las seis fases del análisis.</p>' +
    '<aside class="ox-aviso" role="note"><span class="ox-aviso-ico" aria-hidden="true">i</span><p><strong>Carácter pedagógico y orientador.</strong> Los resultados de este explorador tienen fines didácticos y de orientación: no sustituyen un dictamen oficial ni una resolución de la Comisión de Amnistía o del Poder Judicial Federal, ni prejuzgan sobre un caso concreto.</p></aside>' +
    '<div class="ox-tabs" role="tablist" aria-label="Vistas del explorador de operatividad">' +
      '<button type="button" role="tab" id="ox-tab-flujo" aria-controls="ox-panel-flujo" aria-selected="true" tabindex="0"><span class="ox-tab-n" aria-hidden="true">1</span>Recorrido guiado <small>(caso hipotético)</small></button>' +
      '<button type="button" role="tab" id="ox-tab-matriz" aria-controls="ox-panel-matriz" aria-selected="false" tabindex="-1"><span class="ox-tab-n" aria-hidden="true">2</span>Matriz de operatividad <small>(supuesto × fase)</small></button>' +
    "</div>" +
    '<div class="ox-panel" role="tabpanel" id="ox-panel-flujo" aria-labelledby="ox-tab-flujo"></div>' +
    '<div class="ox-panel" role="tabpanel" id="ox-panel-matriz" aria-labelledby="ox-tab-matriz" hidden></div>';

  var panelFlujo = cuerpo.querySelector("#ox-panel-flujo");
  var panelMatriz = cuerpo.querySelector("#ox-panel-matriz");
  var tabs = Array.prototype.slice.call(cuerpo.querySelectorAll('.ox-tabs [role="tab"]'));

  function cambiarVista(v, foco) {
    vista = v;
    tabs.forEach(function (t) {
      var on = t.id === "ox-tab-" + v;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && foco) t.focus();
    });
    panelFlujo.hidden = v !== "flujo";
    panelMatriz.hidden = v !== "matriz";
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { cambiarVista(t.id === "ox-tab-flujo" ? "flujo" : "matriz"); });
    t.addEventListener("keydown", function (ev) {
      var k = ev.key, j = null;
      if (k === "ArrowRight" || k === "ArrowDown") j = (i + 1) % tabs.length;
      if (k === "ArrowLeft" || k === "ArrowUp") j = (i - 1 + tabs.length) % tabs.length;
      if (k === "Home") j = 0;
      if (k === "End") j = tabs.length - 1;
      if (j !== null) { ev.preventDefault(); cambiarVista(tabs[j].id === "ox-tab-flujo" ? "flujo" : "matriz", true); }
    });
  });

  /* ------------------------------------------------------------------ */
  /* Vista 1 · Recorrido guiado                                          */
  /* ------------------------------------------------------------------ */
  function opcion(nombre, valor, titulo, desc, marcado, tipo) {
    return '<label class="ox-op' + (marcado ? " ox-op-on" : "") + '"><input type="' + (tipo || "radio") + '" name="' + nombre + '" value="' + valor + '"' + (marcado ? " checked" : "") + '><span class="ox-op-txt"><strong>' + titulo + "</strong>" + (desc ? "<small>" + desc + "</small>" : "") + "</span></label>";
  }

  function progresoHTML() {
    var actual = E.terminado || E.corte ? 6 : E.paso;
    var items = PASOS.map(function (p, i) {
      var n = i + 1, cls = "ox-prog-item";
      if (E.corte && E.corte.paso === n) cls += " ox-prog-corte";
      else if (n < actual || E.terminado) cls += " ox-prog-ok";
      else if (n === actual) cls += " ox-prog-act";
      if (E.corte && n > E.corte.paso) cls += " ox-prog-omit";
      return '<li class="' + cls + '"' + (n === E.paso && !E.corte && !E.terminado ? ' aria-current="step"' : "") + '><span>' + n + "</span><em>" + esc(p) + "</em></li>";
    }).join("");
    var pct = E.terminado ? 100 : E.corte ? Math.round((E.corte.paso / 5) * 100) : Math.round(((E.paso - 1) / 5) * 100);
    var etiqueta = E.terminado ? "Recorrido completo · ficha integral" : E.corte ? "Recorrido detenido en el paso " + E.corte.paso + " · notoria improcedencia" : "Paso " + E.paso + " de 5 · " + PASOS[E.paso - 1];
    return '<div class="ox-prog"><p class="ox-prog-lbl">' + esc(etiqueta) + '</p><div class="ox-prog-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Avance del recorrido"><span style="width:' + pct + '%"></span></div><ol class="ox-prog-lista">' + items + "</ol></div>";
  }

  function paso1() {
    return '<h4 class="ox-paso-t">Paso 1 · Competencia y situación territorial/jurídica</h4>' +
      '<p>El artículo 1 de la Ley de Amnistía se refiere a personas en contra de quienes se haya ejercitado acción penal, hayan sido procesadas o se les haya dictado sentencia firme <strong>ante los tribunales del orden federal</strong>. ¿Ante qué autoridad se sigue o se siguió la causa penal del caso hipotético?</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Competencia y situación territorial">' +
      opcion("ox-comp", "federal", "a) Fuero federal en México", "La causa penal o la sentencia corresponde a tribunales del orden federal (competencia federal).", E.competencia === "federal") +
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
      "</div>" +
      '<p class="ox-nota"><strong>Nota sobre la Amnistía Directa.</strong> La reforma publicada el 14 de junio de 2024 adicionó el artículo 9 para facultar al titular del Poder Ejecutivo Federal a otorgar de manera directa la Amnistía por cualquier delito a personas que aporten elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano. Si el caso hipotético se plantea por esa vía, puede seleccionarse en el paso 4.</p>';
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
      return '<label class="ox-check"><input type="checkbox" name="ox-excl" value="' + x.id + '"' + (E.excl.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>";
    }).join("");
    return '<h4 class="ox-paso-t">Paso 3 · Reincidencia y causales de exclusión (artículo 2)</h4>' +
      '<p>El beneficio no se aplica a quien ha cometido en más de una ocasión el mismo delito por el que solicita la Amnistía. Conforme al artículo 20 del Código Penal Federal, hay reincidencia cuando el condenado por sentencia ejecutoria comete un nuevo delito sin que haya transcurrido, desde el cumplimiento de la condena o desde el indulto, un término igual al de la prescripción de la pena. Los antecedentes penales no bastan por sí solos: desde el derecho penal del acto (1a./J. 21/2014 (10a.), Registro digital 2005918), la persona se valora por los hechos concretos y los requisitos objetivos de la Ley, no por la etiqueta de «reincidente» en abstracto.</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Reincidencia">' +
      opcion("ox-reinc", "no", "No existe reincidencia respecto del delito", "No hay condena previa ejecutoriada por el mismo delito en las condiciones del artículo 20 del Código Penal Federal.", E.reinc === "no") +
      opcion("ox-reinc", "si", "Existe reincidencia respecto del delito", "Hay condena previa por sentencia ejecutoria por el mismo delito, dentro del término legal.", E.reinc === "si") +
      "</div>" +
      '<p class="ox-sub">Causales de exclusión del artículo 2 <span>(marca las que se actualicen en el caso hipotético; si no se actualiza ninguna, deja las casillas sin marcar)</span></p>' +
      '<div class="ox-checks">' + ex + "</div>" +
      '<p class="ox-nota">Aunque el artículo 2 remite a delitos del artículo 19 constitucional y a los delitos graves, entre los que figuran delitos contra la salud, la exclusión no se aplica a los casos que la propia fracción III del artículo 1 comprende.</p>';
  }

  function dosisHTML() {
    var n = NARCOTICOS.filter(function (x) { return x.id === E.narc; })[0] || NARCOTICOS[0];
    var opts = NARCOTICOS.map(function (x) { return '<option value="' + x.id + '"' + (x.id === E.narc ? " selected" : "") + ">" + esc(x.nombre) + "</option>"; }).join("");
    var unis = [["ug", "µg"], ["mg", "mg"], ["g", "g"], ["kg", "kg"]].map(function (u) { return '<option value="' + u[0] + '"' + (u[0] === E.unidad ? " selected" : "") + ">" + u[1] + "</option>"; }).join("");
    var forma = n.tabletas ? '<label class="ox-campo"><span>Presentación</span><select id="ox-forma"><option value="polvo"' + (E.forma === "polvo" ? " selected" : "") + '>Polvo, granulado o cristal</option><option value="tabletas"' + (E.forma === "tabletas" ? " selected" : "") + ">Tabletas o cápsulas (peso por unidad)</option></select></label>" : "";
    return '<div class="ox-dosis" id="ox-dosis">' +
      '<p class="ox-sub">Mini-verificador de dosis <span>(artículos 479 y 474 de la Ley General de Salud)</span></p>' +
      '<div class="ox-dosis-form">' +
        '<label class="ox-campo ox-campo-ancho"><span>Narcótico</span><select id="ox-narc">' + opts + "</select></label>" + forma +
        (n.otro ? "" : '<label class="ox-campo"><span>Cantidad</span><input type="number" id="ox-cant" min="0" step="any" inputmode="decimal" value="' + esc(E.cantidad) + '" placeholder="Ej. 7"></label><label class="ox-campo"><span>Unidad</span><select id="ox-unidad">' + unis + "</select></label>") +
      "</div>" +
      '<label class="ox-check ox-check-mpf"><input type="checkbox" id="ox-mpf"' + (E.mpf ? " checked" : "") + '><span><strong>El Ministerio Público de la Federación previno o atrajo el asunto</strong><small>Independientemente de la cantidad, también conocen las autoridades federales cuando el Ministerio Público de la Federación previene o solicita la remisión de la investigación.</small></span></label>' +
      '<div class="ox-dosis-res" id="ox-dosis-res" aria-live="polite">' + resultadoDosisHTML() + "</div>" +
      "</div>";
  }
  function calcularDosis() {
    var n = NARCOTICOS.filter(function (x) { return x.id === E.narc; })[0] || NARCOTICOS[0];
    if (n.otro) return { n: n, otro: true };
    var v = parseFloat(String(E.cantidad).replace(",", "."));
    if (!(v >= 0) || E.cantidad === "") return { n: n, vacio: true };
    var mg = v * UNIDADES[E.unidad];
    var dmg = n.u === "g" ? n.dosis * 1000 : n.dosis;
    var tabletas = n.tabletas && E.forma === "tabletas";
    var r = { n: n, mg: mg, tabletas: tabletas };
    if (tabletas) {
      r.federal = mg >= 200000 || E.mpf;
      r.consumo = mg <= 200;
      r.doble = mg <= 400;
    } else {
      r.federal = mg >= dmg * 1000 || E.mpf;
      r.consumo = mg <= dmg;
      r.doble = mg > dmg && mg <= dmg * 2;
      r.sobreDoble = mg > dmg * 2;
    }
    return r;
  }
  function resultadoDosisHTML() {
    var r = calcularDosis();
    if (r.otro) return '<p class="ox-res ox-res-info"><strong>Narcótico no contemplado en la tabla.</strong> Conforme al artículo 474 de la Ley General de Salud, cuando el narcótico no está contemplado en la tabla del artículo 479, el conocimiento del delito corresponde a las autoridades federales.</p>';
    var ref = '<p class="ox-ref">Referencia de la tabla: consumo personal máximo ' + esc(r.tabletas ? "una unidad con peso no mayor a 200 mg" : r.n.dosisTxt) + " · límite de la Ley de Amnistía (hasta ×2, art. 1, fr. III, inc. c) " + esc(r.tabletas ? "una unidad con peso no mayor a 400 mg" : r.n.dobleTxt) + " · competencia federal (≥ ×1,000, art. 474) " + esc(r.tabletas ? "una unidad con peso no mayor a 200 g" : r.n.fedTxt) + ".</p>";
    if (r.vacio) return '<p class="ox-res">Captura la cantidad asegurada para comparar con la tabla.</p>' + ref;
    var out = '<p class="ox-res"><strong>Cantidad capturada:</strong> ' + esc(fmtMg(r.mg)) + (r.tabletas ? " por unidad" : "") + ".</p>";
    if (r.federal) out += '<p class="ox-res ox-res-ok"><strong>Competencia federal:</strong> ' + (r.mg >= (r.tabletas ? 200000 : r.n.dosis * 1000) ? "la cantidad es igual o superior al umbral de mil veces la dosis máxima de consumo personal e inmediato (artículo 474 de la Ley General de Salud)." : "se actualiza porque el Ministerio Público de la Federación previno o atrajo el asunto (artículo 474 de la Ley General de Salud).") + "</p>";
    else out += '<p class="ox-res ox-res-warn"><strong>Competencia federal no confirmada por cantidad:</strong> la cantidad es inferior al umbral de mil veces la dosis (artículo 474 de la Ley General de Salud). Revisa si el Ministerio Público de la Federación previno o atrajo el asunto; de lo contrario, el caso podría corresponder al fuero común.</p>';
    if (r.tabletas) {
      out += r.consumo ? '<p class="ox-res">La unidad no excede el peso de 200 mg previsto para el consumo personal.</p>' : r.doble ? '<p class="ox-res ox-res-ok"><strong>Inciso c):</strong> la unidad supera 200 mg sin exceder 400 mg, dentro del límite de hasta dos tantos, siempre que se acredite la calidad de persona consumidora y que no haya fines de distribución o venta.</p>' : '<p class="ox-res">La unidad excede 400 mg, fuera del límite del inciso c) para personas consumidoras; valora los incisos a) o b) de la fracción III.</p>';
    } else if (r.consumo) out += '<p class="ox-res">La cantidad no supera la dosis máxima de consumo personal e inmediato del artículo 479.</p>';
    else if (r.doble) out += '<p class="ox-res ox-res-ok"><strong>Inciso c) · personas consumidoras:</strong> la cantidad es superior a la dosis del artículo 479 y no mayor a dos veces esa dosis, siempre que se acredite la calidad de persona consumidora, que la sustancia estaba destinada al uso personal e inmediato y que no exista evidencia de fines de distribución, suministro o venta.</p>';
    else out += '<p class="ox-res">La cantidad supera el doble de la dosis del artículo 479, por lo que no encuadra en el inciso c) para personas consumidoras; valora los incisos a) o b) de la fracción III.</p>';
    return out + ref;
  }
  var INDICADORES = [
    { id: "pobreza", t: "Pobreza o extrema vulnerabilidad", d: "Indicadores del artículo 36 de la LGDS y derecho al mínimo vital." },
    { id: "genero", t: "Género, violencia familiar o relaciones asimétricas de poder", d: "Indicación de una persona cercana o temor fundado." },
    { id: "migrante", t: "Condición migrante", d: "Movilidad internacional, asistencia consular y defensa adecuada." },
    { id: "indigena", t: "Pueblo o comunidad indígena o afromexicana (inciso b)", d: "Identidad étnica y concurrencia de alguna hipótesis del inciso a)." }
  ];
  function paso4() {
    var ops = SUPUESTOS.map(function (s) { return opcion("ox-sup", s.id, esc(s.nombre), esc(s.desc), E.supuesto === s.id); }).join("");
    var extra = "";
    if (E.supuesto === "III") {
      extra = dosisHTML() + '<p class="ox-sub">Indicadores de vulnerabilidad <span>(opcionales; orientan los criterios aplicables)</span></p><div class="ox-checks">' +
        INDICADORES.map(function (x) { return '<label class="ox-check"><input type="checkbox" name="ox-ind" value="' + x.id + '"' + (E.ind.indexOf(x.id) >= 0 ? " checked" : "") + '><span><strong>' + esc(x.t) + "</strong><small>" + esc(x.d) + "</small></span></label>"; }).join("") + "</div>";
    } else if (E.supuesto === "IV") {
      extra = '<div class="ox-nota"><p><strong>Autoadscripción.</strong> La calidad de persona indígena se determina, ante todo, por la autoadscripción, sin necesidad de documentos oficiales ni de un registro o reconocimiento previo de las autoridades (1a./J. 57/2022 (11a.), Registro digital 2024732).</p><p><strong>Intérprete y defensor especializado.</strong> Debe comprobarse que no se garantizó intérprete o defensor que conociera la lengua y la cultura durante el proceso penal, y que esa omisión afectó sustancialmente el derecho de defensa y el acceso pleno a la jurisdicción del Estado (artículo 2o., apartado A, fracción VIII, constitucional).</p><p><strong>Criterio comparativo.</strong> El Registro digital 2025793 (II.3o.P.42 P (11a.)), que interpreta la Ley de Amnistía del Estado de México, sostiene que la calidad indígena y la falta de intérprete o de defensa especializada no superan la exclusión por delitos contra la vida, la libertad o la integridad personal; sirve como referencia orientadora para la Ley federal, porque la expresión «cualquier delito» de la fracción IV no es absoluta frente a las causales de exclusión del artículo 2.</p></div>';
    } else if (E.supuesto === "AD") {
      extra = '<p class="ox-nota"><strong>Trámite propio.</strong> La Amnistía Directa sigue el procedimiento previsto en la Ley de Amnistía con su reforma del 14 de junio de 2024 y en los Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa, publicados el 4 de junio de 2024. La determinación favorable no sigue la ruta de Calificación judicial de las solicitudes ordinarias: se remite a la Consejería Jurídica y es suscrita por la persona titular del Ejecutivo Federal.</p>';
    }
    return '<h4 class="ox-paso-t">Paso 4 · Selección de supuesto aplicable (artículo 1, fracciones I a VI, o artículo 9, Amnistía Directa)</h4>' +
      '<p>El cuarto elemento de estudio son los supuestos de la Ley. Conviene analizarlos de manera individual, porque de cada uno se desprenden variables distintas para su determinación.</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Supuesto aplicable">' + ops + "</div>" + extra;
  }
  function paso5() {
    return '<h4 class="ox-paso-t">Paso 5 · Situación procesal actual y salida integral</h4>' +
      '<p>La situación jurídica de la persona orienta el órgano competente, la ejecución y los efectos que deben ordenarse. ¿Cuál es la situación procesal actual en el caso hipotético?</p>' +
      '<div class="ox-ops" role="radiogroup" aria-label="Situación procesal actual">' +
      opcion("ox-sit", "privada", "a) Persona privada de la libertad (sentenciada o procesada)", "La consecuencia inmediata de la Amnistía es que debe recobrar su inmediata libertad.", E.situacion === "privada") +
      opcion("ox-sit", "profuga", "b) Persona sujeta a proceso o indiciada, pero prófuga (artículo 3, fracción I)", "Conocen los Juzgados de Distrito de Procesos Penales Federales o las y los jueces de control o de enjuiciamiento (Acuerdo General 21/2020, artículo 37).", E.situacion === "profuga") +
      opcion("ox-sit", "anticipada", "c) Cambio de situación jurídica: libertad anticipada ya obtenida", "La Calificación podría declararse sin materia en lo relativo a la excarcelación, pero no debe omitirse el pronunciamiento sobre los antecedentes penales.", E.situacion === "anticipada") +
      "</div>";
  }

  function navHTML(opts) {
    opts = opts || {};
    return '<div class="ox-nav">' +
      (opts.atras !== false ? '<button type="button" class="ox-btn ox-btn-sec" data-ox="atras"' + (opts.atrasOff ? " disabled" : "") + ">← Volver atrás</button>" : "") +
      (opts.continuar ? '<button type="button" class="ox-btn ox-btn-pri" data-ox="continuar"' + (opts.contOff ? " disabled" : "") + ">" + (opts.contTxt || "Continuar →") + "</button>" : "") +
      '<button type="button" class="ox-btn ox-btn-reset" data-ox="reiniciar">Reiniciar recorrido</button>' +
      "</div>";
  }

  function puedeContinuar() {
    if (E.paso === 1) return !!E.competencia;
    if (E.paso === 2) return !!E.temporalidad;
    if (E.paso === 3) return !!E.reinc;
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
    var c = evaluarCorte();
    if (c) { E.corte = c; renderFlujo(true); return; }
    if (E.paso === 5) { E.terminado = true; renderFlujo(true); return; }
    E.paso += 1;
    renderFlujo(true);
  }
  function atras() {
    if (E.corte) { E.paso = E.corte.paso; E.corte = null; renderFlujo(true); return; }
    if (E.terminado) { E.terminado = false; E.paso = 5; renderFlujo(true); return; }
    if (E.paso > 1) { E.paso -= 1; renderFlujo(true); }
  }
  function reiniciar() { E = estadoInicial(); renderFlujo(true); }

  /* Ficha integral */
  function criteriosSupuesto() {
    var s = E.supuesto, k = [];
    if (s === "I" || s === "II") k = k.concat(["c2011430", "c2008545", "c2009998", "c2015678", "c2024635", "interBelem"]);
    if (s === "III") {
      k = k.concat(["c172545", "c159820", "c166608", "c166607"]);
      if (E.ind.indexOf("genero") >= 0) k = k.concat(["c2011430", "c2008545", "c2024635", "interBelem"]);
      if (E.ind.indexOf("migrante") >= 0) k = k.concat(["c2024801", "c2015593", "c2007979", "c2030786", "interOC16", "interOC18"]);
      if (E.ind.indexOf("indigena") >= 0) k = k.concat(["c2024732", "c2005032", "interOIT", "interFernandez"]);
      k.push("ar637");
    }
    if (s === "IV") k = k.concat(["c2024732", "c2010506", "c2005030", "c2005031", "c2005028", "c2005029", "c2005032", "c2025793", "interOIT", "interRosendo", "interFernandez", "interCADH"]);
    if (s === "V" || s === "VI" || s === "AD") k = k.concat(["interBrasilia"]);
    return k.filter(function (x, i, a) { return a.indexOf(x) === i; });
  }

  function corteInfo() {
    var c = E.corte;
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
      texto: "En el caso hipotético se actualiza " + motivos.join("; ") + ". Cualquiera de estos impedimentos cierra la procedencia de plano y no permite entrar al análisis de fondo de la solicitud, por lo que ésta se determina como notoriamente improcedente." + (E.excl.indexOf("vida") >= 0 ? " La exclusión por delitos contra la vida o la integridad corporal admite como salvedad los supuestos del artículo 1, fracciones I y II." : "") + (E.supuesto === "IV" || E.excl.length ? " Tratándose de personas indígenas, la expresión «cualquier delito» de la fracción IV no es absoluta: si el delito está excluido por el artículo 2, la solicitud resulta improcedente aunque no se haya contado con intérprete o defensor con conocimiento de la lengua y la cultura." : ""),
      fund: ["Artículo 1 de la Ley de Amnistía (requisito de no reincidencia) y artículo 20 del Código Penal Federal.", "Artículo 2 de la Ley de Amnistía (causales de exclusión).", "Regla procesal de cierre del manual (Bloque A)."],
      crit: (E.reinc === "si" ? ["c2005042", "c2005918", "c2003736"] : []).concat(["c2025793"])
    };
  }

  function bloque(n, titulo, html) {
    return '<section class="ox-ficha-bl"><h5><span aria-hidden="true">' + n + "</span>" + titulo + "</h5>" + html + "</section>";
  }

  function fichaHTML() {
    var corte = !!E.corte;
    var info = corte ? corteInfo() : null;
    var sup = SUPUESTOS.filter(function (s) { return s.id === E.supuesto; })[0];
    var ad = !corte && E.supuesto === "AD";
    var h = '<div class="ox-ficha" id="ox-ficha">';
    h += '<div class="ox-ficha-cab"><p class="ox-ficha-kicker">Ficha integral del recorrido</p><h4>' + (corte ? "Caso hipotético detenido en el paso " + E.corte.paso : "Caso hipotético completo") + "</h4></div>";

    // 1 dictamen
    var d;
    if (corte) d = '<p class="ox-dictamen ox-dict-no"><strong>Notoriamente improcedente.</strong> ' + esc(info.titulo) + ".</p><p>" + esc(info.texto) + "</p>" + lista(info.fund.map(esc));
    else if (ad) d = '<p class="ox-dictamen ox-dict-ad"><strong>Amnistía Directa (artículo 9).</strong> El caso hipotético superó los filtros de entrada y se plantea por la vía de la Amnistía Directa, facultad exclusiva del titular del Poder Ejecutivo Federal para personas que aporten elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano. Su análisis de fondo se realiza conforme a los criterios para el análisis de fondo de esa vía.</p>';
    else d = '<p class="ox-dictamen ox-dict-si"><strong>Procedente para análisis de fondo.</strong> El caso hipotético acredita la competencia federal, se refiere a hechos anteriores a la entrada en vigor de la Ley, no presenta reincidencia ni causales de exclusión del artículo 2, y se ubica en el supuesto: <strong>' + esc(sup.nombre) + "</strong>.</p><p>" + esc(sup.desc) + "</p>";
    if (!corte && E.supuesto === "III") d += '<div class="ox-dosis-res">' + resultadoDosisHTML() + "</div>" + (E.ind.length ? "<p><strong>Indicadores marcados:</strong> " + E.ind.map(function (i) { return esc(INDICADORES.filter(function (x) { return x.id === i; })[0].t); }).join("; ") + ".</p>" : "");
    h += bloque(1, "Dictamen orientador", d);

    // 2 expediente
    if (corte) h += bloque(2, "Integración del expediente (fuentes a requerir)", "<p>Como el impedimento cierra la procedencia de plano, la integración se limita a constatar el filtro de entrada con las constancias correspondientes.</p>" + lista((E.corte.tipo === "comun" || E.corte.tipo === "extranjero" ? ["Copia certificada del último testimonio procesal de la causa penal o de la sentencia, para constatar la autoridad que la dictó.", "Poder Judicial de la Federación y juzgados que conozcan de la causa o del expediente de ejecución penal."] : E.corte.tipo === "temporalidad" ? ["Testimonios o constancias certificadas del expediente penal, en los apartados de la imputación o de los hechos materia de la acusación donde se refieren las circunstancias de tiempo y lugar."] : ["Informe o documental pública de Prevención y Readaptación Social (OADPRS) sobre antecedentes penales y situación jurídica actual.", "Copias autorizadas de las sentencias condenatorias y de los autos que las declaran ejecutoriadas, si hay antecedentes por el mismo delito.", "Constancias de la causa penal para identificar el delito y las circunstancias de su comisión."]).map(esc)));
    else if (ad) h += bloque(2, "Integración del expediente (trámite de Amnistía Directa)", lista(EXPEDIENTE_AD.map(esc)));
    else h += bloque(2, "Integración del expediente (fuentes a requerir)", "<p>Para integrar el expediente se puede solicitar información tanto a la persona solicitante como a las autoridades competentes. Si el expediente no está completo, se amplía el plazo, hasta por dos meses.</p>" + lista(EXPEDIENTE.map(esc)));

    // 3 criterios
    var ck = corte ? info.crit : criteriosSupuesto();
    h += bloque(3, "Criterios judiciales e interamericanos aplicables", ck.length ? critHTML(ck) : "<p>El corte se funda directamente en el artículo 1 de la Ley de Amnistía y, en su caso, en el tratado de traslado internacional; los criterios de valoración del fondo no se analizan porque la regla procesal de cierre impide entrar a él.</p>");

    // 4 competencia y calificación
    var c4 = "";
    if (corte) c4 = "<p>Al determinarse la notoria improcedencia, la solicitud no se remite para su Calificación judicial. Si la determinación de la Comisión de Amnistía es negativa, quedan a salvo las vías de impugnación del bloque siguiente.</p>";
    else if (ad) c4 = "<p>La Amnistía Directa no sigue la ruta de Calificación judicial de las solicitudes ordinarias: si la Comisión de Amnistía aprueba el proyecto favorable, lo remite a la Consejería Jurídica, que lo valida y lo remite al Ejecutivo Federal para su suscripción. Después se notifica la resolución y se remite a la autoridad judicial para su cumplimiento y ejecución.</p>";
    else {
      c4 = "<p><strong>Competencia jurisdiccional (Acuerdo General 21/2020 del CJF, artículos 37 y 38).</strong> " + (E.situacion === "profuga" ? "Tratándose de personas sujetas a proceso o indiciadas, pero prófugas, en términos del artículo 3, fracción I, de la Ley de Amnistía, conocen los Juzgados de Distrito de Procesos Penales Federales o las y los jueces de control o de enjuiciamiento de los Centros de Justicia Penal Federal, según sus competencias." : "Deben tramitar y resolver las solicitudes de Amnistía que presente la Comisión los Juzgados Especializados en Materia de Ejecución con competencia en todo el país y domicilio en la Ciudad de México, los Juzgados de Procesos Penales Federales y las y los jueces de Distrito Especializados en el Sistema Penal Acusatorio en funciones de Ejecución, quienes deben resolver de manera prioritaria.") + " Si las cargas de trabajo lo ameritan, el artículo 38 prevé la distribución entre las juezas y jueces de Distrito Especializados en el Sistema Penal Acusatorio adscritos a los 41 Centros de Justicia Penal Federal.</p>";
      c4 += '<p><strong>Macroproceso para las Calificaciones de Amnistía</strong> (tres carriles: Secretaría Técnica de la Comisión de Amnistía, partes procesales y Juzgado de Ejecución de Sentencias del Poder Judicial Federal):</p>' + '<ol class="ox-lista ox-ol">' + CALIFICACION.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>";
    }
    h += bloque(4, "Competencia jurisdiccional y Calificación", c4);

    // 5 impugnación y efectos
    var c5 = critHTML(["c2029343", "c2026770", "c2026769"]);
    if (!corte) {
      c5 += critHTML(["c330276"]);
      if (E.situacion === "privada") c5 += '<p class="ox-destacado"><strong>Persona privada de la libertad:</strong> la acción inmediata es que debe recobrar su inmediata libertad, y el órgano jurisdiccional debe ordenar que se apliquen todos los efectos de la Amnistía, entre ellos la eliminación de los antecedentes penales.</p>';
      if (E.situacion === "profuga") c5 += '<p class="ox-destacado"><strong>Persona sujeta a proceso o indiciada, pero prófuga:</strong> si la persona está sujeta a proceso, se ordena a la Fiscalía General de la República el desistimiento de la acción penal, y deben aplicarse todos los efectos de la Amnistía, entre ellos la eliminación de los antecedentes penales.</p>';
      if (E.situacion === "anticipada") c5 += '<p class="ox-destacado ox-destacado-alerta"><strong>Cambio de situación jurídica por libertad anticipada:</strong> la Calificación de la Amnistía podría declararse sin materia en lo relativo a la excarcelación. Sin embargo, ello no es óbice para que el órgano jurisdiccional califique la Amnistía con todos sus efectos y no omita pronunciarse sobre la cancelación de los antecedentes penales. Esta cuestión cobra total relevancia, especialmente en delitos contra la salud, ante el precedente obligatorio del <strong>Amparo en Revisión 637/2023 (Registro digital 34038, SCJN)</strong>, que considera constitucional mantener los registros de antecedentes penales por delitos graves aun después de compurgada la pena. Si no se solicita y ordena la aplicación integral de la Amnistía con todos sus efectos, esos antecedentes seguirían vigentes.</p>' + critHTML(["ar637"]);
    } else c5 = "<p>Si la Comisión de Amnistía determina la notoria improcedencia o no resuelve, la persona puede controvertir esa negativa.</p>" + c5;
    h += bloque(5, "Vías de impugnación y efectos plenos", c5);

    // 6 reinserción
    var c6 = corte ? "<p>La reinserción social del artículo 8 de la Ley de Amnistía se coordina respecto de las personas beneficiarias; en un caso notoriamente improcedente no se activa por esta vía.</p>" : "<p>Conforme al artículo 8 de la Ley de Amnistía, la Secretaría de Gobernación coordina las acciones para facilitar la reinserción social de las personas beneficiarias. El proceso comprende siete etapas:</p><ol class=\"ox-lista ox-ol\">" + REINSERCION.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol><p class=\"ox-ref\">Marco normativo: artículo 8 de la Ley de Amnistía, artículo 18 constitucional y artículos 4 y 207 de la Ley Nacional de Ejecución Penal.</p>";
    h += bloque(6, "Reinserción social", c6);

    h += '<div class="ox-ficha-acc"><button type="button" class="ox-btn ox-btn-pri" data-ox="copiar">Copiar resumen</button><button type="button" class="ox-btn ox-btn-sec" data-ox="imprimir">Imprimir ficha</button><span class="ox-copiado" id="ox-copiado" role="status" aria-live="polite"></span></div>';
    h += "</div>";
    return h;
  }

  function fichaTexto() {
    var tmp = document.createElement("div");
    tmp.innerHTML = fichaHTML();
    var f = tmp.querySelector("#ox-ficha");
    var acc = f.querySelector(".ox-ficha-acc"); if (acc) acc.remove();
    var lineas = ["FICHA INTEGRAL DEL RECORRIDO · 3.3 Explorador interactivo de operatividad", "JUSTICIACONLEYDEAMNISTÍA · carácter pedagógico y orientador; no sustituye un dictamen oficial ni una resolución de la Comisión de Amnistía o del Poder Judicial Federal.", ""];
    Array.prototype.forEach.call(f.children, function (el) {
      if (el.classList.contains("ox-ficha-cab")) { lineas.push(el.querySelector("h4").textContent.trim(), ""); return; }
      Array.prototype.forEach.call(el.querySelectorAll("h5, p, li"), function (n) {
        var t = n.textContent.replace(/\s+/g, " ").trim();
        if (!t) return;
        if (n.tagName === "H5") lineas.push("", t.replace(/^(\d)\s*/, "$1. "));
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
    document.body.classList.add("ox-imprimiendo");
    var limpiar = function () { document.body.classList.remove("ox-imprimiendo"); window.removeEventListener("afterprint", limpiar); };
    window.addEventListener("afterprint", limpiar);
    window.print();
    setTimeout(limpiar, 1500);
  }

  function renderFlujo(foco) {
    var html = progresoHTML();
    if (E.corte) {
      var info = corteInfo();
      html += '<div class="ox-corte" role="alert"><p class="ox-corte-k">Corte del recorrido · Paso ' + E.corte.paso + '</p><p class="ox-corte-t">Notoriamente improcedente</p><p>' + esc(info.texto) + "</p></div>";
      html += fichaHTML();
      html += navHTML({ continuar: false });
    } else if (E.terminado) {
      html += fichaHTML();
      html += navHTML({ continuar: false });
    } else {
      html += '<div class="ox-paso">' + [paso1, paso2, paso3, paso4, paso5][E.paso - 1]() + "</div>";
      html += navHTML({ atrasOff: E.paso === 1, continuar: true, contOff: !puedeContinuar(), contTxt: E.paso === 5 ? "Ver ficha integral →" : "Continuar →" });
    }
    panelFlujo.innerHTML = html;
    if (foco) { var t = panelFlujo.querySelector(".ox-paso-t, .ox-corte-t, .ox-ficha-cab h4"); if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); } }
  }

  panelFlujo.addEventListener("change", function (ev) {
    var el = ev.target;
    if (el.name === "ox-comp") E.competencia = el.value;
    else if (el.name === "ox-temp") E.temporalidad = el.value;
    else if (el.name === "ox-reinc") E.reinc = el.value;
    else if (el.name === "ox-excl") { E.excl = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-excl"]:checked'), function (x) { return x.value; }); }
    else if (el.name === "ox-sup") { E.supuesto = el.value; renderFlujo(false); var s = panelFlujo.querySelector('input[name="ox-sup"][value="' + el.value + '"]'); if (s) s.focus({ preventScroll: true }); return; }
    else if (el.name === "ox-ind") { E.ind = Array.prototype.map.call(panelFlujo.querySelectorAll('input[name="ox-ind"]:checked'), function (x) { return x.value; }); el.closest(".ox-check").classList.toggle("ox-check-on", el.checked); return; }
    else if (el.name === "ox-sit") E.situacion = el.value;
    else if (el.id === "ox-narc") { E.narc = el.value; E.forma = "polvo"; renderFlujo(false); var n = document.getElementById("ox-narc"); if (n) n.focus({ preventScroll: true }); return; }
    else if (el.id === "ox-forma") { E.forma = el.value; }
    else if (el.id === "ox-unidad") { E.unidad = el.value; }
    else if (el.id === "ox-mpf") { E.mpf = el.checked; }
    else if (el.id === "ox-cant") { E.cantidad = el.value; }
    if (el.closest(".ox-dosis")) { var r = document.getElementById("ox-dosis-res"); if (r) r.innerHTML = resultadoDosisHTML(); }
    panelFlujo.querySelectorAll(".ox-op").forEach(function (l) { var i = l.querySelector("input"); l.classList.toggle("ox-op-on", i && i.checked); });
    var c = panelFlujo.querySelector('[data-ox="continuar"]'); if (c) c.disabled = !puedeContinuar();
  });
  panelFlujo.addEventListener("input", function (ev) {
    if (ev.target.id === "ox-cant") { E.cantidad = ev.target.value; var r = document.getElementById("ox-dosis-res"); if (r) r.innerHTML = resultadoDosisHTML(); }
  });
  panelFlujo.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ox]"); if (!b) return;
    var a = b.getAttribute("data-ox");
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
      f2: { q: "Identificar la conducta (producir, transportar, traficar, comerciar, suministrar, poseer, entre otras) y el inciso: a) pobreza o extrema vulnerabilidad, indicación de una persona cercana, temor fundado u obligación por la delincuencia organizada; b) pueblo o comunidad indígena o afromexicana; c) personas consumidoras, con cantidades superiores a la dosis del artículo 479 hasta en dos tantos. Valorar la pobreza con los indicadores del artículo 36 de la LGDS y el mínimo vital.", a: ["Constancias de programas sociales y certificados de pobreza.", "Peritajes socioeconómicos de trabajo social de los centros de reinserción social o de la Defensoría Pública.", "Dictamen de cantidad y tipo de narcótico."], f: ["Artículo 1, fracción III, de la Ley de Amnistía.", "Artículo 36 de la LGDS.", "Mínimo vital: Registros digitales 172545 y 159820.", "P./J. 85/2009 y P./J. 86/2009 (Registros digitales 166608 y 166607)."], s: "Si se acredita alguno de los incisos, se elabora un proyecto de procedencia; si no, de improcedencia." },
      f3: { q: "Integrar las constancias procesales, los antecedentes y los estudios socioeconómicos que acrediten la pobreza, la vulnerabilidad o la calidad de persona consumidora.", a: EXPEDIENTE, f: ["Fase 4 del manual: integración del expediente."], s: "Si el expediente no está completo, se amplía el plazo, hasta por dos meses." },
      f4: { q: "Identificar el órgano jurisdiccional federal competente y seguir el macroproceso para las Calificaciones de Amnistía (prevención de 72 h en el auto inicial).", a: ["Secretaría Técnica y Comisión de Amnistía.", "Juzgado de Ejecución de Sentencias u órgano competente."], f: ["Acuerdo General 21/2020 del CJF, artículos 37 y 38.", "Artículos 3 y 7 de la Ley de Amnistía."], s: "La Calificación confirma o no la determinación de la Comisión de Amnistía." },
      f5: { q: "Revisar las vías de impugnación y los efectos plenos, en especial la eliminación de los antecedentes penales, que cobra relevancia en delitos contra la salud.", a: ["Persona solicitante.", "Juez de ejecución penal o Juzgado de Distrito de Amparo en Materia Penal."], f: IMPUG.concat(["c330276", "ar637"]), s: "Si hubo libertad anticipada, la Calificación no debe omitir pronunciarse sobre la cancelación de antecedentes, ante el precedente del Amparo en Revisión 637/2023 (Registro digital 34038)." },
      f6: { q: "Ubicar a la persona beneficiaria en las siete etapas del proceso de reinserción social.", a: ["Secretaría de Gobernación (UASJ).", "STPS, SEP, IMSS, SS, INEA, entre otras."], f: ["Artículo 8 de la Ley de Amnistía.", "Artículos 4 y 207 de la LNEP."], s: "Vinculación con trabajo, capacitación, educación, salud y deporte." }
    },
    IV: {
      f1: { q: "Verificar la competencia federal, la temporalidad y la no reincidencia, y revisar las causales de exclusión del artículo 2 de la Ley de Amnistía: la expresión «cualquier delito» no es absoluta, pues si el delito está excluido (por ejemplo, delincuencia organizada, homicidio, secuestro o uso de armas de fuego), la solicitud resulta improcedente aunque la persona sea indígena y no haya contado con intérprete o defensor.", a: ["Constancias certificadas de la causa penal, para identificar el delito.", "OADPRS, para antecedentes penales."], f: ["Artículos 1, fracción IV, y 2 de la Ley de Amnistía.", "Registro digital 2025793 (criterio orientador y comparativo desde la Ley de Amnistía del Estado de México).", "Registro digital 313614 (temporalidad)."], s: "Si se actualiza una exclusión del artículo 2, notoria improcedencia; si no, se analiza el fondo." },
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
      f2: { q: "Valorar si la persona aporta elementos comprobables útiles para conocer la verdad de los hechos en casos relevantes para el Estado Mexicano; la Amnistía Directa puede otorgarse por cualquier delito.", a: ["Elementos aportados por la persona interesada o peticionaria.", "Información de autoridades competentes, en vía de colaboración."], f: ["Artículo 9 de la Ley de Amnistía.", "Criterios para el análisis de fondo de los Lineamientos de Amnistía Directa."], s: "La Secretaría Técnica elabora el proyecto de resolución y lo turna a la Comisión de Amnistía." },
      f3: { q: "Integrar un expediente por cada solicitud; pueden crearse grupos de trabajo.", a: EXPEDIENTE_AD, f: ["Lineamientos y Criterios para la Recepción y Atención de las Solicitudes de Amnistía Directa."], s: "Con el expediente integrado se realiza el análisis de fondo." },
      f4: { q: "La Comisión de Amnistía delibera y vota. Si aprueba el proyecto favorable, lo remite a la Consejería Jurídica, que lo valida y lo remite al Ejecutivo Federal para su suscripción; no sigue la ruta de Calificación judicial de las solicitudes ordinarias.", a: ["Comisión de Amnistía.", "Consejería Jurídica.", "Persona titular del Poder Ejecutivo Federal.", "Poder Judicial Federal, para el cumplimiento y la ejecución."], f: ["Artículo 9 de la Ley de Amnistía.", "Macroproceso de las solicitudes de Amnistía Directa (3.2)."], s: "La autoridad judicial ejecuta lo resuelto (liberación, cierre del proceso, entre otros efectos)." },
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
    return '<p class="ox-intro">La matriz cruza los supuestos del artículo 1, fracciones I a VI, y la Amnistía Directa del artículo 9 con las seis fases de la operatividad. Selecciona cualquier celda para desplegar el detalle del cruce.</p>' +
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
      bl("Fundamento legal y criterios aplicables (SCJN / Corte IDH / CJF)", lista(c.f.map(function (x) { var cc = CRIT[x]; return cc ? esc(cc.clave + " · " + cc.tipo + ": " + (cc.cita === false ? cc.rubro : "«" + cc.rubro + "»")) : esc(x); }))) +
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
