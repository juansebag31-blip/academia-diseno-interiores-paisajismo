# Academia Personal de Diseño de Interiores y Paisajismo

Aplicacion web personal para estudiar diseño de interiores y paisajismo, registrar progreso, guardar proyectos e inspiracion visual.

## Caracteristicas

- Curso organizado en 15 modulos y 70 clases.
- Contenido profesional por modulo.
- Autoevaluaciones con 5 preguntas por modulo.
- Videos recomendados en español.
- Vista de tarjetas y lista para los modulos.
- Proyectos personales con notas e imagenes locales.
- Galeria privada de inspiracion.
- Perfil con estadisticas de progreso.
- PWA instalable con manifest y service worker basico.
- Diseño mobile first para Android y PC.
- Opcion de imprimir contenido de modulos.

## Tecnologia

- Next.js App Router
- TypeScript
- Tailwind CSS
- React
- Persistencia local en navegador
- PWA

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir:

```text
http://localhost:3000
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm test
```

## Nota sobre datos

Esta version no usa base de datos remota. El progreso, proyectos e inspiracion se guardan localmente en el navegador del dispositivo. Si se usa en Android y PC, cada dispositivo mantiene sus propios datos hasta agregar sincronizacion.

## Futuras mejoras

- Sincronizacion entre dispositivos.
- Exportacion de proyectos a PDF.
- Buscador global.
- Plan semanal de estudio.
- Biblioteca avanzada de materiales.
- Estadisticas detalladas por modulo.
