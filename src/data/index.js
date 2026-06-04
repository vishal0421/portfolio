// Personal Info
export const personalInfo = {
  name: 'Vishal Kanzariya',
  title: 'Frontend Developer',
  subtitle: 'MERN Stack Developer',
  location: 'Ahmedabad, Gujarat, India',
  phone: '+91 9558698837',
  email: 'kanzariyavishal403@gmail.com',
  linkedin: 'https://linkedin.com/in/vishal0421',
  github: 'https://github.com/vishal0421',
  summary: `Frontend-focused MERN Stack Developer and BCA Graduate with 6 months of industry internship experience. Skilled in React.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB and REST API integration. Built multiple full-stack and frontend applications with authentication, responsive UI and modern development practices. Actively seeking Frontend Developer, React Developer and MERN Stack Developer opportunities.`,
};

// Skills
export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    color: '#00e5ff',
    skills: [
      { name: 'React.js', level: 90, icon: 'SiReact' },
      { name: 'JavaScript', level: 88, icon: 'SiJavascript' },
      { name: 'Tailwind CSS', level: 92, icon: 'SiTailwindcss' },
      { name: 'HTML5', level: 95, icon: 'SiHtml5' },
      { name: 'CSS3', level: 90, icon: 'SiCss3' },
      { name: 'Bootstrap', level: 80, icon: 'SiBootstrap' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: '#7c3aed',
    skills: [
      { name: 'Node.js', level: 78, icon: 'SiNodedotjs' },
      { name: 'Express.js', level: 75, icon: 'SiExpress' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    color: '#f72585',
    skills: [
      { name: 'MongoDB', level: 78, icon: 'SiMongodb' },
      { name: 'Mongoose', level: 75, icon: 'SiMongodb' },
    ],
  },
  {
    id: 'state',
    label: 'State Management',
    color: '#10b981',
    skills: [
      { name: 'Redux Toolkit', level: 80, icon: 'SiRedux' },
      { name: 'Context API', level: 85, icon: 'SiReact' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    color: '#f59e0b',
    skills: [
      { name: 'Git', level: 85, icon: 'SiGit' },
      { name: 'GitHub', level: 88, icon: 'SiGithub' },
      { name: 'VS Code', level: 92, icon: 'FiCode' },
      { name: 'Postman', level: 80, icon: 'SiPostman' },
    ],
  },
];

// Experience
export const experiences = [
  {
    id: 1,
    company: 'Spectrics Solutions',
    role: 'MERN Stack Intern',
    duration: 'Dec 2025 – Present',
    location: 'Ahmedabad, Gujarat',
    type: 'Internship',
   description: 'Completed a 6-month MERN Stack internship, contributing to full-stack web applications using React.js, Node.js, Express.js, MongoDB, Redux Toolkit and REST APIs.',
    responsibilities: [
      'Developed responsive frontend interfaces using React.js and Tailwind CSS',
      'Built RESTful APIs with Node.js and Express.js',
      'Worked with MongoDB and Mongoose for database operations',
      'Implemented state management using Redux Toolkit',
      'Collaborated with team using Git and GitHub workflows',
      'Participated in code reviews and agile sprint planning',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit', 'Git'],
    color: '#00e5ff',
  },
];

export const projects = [
{
id: 1,
title: 'FreshGrocer',
subtitle: 'Full Stack MERN Grocery E-Commerce Platform',
description:
'A complete MERN-based grocery e-commerce application featuring authentication, product management, cart system, checkout flow, order tracking, and admin dashboard.',

longDescription:
  'FreshGrocer is a production-ready grocery e-commerce platform built using the MERN stack. The application includes secure JWT authentication, role-based access control, product catalog management, shopping cart functionality, order processing, responsive UI, and an admin dashboard for managing products, orders, and users.',

tags: ['MERN', 'Full Stack', 'E-Commerce'],

tech: [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'JWT Authentication',
  'Redux Toolkit',
  'REST APIs'
],

github: 'https://github.com/vishal0421',
live: 'https://gleeful-cocada-380690.netlify.app/',

color: '#00e5ff',
gradient: 'from-cyan-500/20 to-violet-500/20',

features: [
  'JWT Authentication',
  'Role Based Access',
  'Product Management',
  'Shopping Cart',
  'Order Management',
  'Responsive Design',
  'Admin Dashboard',
  'REST API Integration'
]

},

{
id: 2,
title: 'ShopWave',
subtitle: 'Modern React E-Commerce Frontend',

description:
  'A premium React.js e-commerce frontend featuring product browsing, filtering, search, wishlist functionality, responsive design, and modern animations.',

longDescription:
  'ShopWave is a modern frontend-focused e-commerce project built with React.js and Tailwind CSS. It showcases advanced UI development practices including responsive layouts, reusable components, dynamic filtering, wishlist functionality, routing, animations, and clean user experience design.',

tags: ['React', 'Frontend', 'UI/UX'],

tech: [
  'React.js',
  'Tailwind CSS',
  'Context API',
  'React Router DOM',
  'Framer Motion',
  'Axios'
],

github: 'https://github.com/vishal0421',
live: 'https://creative-sopapillas-5d719d.netlify.app/',

color: '#7c3aed',
gradient: 'from-violet-500/20 to-pink-500/20',

features: [
  'Product Filtering',
  'Product Search',
  'Wishlist System',
  'Cart Functionality',
  'Responsive Design',
  'Reusable Components',
  'Smooth Animations',
  'Modern UI/UX'
]

}
];
// Education
export const education = [
 {
  id: 1,
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'Shree C U Shah College of Commerce Management & Computer Education',
  duration: '2023 – 2026',
  percentage: '68.61% | First Class | CGPA: 6.82',
  location: 'Surendranagar, Gujarat',
  status: 'completed',
  color: '#00e5ff',
},
  {
    id: 2,
    degree: '12th Commerce',
    institution: 'Shree D A Vidhyamandir',
    duration: '2023',
    percentage: '71%',
    location: 'Dhandhuka, Gujarat',
    status: 'completed',
    color: '#7c3aed',
  },
];

// Stats
export const stats = [
  { label: 'Projects Built', value: '5+', icon: '🚀' },
  { label: 'Tech Skills', value: '15+', icon: '⚡' },
  { label: 'Months Experience', value: '6+', icon: '💼' },
  { label: 'Commits Made', value: '200+', icon: '🔥' },
];

// Filter categories for projects
export const projectFilters = ['All', 'Frontend', 'React', 'MERN'];

// Tech icon floating in hero
export const floatingTechIcons = [
  { icon: 'SiReact', color: '#61dafb', label: 'React' },
  { icon: 'SiNodedotjs', color: '#68a063', label: 'Node' },
  { icon: 'SiMongodb', color: '#47a248', label: 'MongoDB' },
  { icon: 'SiJavascript', color: '#f7df1e', label: 'JS' },
  { icon: 'SiTailwindcss', color: '#06b6d4', label: 'Tailwind' },
  { icon: 'SiExpress', color: '#ffffff', label: 'Express' },
];
