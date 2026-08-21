# Academia Personal de Diseño de Interiores y Paisajismo

Plataforma educativa PWA para estudiar diseño de interiores y paisajismo, registrar el progreso y organizar prácticas personales desde el navegador.

[Ver demo](https://academia-diseno-interiores-paisajis.vercel.app)

## Problema

Estudiar diseño a partir de recursos dispersos dificulta sostener una secuencia, registrar avances y convertir conceptos en práctica. Además, una herramienta personal debe funcionar de manera simple en móvil y escritorio sin exigir una cuenta.

## Solución

La aplicación reúne un programa de 15 módulos y 70 clases con teoría, casos, actividades, reflexiones, autoevaluaciones y referencias visuales. El progreso, los proyectos y la inspiración se guardan localmente, y la PWA permite instalar la experiencia en dispositivos compatibles.

## Estructura educativa

- 15 módulos, desde fundamentos y composición hasta paisajismo, sustentabilidad y proyecto final.
- 70 clases ordenadas por módulo.
- Contenido específico por lección: teoría, caso práctico, actividad y reflexión.
- Objetivos, conceptos clave, flujo de trabajo, práctica, errores frecuentes y entregable por módulo.
- Autoevaluación de cinco preguntas por módulo.
- Video recomendado en español y referencia visual propia para cada módulo.
- Marcado de clases pendientes, en progreso o completadas.
- Cálculo de porcentaje y recomendación para continuar el recorrido.

## Funcionalidades verificadas

- Catálogo en tarjetas y lista.
- Páginas por módulo y por lección.
- Notas de reflexión y respuestas de autoevaluación guardadas con el progreso.
- Impresión de contenido mediante estilos específicos.
- Creación de proyectos personales con estado, notas y referencia de imagen.
- Galería de inspiración con favoritos.
- Perfil con estadísticas de avance, proyectos e inspiración.
- Navegación responsive para móvil y escritorio.
- Guardado automático en `localStorage`.
- Manifest y service worker para instalación y caché básica.

## Stack real

### Aplicación

- Next.js 16 con App Router
- React 19
- TypeScript 5
- Tailwind CSS 4
- Lucide React

### Contenido y lógica

- Módulos ES (`.mjs`) para catálogo, lecciones y cálculo de progreso
- MDX presente como fuente inicial de parte del contenido
- `localStorage` para datos personales

### Calidad e infraestructura

- Node.js Test Runner
- ESLint
- Vercel
- Web App Manifest y Service Worker

## Arquitectura

```mermaid
flowchart LR
    R[Next.js App Router] --> A[AcademyApp]
    C[Catálogo y lecciones .mjs] --> A
    A --> P[Progreso, proyectos e inspiración]
    P --> L[(localStorage)]
    W[Manifest + Service Worker] --> R
```

- `src/app`: rutas de inicio, curso, módulos, lecciones, proyectos, inspiración y perfil.
- `src/components/academy-app.tsx`: interfaz, estado y acciones del producto.
- `src/lib/course`: catálogo y contenido educativo.
- `src/lib/progress`: estadísticas y selección de la siguiente clase.
- `public/manifest.webmanifest` y `public/sw.js`: instalación y caché PWA.
- `tests`: validación del catálogo y del progreso.

## PWA

El manifest define nombre, colores, orientación, icono, modo `standalone` y alcance de la aplicación. El service worker se registra desde el cliente y mantiene un app shell básico con inicio, curso, proyectos, inspiración, perfil, manifest e icono. Para solicitudes `GET`, usa primero la caché y luego la red, guardando las respuestas exitosas; si la red falla intenta volver al inicio cacheado.

Esta implementación mejora la disponibilidad de rutas ya visitadas, pero no garantiza que todo el contenido multimedia o cada página dinámica esté disponible sin conexión.

## Persistencia

El estado se guarda como JSON en `localStorage` con la clave:

```text
academia-diseno-state-v1
```

Incluye progreso, proyectos, inspiración, perfil y actividad. No hay backend, autenticación ni sincronización remota. Cada navegador conserva su propia copia; borrar los datos del sitio elimina ese estado.

## Pruebas disponibles

`npm test` ejecuta pruebas con el runner nativo de Node para comprobar:

- existencia de 15 módulos y 70 lecciones;
- orden y resolución por slug;
- video y referencia visual por módulo;
- estructura del contenido y las evaluaciones;
- cálculo de progreso;
- elección de la clase que debe continuarse.

```powershell
npm test
npm run lint
npm run build
```

## Por qué GitHub muestra JavaScript como lenguaje principal

La estadística es coherente con el repositorio: GitHub registra aproximadamente **216 KB de JavaScript** frente a **50 KB de TypeScript**. La mayor parte del contenido educativo y el catálogo están en archivos `.mjs`, especialmente `src/lib/course/catalog.mjs` y los 15 archivos de lecciones. Aunque la interfaz y las rutas usan TypeScript/TSX, el volumen de texto y lógica en módulos JavaScript es mayor.

No se modifica esta métrica artificialmente: refleja la distribución real de archivos.

## Decisiones técnicas

- **Next.js App Router:** estructura rutas educativas y páginas dinámicas por slug.
- **Contenido en módulos separados:** evita repetir texto genérico y permite una fuente específica por lección.
- **Persistencia local:** mantiene el proyecto personal, privado y sin infraestructura de cuentas.
- **PWA básica:** mejora instalación y acceso a rutas frecuentes con una implementación acotada.
- **Pruebas sobre catálogo:** protege las cantidades, el orden y los contratos educativos principales.
- **Diseño mobile-first:** prioriza el uso cotidiano desde Android sin perder navegación de escritorio.

## Limitaciones

- Sin cuentas ni sincronización entre Android y PC.
- Sin exportación o copia de seguridad de proyectos.
- Los datos dependen del almacenamiento del navegador.
- El service worker no precarga todo el curso ni garantiza modo offline completo.
- Las referencias de imagen de proyectos e inspiración se guardan como texto; no existe carga remota de archivos.
- La plataforma es una academia personal, no una acreditación oficial.

## Aprendizajes

El proyecto permitió convertir un temario extenso en una aplicación navegable, separar contenido específico por lección, modelar progreso local y aplicar pruebas a reglas educativas que deben conservarse durante la evolución del producto.

## Estado actual

MVP desplegado con los 15 módulos, 70 clases, autoevaluaciones, proyectos, inspiración y progreso local. La sincronización entre dispositivos, la exportación y un modo offline integral permanecen pendientes.

El repositorio contiene fotografías de referencia educativa, pero no capturas actuales de la interfaz; por eso no se presentan como screenshots del producto.

## Desarrollo local

```powershell
git clone https://github.com/juansebag31-blip/academia-diseno-interiores-paisajismo.git
Set-Location academia-diseno-interiores-paisajismo
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Scripts

```powershell
npm run dev
npm run build
npm run start
npm run lint
npm test
```
