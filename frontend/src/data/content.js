// #new start - single source of truth for fallback content (mirrors /api/*)
export const profile = {
  name: 'Devnandhan M',
  displayName: 'Devnandhan',
  role: 'Python Full-Stack Developer',
  location: 'Kerala, India',
  timeZone: 'Asia/Kolkata',
  email: 'devnandhan4321@gmail.com',
  github: 'https://github.com/devnandhan4321-code',
  linkedin: '',
  summary:
    'Computer Science and Engineering background, focused on Python full-stack development, REST APIs and practical software projects.',
  availability: 'Available for opportunities',
  focus: ['Python', 'Django', 'Django REST Framework', 'React', 'SQL'],
};

export const navItems = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'work', label: 'Work', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'about', label: 'About', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

export const projects = [
  {
    id: 'drivemate-ai',
    no: '01',
    name: 'DriveMate AI',
    category: 'AI · Computer Vision · Driver Safety',
    description:
      'A personalized driver-assistance concept that monitors attention and fatigue, then responds with timely alerts and a helpful assistant experience.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'AI'],
    status: 'Final-year project',
    tone: 'blue',
    filters: ['ai'],
  },
  {
    id: 'employee-management-api',
    no: '02',
    name: 'Employee Management API',
    category: 'Backend · REST API',
    description:
      'A Django REST Framework API for employee records, token authentication, role-based permissions and clean CRUD operations.',
    stack: ['Python', 'Django REST Framework', 'SQLite', 'Postman'],
    status: 'Academic project',
    tone: 'red',
    filters: ['backend'],
    link: 'https://github.com/devnandhan4321-code/Employee-Management-API',
  },
  {
    id: 'study-tracker',
    no: '03',
    name: 'Study Tracker',
    category: 'Backend · Productivity',
    description:
      'A study-session tracker concept for recording work, organising tasks and reviewing progress through API-driven data.',
    stack: ['Python', 'Django', 'DRF', 'SQL'],
    status: 'Project concept',
    tone: 'violet',
    filters: ['backend'],
  },
];

export const projectFilters = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI & vision' },
  { id: 'backend', label: 'Backend & APIs' },
];

export const skillGroups = [
  { id: 'languages', title: 'Languages', icon: 'code', items: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
  {
    id: 'backend',
    title: 'Backend & APIs',
    icon: 'layers',
    items: ['Django', 'Django REST Framework', 'Flask', 'REST APIs'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'monitor',
    items: ['React', 'Responsive UI', 'Bootstrap', 'DOM & Fetch'],
  },
  {
    id: 'data',
    title: 'Data & Tools',
    icon: 'database',
    items: ['MySQL', 'SQLite', 'MongoDB', 'Git & GitHub', 'Postman', 'OpenCV'],
  },
];

export const education = [
  {
    period: '2022 — 2026',
    title: 'B.Tech — Computer Science & Engineering',
    place: 'College of Engineering Kottarakkara',
  },
  {
    period: 'Completed',
    title: 'Higher Secondary (+2)',
    place: "St. Mary's Higher Secondary School, Kizhakkekara",
  },
];

export const activities = [
  {
    period: 'IEEE Student Branch',
    title: 'Media Lead',
    detail: 'Event promotion and communications.',
  },
  {
    period: 'College & Community',
    title: 'Workshop support · NSS volunteer · SPC cadet',
    detail: 'Teamwork, communication and community participation.',
  },
  {
    period: 'Languages',
    title: 'English · Hindi · Malayalam',
    detail: '',
  },
];

export const aboutFacts = [
  { no: '01', label: 'Python & web development' },
  { no: '02', label: 'APIs & database design' },
  { no: '03', label: 'AI & computer vision' },
];
// #new end
