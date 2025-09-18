# 📁 Portfolio – Ian Gorski (Next.js + Animaciones + 3D)

[![Deploy en Vercel](https://vercel.com/button)](https://portfolio-ig-two.vercel.app/)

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

```
portfolio-ig/
├─ public/
│  ├─ assets (svgs, íconos)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx        # Layout raíz (tema, fuentes, metadatos)
│  │  ├─ page.tsx          # Página principal (Home)
│  │  ├─ globals.css       # Estilos globales + utilidades personalizadas
│  ├─ components/
│  │  ├─ Hero.tsx          # Sección inicial (headline + subtítulo animado)
│  │  ├─ Sections.tsx      # Contenedor de secciones (presentación, skills, contacto)
│  │  ├─ SectionHeading.tsx# Encabezado reutilizable (animación + variantes)
│  │  ├─ Scene3D.tsx       # Ejemplo de integración gráfica / decorativa
│  │  ├─ CanvasParticles.tsx / LogoAnimated.tsx / SpringDemo.tsx (si aplica)
│  │  ├─ ...               # Más componentes visuales
│  ├─ context/
│  │  └─ LanguageContext   # Cambio ES/EN
│  └─ (futuro) modules/    # Espacio para lógica de dominio
├─ eslint.config.mjs
├─ tsconfig.json
├─ next.config.ts
├─ package.json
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

## 📦 Despliegue en Vercel

1. Haz push a tu repositorio en GitHub.
2. Ve a [vercel.com](https://vercel.com/) y conecta el repo.
3. Vercel detecta Next.js automáticamente y despliega.
4. Si tienes lockfiles duplicados, elimina el que no corresponda para evitar warnings.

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
- (Agregar LinkedIn / email cuando esté listo)

---

> Feedback bienvenido. Iteraciones futuras apuntarán a añadir contenido real y casos prácticos.
