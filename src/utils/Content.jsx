import React from 'react'; // <--- ESTO ES VITAL
import { 
  Code, Smartphone, Rocket, Settings, 
  Monitor, Zap, Database, Check 
} from 'lucide-react';

export const content = {
  es: {
    nav: ["Inicio", "Servicios", "Proyectos", "Planes", "Equipo", "API", "Contacto"],
    hero: {
      title: "Ingeniería de Software en Tiempo Récord",
      subtitle: "Estrategia de desarrollo desde México para el mundo. Transformamos negocios con código de alta precisión.",
      badge: "Estudio de Software de Próxima Generación",
      cta: "Iniciar Proyecto"
    },
    secTitles: { 
      servicios: "Servicios", 
      proyectos: "Proyectos Realizados", 
      planes: "Nuestros Planes", 
      equipo: "Nuestro Equipo", 
      contacto: "Cuéntanos tu idea" 
    },
    servList: [
      { t: "Desarrollo Web", d: "Sitios ultra rápidos con React y Next.js.", icon: <Code size={32} /> },
      { t: "Apps Móviles", d: "Experiencias nativas potentes con Kotlin.", icon: <Smartphone size={32} /> },
      { t: "Consultoría IT", d: "Digitalizamos tu negocio para el crecimiento.", icon: <Rocket size={32} /> },
      { t: "Soporte", d: "Mantenimiento activo para tus apps.", icon: <Settings size={32} /> }
    ],
    projects: [
      {
        n: "Do App",
        d: "Bloqueador de distracciones para productividad.",
        tech: "Kotlin | SQLite",
        img: "/projects/do1.png",
        desc: "Aplicación diseñada para bloquear distracciones y mejorar la concentración durante sesiones de estudio o trabajo.",
        demo: "https://do.senk.host",
      },
      {
        n: "Footec",
        d: "Delivery para comunidades universitarias.",
        tech: "Kotlin | REST API",
        img: "/projects/fotec.png",
        desc: "Sistema de pedidos enfocado en comunidades estudiantiles con gestión de restaurantes y entregas.",
        demo: "https://senk.host",
      },
      {
        n: "Portal CBT 3",
        d: "Plataforma institucional gubernamental.",
        tech: "PHP | SQL",
        img: "/projects/logoCBT.png",
        desc: "Portal institucional para gestión administrativa y comunicación dentro de la institución.",
        demo: "https://www.cbt3zumpango.edu.mx/",
      }
    ],
    team: [
      { n: "Harold", r: "Lead Full Stack", f: "Arquitectura escalable.", img: "/team/Harold.jpeg", bio: "El personaje ideal para entender y automatizar tu negocio." },
      { n: "Leonel", r: "UI/UX Designer", f: "Interfaces que enamoran.", img: "/team/leo.jpeg", bio: "Ing. Leo, si buscas estilo y ergonomía, yo soy el indicado. Si puedes soñarlo, puedo programarlo.", ig: "https://www.instagram.com/lex._ot?igsh=MXRvcDRweGFqMzF3eg==" },
      { n: "Javo", r: "Backend Engineer", f: "Bases de datos masivas.", img: "/team/javis.png", bio: "Javo desarrollador full-stack apasionado por crear soluciones escalables y fan de los Tigres del Norte.", ig:"https://www.instagram.com/__jeyvo/" },
      { n: "Carlos", r: "DevOps Engineer", f: "Infraestructura Cloud.", img: "/team/carlos.jpeg", bio: "Ing. Carlos, especialista en normalización y administración en Bases de datos.", ig: "https://www.instagram.com/ec.carlos10?igsh=OTg0MjQ3OTlsOHls", fb: "https://www.facebook.com/share/183dN3sNgQ/" },
      { n: "Lynda", r: "Frontend Developer", f: "Experiencias modernas.", img: "/team/lyn.jpeg", bio: "Ing. Lyn, especialista en documentación de apps, mi trabajo es dar orden y claridad a proyectos de software.", ig: "https://www.instagram.com/lyncita_0721?igsh=MWg3dDUxNDA4bzRwbQ==" },
      { n: "Marco", r: "Mobile Developer", f: "Android de alto rendimiento.", img: "/team/marco.jpeg", bio: "Ing. Marco, apasionado por transformar ideas complejas en soluciones digitales eficientes." }
    ],
    buttons: { demo: "Ver demo", repo: "Repositorio", close: "Cerrar" },
    planesInfo: [
      { n: "Plan Reno", d: "Ideal para proyectos pequeños.", price: "$100 MXN / mes", features: ["Hosting 24/7", "Despliegue Rápido", "SSL Seguro"], popular: false },
      { n: "Senk Amigo", d: "Para proyectos con mayor flexibilidad.", price: "$150 MXN / mes", features: ["Todo del Plan Reno", "Acceso a BD", "Soporte Prioritario"], popular: true },
      { n: "Senk Socio", d: "Acompañamiento directo.", price: "$300 MXN / mes", features: ["Todo del Plan Amigo", "Asesoría de Código", "Contacto WhatsApp"], popular: false }
    ],
    testimonios: [
      { name: "CBT 3 Zumpango", role: "Institución", text: "Mejoró nuestra comunicación interna.", rating: 5 },
      { name: "Footec", role: "Startup", text: "Clave para convertir nuestra idea en app.", rating: 5 },
      { name: "Usuario Do", role: "Estudiante", text: "Ayudó a mejorar mi productividad.", rating: 5 }
    ],
    process: [
      { step: "01", title: "Análisis", desc: "Definimos la arquitectura técnica." },
      { step: "02", title: "Diseño", desc: "Interfaces enfocadas en UX." },
      { step: "03", title: "Desarrollo", desc: "Construimos con tecnología moderna." },
      { step: "04", title: "Soporte", desc: "Lanzamiento y evolución continua." }
    ],
    stats: [
      { number: "10", label: "Proyectos", suffix: "+" },
      { number: "6", label: "Ingenieros", suffix: "" },
      { number: "2", label: "Años", suffix: "+" },
      { number: "100", label: "Satisfacción", suffix: "%" }
    ],
    caseStudies: [
      { title: "Portal CBT 3", problem: "Necesitaban mejorar la gestión administrativa.", solution: "Desarrollamos un portal con CMS.", result: "Administración simplificada.", tech: ["PHP", "SQL"] },
      { title: "Footec Delivery", problem: "Pedidos de comida en campus.", solution: "Ecosistema de delivery móvil.", result: "Pedidos rápidos y seguros.", tech: ["Kotlin", "REST API"] },
      { title: "Do App", problem: "Baja concentración por celular.", solution: "Bloqueador de distracciones nativo.", result: "Aumento de productividad.", tech: ["Kotlin", "Android"] }
    ]
  },
  en: {
    nav: ["Home", "Services", "Projects", "Plans", "Team", "API", "Contact"],
    hero: {
      title: "Software Engineering at Breakneck Speed",
      subtitle: "Development strategy from Mexico to the world. We scale businesses with high-precision code.",
      badge: "Next-Gen Software Studio",
      cta: "Get Started"
    },
    secTitles: { servicios: "Services", proyectos: "Selected Works", planes: "Our Plans", equipo: "The Team", contacto: "Let's build something" },
    servList: [
      { t: "Web Development", d: "Ultra-fast sites with React & Next.js.", icon: <Code size={32} /> },
      { t: "Mobile Apps", d: "Powerful native experiences with Kotlin.", icon: <Smartphone size={32} /> },
      { t: "IT Consulting", d: "Digitalizing your business for growth.", icon: <Rocket size={32} /> },
      { t: "Support", d: "Active maintenance for your apps.", icon: <Settings size={32} /> }
    ],
    projects: [
      {
        n: "Do App",
        d: "Focus-driven distraction blocker.",
        tech: "Kotlin | SQLite",
        img: "/projects/do1.png",
        desc: "App designed to block distractions and improve focus during work.",
        demo: "https://do.senk.host",
      },
      {
        n: "Footec",
        d: "Smart delivery ecosystem.",
        tech: "Kotlin | REST API",
        img: "/projects/fotec.png",
        desc: "Order system for student communities with delivery tracking.",
        demo: "https://senk.host",
      },
      {
        n: "CBT 3 Portal",
        d: "Institutional platform.",
        tech: "PHP | SQL",
        img: "/projects/logoCBT.png",
        desc: "Institutional portal for administrative management.",
        demo: "https://www.cbt3zumpango.edu.mx/",
      }
    ],
    team: [
      { n: "Harold", r: "Lead Full Stack", f: "Scalable architecture.", img: "/team/Haro.png", bio: "The ideal person to automate your business." },
      { n: "Leonel", r: "UI/UX Designer", f: "Interfaces to fall in love with.", img: "/team/leo.jpeg", bio: "If you can dream it, I can program it." },
      { n: "Javo", r: "Backend Engineer", f: "Large-scale databases.", img: "/team/javis.png", bio: "Designs robust APIs for thousands of users." },
      { n: "Carlos", r: "DevOps Engineer", f: "Cloud Infrastructure.", img: "/team/carlos.jpeg", bio: "Specialist in database administration." },
      { n: "Lynda", r: "Frontend Developer", f: "Modern experiences.", img: "/team/lyn.jpeg", bio: "Specialist in bringing clarity to projects." },
      { n: "Marco", r: "Mobile Developer", f: "High-performance Android.", img: "/team/marco.jpeg", bio: "Passionate about transforming ideas into solutions." }
    ],
    buttons: { demo: "View demo", repo: "GitHub", close: "Close" },
    planesInfo: [
      { n: "Reno Plan", d: "Ideal for small projects.", price: "$100 MXN / mo", features: ["24/7 Hosting", "Fast Deployment", "Secure SSL"], popular: false },
      { n: "Senk Friend", d: "For more flexible projects.", price: "$150 MXN / mo", features: ["Everything in Reno", "DB Access", "Priority Support"], popular: true },
      { n: "Senk Partner", d: "Direct accompaniment.", price: "$300 MXN / mo", features: ["Everything in Friend", "Code Mentoring", "WhatsApp Contact"], popular: false }
    ],
    testimonios: [
      { name: "CBT 3 Zumpango", role: "Institution", text: "Improved our internal communication.", rating: 5 },
      { name: "Footec Team", role: "Startup", text: "Key to turning our idea into an app.", rating: 5 },
      { name: "Do App User", role: "Student", text: "Helped improve my productivity.", rating: 5 }
    ],
    process: [
      { step: "01", title: "Analysis", desc: "We define the technical architecture." },
      { step: "02", title: "Design", desc: "UX-focused interfaces." },
      { step: "03", title: "Development", desc: "Built with modern technology." },
      { step: "04", title: "Support", desc: "Continuous launch and evolution." }
    ],
    stats: [
      { number: "10", label: "Projects", suffix: "+" },
      { number: "6", label: "Engineers", suffix: "" },
      { number: "2", label: "Years", suffix: "+" },
      { number: "100", label: "Satisfaction", suffix: "%" }
    ],
    caseStudies: [
      { title: "CBT 3 Portal", problem: "Needed better admin management.", solution: "Developed a portal with CMS.", result: "Simplified administration.", tech: ["PHP", "SQL"] },
      { title: "Footec Delivery", problem: "On-campus food orders.", solution: "Mobile delivery ecosystem.", result: "Fast and secure ordering.", tech: ["Kotlin", "REST API"] },
      { title: "Do App", problem: "Phone distractions.", solution: "Native distraction blocker.", result: "Productivity boost.", tech: ["Kotlin", "Android"] }
    ]
  }
};