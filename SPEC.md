# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a los usuarios escribir una carta dirigida a Santa Claus, enviarla al Polo Norte y recibir de inmediato una respuesta festiva en formato de postal, además de consultar un listado de las cartas recientes recibidas por el servidor.

El proyecto está diseñado como base limpia y desacoplada para funcionar sin API keys externas en su primera versión y desplegarse directamente en **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework:** Next.js 15 (`^15.3.0`, App Router, `output: 'standalone'`)
- **Lenguaje:** TypeScript (`^5.7.0`, modo estricto)
- **UI y Estilos:** React 19, Tailwind CSS v4 (`@tailwindcss/postcss`), `lucide-react`
- **Backend:** Next.js Route Handlers (`src/app/api/carta/route.ts`)
- **Contenedor y Despliegue:** Docker multi-etapa (`node:20-alpine`, puerto `8080`, `0.0.0.0`) para Google Cloud Run

---

## 3. Funcionalidades

### Formulario de envío
- Ubicado en el panel izquierdo de la interfaz principal (`src/app/page.tsx`).
- Tres campos obligatorios:
  - **Tu nombre** (máximo 80 caracteres)
  - **Tu ciudad** (máximo 80 caracteres)
  - **Tu carta para Santa** (máximo 500 caracteres, con contador en tiempo real `X / 500`)
- **Selector de Tipo de Santa (`<select>` debajo de "Tu carta para Santa"):** permite elegir entre **Santa Clásico** (por defecto), **Santa Gamer**, **Santa Pirata**, **Santa Chef** y **Santa Malvado**. Al cambiar la selección, se actualizan dinámicamente los colores de acento, títulos, subtítulos, sugerencias rápidas, textos del botón/carga, sello postal y firma.
- **Chips de sugerencias rápidas:** muestra 4 botones visibles adaptados al estilo de Santa seleccionado. Si el usuario elige una sugerencia rápida y luego cambia de Santa en el selector, el texto de la carta se limpia automáticamente; si el mensaje fue escrito o editado manualmente por el usuario, se conserva sin borrarse.
- **Validación:** comprueba en cliente y servidor que ninguno de los 3 campos esté vacío y que la carta no supere los 500 caracteres.
- **Estado de carga y animación de envío (`src/components/AnimacionEnvioCarta.tsx`):** al enviar, el botón se deshabilita con `"Los elfos están entregando tu carta..."` y se despliega un overlay centrado sin caja contenedora (`fixed inset-0 z-50`) sobre fondo oscurecido y desenfocado que muestra en secuencia: la carta entrando al sobre, la solapa cerrándose con sello lacrado, el sobre viajando hacia la ranura de un buzón rojo navideño (cuya banderita dorada se levanta) y el mensaje **`"Carta Enviada Exitosamente!!!"`** durante `3.5s` antes de mostrar la postal de Santa. Respeta `prefers-reduced-motion: reduce`.

### Postal de Santa
- Ubicada en la primera pestaña del panel derecho (**"Postal de Santa"**).
- Muestra un estado inicial de bienvenida antes del primer envío y un indicador animado durante la entrega.
- Al recibir la respuesta del servidor, renderiza una tarjeta con apariencia de postal real:
  - Borde tipo sello postal con laterales perforados (`.postal-perforada`), franjas de correo aéreo (`.borde-postal`), matasellos circular `"Polo Norte • 25 Dic"` y estampilla oficial en la esquina superior derecha (`.sello-postal`).
  - Destinatario, ciudad de destino y fecha/hora.
  - Cuerpo del mensaje con tipografía manuscrita (`.fuente-manuscrita`) en tinta sepia oscura (`#261813`) sobre papel claro para conservar la legibilidad.
  - Firma dedicada al pie adaptada al estilo elegido (p. ej. `"Santa Claus, Polo Norte"`, `"Santa Gamer, Polo Norte"`, `"Capitán Santa Pirata, Polo Norte"`, `"Santa Chef, Polo Norte"` o `"Santa Malvado, Polo Norte"`).
  - Respuesta cálida y festiva generada por `generarRespuesta({ nombre, ciudad, carta, tipoSanta })` en `src/lib/santa.ts` según la personalidad seleccionada.

### Estética y animación de fondo
- **Fondo nocturno del Polo Norte (`src/components/FondoPoloNorte.tsx` y `.cielo-polo-norte`):** cielo invernal de Nochebuena (`#071122` → `#0F2342` → `#19385A`) con un resplandor suave de aurora boreal verde pino, estrellas doradas/blancas, colinas nevadas y un pueblito navideño en SVG con proporción 1:1 (`preserveAspectRatio="xMidYMax slice"`):
  - **14 pinos nevados** y **9 casas espaciadas** con fachadas y tejados de colores variados sin repetir, ventanas encendidas cálidas y chimeneas con humo suave.
  - **3 grupos familiares** (izquierda, centro y derecha) con papá, mamá y niño/a afuera de las casas, animados con CSS (`.padre-animado`, `.nino-animado`, `.brazo-saludando`) separando el `transform="translate(X, Y)"` en un `<g>` exterior para evitar superposiciones, y respetando `prefers-reduced-motion: reduce`.
- **Paleta navideña clásica de alto contraste:** rojo oscuro (`#6E1118`), verde pino (`#133828`) y dorado (`#C59B38` / `#7C5812` en texto) en tarjetas de papel marfil (`#FBF5E8`) sobre el cielo nocturno.
- **Nieve sutil en el fondo (`src/components/NieveSutil.tsx`):** animación CSS pura con `transform: translate3d(...)` acelerada por GPU y `pointer-events: none` en `z-0` (detrás del contenido `z-10`), con 17 copos blancos luminosos en escritorio (`6px–11px`, opacidad `0.80–0.92`), la mitad ocultos en celular (`hidden sm:block`) y soporte para `prefers-reduced-motion: reduce`.
- **Trineo de Santa Claus en el fondo (`src/components/TrineoSanta.tsx`):** ilustración SVG detallada (`w-64 sm:w-80`) de Santa Claus en su trineo ornamentado tirado por 3 renos al galope liderados por Rodolfo (con nariz roja luminosa), que viaja de forma pausada (`64s`) en diagonales, arcos y ambos sentidos (`scaleX(-1)` fuera de pantalla) por debajo del encabezado (`top-32 sm:top-36`) sin cubrir el título, mientras deja caer suavemente objetos temáticos escalonados (`@keyframes caer-regalo`) según el `Tipo de Santa` (regalos para Clásico; audífonos gamer, control y consola vertical para Gamer; cofre, moneda y bolsa de oro para Pirata; torta pequeña con 3 velitas encendidas, hombre de jengibre y dona glaseada para Chef; bombas negras redondas, cartuchos únicos de dinamita roja con mecha curva y chispa en estrella, y calaveras blancas con gorro navideño inclinado y huesos cruzados separados debajo del cráneo para Malvado) y respeta `prefers-reduced-motion: reduce`. Además, adapta únicamente el atuendo/accesorio de Santa (Clásico, Gamer con notebook y audífonos, Pirata con sombrero grande de borde dorado/calavera y parche, Chef con gorro toque alto blanco con pliegues y banda inferior, y Malvado con traje púrpura oscuro y bomba negra redonda de mecha encendida) sin alterar el trineo ni los renos.

### Cartas recientes
- Ubicada en la segunda pestaña del panel derecho (**"Cartas recientes"**), con contador dinámico de cartas.
- Carga las cartas existentes mediante `GET /api/carta` al iniciar la página y se actualiza automáticamente tras cada nuevo envío.
- Muestra el nombre del remitente, su ciudad, la fecha, un extracto de su carta y el botón **"Ver postal"** para abrir nuevamente la respuesta de Santa en la pestaña principal.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore              # Excluye node_modules, .next, .git y .env*
├── .gcloudignore              # Excluye node_modules/, .next/, .git/ y .env*
├── .gitignore                 # Reglas estándar de Next.js + .env*
├── Dockerfile                 # Build multi-etapa para Cloud Run (0.0.0.0:8080)
├── SPEC.md                    # Especificación técnica del proyecto
├── next.config.ts             # Configura output: 'standalone'
├── package.json               # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs         # Configuración de Tailwind CSS v4
├── tsconfig.json              # Configuración TypeScript con alias @/*
├── public/
│   └── .gitkeep               # Mantiene el directorio public/ para el COPY de Docker
└── src/
    ├── app/
    │   ├── globals.css        # Papel antiguo, paleta, nieve CSS, borde postal y manuscrita
    │   ├── layout.tsx         # Layout raíz y metadatos en español
    │   ├── page.tsx           # Interfaz principal en dos paneles
    │   └── api/
    │       └── carta/
    │           └── route.ts   # Endpoints POST (crear carta) y GET (listar recientes)
    ├── components/
    │   ├── AnimacionEnvioCarta.tsx # Overlay animado de sobre y buzón rojo al enviar
    │   ├── FondoPoloNorte.tsx # Cielo nocturno estrellado y colinas nevadas con pinos
    │   ├── NieveSutil.tsx     # Animación ligera de nieve en el fondo
    │   └── TrineoSanta.tsx    # Trineo de Santa con renos y regalos cayendo
    └── lib/
        ├── santa.ts           # Tipos y función aislada generarRespuesta()
        └── store.ts           # Almacenamiento en memoria del servidor (máx. 50 cartas)
```

---

## 5. Cómo correr en local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```
2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

> **Opcional — Probar el build de producción standalone:**
> ```bash
> npm run build
> node .next/standalone/server.js
> ```

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: 'standalone'`, `Dockerfile` multi-etapa (escuchando en `0.0.0.0` y puerto `8080`) y `.gcloudignore`, por lo que puede desplegarse directamente desde el código fuente con Google Cloud CLI:

1. **Autenticarse y seleccionar proyecto:**
   ```bash
   gcloud auth login
   gcloud config set project TU_PROJECT_ID
   ```
2. **Desplegar en Cloud Run desde la raíz del proyecto:**
   ```bash
   gcloud run deploy correspondencia-santa \
     --source . \
     --region us-central1 \
     --allow-unauthenticated \
     --port 8080
   ```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora:** la función `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` selecciona entre 4 plantillas festivas en español que personalizan el nombre, la ciudad y mencionan a los elfos, a Rodolfo y al trineo. Esto evita requerir API keys en esta etapa y mantiene la lógica aislada para facilitar su reemplazo futuro.
- **Cartas guardadas en memoria:** `src/lib/store.ts` almacena hasta 50 cartas recientes en `globalThis.__cartasSanta`. Es simple y no requiere base de datos externa, aunque los datos se reinician si el servidor o la instancia de Cloud Run se detiene.
- **Fuentes del sistema y manuscrita CSS en lugar de `next/font/google`:** se utilizan pilas tipográficas nativas (`Georgia` para títulos, sans-serif del sistema para UI y `.fuente-manuscrita` para el mensaje y la firma de la postal) para garantizar compilaciones rápidas y sin dependencia de red hacia Google Fonts durante el build.
- **Salida `standalone` en Next.js:** reduce el tamaño de la imagen Docker final y acelera el arranque en frío en Cloud Run.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda:** reemplazar la implementación interna de `generarRespuesta` en `src/lib/santa.ts` por una llamada a un modelo generativo (por ejemplo, Gemini API) manteniendo el mismo contrato de entrada/salida.
- **Guardar las cartas de forma permanente:** migrar el almacenamiento en memoria de `src/lib/store.ts` a una base de datos persistente (por ejemplo, Cloud Firestore o PostgreSQL) para conservar el historial entre reinicios y múltiples instancias de Cloud Run.
