// ============================================================
//  ALL editable portfolio content lives in this one file.
//  Change a value here and the whole site updates.
// ============================================================

export const profile = {
  name: 'Hamza El Kabraoui',
  firstName: 'Hamza',
  title: 'Full-Stack Developer',
  location: 'Meknes, Morocco',
  tagline:
    'I build secure web applications with Java, Spring Boot, Angular, React and Laravel — from the database to the interface.',
  status: 'Student · Looking for a job · Available for freelance',
  photo: 'images/profile.jpg',
  cv: 'files/Hamza-El-Kabraoui-CV.pdf',
  email: 'hamzaelkabraoui@gmail.com',
  phoneDisplay: '+212 652 454 482',
  phoneHref: '+212652454482',
  whatsapp: 'https://wa.me/212652454482',
  github: 'https://github.com/hamzaelk04',
  linkedin: 'https://www.linkedin.com/in/hamza-el-kabraoui-077885220',
  roles: [
    'Full-Stack Developer',
    'Java & Spring Boot Developer',
    'Angular & React Developer',
    'Laravel Developer',
  ],
  heroChips: ['Java', 'Spring Boot', 'Angular', 'React', 'Laravel', 'PostgreSQL', 'AWS', 'Docker'],
};

export const about = {
  heading: 'Autonomous, adaptable, and always building.',
  paragraphs: [
    "I'm a full-stack developer based in Meknes, Morocco, currently in my second year of Full-Stack Web Development (Java / Angular) at YouCode UM6P, after a DUT in Decision-Making Computer Science & Statistics.",
    'I enjoy working across the whole stack: designing clean REST APIs and secure backends, modelling databases, and crafting responsive frontends. My goal is to become a strong full-stack developer who ships reliable, well-tested applications.',
  ],
  strengths: [
    'Autonomy',
    'Adaptability',
    'Communication',
    'Collaboration',
    'Problem solving',
    'Time management',
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'Advanced' },
    { name: 'English', level: 'Professional' },
  ],
};

export const stats = [
  { value: '5+', label: 'Projects built' },
  { value: '4', label: 'Professional experiences' },
  { value: '2', label: 'Certifications' },
  { value: '3', label: 'Languages spoken' },
];

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'JavaScript', 'TypeScript', 'PHP', 'Python', 'SQL'],
  },
  {
    title: 'Backend',
    skills: [
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'Jakarta EE',
      'Laravel',
      'REST APIs',
      'JWT',
      'Maven',
    ],
  },
  {
    title: 'Frontend',
    skills: ['Angular', 'React', 'Tailwind CSS', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS EC2', 'AWS RDS', 'Azure', 'Docker', 'Linux', 'Nginx'],
  },
  {
    title: 'Tools & Methods',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'IntelliJ IDEA',
      'VS Code',
      'Jira',
      'Agile / Scrum',
      'JUnit 5',
      'Mockito',
      'Power BI',
      'Excel',
    ],
  },
];

export const education = [
  {
    school: 'YouCode UM6P',
    program: 'Full-Stack Web Development — Java / Angular',
    period: '2025 — Present',
    detail:
      'Second-year student at Campus Youssoufia, specialising in Java and Angular full-stack development with project-based learning.',
  },
  {
    school: 'École Supérieure de Technologie (EST)',
    program: 'DUT — Decision-Making Computer Science & Statistics',
    period: '2022 — 2024',
    detail:
      'Two-year university diploma combining data analysis, statistics and software development.',
  },
  {
    school: 'Lycée Mohammed IV, Ouarzazate',
    program: 'Baccalaureate — Physical Sciences',
    period: '2021 — 2022',
    detail: 'High-school diploma in physical sciences.',
  },
];

export const experience = [
  {
    role: 'Full-Stack Developer Intern',
    company: 'EHC Groupe',
    period: 'May — Jul 2026',
    description:
      'Built an ERP web application for the company: Spring Boot REST APIs on the backend, an Angular + Tailwind CSS interface, and a PostgreSQL database.',
    tech: ['Spring Boot', 'Angular', 'Tailwind CSS', 'PostgreSQL'],
  },
  {
    role: 'Stock Manager',
    company: 'Club Elclassico',
    period: 'Jan — Sep 2025',
    description:
      'Managed stock and products and calculated revenue, using Excel and Python to keep inventory and figures accurate.',
    tech: ['Excel', 'Python'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'McKenzo',
    period: 'Apr — Jun 2024',
    description:
      'Analysed aircraft parts data to support decision-making, building reports and dashboards.',
    tech: ['Python', 'Excel', 'Power BI'],
  },
  {
    role: 'Backend Developer Intern',
    company: "Commune d'Agadir",
    period: 'Jul — Aug 2023',
    description:
      "Developed the backend of the municipality's institutional website in native PHP with a MySQL database.",
    tech: ['PHP', 'MySQL'],
  },
];

export const projects = [
  {
    name: 'Wanderly',
    featured: true,
    category: 'Full-Stack Platform',
    description:
      'An event and monument management platform with competitions, events, monuments and reservations, built around three roles: Admin, Organizer and Client.',
    features: [
      'Competitions, events & monuments management',
      'Reservation system',
      'Admin / Organizer / Client roles',
    ],
    tech: ['Laravel', 'Blade', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Docker', 'Jira'],
    github: 'https://github.com/hamzaelk04/Wanderly',
    demo: null, // Add the live demo URL here when it is ready.
    image: null, // Add a screenshot path here, e.g. 'images/wanderly.png'.
  },
  {
    name: 'ClinicManager',
    featured: false,
    category: 'Java Web Application',
    description:
      'A clinic management application covering patients, doctors, specialties, availability, appointments and medical records, with authentication and role-based access.',
    features: [
      'Patients, doctors & specialties',
      'Appointments & medical records',
      'Authentication & roles',
    ],
    tech: [
      'Java',
      'Jakarta EE',
      'Servlets',
      'JSP / JSTL',
      'JPA / Hibernate',
      'PostgreSQL',
      'JUnit 5',
      'Mockito',
      'Docker',
    ],
    github: null,
    demo: null,
    image: null,
  },
  {
    name: 'Hotel Booking v2',
    featured: false,
    category: 'Java Application',
    description:
      'A hotel booking system managing rooms, clients, reservations, payments and invoicing, with dynamic pricing and Client / Admin roles.',
    features: [
      'Rooms, clients & reservations',
      'Payments, invoicing & dynamic pricing',
      'Client / Admin roles',
    ],
    tech: ['Java', 'PostgreSQL', 'JDBC', 'Repository Pattern', 'Transactions', 'BCrypt'],
    github: null,
    demo: null,
    image: null,
  },
];

export const certifications = [
  {
    name: 'HTML, CSS, and JavaScript for Web Developers',
    issuer: 'Johns Hopkins University · Coursera',
    date: 'November 2024',
    certificate: 'files/Coursera-HTML-CSS-JavaScript-Certificate.pdf',
    verify: 'https://coursera.org/verify/CJP755BJLHPI',
  },
  {
    name: 'Data Analyst',
    issuer: 'ALX',
    date: 'Python · Excel · SQL',
    certificate: null,
    verify: null,
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
