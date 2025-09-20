# 📁 Portfolio – Ian Gorski (Next.js + Animaciones + 3D)

[![Deploy en Vercel](https://vercel.com/button)](https://portfolio-ig-seven.vercel.app/)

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