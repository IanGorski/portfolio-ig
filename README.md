# 📁 Portfolio – Ian Gorski (Next.js + Animaciones + 3D)

[![Deploy en Vercel](https://vercel.com/button)](https://portfolio-ig-two.vercel.app/)

---

## 📝 Reglas para commits

Este proyecto utiliza el estándar **Conventional Commits** para mantener un historial claro y profesional. Ejemplos de mensajes:

- `feat: agrega nueva funcionalidad`
- `fix: corrige un bug`
- `docs: actualiza documentación`
- `style: cambios de formato o estilos`
- `refactor: refactorización de código`
- `test: agrega o corrige tests`
- `chore: tareas de mantenimiento (dependencias, configs)`

**Recomendaciones:**
- Haz commits pequeños y agrupados por tipo de cambio.
- Usa el prefijo adecuado y una descripción breve.
- Si el cambio es mayor, explica en el cuerpo del commit.

Más info: [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/)
# 📁 Portfolio – Ian Gorski (Next.js + Animaciones + 3D)


> Portfolio personal construido con Next.js (App Router), Tailwind CSS, animaciones detalladas con Framer Motion y una escena 3D experimental. Incluye internacionalización simple (ES/EN), componentes reutilizables y enfoque modular para iterar rápido.

---

## ✨ Características principales

- Diseño responsivo optimizado (grid adaptativo de habilidades, layout fluido)
- Animaciones micro‑interactivas (hover 3D tilt, stagger por carácter, badges dinámicos)
- Componentización escalable (`SectionHeading`, tarjetas de categorías, escena 3D)
- Modo oscuro listo mediante clases + tokens CSS
- Internacionalización básica (ES / EN) vía contexto
- Tipografía y tratamiento visual consistente (línea superior, degradados opcionales, sombras controladas)
- Preparado para extender con proyectos, blog o experiencias interactivas
- Código tipado (TypeScript) y limpio para futuras ampliaciones
- Separación clara de estilos globales y utilidades visuales reutilizables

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

## 🔧 Lógica y patrones clave

### 1. Animaciones por carácter
El título y subtítulos se dividen en caracteres para aplicar `staggerChildren` y reforzar la atención visual sin saturar.

### 2. Tarjetas con interacción 3D
Movimiento ligero basado en posición del cursor (`transform: rotateX/rotateY`) + elevación controlada para sensación táctil.

### 3. Componente `SectionHeading`
Centraliza: degradados opcionales, línea superior, badge (eliminado para simplicidad), alineación y animación.

### 4. Internacionalización ligera
Contexto React envuelve el árbol; se podría sustituir por una solución más robusta (p.ej. next-intl) si escala.

### 5. Diseño escalable
Las secciones están desacopladas: se pueden añadir nuevas (Proyectos, Blog, Experimentos) sin romper la estructura base.

### 6. Tokens y utilidades CSS
Clases como `.gradient-animado`, `.gradient-animado-warm`, `.section-heading-line`, `.line-bar` permiten consistencia visual.

---

## 🛠 Tecnologías utilizadas

| Área | Tecnología |
|------|------------|
| Framework | Next.js (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS + utilidades personalizadas |
| Animaciones | Framer Motion |
| 3D / Canvas (opcional) | Scene decorativa / Partículas |
| Fuente / Visual | Geist / Sistema |
| Gestión lenguaje | Context API |

---

## 🚀 Inicio rápido

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Lint (si configurado para CI)

```
Abrir: http://localhost:3000

---

## 📂 Scripts (package.json)

| Script | Descripción |
|--------|------------|
| dev | Arranca servidor de desarrollo |
| build | Genera build de producción |
| start | Sirve la build (si se configura) |
| lint | Ejecuta ESLint |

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
- (Agregar LinkedIn / email cuando esté listo)

---

> Feedback bienvenido. Iteraciones futuras apuntarán a añadir contenido real y casos prácticos.
