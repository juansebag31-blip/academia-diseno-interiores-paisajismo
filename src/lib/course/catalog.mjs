import { lessons as fundamentoslDelDisenoLessons } from "./lessons/fundamentos-del-diseno.mjs";
import { lessons as espacioYDistribucionLessons } from "./lessons/espacio-y-distribucion.mjs";
import { lessons as morfologiaYComposicionLessons } from "./lessons/morfologia-y-composicion.mjs";
import { lessons as estilosDecorativosLessons } from "./lessons/estilos-decorativos.mjs";
import { lessons as colorYTexturasLessons } from "./lessons/color-y-texturas.mjs";
import { lessons as mobiliarioLessons } from "./lessons/mobiliario.mjs";
import { lessons as iluminacionLessons } from "./lessons/iluminacion.mjs";
import { lessons as dibujoYRepresentacionLessons } from "./lessons/dibujo-y-representacion.mjs";
import { lessons as softwareLessons } from "./lessons/software.mjs";
import { lessons as paisajismoLessons } from "./lessons/paisajismo.mjs";
import { lessons as plantasYJardinesLessons } from "./lessons/plantas-y-jardines.mjs";
import { lessons as materialesLessons } from "./lessons/materiales.mjs";
import { lessons as sustentabilidadLessons } from "./lessons/sustentabilidad.mjs";
import { lessons as gestionPersonalLessons } from "./lessons/gestion-personal.mjs";
import { lessons as proyectoFinalLessons } from "./lessons/proyecto-final.mjs";

// Contenido específico por lección (teoría, caso práctico, actividad, reflexión).
// Reemplaza a las funciones genéricas que generaban texto repetido entre módulos.
const lessonContentByModule = {
  "fundamentos-del-diseno": fundamentoslDelDisenoLessons,
  "espacio-y-distribucion": espacioYDistribucionLessons,
  "morfologia-y-composicion": morfologiaYComposicionLessons,
  "estilos-decorativos": estilosDecorativosLessons,
  "color-y-texturas": colorYTexturasLessons,
  mobiliario: mobiliarioLessons,
  iluminacion: iluminacionLessons,
  "dibujo-y-representacion": dibujoYRepresentacionLessons,
  software: softwareLessons,
  paisajismo: paisajismoLessons,
  "plantas-y-jardines": plantasYJardinesLessons,
  materiales: materialesLessons,
  sustentabilidad: sustentabilidadLessons,
  "gestion-personal": gestionPersonalLessons,
  "proyecto-final": proyectoFinalLessons,
};

const moduleDefinitions = [
  ["fundamentos-del-diseno", "Fundamentos del Diseño", "Principios esenciales para mirar un espacio con criterio profesional.", 5, ["Introduccion al diseno", "Elementos visuales", "Principios de composicion", "Funcion y estetica", "Lectura de espacios"]],
  ["espacio-y-distribucion", "Espacio y Distribución", "Organizacion, circulacion y jerarquia para interiores habitables.", 5, ["Medicion del espacio", "Zonificacion", "Circulaciones", "Escala humana", "Distribucion funcional"]],
  ["morfologia-y-composicion", "Morfología y Composición", "Formas, volumenes, ritmo y equilibrio aplicados al ambiente.", 5, ["Formas basicas", "Volumen y vacio", "Ritmo visual", "Simetria y asimetria", "Puntos focales"]],
  ["estilos-decorativos", "Estilos Decorativos", "Lectura de lenguajes decorativos para construir identidad.", 5, ["Clasico y contemporaneo", "Minimalismo", "Nordico", "Industrial", "Eclectico personal"]],
  ["color-y-texturas", "Color y Texturas", "Paletas, contrastes y tactilidad como herramientas de proyecto.", 5, ["Teoria del color", "Paletas armonicas", "Contraste", "Texturas tactiles", "Moodboards"]],
  ["mobiliario", "Mobiliario", "Seleccion y organizacion de muebles segun uso, escala y estilo.", 5, ["Tipos de mobiliario", "Ergonomia", "Proporcion", "Piezas protagonistas", "Compra inteligente"]],
  ["iluminacion", "Iluminación", "Capas de luz para mejorar ambiente, tarea y acento.", 5, ["Luz natural", "Luz ambiental", "Luz de tarea", "Luz de acento", "Temperatura de color"]],
  ["dibujo-y-representacion", "Dibujo y Representación", "Herramientas de expresion para explicar ideas espaciales.", 5, ["Croquis", "Plantas simples", "Elevaciones", "Perspectiva basica", "Laminas de presentacion"]],
  ["software", "Software", "Flujo digital sencillo para organizar referencias y comunicar proyectos.", 4, ["Herramientas digitales", "Planos basicos", "Modelado inicial", "Presentacion digital"]],
  ["paisajismo", "Paisajismo", "Bases para proyectar exteriores, patios y jardines con intencion.", 5, ["Introduccion al paisajismo", "Analisis del sitio", "Zonas exteriores", "Recorridos", "Paisaje sensorial"]],
  ["plantas-y-jardines", "Plantas y Jardines", "Seleccion vegetal, mantenimiento y composicion de jardines.", 5, ["Tipos de plantas", "Sol y sombra", "Composicion vegetal", "Macetas y canteros", "Mantenimiento"]],
  ["materiales", "Materiales", "Materialidad interior y exterior: usos, durabilidad y sensaciones.", 4, ["Maderas", "Piedras y ceramicos", "Textiles", "Materiales exteriores"]],
  ["sustentabilidad", "Sustentabilidad", "Decisiones responsables para espacios eficientes y durables.", 4, ["Reutilizacion", "Eficiencia energetica", "Materiales sostenibles", "Consumo consciente"]],
  ["gestion-personal", "Gestión Personal", "Metodo personal para estudiar, practicar y ordenar proyectos.", 4, ["Organizacion del aprendizaje", "Brief personal", "Presupuesto basico", "Seguimiento de proyectos"]],
  ["proyecto-final", "Proyecto Final", "Integracion de todo el recorrido en un proyecto propio.", 4, ["Eleccion del espacio", "Diagnostico", "Concepto rector", "Presentacion final"]],
];

const moduleVisualNotes = {
  "fundamentos-del-diseno": "ambiente interior real para analizar funcion, punto focal, escala y primera lectura del espacio.",
  "espacio-y-distribucion": "espacio arquitectonico para estudiar recorridos, zonas, proporcion y organizacion funcional.",
  "morfologia-y-composicion": "referencia con geometria, volumen, ritmo y equilibrio visual.",
  "estilos-decorativos": "ambiente decorado para observar lenguaje estetico, identidad y coherencia de estilo.",
  "color-y-texturas": "referencia para estudiar paleta, contraste, textiles y sensacion tactil.",
  mobiliario: "interior con piezas de mobiliario para analizar escala, ergonomia y ubicacion.",
  iluminacion: "ambiente iluminado para leer capas de luz, temperatura y acentos.",
  "dibujo-y-representacion": "material de dibujo o representacion para conectar observacion, croquis y perspectiva.",
  software: "estacion digital de trabajo para asociar herramientas, modelado y presentacion.",
  paisajismo: "exterior ajardinado para estudiar recorrido, permanencia y relacion con el entorno.",
  "plantas-y-jardines": "jardin con vegetacion para analizar especies, densidad, sombra y mantenimiento.",
  materiales: "detalle material para estudiar madera, piedra, textura, desgaste y combinacion.",
  sustentabilidad: "espacio con luz natural y vegetacion para pensar eficiencia, recursos y bienestar.",
  "gestion-personal": "mesa de trabajo para organizar brief, presupuesto, notas y seguimiento.",
  "proyecto-final": "referencia de presentacion para integrar concepto, imagenes, materiales y relato final.",
};

function getModuleVisual(slug, title) {
  return {
    src: `/images/modules/${slug}.jpg`,
    alt: `${title}: foto de referencia profesional del modulo`,
    caption: `${title}: ${moduleVisualNotes[slug]}`,
  };
}

const moduleStudyContent = {
  "fundamentos-del-diseno": {
    summary: "Este modulo construye la mirada profesional inicial. Antes de elegir muebles o colores, un disenador aprende a leer el espacio como un sistema: uso, proporcion, luz, circulacion, punto focal, equilibrio y atmosfera. La meta es pasar de 'me gusta' a 'entiendo por que funciona'.",
    learningGoals: [
      "Reconocer los elementos basicos: espacio, linea, forma, luz, color, textura, patron y escala.",
      "Diferenciar una decision estetica de una decision funcional.",
      "Analizar un ambiente real con vocabulario tecnico y observaciones concretas.",
    ],
    keyConcepts: [
      "Funcion: actividad principal, usuarios, frecuencia de uso y problemas cotidianos.",
      "Composicion: equilibrio, ritmo, contraste, jerarquia visual y unidad.",
      "Atmosfera: sensacion general que producen luz, materiales, color, sonido y orden visual.",
      "Criterio: justificar cada eleccion segun necesidad, contexto y experiencia del usuario.",
    ],
    workflow: [
      "Observa el espacio sin intervenir y anota que ocurre ahi durante el dia.",
      "Identifica el punto focal, las zonas de paso y los elementos que pesan visualmente.",
      "Describe tres decisiones que funcionan y una que genera conflicto.",
      "Propone una mejora pequena y medible: mover, agrupar, despejar, iluminar o enfatizar.",
    ],
    practice: "Elige una sala o comedor real. Haz una ficha con funcion, punto focal, equilibrio, luz, color dominante y una mejora posible. No busques una imagen perfecta: busca una imagen que puedas explicar.",
    mistakes: [
      "Decorar por objetos sueltos sin entender el conjunto.",
      "Copiar una imagen sin adaptar escala, luz, presupuesto o uso real.",
      "Confundir minimalismo con falta de intencion o maximalismo con desorden.",
    ],
    deliverable: "Ficha de lectura visual de un ambiente con diagnostico y una mejora priorizada.",
  },
  "espacio-y-distribucion": {
    summary: "La distribucion es la arquitectura practica del interior. Un ambiente puede ser bello, pero si no permite circular, sentarse, guardar, limpiar o convivir, no funciona. Este modulo trabaja medidas, zonas, recorridos, relaciones entre muebles y uso diario.",
    learningGoals: [
      "Entender circulaciones, zonas de actividad y relaciones entre funciones.",
      "Usar la escala humana como referencia para decidir distancias y ubicaciones.",
      "Detectar bloqueos, rincones muertos y oportunidades de reorganizacion.",
    ],
    keyConcepts: [
      "Zonificacion: dividir el espacio por actividades sin fragmentarlo visualmente.",
      "Circulacion: recorridos claros, entradas libres y pasos sin obstaculos.",
      "Jerarquia: decidir que funcion manda y que funciones acompanan.",
      "Flexibilidad: permitir cambios sin rehacer todo el ambiente.",
    ],
    workflow: [
      "Dibuja un plano simple con puertas, ventanas y muebles principales.",
      "Marca recorridos reales desde entrada, asiento, mesa, guardado y salida.",
      "Agrupa funciones compatibles y separa funciones que se molestan entre si.",
      "Prueba dos distribuciones y compara comodidad, luz, orden y circulacion.",
    ],
    practice: "Redibuja una habitacion propia en planta simple. Senala con flechas los recorridos y detecta un punto donde el paso se corta o se vuelve incomodo.",
    mistakes: [
      "Pegar todos los muebles a la pared sin pensar conversacion o foco.",
      "Comprar mobiliario antes de medir y probar circulaciones.",
      "Resolver solo la foto frontal y olvidar puertas, ventanas y uso cotidiano.",
    ],
    deliverable: "Plano simple con zonas, recorridos y una propuesta alternativa de distribucion.",
  },
  "morfologia-y-composicion": {
    summary: "La morfologia estudia formas, volumenes, vacios y relaciones visuales. La composicion organiza esos elementos para que el ojo entienda el espacio. Este modulo entrena equilibrio, ritmo, simetria, asimetria, repeticion, contraste y punto focal.",
    learningGoals: [
      "Leer formas dominantes y secundarias dentro de un ambiente.",
      "Usar vacios como parte activa del diseno, no como espacio sobrante.",
      "Construir equilibrio visual sin depender siempre de simetria perfecta.",
    ],
    keyConcepts: [
      "Peso visual: tamano, color, textura, contraste y posicion de cada elemento.",
      "Ritmo: repeticion o variacion que guia la mirada por el espacio.",
      "Punto focal: elemento dominante que organiza la lectura del ambiente.",
      "Unidad y variedad: coherencia suficiente sin monotonia.",
    ],
    workflow: [
      "Reduce una imagen a formas simples: rectangulos, circulos, lineas y masas.",
      "Marca el punto focal y verifica si compite con otros elementos fuertes.",
      "Busca repeticiones de forma, color, material o altura.",
      "Ajusta mentalmente una pieza para mejorar equilibrio o ritmo.",
    ],
    practice: "Toma una imagen de interior y dibuja encima las masas principales. Evalua si el espacio se siente estable, dinamico, cargado o vacio.",
    mistakes: [
      "Agregar objetos para llenar en vez de componer.",
      "Crear muchos puntos focales que compiten entre si.",
      "Ignorar el espacio negativo entre muebles y muros.",
    ],
    deliverable: "Analisis compositivo con punto focal, pesos visuales y propuesta de ajuste.",
  },
  "estilos-decorativos": {
    summary: "Los estilos decorativos son lenguajes, no recetas cerradas. Sirven para reconocer epocas, materiales, formas, colores y actitudes visuales. Este modulo ensena a identificar estilos y combinarlos con coherencia sin convertir el espacio en una imitacion superficial.",
    learningGoals: [
      "Reconocer rasgos de estilos clasico, contemporaneo, nordico, industrial, minimalista y eclectico.",
      "Distinguir inspiracion de copia literal.",
      "Crear una direccion estetica personal con reglas claras.",
    ],
    keyConcepts: [
      "Lenguaje: conjunto de formas, materiales, colores y detalles que comunican identidad.",
      "Coherencia: relacion entre piezas aunque no pertenezcan al mismo estilo.",
      "Contraste controlado: mezcla intencional de epocas o materialidades.",
      "Contexto: adaptar el estilo a arquitectura, luz, clima, presupuesto y vida real.",
    ],
    workflow: [
      "Elige tres imagenes del estilo que te atrae y busca rasgos repetidos.",
      "Define una paleta, dos materiales dominantes y una forma predominante.",
      "Selecciona una pieza protagonista y piezas de apoyo mas silenciosas.",
      "Elimina elementos que no aportan al lenguaje elegido.",
    ],
    practice: "Construye una ficha de estilo con nombre, palabras clave, colores, materiales, formas, iluminacion y errores a evitar.",
    mistakes: [
      "Comprar objetos decorativos sin definir lenguaje general.",
      "Mezclar estilos por acumulacion y no por criterio.",
      "Forzar una tendencia que no acompana el uso real del espacio.",
    ],
    deliverable: "Ficha de estilo personal aplicable a un ambiente concreto.",
  },
  "color-y-texturas": {
    summary: "Color y textura modifican percepcion, escala, temperatura visual y emocion. Este modulo trabaja armonias, contrastes, neutros, acentos, materialidad tactil y relacion con la luz. El objetivo es elegir paletas que sostengan una idea, no colores aislados.",
    learningGoals: [
      "Comprender tono, valor, saturacion, temperatura y contraste.",
      "Crear paletas aplicables a interiores reales.",
      "Combinar texturas para dar profundidad sin sobrecargar.",
    ],
    keyConcepts: [
      "Color base, color secundario y color acento.",
      "Textura visual y textura tactil: lo que se ve y lo que se siente.",
      "Contraste: claro/oscuro, liso/rugoso, mate/brillante, calido/frio.",
      "Luz: el color cambia segun orientacion, hora, lamparas y materiales cercanos.",
    ],
    workflow: [
      "Parte de una imagen de referencia y extrae cinco colores.",
      "Define proporcion de uso: dominante, apoyo y acento.",
      "Agrega al menos tres texturas compatibles: una suave, una natural y una estructural.",
      "Prueba la paleta con luz natural y artificial antes de decidir.",
    ],
    practice: "Crea un moodboard pequeno con una paleta de cinco colores y cuatro texturas. Explica que emocion busca y en que ambiente funcionaria.",
    mistakes: [
      "Elegir pintura sin mirar luz real.",
      "Usar demasiados acentos fuertes sin descanso visual.",
      "Confundir combinacion de texturas con acumulacion de objetos.",
    ],
    deliverable: "Moodboard de color y textura con proporcion de uso y justificacion.",
  },
  mobiliario: {
    summary: "El mobiliario define uso, escala, confort y personalidad. No se trata solo de elegir piezas bonitas, sino de seleccionar medidas correctas, calidad adecuada, ergonomia, funcion de guardado, durabilidad y relacion con el resto del ambiente.",
    learningGoals: [
      "Evaluar muebles por funcion, escala, ergonomia y lenguaje visual.",
      "Organizar piezas para favorecer conversacion, circulacion y foco.",
      "Priorizar compras segun impacto real y presupuesto.",
    ],
    keyConcepts: [
      "Escala: relacion entre mueble, persona y arquitectura.",
      "Ergonomia: comodidad real para sentarse, apoyar, guardar y circular.",
      "Pieza protagonista: mueble que estructura el ambiente.",
      "Sistema: relacion entre sofa, mesa, sillas, guardado, alfombra y luz.",
    ],
    workflow: [
      "Mide el espacio y define actividades principales.",
      "Elige primero las piezas de mayor impacto funcional.",
      "Verifica circulacion y proporciones antes de comprar.",
      "Combina piezas nuevas, existentes y reutilizadas con criterio.",
    ],
    practice: "Haz inventario de los muebles de un ambiente. Clasifica cada pieza como conservar, mover, reparar, reemplazar o eliminar, justificando por funcion y escala.",
    mistakes: [
      "Comprar por impulso sin medir.",
      "Elegir muebles pequenos para todo y perder presencia.",
      "Ignorar calidad, mantenimiento y uso diario.",
    ],
    deliverable: "Plan de mobiliario con prioridades, medidas y criterio de compra.",
  },
  iluminacion: {
    summary: "La iluminacion determina como se vive y se percibe un espacio. Una propuesta profesional combina luz natural, ambiental, de tarea y de acento. Este modulo ensena a pensar capas de luz, temperatura, sombras, deslumbramiento y escenas de uso.",
    learningGoals: [
      "Diferenciar luz ambiental, puntual, decorativa y de acento.",
      "Relacionar temperatura de color con actividad y atmosfera.",
      "Detectar errores de sombra, deslumbramiento y falta de capas.",
    ],
    keyConcepts: [
      "Capas de luz: una sola lampara central casi nunca resuelve todo.",
      "Temperatura: luz calida para descanso, neutra para tareas y lectura segun contexto.",
      "Direccion: luz directa, indirecta, rasante o focalizada.",
      "Escenas: distintas configuraciones para comer, leer, trabajar o relajarse.",
    ],
    workflow: [
      "Observa la luz natural durante manana, tarde y noche.",
      "Ubica actividades y zonas que necesitan luz de tarea.",
      "Agrega acentos para destacar arte, textura, plantas o profundidad.",
      "Evita deslumbramiento y sombras incomodas sobre mesas o mesadas.",
    ],
    practice: "Dibuja un mapa de luz de una habitacion: ventanas, lamparas, zonas oscuras, zonas de tarea y posibles puntos de acento.",
    mistakes: [
      "Depender solo de una luz central.",
      "Elegir lamparas decorativas sin revisar potencia, altura o direccion.",
      "Usar temperaturas mezcladas sin intencion.",
    ],
    deliverable: "Mapa de iluminacion con capas, usos y mejoras.",
  },
  "dibujo-y-representacion": {
    summary: "La representacion permite pensar y comunicar. Croquis, plantas, elevaciones, perspectivas y laminas no son solo dibujos bonitos: son herramientas para medir, decidir, corregir y explicar una idea a otra persona o a uno mismo.",
    learningGoals: [
      "Usar croquis rapido para observar y proponer.",
      "Comprender plantas, elevaciones y perspectivas basicas.",
      "Armar laminas claras con informacion visual jerarquizada.",
    ],
    keyConcepts: [
      "Planta: vista superior para distribucion y medidas.",
      "Elevacion: vista frontal para alturas, proporciones y muros.",
      "Perspectiva: representacion de profundidad y experiencia espacial.",
      "Lamina: relato visual ordenado de concepto, plano, imagenes y materiales.",
    ],
    workflow: [
      "Empieza con bocetos pequenos y rapidos, no con dibujos definitivos.",
      "Separa informacion: medidas, mobiliario, materiales y atmosfera.",
      "Usa escala visual, titulos y notas breves para explicar decisiones.",
      "Revisa si alguien entiende la propuesta sin que tengas que hablar demasiado.",
    ],
    practice: "Dibuja una planta simple de un ambiente propio y una elevacion de la pared principal. Agrega notas de materiales y luz.",
    mistakes: [
      "Dibujar detalles antes de resolver distribucion.",
      "Hacer laminas cargadas sin jerarquia.",
      "Confundir representacion atractiva con decision de diseno resuelta.",
    ],
    deliverable: "Planta simple, elevacion y mini lamina de presentacion.",
  },
  software: {
    summary: "El software ordena y acelera el trabajo, pero no reemplaza el criterio. Este modulo propone un flujo sencillo: referencias, medicion, plano, modelo basico, tablero visual y presentacion. La herramienta debe servir al proyecto, no dirigirlo.",
    learningGoals: [
      "Organizar referencias, planos y notas digitales.",
      "Elegir herramientas adecuadas segun etapa del proyecto.",
      "Comunicar una propuesta con claridad visual.",
    ],
    keyConcepts: [
      "Flujo: investigar, medir, bocetar, modelar, probar y presentar.",
      "Archivo ordenado: nombres claros, carpetas y versiones.",
      "Modelo basico: volumen y escala antes que detalles decorativos.",
      "Presentacion: pocas piezas visuales bien explicadas.",
    ],
    workflow: [
      "Crea carpetas por proyecto: referencias, planos, imagenes, materiales y notas.",
      "Arma un moodboard antes de modelar.",
      "Construye volumenes simples para verificar escala.",
      "Exporta vistas claras y acompanalas con decisiones escritas.",
    ],
    practice: "Organiza una carpeta digital de un proyecto personal con referencias, plano simple, paleta y una nota de concepto.",
    mistakes: [
      "Aprender software sin aplicar a un proyecto concreto.",
      "Perder horas en detalles antes de resolver medidas y concepto.",
      "Guardar archivos sin orden y no poder retomar el trabajo.",
    ],
    deliverable: "Carpeta digital organizada con moodboard, plano base y vista o esquema inicial.",
  },
  paisajismo: {
    summary: "El paisajismo disena la experiencia exterior: recorridos, sombra, permanencia, vistas, suelo, agua, vegetacion y relacion con la arquitectura. Este modulo parte del analisis del sitio para crear espacios exteriores habitables y con identidad.",
    learningGoals: [
      "Analizar clima, orientacion, suelo, vistas y usos exteriores.",
      "Definir zonas de estar, recorrido, transicion y contemplacion.",
      "Relacionar vegetacion, materiales y mantenimiento.",
    ],
    keyConcepts: [
      "Sitio: condiciones reales de sol, viento, humedad, suelo y entorno.",
      "Recorrido: forma en que el cuerpo atraviesa y descubre el jardin.",
      "Permanencia: lugares para sentarse, comer, leer, trabajar o descansar.",
      "Bordes: limites entre interior, exterior, vecino, calle y paisaje.",
    ],
    workflow: [
      "Registra sol, sombra, viento, vistas buenas y vistas a ocultar.",
      "Define actividades exteriores y frecuencia de uso.",
      "Dibuja recorridos y zonas antes de elegir plantas.",
      "Selecciona materiales y vegetacion segun mantenimiento posible.",
    ],
    practice: "Analiza un patio, balcon o jardin. Marca zonas de sol, sombra, paso, estancia, privacidad y una oportunidad de mejora.",
    mistakes: [
      "Elegir plantas antes de estudiar sitio y mantenimiento.",
      "Pensar el exterior solo como decoracion y no como espacio de uso.",
      "Ignorar drenaje, suelo, viento o orientacion.",
    ],
    deliverable: "Diagnostico de sitio exterior con zonas, recorridos y concepto inicial.",
  },
  "plantas-y-jardines": {
    summary: "Las plantas son material vivo. Su seleccion debe considerar luz, agua, suelo, crecimiento, textura, color estacional, mantenimiento y compatibilidad. Este modulo ayuda a componer jardines con capas vegetales y criterios practicos.",
    learningGoals: [
      "Seleccionar plantas segun sol, sombra, espacio y mantenimiento.",
      "Componer estratos vegetales: cubresuelos, herbaceas, arbustos y arboles.",
      "Pensar color, textura y estacionalidad como parte del diseno.",
    ],
    keyConcepts: [
      "Planta correcta en lugar correcto: menos estres, menos mantenimiento.",
      "Estratos: alturas y densidades que dan profundidad.",
      "Masa vegetal: repetir especies para orden y presencia.",
      "Estacionalidad: cambios de flor, hoja, textura y sombra durante el ano.",
    ],
    workflow: [
      "Identifica horas de sol y disponibilidad de riego.",
      "Elige especies por condicion del sitio antes que por gusto aislado.",
      "Agrupa plantas con necesidades similares.",
      "Planifica crecimiento futuro, poda y reposicion.",
    ],
    practice: "Crea una lista corta de plantas para un balcon o cantero. Para cada una anota luz, riego, altura, textura y mantenimiento.",
    mistakes: [
      "Comprar plantas por impulso sin saber luz ni crecimiento.",
      "Mezclar especies con necesidades opuestas.",
      "Plantar sin prever tamano adulto.",
    ],
    deliverable: "Paleta vegetal inicial con condiciones de sitio y mantenimiento.",
  },
  materiales: {
    summary: "Los materiales construyen sensacion, durabilidad, costo y mantenimiento. Madera, piedra, ceramica, metal, vidrio, textiles y fibras naturales tienen comportamiento distinto. Este modulo ensena a elegir materialidad segun uso, tacto, clima y coherencia visual.",
    learningGoals: [
      "Comparar materiales por resistencia, limpieza, costo y sensacion.",
      "Relacionar textura y color con atmosfera del espacio.",
      "Distinguir material protagonista, material base y material de acento.",
    ],
    keyConcepts: [
      "Durabilidad: resistencia al uso, humedad, sol, golpes y desgaste.",
      "Mantenimiento: limpieza, reparacion, reposicion y envejecimiento.",
      "Tacto visual: calido/frio, liso/rugoso, pesado/liviano.",
      "Encuentros: como se unen piso, pared, zocalo, mueble y revestimiento.",
    ],
    workflow: [
      "Define exigencia del espacio: agua, sol, transito, ninos, mascotas o grasa.",
      "Elige una base neutra y una textura protagonista.",
      "Compara muestras bajo la luz real del ambiente.",
      "Evalua mantenimiento antes de decidir.",
    ],
    practice: "Analiza tres materiales de tu casa. Describe uso, textura, color, desgaste, limpieza y si los volverias a elegir.",
    mistakes: [
      "Elegir solo por foto sin tocar o ver muestra.",
      "Usar materiales delicados en zonas de alto desgaste.",
      "Mezclar demasiadas terminaciones sin jerarquia.",
    ],
    deliverable: "Ficha de materiales con uso recomendado, mantenimiento y sensacion.",
  },
  sustentabilidad: {
    summary: "La sustentabilidad en interiores y paisajismo no es solo comprar productos 'eco'. Implica reducir desperdicio, aprovechar luz natural, mejorar ventilacion, reutilizar, elegir materiales durables, bajar consumo energetico y disenar espacios que se mantengan vigentes.",
    learningGoals: [
      "Identificar decisiones de bajo impacto aplicables a proyectos personales.",
      "Priorizar reutilizacion, durabilidad y eficiencia.",
      "Relacionar bienestar, energia, materiales y mantenimiento.",
    ],
    keyConcepts: [
      "Reutilizar antes de reemplazar: reparar, retapizar, pintar o reorganizar.",
      "Eficiencia pasiva: luz natural, sombra, ventilacion y orientacion.",
      "Durabilidad: lo sostenible tambien es lo que dura y se mantiene.",
      "Consumo consciente: comprar menos, mejor y con criterio.",
    ],
    workflow: [
      "Haz inventario de lo que ya existe y puede mejorarse.",
      "Detecta oportunidades de luz, sombra, ventilacion y ahorro.",
      "Elige materiales durables y faciles de mantener.",
      "Planifica compras por prioridad, no por impulso.",
    ],
    practice: "Selecciona un ambiente y propone cinco mejoras sostenibles: una de reutilizacion, una de luz, una de ventilacion, una de material y una de consumo.",
    mistakes: [
      "Confundir sustentabilidad con una estetica verde superficial.",
      "Tirar piezas utiles por seguir una tendencia.",
      "No calcular mantenimiento ni vida util.",
    ],
    deliverable: "Plan de mejoras sostenibles priorizadas para un ambiente.",
  },
  "gestion-personal": {
    summary: "Gestionar un proyecto personal implica ordenar ideas, tiempos, presupuesto, decisiones, compras, referencias y seguimiento. Este modulo convierte el aprendizaje en metodo para avanzar sin perder informacion ni abandonar a mitad de camino.",
    learningGoals: [
      "Crear un brief personal claro y util.",
      "Organizar presupuesto, prioridades y seguimiento.",
      "Documentar avances para aprender de cada decision.",
    ],
    keyConcepts: [
      "Brief: problema, objetivo, usuario, estilo, presupuesto y limites.",
      "Prioridad: separar necesario, deseable y postergable.",
      "Bitacora: registrar decisiones, dudas, compras, medidas y fotos.",
      "Iteracion: probar, evaluar y ajustar sin rehacer todo.",
    ],
    workflow: [
      "Define objetivo del proyecto en una frase.",
      "Lista necesidades reales y problemas actuales.",
      "Ordena tareas por impacto, costo y urgencia.",
      "Registra cada avance con foto, nota y proxima accion.",
    ],
    practice: "Crea el brief de un proyecto propio con objetivo, usuario, presupuesto estimado, estilo deseado, restricciones y primer paso.",
    mistakes: [
      "Empezar comprando antes de diagnosticar.",
      "No guardar medidas, decisiones o referencias.",
      "Intentar resolver todo a la vez y perder continuidad.",
    ],
    deliverable: "Brief personal y tablero de seguimiento del proyecto.",
  },
  "proyecto-final": {
    summary: "El proyecto final integra mirada, distribucion, composicion, estilo, color, mobiliario, luz, representacion, paisajismo, materiales, sustentabilidad y gestion. La meta es presentar una propuesta clara para un espacio real o elegido.",
    learningGoals: [
      "Integrar diagnostico, concepto, decisiones y presentacion.",
      "Crear una propuesta defendible con imagenes, planos simples y materialidad.",
      "Evaluar el proyecto segun funcion, estetica, viabilidad y aprendizaje.",
    ],
    keyConcepts: [
      "Concepto rector: idea que guia todas las decisiones.",
      "Coherencia: relacion entre problema, usuario, estilo, materiales y luz.",
      "Viabilidad: presupuesto, tiempo, mantenimiento y capacidad de ejecucion.",
      "Presentacion: contar el proyecto de forma simple, visual y ordenada.",
    ],
    workflow: [
      "Elige un espacio y redacta diagnostico.",
      "Define concepto rector y referencias visuales.",
      "Propone distribucion, paleta, materiales, mobiliario e iluminacion.",
      "Arma una presentacion final con decisiones justificadas.",
    ],
    practice: "Selecciona tu espacio final y prepara un indice de entrega: diagnostico, concepto, planta, moodboard, materiales, luz, presupuesto basico y proximos pasos.",
    mistakes: [
      "Presentar imagenes lindas sin explicar decisiones.",
      "Cambiar de concepto en cada etapa.",
      "Olvidar uso real, presupuesto o mantenimiento.",
    ],
    deliverable: "Presentacion final del proyecto con diagnostico, concepto y propuesta completa.",
  },
};

const moduleAssessments = {
  "fundamentos-del-diseno": {
    question: "Que diferencia una mirada profesional de una mirada solamente decorativa?",
    options: [
      "Relacionar funcion, composicion y atmosfera antes de elegir objetos.",
      "Elegir primero el color de pared mas llamativo.",
      "Copiar una imagen que parezca elegante.",
      "Comprar piezas decorativas y acomodarlas despues.",
    ],
    correctIndex: 0,
    feedback: "La mirada profesional justifica decisiones por uso, proporcion, luz, recorrido y sensacion general.",
  },
  "espacio-y-distribucion": {
    question: "Cual es una senal clara de buena distribucion?",
    options: [
      "Los recorridos principales son comodos y las zonas de uso estan bien relacionadas.",
      "Todos los muebles estan pegados a la pared.",
      "El ambiente tiene la mayor cantidad posible de muebles.",
      "La foto frontal se ve simetrica aunque sea incomodo circular.",
    ],
    correctIndex: 0,
    feedback: "La distribucion se verifica en el uso diario: circular, sentarse, guardar, abrir puertas y convivir.",
  },
  "morfologia-y-composicion": {
    question: "Que significa peso visual en una composicion interior?",
    options: [
      "La fuerza perceptiva de un elemento por tamano, color, textura, contraste o posicion.",
      "El peso fisico real de un mueble.",
      "La cantidad de objetos decorativos de una estanteria.",
      "El precio de la pieza principal.",
    ],
    correctIndex: 0,
    feedback: "El peso visual explica por que algunos elementos dominan la mirada aunque no sean fisicamente pesados.",
  },
  "estilos-decorativos": {
    question: "Como se combina estilos con criterio?",
    options: [
      "Definiendo reglas de paleta, materiales, formas y pieza protagonista.",
      "Comprando objetos de muchos estilos hasta llenar el espacio.",
      "Usando todos los colores de moda juntos.",
      "Evitando cualquier contraste entre epocas.",
    ],
    correctIndex: 0,
    feedback: "La mezcla funciona cuando existe una regla comun que ordena el conjunto.",
  },
  "color-y-texturas": {
    question: "Por que conviene probar colores con la luz real del ambiente?",
    options: [
      "Porque el color cambia segun orientacion, hora, lamparas y materiales cercanos.",
      "Porque todos los colores se ven igual en cualquier lugar.",
      "Porque solo importa el color visto en pantalla.",
      "Porque la textura no afecta la percepcion del color.",
    ],
    correctIndex: 0,
    feedback: "La luz modifica valor, temperatura y saturacion; por eso una muestra real evita errores caros.",
  },
  mobiliario: {
    question: "Que criterio debe revisarse antes de comprar un mueble principal?",
    options: [
      "Medidas, circulacion, funcion, ergonomia y relacion con el resto del ambiente.",
      "Solo que sea tendencia.",
      "Solo que entre por la puerta.",
      "Solo que combine con un objeto decorativo.",
    ],
    correctIndex: 0,
    feedback: "El mobiliario debe resolver uso y escala antes de resolver estilo.",
  },
  iluminacion: {
    question: "Que propuesta de iluminacion suele ser mas profesional?",
    options: [
      "Combinar luz ambiental, de tarea y de acento segun escenas de uso.",
      "Usar una sola luz central potente.",
      "Elegir lamparas solo por forma decorativa.",
      "Mezclar temperaturas sin criterio.",
    ],
    correctIndex: 0,
    feedback: "Las capas de luz permiten adaptar el ambiente a descanso, tarea, circulacion y atmosfera.",
  },
  "dibujo-y-representacion": {
    question: "Para que sirve una planta simple en un proyecto interior?",
    options: [
      "Para entender distribucion, medidas, circulaciones y ubicacion de muebles.",
      "Para elegir colores sin medir.",
      "Para reemplazar la observacion del espacio real.",
      "Para mostrar solo objetos decorativos.",
    ],
    correctIndex: 0,
    feedback: "La planta es una herramienta de decision espacial, no solo una imagen tecnica.",
  },
  software: {
    question: "Cual es un buen uso del software en un proyecto personal?",
    options: [
      "Ordenar referencias, probar escala y comunicar decisiones con claridad.",
      "Decidir automaticamente el estilo sin criterio propio.",
      "Modelar detalles antes de medir.",
      "Guardar archivos sin estructura.",
    ],
    correctIndex: 0,
    feedback: "La herramienta digital debe apoyar el proceso: investigar, medir, probar y presentar.",
  },
  paisajismo: {
    question: "Que debe analizarse antes de elegir plantas para un jardin?",
    options: [
      "Sol, sombra, viento, suelo, vistas, uso y mantenimiento posible.",
      "Solo el color de las flores.",
      "Solo imagenes de jardines famosos.",
      "Solo el tamano de la maceta.",
    ],
    correctIndex: 0,
    feedback: "El sitio manda: condiciones reales determinan que decisiones seran sostenibles y habitables.",
  },
  "plantas-y-jardines": {
    question: "Que significa 'planta correcta en lugar correcto'?",
    options: [
      "Elegir especies compatibles con luz, agua, suelo, espacio y mantenimiento.",
      "Comprar la planta mas grande disponible.",
      "Mezclar especies sin revisar necesidades.",
      "Elegir solo por floracion.",
    ],
    correctIndex: 0,
    feedback: "Cuando la planta coincide con el sitio, baja el estres vegetal y el mantenimiento.",
  },
  materiales: {
    question: "Que debe evaluarse al elegir un material?",
    options: [
      "Uso, resistencia, mantenimiento, sensacion, costo y envejecimiento.",
      "Solo como se ve en una foto.",
      "Solo si esta de moda.",
      "Solo si es el mas barato.",
    ],
    correctIndex: 0,
    feedback: "La materialidad profesional une estetica, tacto, durabilidad y mantenimiento.",
  },
  sustentabilidad: {
    question: "Cual es una decision sostenible realista en interiorismo?",
    options: [
      "Reutilizar, reparar o adaptar piezas existentes antes de reemplazarlas.",
      "Tirar todo para comprar objetos con color verde.",
      "Elegir materiales delicados que duren poco.",
      "Comprar mas decoracion para cambiar seguido.",
    ],
    correctIndex: 0,
    feedback: "La sostenibilidad se apoya en durabilidad, eficiencia, reutilizacion y consumo consciente.",
  },
  "gestion-personal": {
    question: "Que debe incluir un brief personal util?",
    options: [
      "Problema, objetivo, usuario, estilo, presupuesto, limites y proxima accion.",
      "Solo una lista de compras.",
      "Solo imagenes bonitas.",
      "Solo el color preferido.",
    ],
    correctIndex: 0,
    feedback: "El brief ordena decisiones y evita empezar por compras sin diagnostico.",
  },
  "proyecto-final": {
    question: "Que hace defendible un proyecto final?",
    options: [
      "Unir diagnostico, concepto, distribucion, materialidad, luz y viabilidad.",
      "Mostrar muchas imagenes sin explicacion.",
      "Elegir un estilo distinto en cada lamina.",
      "Evitar hablar de presupuesto o uso real.",
    ],
    correctIndex: 0,
    feedback: "Un proyecto profesional cuenta decisiones coherentes y aplicables, no solo imagenes atractivas.",
  },
};

function buildModuleAssessment(slug, lessonTitles, moduleTitle) {
  const baseAssessment = moduleAssessments[slug];
  const topics = lessonTitles.length >= 5 ? lessonTitles.slice(0, 5) : [...lessonTitles, "Integracion del modulo"];
  const topicQuestions = topics.slice(0, 5).map((topic, index) => {
    if (index === 0 && baseAssessment) {
      return balanceAssessmentOptions(baseAssessment, `${slug}-${index}`);
    }

    const isIntegration = topic === "Integracion del modulo";
    const correctAnswer = isIntegration
      ? `Conectar conceptos, imagenes y decisiones en una mejora concreta que puedas explicar y aplicar.`
      : `Observar ${topic.toLowerCase()} en un caso real y justificar la decision con funcion, escala, luz y uso cotidiano.`;
    const distractors = isIntegration
      ? [
          "Repetir los titulos principales del modulo sin relacionarlos con una decision aplicable.",
          "Elegir una imagen atractiva y describirla sin detectar problemas ni oportunidades.",
          "Cambiar de criterio en cada tema y cerrar el modulo sin registrar conclusiones.",
        ]
      : [
          "Elegir una solucion atractiva y despues buscar argumentos generales para defenderla.",
          "Copiar una referencia profesional sin revisar medidas, usuarios ni condiciones del espacio.",
          "Responder desde el gusto personal y dejar el analisis tecnico para otra etapa.",
        ];

    return balanceAssessmentOptions({
      question: isIntegration
        ? `Para integrar ${moduleTitle}, cual es la mejor forma de comprobar que aprendiste el modulo completo?`
        : `Al estudiar ${topic}, que respuesta demuestra una comprension profesional del tema?`,
      options: [correctAnswer, ...distractors],
      correctIndex: 0,
      feedback: isIntegration
        ? `La integracion de ${moduleTitle} se verifica cuando puedes explicar decisiones, aplicarlas y detectar mejoras reales.`
        : `Comprender ${topic} implica observar, justificar y aplicar el concepto en una decision concreta de diseno.`,
    }, `${slug}-${index}`);
  });

  return {
    questions: topicQuestions,
  };
}

function balanceAssessmentOptions(assessment, seed) {
  const correctAnswer = assessment.options[assessment.correctIndex];
  const distractors = [
    "Elegir una solucion visual y justificarla despues con una explicacion general del estilo.",
    "Copiar una referencia atractiva sin comprobar uso, medidas, iluminacion ni mantenimiento.",
    "Priorizar una tendencia decorativa aunque no resuelva el problema principal del ambiente.",
  ];
  const normalizedOptions = [correctAnswer, ...distractors];
  const correctPosition = getDeterministicOptionIndex(seed);
  const orderedOptions = normalizedOptions.filter((_, index) => index !== 0);
  orderedOptions.splice(correctPosition, 0, correctAnswer);

  return {
    ...assessment,
    options: orderedOptions,
    correctIndex: correctPosition,
  };
}

function getDeterministicOptionIndex(seed) {
  let hash = 0;
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) % 997;
  }
  return hash % 4;
}

const moduleVideos = {
  "fundamentos-del-diseno": {
    title: "Introduccion al Diseño de Interiores: conceptos basicos",
    duration: "5:34",
    durationSeconds: 334,
    url: "https://www.youtube.com/watch?v=TFJz_CCjzSo",
    embedUrl: "https://www.youtube.com/embed/TFJz_CCjzSo",
    language: "es",
    source: "YouTube",
    note: "Principios generales para mirar un espacio con criterio.",
  },
  "espacio-y-distribucion": {
    title: "Como distribuir tu espacio",
    duration: "4:50",
    durationSeconds: 290,
    url: "https://www.youtube.com/watch?v=el3CJHQDB_k",
    embedUrl: "https://www.youtube.com/embed/el3CJHQDB_k",
    language: "es",
    source: "YouTube",
    note: "Planificacion espacial y decisiones de distribucion.",
  },
  "morfologia-y-composicion": {
    title: "Composicion: el ritmo y el recorrido",
    duration: "6:29",
    durationSeconds: 389,
    url: "https://www.youtube.com/watch?v=n9mP3y_nC7s",
    embedUrl: "https://www.youtube.com/embed/n9mP3y_nC7s",
    language: "es",
    source: "YouTube",
    note: "Composicion visual, agrupaciones y equilibrio.",
  },
  "estilos-decorativos": {
    title: "10 estilos decorativos mas utilizados en diseño de interiores",
    duration: "4:02",
    durationSeconds: 242,
    url: "https://www.youtube.com/watch?v=XPy5pdhUUvU",
    embedUrl: "https://www.youtube.com/embed/XPy5pdhUUvU",
    language: "es",
    source: "YouTube",
    note: "Panorama breve de estilos y elementos decorativos.",
  },
  "color-y-texturas": {
    title: "La teoria del color explicada en pocas palabras",
    duration: "4:37",
    durationSeconds: 277,
    url: "https://www.youtube.com/watch?v=TwjUvmZtZP4",
    embedUrl: "https://www.youtube.com/embed/TwjUvmZtZP4",
    language: "es",
    source: "YouTube",
    note: "Base rapida para entender armonia, contraste y paletas.",
  },
  mobiliario: {
    title: "Como distribuir tu salon comedor rectangular",
    duration: "3:43",
    durationSeconds: 223,
    url: "https://www.youtube.com/watch?v=ISrah52ANCg",
    embedUrl: "https://www.youtube.com/embed/ISrah52ANCg",
    language: "es",
    source: "YouTube",
    note: "Criterios de ubicacion y lectura funcional del mobiliario.",
  },
  iluminacion: {
    title: "Iluminacion en ambientaciones interiores y exteriores",
    duration: "6:44",
    durationSeconds: 404,
    url: "https://www.youtube.com/watch?v=zTgT_SKH5Cw",
    embedUrl: "https://www.youtube.com/embed/zTgT_SKH5Cw",
    language: "es",
    source: "YouTube",
    note: "Capas de luz, temperatura y ambiente.",
  },
  "dibujo-y-representacion": {
    title: "Reglas Basicas del Dibujo en Perspectiva",
    duration: "5:26",
    durationSeconds: 326,
    url: "https://www.youtube.com/watch?v=mv90xADi4Vs",
    embedUrl: "https://www.youtube.com/embed/mv90xADi4Vs",
    language: "es",
    source: "YouTube",
    note: "Perspectiva y representacion para explicar una idea espacial.",
  },
  software: {
    title: "Tutorial desde cero con SketchUp: principios basicos",
    duration: "10:44",
    durationSeconds: 644,
    url: "https://www.youtube.com/watch?v=TrZCk87a2y4",
    embedUrl: "https://www.youtube.com/embed/TrZCk87a2y4",
    language: "es",
    source: "YouTube",
    note: "Inicio practico en modelado digital.",
  },
  paisajismo: {
    title: "Diseño de jardin para principiantes",
    duration: "8:05",
    durationSeconds: 485,
    url: "https://www.youtube.com/watch?v=eST9seSW2xs",
    embedUrl: "https://www.youtube.com/embed/eST9seSW2xs",
    language: "es",
    source: "YouTube",
    note: "Introduccion breve a decisiones de paisaje.",
  },
  "plantas-y-jardines": {
    title: "Jardines de bajo mantenimiento y plantas faciles",
    duration: "7:04",
    durationSeconds: 424,
    url: "https://www.youtube.com/watch?v=1_1DWb_z8ew",
    embedUrl: "https://www.youtube.com/embed/1_1DWb_z8ew",
    language: "es",
    source: "YouTube",
    note: "Agrupacion vegetal y composicion de jardin.",
  },
  materiales: {
    title: "Revestimientos exteriores e interiores: comparativa",
    duration: "8:05",
    durationSeconds: 485,
    url: "https://www.youtube.com/watch?v=TSGuCcUSHZg",
    embedUrl: "https://www.youtube.com/embed/TSGuCcUSHZg",
    language: "es",
    source: "YouTube",
    note: "Materiales, terminaciones y lectura tactil.",
  },
  sustentabilidad: {
    title: "Diseño sostenible",
    duration: "3:07",
    durationSeconds: 187,
    url: "https://www.youtube.com/watch?v=8avRG72wB_k",
    embedUrl: "https://www.youtube.com/embed/8avRG72wB_k",
    language: "es",
    source: "YouTube",
    note: "Ideas sostenibles aplicables al interior.",
  },
  "gestion-personal": {
    title: "Proyecto de interiorismo: fases y proceso",
    duration: "13:20",
    durationSeconds: 800,
    url: "https://www.youtube.com/watch?v=eMx10gr1rCo",
    embedUrl: "https://www.youtube.com/embed/eMx10gr1rCo",
    language: "es",
    source: "YouTube",
    note: "Proceso de trabajo y seguimiento de un proyecto.",
  },
  "proyecto-final": {
    title: "Como crear un mood board de diseño de interiores",
    duration: "9:55",
    durationSeconds: 595,
    url: "https://www.youtube.com/watch?v=EJRwAxdQyLM",
    embedUrl: "https://www.youtube.com/embed/EJRwAxdQyLM",
    language: "es",
    source: "YouTube",
    note: "Presentacion clara de una propuesta de diseno.",
  },
};

function getTheory(title, moduleTitle) {
  return [
    `${title} pertenece al bloque ${moduleTitle}. La idea principal es aprender a observar antes de decorar: mirar uso, escala, luz, circulacion, materiales, color y sensacion general del espacio.`,
    "En una lectura profesional conviene separar tres capas. Primero, la funcion: que actividad ocurre, que recorrido necesita y que problemas aparecen. Segundo, la composicion: que elemento domina, donde descansa la vista y como se equilibran llenos, vacios, alturas y texturas. Tercero, la atmosfera: que emocion transmite el ambiente y que decisiones concretas la producen.",
    "Para estudiar esta clase, toma una referencia visual y responde con criterio: que funciona, por que funciona, que se podria mejorar y como lo aplicarias en un espacio propio. El objetivo no es copiar una imagen, sino entender las decisiones de diseño que la hacen util.",
  ].join("\n\n");
}

function getReferenceBrief(title, moduleIndex) {
  const options = [
    `Busca o guarda una imagen donde se vea claramente ${title.toLowerCase()}: una sala, comedor, dormitorio o rincon real donde puedas analizar distribucion, mobiliario y luz.`,
    `Usa una referencia exterior o de jardin si la clase se relaciona con paisaje: observa recorridos, especies vegetales, sombra, zonas de estar y materiales de piso.`,
    `Guarda una imagen de detalle si el tema es materialidad: madera, textiles, piedra, ceramica, metal, fibras naturales o una combinacion de texturas.`,
    `Elige una imagen con una paleta de color clara: neutros, contraste, acento cromatico o relacion entre color e iluminacion.`,
  ];
  return options[moduleIndex % options.length];
}

function getProfessionalTheory(title, moduleTitle) {
  const moduleEntry = moduleDefinitions.find((definition) => definition[1] === moduleTitle);
  const study = moduleStudyContent[moduleEntry?.[0]];

  if (!study) {
    return getTheory(title, moduleTitle);
  }

  return [
    `${title} forma parte del modulo ${moduleTitle}. ${study.summary}`,
    `Conceptos clave para esta clase: ${study.keyConcepts.join(" ")}`,
    `Metodo de trabajo sugerido: ${study.workflow.join(" ")}`,
    `Aplicacion practica: ${study.practice}`,
  ].join("\n\n");
}

// Devuelve el contenido especifico de una leccion (teoria, caso practico,
// actividad y reflexion). Si la leccion no tiene contenido propio definido,
// cae en el contenido generico para no romper la app.
function getLessonContent(moduleSlug, lessonSlug, title, moduleTitle, moduleIndex) {
  const moduleLessons = lessonContentByModule[moduleSlug];
  const specific = moduleLessons?.[lessonSlug];

  if (specific) {
    return {
      theory: specific.theory,
      referenceBrief: specific.referenceBrief,
      practicalCase: specific.practicalCase,
      activity: specific.activity,
      reflectionPrompt: specific.reflectionPrompt,
    };
  }

  // Fallback: contenido generico (mismo comportamiento que antes).
  return {
    theory: getProfessionalTheory(title, moduleTitle),
    referenceBrief: getReferenceBrief(title, moduleIndex),
    practicalCase: `Analiza una foto de tu casa, patio o una referencia guardada. Marca tres decisiones acertadas, una mejora posible y el motivo tecnico de cada observacion.`,
    activity: `Crea una nota breve con una decision que aplicarias esta semana. Si guardas una imagen en Inspiracion, acompañala con una explicacion: que decision de diseño quieres recordar y donde la usarias.`,
    reflectionPrompt: "Que aprendiste y donde lo podrias aplicar en un espacio propio?",
  };
}

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const COURSE_MODULES = moduleDefinitions.map((definition, moduleIndex) => {
  const [slug, courseModuleTitle, description, lessonCount, lessonTitles] = definition;
  const moduleId = `module-${String(moduleIndex + 1).padStart(2, "0")}`;

  return {
    id: moduleId,
    slug,
    title: courseModuleTitle,
    description,
    order: moduleIndex + 1,
    studyContent: moduleStudyContent[slug],
    assessment: buildModuleAssessment(slug, lessonTitles, courseModuleTitle),
    visual: getModuleVisual(slug, courseModuleTitle),
    video: moduleVideos[slug],
    lessons: Array.from({ length: lessonCount }, (_, lessonIndex) => {
      const title = lessonTitles[lessonIndex];
      const order = lessonIndex + 1;
      const lessonSlug = slugify(title);
      const content = getLessonContent(slug, lessonSlug, title, courseModuleTitle, moduleIndex);

      return {
        id: `${moduleId}-lesson-${String(order).padStart(2, "0")}`,
        moduleId,
        moduleSlug: slug,
        moduleTitle: title === "Introduccion al paisajismo" ? "Paisajismo" : undefined,
        slug: lessonSlug,
        title,
        order,
        objective: `Comprender ${title.toLowerCase()} y aplicarlo en una decision concreta de diseño.`,
        contentPath: `content/course/${String(moduleIndex + 1).padStart(2, "0")}-${slug}/${String(order).padStart(2, "0")}-${lessonSlug}.mdx`,
        theory: content.theory,
        referenceBrief: content.referenceBrief,
        visual: getModuleVisual(slug, courseModuleTitle),
        practicalCase: content.practicalCase,
        activity: content.activity,
        quiz: [
          "Que problema resuelve esta decision de diseño?",
          "Como afecta al uso diario del espacio?",
          "Que cambiarias para mejorar el resultado?",
        ],
        reflectionPrompt: content.reflectionPrompt,
      };
    }),
  };
});

for (const courseModule of COURSE_MODULES) {
  for (const lesson of courseModule.lessons) {
    lesson.moduleTitle = courseModule.title;
  }
}

export const ALL_LESSONS = COURSE_MODULES.flatMap((courseModule) => courseModule.lessons);

export function getCourseStats() {
  return {
    totalModules: COURSE_MODULES.length,
    totalLessons: ALL_LESSONS.length,
  };
}

export function getModuleBySlug(slug) {
  const courseModule = COURSE_MODULES.find((item) => item.slug === slug);
  if (!courseModule) {
    throw new Error(`Module not found: ${slug}`);
  }
  return courseModule;
}

export function getLessonBySlugs(moduleSlug, lessonSlug) {
  const courseModule = getModuleBySlug(moduleSlug);
  const lesson = courseModule.lessons.find((item) => item.slug === lessonSlug);
  if (!lesson) {
    throw new Error(`Lesson not found: ${moduleSlug}/${lessonSlug}`);
  }
  return lesson;
}
