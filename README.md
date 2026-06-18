# 🚀 Portafolio Profesional - Octavio Medina

Bienvenido al repositorio del portafolio profesional de **Octavio Medina**, Desarrollador Web Full Stack. Este proyecto es un sitio web moderno, interactivo, altamente optimizado, accesible y responsive, construido utilizando las tecnologías de frontend más recientes y eficientes.

---

## 🛠️ Tecnologías Utilizadas

Este portafolio aprovecha el potencial de un stack moderno para ofrecer velocidad de carga insuperable y una experiencia de usuario impecable:

*   **[Astro 5](https://astro.build/)**: Framework web diseñado para la velocidad, que utiliza arquitectura de islas para enviar cero JavaScript por defecto al navegador.
*   **[React 19](https://react.dev/)**: Integrado para los componentes que requieren interactividad dinámica compleja.
*   **[Tailwind CSS v4](https://tailwindcss.com/)**: Motor de estilos de última generación optimizado mediante su nuevo plugin para Vite.
*   **[TypeScript](https://www.typescriptlang.org/)**: Tipado estático para asegurar un código robusto y mantenible.
*   **[pnpm](https://pnpm.io/)**: Gestor de paquetes rápido y eficiente en espacio de disco.
*   **[Lucide React](https://lucide.dev/)**: Pack de iconos SVG limpios y consistentes.

---

## ✨ Características Principales

El portafolio está diseñado no solo para mostrar habilidades técnicas, sino también para ofrecer una experiencia interactiva fluida:

### 1. 🎨 Interfaz Dinámica y Premium
*   **Diseño Oscuro/Claro (Dark/Light Mode)**: Alternador flotante en la esquina inferior derecha que almacena la preferencia del usuario en `localStorage` y respeta el esquema de colores del sistema operativo por defecto.
*   **Gradientes Modernos y Glassmorphism**: Estética visualmente pulida con sutiles efectos de desenfoque de fondo y sombras de neón en estados hover.

### 2. 🎬 Animaciones de Entrada (Intersection Observer)
*   Integración de un sistema de animaciones personalizado (`ScrollAnimations.astro`) que detecta la visibilidad de los elementos al hacer scroll para animarlos suavemente (`fade-up`, `zoom-in`, `fade-left`, etc.).
*   **Accesibilidad**: Respeta de forma nativa la preferencia multimedia `prefers-reduced-motion` del sistema operativo para deshabilitar animaciones si el usuario lo requiere.

### 3. 📊 Estadísticas Interactivas Animadas
*   Contador numérico animado que incrementa fluidamente de `0` al valor objetivo a 60fps una vez que el usuario se desplaza y visualiza la sección de estadísticas (Experiencia, Proyectos, Tecnologías, Café).

### 4. 🔍 Portafolio de Proyectos con Filtros
*   Barra de filtros interactiva que clasifica instantáneamente los proyectos por tecnologías (React, Next.js, Tailwind, TypeScript).
*   Tarjetas con efectos de hover 3D y expansión de descripciones detalladas al pasar el cursor.

### 5. ⏳ Timeline de Experiencias Profesional
*   Línea de tiempo interactiva estructurada visualmente y codificada por colores según el tipo de experiencia:
    *   💼 **Trabajo** (Azul)
    *   🚀 **Freelance** (Púrpura)
    *   🎓 **Educación** (Verde)

### 6. 📱 Experiencia de Usuario y Accesibilidad (UX/A11y)
*   **Barra de Progreso de Lectura**: Ubicada en la parte superior, muestra visualmente cuánto ha avanzado el usuario en la página.
*   **Botón Back to Top**: Acceso directo flotante en la esquina inferior izquierda para regresar suavemente al inicio tras hacer scroll de 300px.
*   **Optimización SEO y Performance**:
    *   Meta tags estructurados con Open Graph y Twitter Cards.
    *   Preconexión a Google Fonts y precarga (preload) de recursos críticos.
    *   Lazy loading para imágenes pesadas.
    *   Página 404 personalizada y animada.
    *   `robots.txt` autogenerado y estructurado.

---

## 📂 Estructura del Proyecto

La estructura de carpetas sigue las mejores prácticas recomendadas por Astro:

```text
/
├── .vscode/               # Configuración de VS Code y launch settings
├── public/                # Recursos estáticos (imágenes, PDF de CV, robots.txt)
│   └── OCTAVIO_MEDINA_CV.pdf
├── src/
│   ├── assets/            # Assets locales a optimizar
│   ├── components/        # Componentes Astro y React modulares
│   │   ├── About.astro
│   │   ├── Contacto.astro
│   │   ├── experiencias.astro
│   │   ├── Proyectos.astro
│   │   ├── ScrollAnimations.astro
│   │   └── Stats.astro
│   ├── icons/             # Iconos vectoriales personalizados
│   ├── layouts/           # Plantilla general del sitio (Layout.astro)
│   ├── pages/             # Páginas del proyecto (index.astro, 404.astro)
│   └── styles/            # Archivo global de estilos CSS (global.css)
├── astro.config.mjs       # Configuración principal de Astro e Integraciones
├── package.json           # Dependencias y scripts de ejecución
└── pnpm-lock.yaml         # Archivo de bloqueo de dependencias de pnpm
```

---

## 🚀 Instalación y Configuración Local

Para clonar y ejecutar este proyecto localmente, asegúrate de tener instalado [Node.js](https://nodejs.org/) y [pnpm](https://pnpm.io/).

### 1. Clonar el repositorio
```bash
git clone https://github.com/ocmedina/Portafolio-Final.git
cd Portafolio-Final
```

### 2. Instalar dependencias
Dado que el proyecto utiliza `pnpm`, instala las dependencias ejecutando:
```bash
pnpm install
```

### 3. Iniciar el servidor de desarrollo
Para levantar el servidor local con recarga en vivo (hot reload):
```bash
pnpm dev
```
El sitio estará disponible en [http://localhost:4321](http://localhost:4321).

### 4. Compilar para producción
Para generar la build de producción optimizada en la carpeta `/dist`:
```bash
pnpm build
```

### 5. Previsualizar la build de producción
Para probar localmente el sitio compilado exactamente como se verá en el servidor de producción:
```bash
pnpm preview
```

---

## 🔧 Pasos de Configuración para Despliegue

Para personalizar el portafolio antes de subirlo a producción, realiza los siguientes ajustes:

### 1. Configurar Formspree (Formulario de Contacto)
El formulario de contacto utiliza [Formspree](https://formspree.io/) para procesar correos electrónicos de manera segura sin backend:
1. Crea una cuenta gratuita en Formspree.
2. Crea un nuevo formulario y copia el ID obtenido.
3. Abre `src/components/Contacto.astro` y en la línea 75 actualiza el atributo `action`:
   ```html
   <form action="https://formspree.io/f/TU_ID_DE_FORMSPREE" method="POST">
   ```

### 2. Actualizar el Dominio de Producción
Edita `astro.config.mjs` para establecer tu URL real para la generación del sitemap y optimización de metadatos:
```javascript
export default defineConfig({
  site: 'https://tu-dominio-real.com',
  // ...
});
```
También actualiza la URL del Sitemap dentro de `public/robots.txt`:
```text
Sitemap: https://tu-dominio-real.com/sitemap-index.xml
```

### 3. Personalizar la Imagen de Open Graph (SEO)
Para que las redes sociales y plataformas de mensajería muestren una vista previa al compartir tu enlace, añade una imagen de 1200x630px llamada `og-image.jpg` dentro del directorio `public/`.

---

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Siéntete libre de clonarlo, modificarlo y usarlo para crear tu propio portafolio.
