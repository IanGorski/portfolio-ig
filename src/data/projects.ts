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
    id: 'demo-1',
    title: 'Proyecto Demo 1',
    descriptionEs: 'Descripción breve del proyecto en español.',
    descriptionEn: 'Short project description in English.',
    repoUrl: 'https://github.com/IanGorski/demo-1',
    videoUrl: '/videos/demo1.mp4',
    posterUrl: '/videos/demo1-poster.jpg'
  },
  {
    id: 'demo-2',
    title: 'Proyecto Demo 2',
    descriptionEs: 'Otra descripción breve.',
    descriptionEn: 'Another short description.',
    repoUrl: 'https://github.com/IanGorski/demo-2',
    videoUrl: '/videos/demo2.mp4'
  }
  ,
];
