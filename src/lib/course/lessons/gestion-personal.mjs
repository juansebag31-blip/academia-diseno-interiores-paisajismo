// Módulo 14 — Gestión Personal
// Método personal para estudiar, practicar y ordenar proyectos.

export const moduleSlug = "gestion-personal";

export const lessons = {
  "organizacion-del-aprendizaje": {
    theory: [
      "Aprender diseño de interiores, como cualquier disciplina, requiere método. No basta con ver videos o leer: hay que practicar, registrar, reflexionar y volver a practicar. Este módulo te da herramientas para organizar tu aprendizaje y avanzar de forma sostenida, sin frustrarte ni abandonar.",
      "Un método de estudio efectivo combina: tiempo dedicado (aunque sean 30 minutos por día), un cuaderno de notas y croquis, una carpeta de inspiración (física o digital con Pinterest), práctica aplicada (probar lo aprendido en tu casa), y reflexión (anotar qué aprendiste y qué dudas te quedan). Estos cinco elementos, sostenidos en el tiempo, transforman la información en habilidad.",
      "La constancia vence a la intensidad: 30 minutos diarios durante un año te convierten en diseñadora; 10 horas un día y nada durante un mes, no. Diseñá un ritmo realista que puedas sostener. Dayana, definí tu 'cita de estudio': un momento del día (mañana, mediodía, noche) dedicado a tu aprendizaje. Que sea sagrado. La constancia es tu mayor aliada.",
    ].join("\n\n"),
    referenceBrief: "Buscá métodos de estudio efectivos (Feynman, Cornell, repaso espaciado). Adaptalos a tu aprendizaje de diseño. Estas técnicas te ayudan a retener y aplicar.",
    practicalCase: "Dayana, definí tu 'cita de estudio' semanal: tres momentos de 30 minutos cada uno, en horarios fijos. Anotalos en tu calendario como cualquier compromiso importante. Sostenelos durante un mes y evaluá tu avance.",
    activity: "Armá tu 'kit de estudio': un cuaderno, un lápiz, una carpeta digital (Pinterest) y este curso. Estos elementos te acompañan durante todo el proceso de aprendizaje.",
    reflectionPrompt: "¿Qué momento del día sos más productiva y concentrada, Dayana? Ese es tu momento ideal para tu cita de estudio.",
  },

  "brief-personal": {
    theory: [
      "Un brief es el documento que arranca todo proyecto: define qué querés lograr, para quién, con qué estilo, con qué presupuesto y con qué límites. Un brief personal aplica esto a tu propia casa o a un espacio que querés transformar. Sin brief, los proyectos se desvían, se eternizan o se frustran.",
      "Un buen brief personal responde: ¿Qué problema quiero resolver? (la cocina es chica, el living es oscuro, el dormitorio es caótico). ¿Cuál es mi objetivo? (que la cocina funcione mejor, que el living sea más cálido, que el dormitorio invite al descanso). ¿Quién lo usa? (yo sola, yo y mi pareja, con niños, con mascotas). ¿Qué estilo busco? (nórdico, ecléctico, minimalista). ¿Cuál es mi presupuesto? ¿Qué restricciones tengo? (alquiler, tiempo, permisos).",
      "Con esas respuestas claras, las decisiones se vuelven mucho más fáciles: cada compra, cada cambio, cada color se evalúa contra el brief. Si no aporta al objetivo del brief, no se hace. El brief también te protege de las tentaciones impulsivas y de los errores caros. Dayana, antes de tocar un ambiente, escribí su brief: una página que defina qué querés lograr y por qué. Ese documento es tu brújula.",
    ].join("\n\n"),
    referenceBrief: "Buscá ejemplos de briefs de diseño de interiores (los hay en blogs profesionales). Observá qué información incluyen y cómo ordenan el proyecto. Esa estructura podés replicarla.",
    practicalCase: "Dayana, elegí un ambiente de tu casa que quieras transformar y escribí su brief: problema, objetivo, usuarios, estilo, presupuesto y restricciones. Una página alcanza. Ese brief será la guía de todo el proyecto.",
    activity: "Hacé briefs breves para los tres ambientes de tu casa que más te interese transformar. Aunque no los ejecutes ahora, tenerlos escritos te clarifica las prioridades y te prepara para cuando decidas avanzar.",
    reflectionPrompt: "¿Qué ambiente de tu casa más te urge transformar, Dayana? Escribí su brief: empezar por el problema y el objetivo te da claridad.",
  },

  "presupuesto-basico": {
    theory: [
      "Manejar el presupuesto es una habilidad clave del diseñador. Un proyecto bien hecho respeta el dinero disponible y lo distribuye con inteligencia: invirtiendo donde más impacto genera y ahorrando donde no hace falta gastar. Sin presupuesto claro, los proyectos se descontrolan y se frustran.",
      "Para armar un presupuesto: primero definí cuánto podés gastar en total (una cifra realista, no ideal). Después dividí ese monto en categorías: mobiliario grande (sillón, cama, mesa), mobiliario pequeño y decoración, iluminación, materiales (pintura, telas), mano de obra (si necesitás), e imprevistos (siempre reservá un 10-15% para sorpresas). Asigná más a las piezas de mayor impacto y durabilidad.",
      "Una técnica útil es la 'matriz de prioridades': listá todo lo que querés hacer y comprás. Calificá cada ítem en impacto (cuánto cambia el ambiente) y costo. Priorizá los de alto impacto y bajo costo; reservá los de bajo impacto y alto costo para el final. Esta matriz te ayuda a decidir qué hacer primero y qué postergar. Dayana, antes de cualquier compra, armá tu presupuesto y tu matriz de prioridades: vas a gastar mejor.",
    ].join("\n\n"),
    referenceBrief: "Buscá plantillas de presupuesto de interiorismo (las hay en Excel o Google Sheets). Adaptalas a tu proyecto. Tener el presupuesto en una hoja te da control total.",
    practicalCase: "Dayana, armá el presupuesto de un proyecto de transformación de un ambiente. Definí el monto total, dividí en categorías y reservá un 15% para imprevistos. Después rankeá las compras por impacto y costo. Esa matriz guía tus decisiones.",
    activity: "Hacé una 'matriz de prioridades' para tu próxima reforma: listá todos los cambios deseados y calificalos en impacto (1-5) y costo (1-5). Ordená de mayor impacto/costo más bajo a menor impacto/costo más alto. Ese orden es tu plan de ejecución.",
    reflectionPrompt: "¿Cuánto estás dispuesta a invertir en transformar un ambiente de tu casa, Dayana? Definir esa cifra te da claridad para planificar.",
  },

  "seguimiento-de-proyectos": {
    theory: [
      "Seguir un proyecto es registrarlo y administrarlo en el tiempo: qué decisiones tomaste, qué compraste, qué problemas surgiste, qué falta hacer. Un proyecto sin seguimiento se vuelve caótico: perdés medidas, olvidás decisiones, duplicás compras, abandonas a mitad de camino. El seguimiento es lo que separa un proyecto exitoso de un proyecto frustrado.",
      "Las herramientas básicas de seguimiento son: una bitácora (cuaderno o nota digital donde anotás decisiones, dudas y avances), una carpeta de proyecto (con planos, referencias, muestras y facturas), y un listado de tareas (qué falta hacer, en qué orden, con qué fechas estimadas). Estas tres herramientas, sostenidas en el tiempo, mantienen el proyecto vivo y ordenado.",
      "Un truco profesional es documentar con fotos: sacá fotos del 'antes', durante el proceso y del 'después'. Esa documentación te permite ver el avance (motiva), detectar problemas (¿por qué quedó así?), y tener un registro de tu trabajo (para vos misma o para futuros proyectos). Dayana, cada vez que arranques un proyecto, abrí su bitácora, su carpeta y su lista de tareas. La organización es la diferencia entre soñar y concretar.",
    ].join("\n\n"),
    referenceBrief: "Buscá plantillas de seguimiento de proyectos (Trello, Notion, o una simple hoja de cálculo). Adaptalas a tu proyecto de interiorismo. Estas herramientas digitales hacen el seguimiento más sencillo.",
    practicalCase: "Dayana, elegí un proyecto de transformación que estés por empezar o en marcha. Armá sus tres herramientas: bitácora (cuaderno), carpeta de proyecto (física o digital) y lista de tareas. Empezá a registrar todo desde ahora. La organización te da control.",
    activity: "Sacá fotos del 'antes' de tu próximo proyecto. Aunque parezca innecesario, vas a valorar tener esas fotos cuando veas el 'después'. Documentar es parte de la práctica profesional.",
    reflectionPrompt: "¿Cómo organizás hoy tus proyectos de casa, Dayana? ¿Tenés un método o vivís improvisando? Un sistema simple de seguimiento transforma tu forma de concretar.",
  },
};
