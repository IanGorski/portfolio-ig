export type Project = {
  id: string;
  title: string;
  descriptionEs: string;
  descriptionEn: string;
  repoUrl: string;
  videoUrl: string; // Puede ser .mp4 o enlace de stream
  posterUrl?: string; // Imagen de previsualización opcional
  deployUrl?: string; // Enlace al despliegue (Vercel u otro)
  techs?: string[]; // Tecnologías aplicadas
};

export const projects: Project[] = [
  // Ejemplos iniciales; reemplaza por tus proyectos reales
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
];
