# 📁 Portfolio – Ian Gorski (Next.js + Animaciones + 3D)

[![Deploy en Vercel](https://vercel.com/button)](https://portfolio-ig-tan.vercel.app/)

Este es mi portfolio personal, desarrollado con Next.js y animaciones avanzadas. Acá muestro mis proyectos destacados, mis habilidades y las tecnologías que domino, todo en una interfaz moderna, responsive y accesible.

**Funcionalidades principales:**
- Galería de proyectos con videos, descripciones y enlaces directos a GitHub y Vercel.
- Animaciones micro-interactivas, efectos 3D y tilt en tarjetas.
- Sección de habilidades con categorías animadas y menú móvil optimizado.
- Modo oscuro, personalización visual y soporte multilenguaje (español/inglés).
- Escena 3D interactiva con react-three-fiber y partículas canvas.
- Accesibilidad mejorada: contraste, navegación por teclado y estructura semántica.
- Optimización para móviles y tablets: breakpoints, grillas y paddings adaptativos.
- Contacto directo y feedback visual con modales y alertas animadas.

**Tecnologías utilizadas:**
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber & Drei
- Context API (gestión de idioma y tema)
- Geist (fuente principal)
- ESLint, PostCSS, configuración avanzada de breakpoints

---

## ✨ Mejoras recientes

- Responsive global: breakpoints xxs/xs/md, paddings adaptativos, overflow-x hidden, grillas y cards optimizadas para móviles/tablets/desktop.
- Panel de categorías animado en Skills: dropdown con animación slide/fade en móviles y tablets, chips visibles solo en desktop.
- Menú móvil en NavBar con mounted state para evitar errores de hydration.
- Animaciones micro-interactivas: tilt 3D en cards, stagger por carácter, badges dinámicos.
- Escena 3D react-three-fiber con altura y detalle adaptativos.
- Partículas canvas con densidad y opacidad ajustadas según dispositivo.
- Tailwind config con breakpoints personalizados (xxs, xs).

---


## 🗂 Estructura del proyecto

La siguiente es la estructura actual del repositorio con los archivos y carpetas más relevantes:

```
portfolio-ig/
├─ app/
│  ├─ layout.tsx           # Layout raíz: proveedores, fondo, NavBar y Footer
│  ├─ page.tsx             # Página principal (composición de secciones)
│  └─ globals.css          # Estilos globales y utilidades (Tailwind + reglas custom)
├─ public/
│  ├─ videos/
│  │  └─ landing-auth.mp4  # Demo video usado en la galería
├  │  └─ gestor-postulaciones-tareas.mp4 # Otro video demo
├─ src/
│  ├─ components/          # Componentes UI reutilizables
│  │  ├─ AnimatedGradientBackground.tsx
│  │  ├─ BackgroundDecor.tsx
│  │  ├─ CanvasParticles.tsx
│  │  ├─ Hero.tsx
│  │  ├─ Sections.tsx
│  │  ├─ ProjectsGallery.tsx
│  │  ├─ Scene3DThree.tsx   # Versión Three.js pura para la escena 3D
│  │  ├─ Scene3D.tsx        # Versión react-three/fiber (no siempre usada)
│  │  ├─ Footer.tsx
│  │  ├─ NavBar.tsx
│  │  ├─ ContactModal.tsx
│  │  └─ styles/            # CSS Modules por componente
│  ├─ context/
│  │  ├─ LanguageContext.tsx
│  │  └─ ThemeContext.tsx
│  └─ data/
│     └─ projects.ts       # Datos de proyectos (títulos, descripciones, videos, links)
├─ src/data/projects.ts    # listado de proyectos usado por la galería
├─ package.json
├─ tsconfig.json
├─ tailwind.config.mjs
├─ postcss.config.mjs
├─ next.config.ts
├─ eslint.config.mjs
└─ README.md
```

---

## 🚀 Instalación y desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev
```

Abre: http://localhost:3000

---

## 🛠 Tecnologías utilizadas

| Área | Tecnología |
|------|------------|
| Framework | Next.js (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS + utilidades personalizadas |
| Animaciones | Framer Motion |
| 3D / Canvas | react-three-fiber, drei, canvas |
| Fuente / Visual | Geist / Sistema |
| Gestión lenguaje | Context API |

---

## 🎨 Personalización rápida

| Elemento | Cómo modificar |
|----------|----------------|
| Colores degradados | Editar `.gradient-animado*` en `globals.css` |
| Animación tilt tarjeta | Funciones `handleMove / handleLeave` en `Sections.tsx` |
| Velocidad animaciones | Ajustar `stiffness / damping / delay` en Framer Motion |
| Columnas de skills | Cambiar clases `grid-cols-*` en la sección skills |
| Idiomas | Extender objeto en `LanguageContext` |

---

## ♿ Accesibilidad
- Contraste controlado en texto principal
- Animaciones moderadas y desacopladas (sin bloquear interacción)
- Estructura semántica: headings jerárquicos / roles adecuados
- Fácil de extender con atributos ARIA adicionales

---

## 📄 Licencia
Uso personal / educativo. Puedes forkar y adaptar libremente. Si reutilizas gran parte del diseño, agradecer mención.

---

## 🙏 Agradecimientos
- Inspiración visual: portfolios modernos con micro‑interacciones
- Comunidades OSS (Next.js, Tailwind, Framer Motion)

---

## Contacto
Si querés colaborar o dar feedback:
- GitHub: https://github.com/IanGorski

---

> Feedback bienvenido. Iteraciones futuras apuntarán a añadir contenido real y casos prácticos.