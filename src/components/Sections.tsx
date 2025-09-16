"use client";

export function Presentation(){
  return (
    <section id="presentacion" className="section pt-10">
      <h2 className="text-3xl font-semibold mb-4">Presentación</h2>
      <p>
        Hola, soy Ian Gorski. Soy desarrollador full stack con experiencia en JavaScript, TypeScript, React, Node.js y tecnologías modernas para el desarrollo de aplicaciones web. Me apasiona resolver problemas mediante la programación, crear interfaces intuitivas y construir soluciones robustas tanto en el frontend como en el backend. En este portfolio encontrarás proyectos de práctica, aplicaciones completas y ejercicios que reflejan mi evolución como profesional.
      </p>
    </section>
  );
}

export function Skills(){
  return (
    <section id="skills" className="section">
      <h2 className="text-3xl font-semibold mb-4">Habilidades</h2>
      <ul className="space-y-1 list-disc pl-5">
        <li>Lenguajes: JavaScript, TypeScript, HTML, CSS</li>
        <li>Frameworks: React, Express, Node.js, Material-UI, Electron</li>
        <li>Testing: Pruebas automatizadas, validación avanzada</li>
        <li>Bases de datos: <em>(Completar)</em></li>
        <li>Trabajo en equipo: <em>(Completar)</em></li>
        <li>Metodologías: Desarrollo incremental, documentación y buenas prácticas</li>
        <li>Otros: Diseño de interfaces, animaciones, gestión de sesión y autenticación robusta</li>
      </ul>
    </section>
  );
}

export function Contact(){
  return (
    <section id="contacto" className="section">
      <h2 className="text-3xl font-semibold mb-4">Contacto</h2>
      <ul className="space-y-1">
        <li>Email: <em>agrega@tu.email</em></li>
        <li>GitHub: <a className="underline" href="https://github.com/IanGorski" target="_blank" rel="noopener noreferrer">github.com/IanGorski</a></li>
        <li>LinkedIn: <em>Agregar perfil</em></li>
        <li>Otras redes: <em>Agregar</em></li>
      </ul>
    </section>
  );
}