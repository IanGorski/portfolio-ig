export type Project = {
  id: string;
  title: string;
  descriptionEs: string;
  descriptionEn: string;
  repoUrl: string;
  videoUrl: string; 
  posterUrl?: string; 
  deployUrl?: string; 
  techs?: string[]; 
};

export const projects: Project[] = [
  {
    id: 'landing-auth',
    title: 'Landing Page - Autenticación Robusta',
    descriptionEs: 'Landing con sistema de autenticación robusta, manejo de sesión y despliegue en Vercel. Incluye flujo de login/registro y protección de rutas.',
    descriptionEn: 'Landing with robust authentication, session handling and Vercel deployment. Includes login/sign-up flow and protected routes.',
    repoUrl: 'https://github.com/IanGorski/Landing_Page_Autenticacion_robusta_gestion_de_sesion',
    videoUrl: '/videos/landing-auth.mp4',
    posterUrl: '/videos/landing-auth-poster.jpg',
    deployUrl: 'https://landing-page-autenticacion-robusta.vercel.app/',
    techs: [
      'Vite',
      'React 18+',
      'CSS modularizado',
      'localStorage/sessionStorage',
      'Web Crypto API',
      'Web Audio API',
      'navigator.vibrate',
      'Vercel'
    ]
  },
  {
    id: 'gestor-postulaciones-tareas',
    title: 'Gestor de Postulaciones y Tareas',
    descriptionEs:
      'Aplicación web moderna para gestionar postulaciones laborales y tareas, pensada para ayudar a personas y equipos a organizar procesos de selección, adjuntar currículums y realizar búsquedas rápidas, todo en una interfaz visualmente atractiva y motivadora.',
    descriptionEn:
      'Modern web app to manage job applications and tasks, designed to help individuals and teams organize selection processes, attach resumes, and perform quick searches, all in a visually appealing and motivating interface.',
    repoUrl: 'https://github.com/IanGorski/gestor-postulaciones-tareas',
    videoUrl: '/videos/gestor-postulaciones-tareas.mp4',
    posterUrl: '/videos/gestor-postulaciones-tareas-poster.jpg',
    deployUrl: 'https://gestor-postulaciones-tareas.vercel.app/',
    techs: [
      'React',
      'Vite',
      'Material UI (MUI)',
      'Framer Motion',
      'CSS personalizado',
      'JavaScript (ES6+)',
      'HTML5',
      'Node.js & npm',
      'Testing Library',
      'LocalStorage',
      'i18n',
      'Exportación PDF/Excel/CSV',
      'Git & GitHub'
    ]
  },
  {
    id: 'call-center-analytics',
    title: 'Sistema de Gestión de Casos y Bajas para Call Center',
    descriptionEs:
      'Aplicación de escritorio multiplataforma (React + Vite + Electron) para gestionar casos y bajas con dashboards interactivos, CRUD con filtros/paginación y exportación a Excel/CSV. Soporta trabajo offline con persistencia local y theming con variables CSS.',
    descriptionEn:
      'Cross‑platform desktop app (React + Vite + Electron) to manage cases and cancellations with interactive dashboards, CRUD with filters/pagination and Excel/CSV export. Supports offline work via local persistence and theming with CSS variables.',
    repoUrl: 'https://github.com/IanGorski/call_center_analytics_tool',
    videoUrl: '/videos/call-center-analytics.mp4',
    posterUrl: '/videos/call-center-analytics-poster.jpg',
    deployUrl: 'https://call-center-analytics-tool-jggz.vercel.app/',
    techs: [
      'React 19.1.0',
      'Vite 7.0.4',
      'Electron 30.5.1',
      'electron-builder 26.0.12',
      'xlsx 0.18.5',
      'ESLint 9.30.1',
      'Lucide React',
      'CSS Custom Properties'
    ]
  },
  {
    id: 'stock-productos-gatito',
    title: 'Stock Productos Gatito',
    descriptionEs: 'Aplicación web para gestión de inventario: productos y categorías, dashboard con métricas (stock total, bajos, sin stock), gráfico circular por categoría, CRUD completo, filtros dinámicos, modo oscuro persistente e importación / exportación CSV con reconstrucción de categorías.',
    descriptionEn: 'Inventory management web app: products & categories, dashboard with KPIs (total, low & missing stock), pie chart by category, full CRUD, dynamic filters, persistent dark mode and CSV import/export with category reconstruction.',
    repoUrl: 'https://github.com/IanGorski/Proyecto_stock_productos_gatito',
    videoUrl: '/videos/stock-gatito.mp4', // TODO: Reemplazar si agregas un video demo real
    posterUrl: '/videos/stock-gatito-poster.jpg', // TODO: Reemplazar con un poster (thumbnail) real
    deployUrl: 'https://proyecto-stock-productos-gatito.vercel.app/',
    techs: [
      'React 19',
      'Vite 7',
      'MUI + Emotion',
      'Recharts',
      'LocalStorage',
      'CSV Import/Export',
      'Dark Mode',
      'Responsive'
    ]
  }
];
