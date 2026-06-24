// Módulo 7 — Iluminación
// Capas de luz para mejorar ambiente, tarea y acento.

export const moduleSlug = "iluminacion";

export const lessons = {
  "luz-natural": {
    theory: [
      "La luz natural es el recurso más valioso del diseño de interiores, y es gratis. Define el ánimo, el tamaño percibido, la temperatura y hasta la salud de quienes habitan el espacio. Un ambiente con buena luz natural se vive mejor; uno oscuro necesita compensar con luz artificial y decisiones astutas.",
      "La luz natural cambia durante el día y el año: la luz de la mañana es fresca y energizante; la del mediodía, intensa y blanca; la de la tarde, cálida y dorada; la del atardecer, íntima y dramática. Conocer la orientación de tus ventanas te ayuda a aprovechar cada momento. Una ventana al este recibe sol de la mañana; al oeste, de la tarde; al norte (en el hemisferio sur), luz constante y suave; al sur, sol directo y fuerte.",
      "Para aprovechar al máximo la luz natural: evitá bloquear ventanas con muebles altos, elegí cortinas livianas y translúcidas en lugar de pesadas, usá colores claros en paredes y techos (reflejan la luz), y sumá espejos estratégicos que redistribuyan la luz por el ambiente. Dayana, tu primera auditoría de luz: recorre tu casa a distintas horas del día y registrá dónde entra la luz y dónde falta.",
    ].join("\n\n"),
    referenceBrief: "Buscá una imagen de un ambiente inundado de luz natural. Observá cómo la luz entra por las ventanas, cómo se distribuye por el espacio y cómo define el ánimo. Esa luz es la que querés capturar en tu casa.",
    practicalCase: "Dayana, recorre tu casa durante un día completo (mañana, mediodía, tarde) y anotá en cada ambiente: de dónde entra la luz, cuán intensa es, y dónde hay zonas oscuras. Este mapa de luz natural te revela qué ambientes necesitan ayuda y cuáles ya son privilegiados.",
    activity: "Identificá la orientación de las ventanas principales de tu casa (norte, sur, este, oeste). Anotá para cada una qué tipo de luz recibe y en qué horario. Esa información te ayuda a ubicar actividades (trabajo donde hay luz de mañana, descanso donde hay luz suave).",
    reflectionPrompt: "¿Qué ambiente de tu casa tiene la mejor luz natural, Dayana? ¿Y cuál el más pobre? ¿Cómo aprovecharías mejor esa luz?",
  },

  "luz-ambiental": {
    theory: [
      "La luz ambiental (o general) es la que ilumina el conjunto del ambiente de forma pareja. Es la base sobre la que se suman las demás capas de luz. Históricamente era un único punto central (la típica lámpara en el medio del techo), pero hoy se sabe que la luz ambiental bien lograda proviene de varias fuentes distribuidas, no de una sola.",
      "Una lámpara central única genera sombras duras y zonas oscuras en las esquinas. Para lograr una luz ambiental pareja, conviene combinar: lámparas de techo distribuidas, apliques de pared, lámparas de pie en esquinas, y tiras de LED indirectas (detrás de muebles o en falsos techos). La idea es que la luz 'bañe' el ambiente en lugar de caer desde un solo punto.",
      "La potencia y la temperatura de la luz ambiental deben adecuarse al uso del ambiente: en un living conviene una luz cálida (2700K-3000K) y regulable (dimerizable) para adaptarse a distintas situaciones; en una cocina, una luz más neutra (4000K) y potente para trabajar. Dayana, evaluá tu luz ambiental actual: ¿es pareja? ¿tiene la temperatura adecuada al uso? ¿es regulable? Si respondés 'no' a alguna, ahí tenés una mejora pendiente.",
    ].join("\n\n"),
    referenceBrief: "Buscá una imagen de un ambiente con luz ambiental bien lograda (varias fuentes distribuidas, no un solo punto central). Observá cómo la luz baña el espacio sin dejar rincones oscuros.",
    practicalCase: "Dayana, parate en el medio de tu living de noche, con la luz artificial encendida. Mirá las paredes: ¿hay esquinas oscuras? ¿la luz cae dura desde un solo punto? Si es así, proponé sumar una fuente de luz ambiental más (un aplique de pared, una lámpara de pie en una esquina).",
    activity: "Encendé todas las luces de un ambiente de noche y sacale una foto. Después apagá todas menos la central y sacale otra. Compará las dos fotos: vas a ver con claridad por qué la luz distribuida se siente mejor.",
    reflectionPrompt: "¿Tu living se ilumina desde un solo punto central o desde varias fuentes, Dayana? ¿Dónde notás rincones oscuros que podrían iluminarse?",
  },

  "luz-de-tarea": {
    theory: [
      "La luz de tarea (o funcional) es la que ilumina una actividad específica: leer, cocinar, maquillarse, trabajar, coser. Es una capa adicional a la ambiental, enfocada y potente donde hace falta. Sin luz de tarea, las actividades se hacen con esfuerzo y se cansa la vista.",
      "Ejemplos clásicos de luz de tarea: una lámpara de escritorio para leer o trabajar, una lámpara colgante sobre la mesa del comedor para iluminar la comida, luces bajo los alacenas de la cocina para iluminar la encimera, una lámpara de tocador para maquillarse, una luz de lectura al lado de la cama. Cada una se ubica donde se realiza la actividad y se orienta para no proyectar sombras.",
      "La luz de tarea debe ser potente, neutra (4000K aproximadamente, parecida a la luz del día) y direccionable. Un error común es pretender que la luz ambiental resuelva todo: no puede. Cocinar con la luz del techo deja sombra de tu cuerpo sobre la encimera; leer con la luz general cansa la vista. Dayana, identificá las actividades principales de tu casa y verificá si cada una tiene su luz de tarea dedicada.",
    ].join("\n\n"),
    referenceBrief: "Buscá imágenes de distintos tipos de luz de tarea: lámparas de escritorio, luces bajo alacenas, lámparas colgantes sobre mesa. Observá cómo cada una se ubica justo donde se realiza la actividad.",
    practicalCase: "Dayana, hacé una lista de las actividades que hacés en cada ambiente (cocinar, leer, trabajar, maquillarte) y verificá si cada una tiene su luz de tarea. Para las que no, proponé sumar una lámpara dedicada. Una buena luz de tarea mejora enormemente la calidad de vida.",
    activity: "Elegí una actividad que hagas seguido (leer en el sillón, cocinar, maquillarte). Identificá de dónde viene la luz mientras la hacés. Si viene de la lámpara del techo, te falta luz de tarea. Pensá qué lámpara podrías agregar para mejorarla.",
    reflectionPrompt: "¿Qué actividad cotidiana te cansa la vista o te incomoda, Dayana? Probablemente te falte luz de tarea en ese lugar.",
  },

  "luz-de-acento": {
    theory: [
      "La luz de acento es la que destaca un elemento específico: una obra de arte, una textura de pared, una planta, una columna, una pieza de mobiliario. Es la capa más 'de diseño' de la iluminación, porque su función no es práctica sino estética: crear drama, jerarquía y emoción.",
      "Las fuentes de luz de acento más usadas son: rieles con spots direccionables, apliques de pared orientables, luces empotradas en el techo direccionables, tiras de LED detrás de muebles o en estantes, y pequeñas lámparas tipo 'picture light' sobre cuadros. Cada una se orienta hacia el objeto que se quiere destacar.",
      "La luz de acento funciona creando contraste: el objeto iluminado sobresale porque el resto del ambiente está más oscuro. Por eso es ideal para la noche, cuando la luz ambiental se atenúa y los acentos brillan. Dayana, este es el secreto de los ambientes nocturnos que se ven 'de revista': no es más luz, es luz bien dirigida. Pensá qué elemento de tu casa (un cuadro, una planta, una textura de pared) merecería su luz de acento.",
    ].join("\n\n"),
    referenceBrief: "Buscá una imagen de un ambiente nocturno donde la luz de acento sea protagonista: una obra iluminada, una textura destacada, una planta recortada contra la oscuridad. Observá el drama y la emoción que genera.",
    practicalCase: "Dayana, elegí un objeto o elemento de tu casa que amás (un cuadro, una planta, una columna de ladrillo, una repisa con objetos). Pensá cómo iluminarlo de noche con una luz de acento (un spot, una tira de LED, un aplique). Ese pequeño cambio transforma por completo la percepción nocturna del ambiente.",
    activity: "Apagá todas las luces de un ambiente de noche y dejá encendida solo una linterna o lápiz de luz. Apuntala hacia distintos objetos (un cuadro, una planta, una columna) y observá cómo cada uno cobra protagonismo. Esa es la magia de la luz de acento.",
    reflectionPrompt: "¿Qué elemento de tu casa te encantaría destacar de noche con una luz de acento, Dayana? Un cuadro, una planta, una textura de pared.",
  },

  "temperatura-de-color": {
    theory: [
      "La temperatura de color es una característica de la luz que se mide en grados Kelvin (K) y define si la luz se percibe cálida (amarillenta-rojiza) o fría (blanquecina-azulada). Las luces cálidas (2700K-3000K) transmiten intimidad, calma y confort; las neutras (4000K) son más neutras y favorecen la concentración; las frías (5000K-6500K) parecen luz de día y son muy energéticas.",
      "Cada ambiente y cada actividad pide una temperatura distinta. En dormitorios, livings y comedores conviene luz cálida (2700K-3000K) para favorecer el descanso y la intimidad. En cocinas, baños y oficinas, luz neutra (4000K) para ver bien los colores y concentrarse. En áreas de trabajo fino o lectura prolongada, luz más blanca. Mezclar temperaturas en un mismo ambiente suele verse mal: mejor uniformar o combinar con criterio.",
      "Un consejo práctico: cuando compres lamparitas, mirá siempre los Kelvin en la caja. Las que dicen 'luz cálida' suelen ser 2700K-3000K; 'luz neutra' o 'luz de día' suelen ser 4000K-5000K. Evitá mezclar sin querer: si tu living tiene una lámpara cálida y otra neutra, se notará la diferencia y se verá desprolijo. Dayana, hacé una auditoría de las lamparitas de tu casa y verificá que cada ambiente tenga temperatura uniforme y adecuada a su uso.",
    ].join("\n\n"),
    referenceBrief: "Buscá una imagen comparativa de temperaturas de color (las hay en manuales de iluminación). Observá cómo la misma habitación cambia con luz cálida vs. fría. Esa información te ayuda a elegir lamparitas.",
    practicalCase: "Dayana, recorre tu casa de noche con todas las luces encendidas y observá si hay diferencias de temperatura entre lámparas (algunas más amarillas, otras más blancas). Si las hay, anotalas y unificá cada ambiente comprando lamparitas de la misma temperatura. El cambio es barato y el resultado, grande.",
    activity: "Reuní las cajas de las lamparitas de tu casa (o mirá el código en la base de la lamparita) y anotá los Kelvin de cada una. Vas a ver si hay mezclas raras. Para cada ambiente, definí la temperatura ideal y ajustá lo que esté fuera de lugar.",
    reflectionPrompt: "Mirá de noche tu living con todas las luces encendidas: ¿la luz es pareja en temperatura o notás algunas más amarillas y otras más blancas, Dayana? ¿Hacia qué temperatura te gustaría uniformarlo?",
  },
};
