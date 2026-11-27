export const portfolio = {
  name: 'Aravind Raju',
  roles: ['Full-stack Developer', 'MERN Stack Developer', 'Creative Problem Solver'],
  location: 'India',
  email: 'aravindrajusobha@gmail.com',
  about: 'I’m a curious developer who enjoys turning ideas into useful, thoughtful digital experiences. I build with a growing foundation in JavaScript, React, Node.js and databases, and I’m always learning by making.',
  stats: [{ value: '5+', label: 'Projects explored' }, { value: '2', label: 'Infosys Springboard certificates' }],
  skills: [
    { group: 'Frontend', icon: '◈', skills: [{ name: 'HTML & CSS', progress: 88 }, { name: 'JavaScript', progress: 76 }, { name: 'React', progress: 68 }] },
    { group: 'Backend', icon: '⌘', skills: [{ name: 'Node.js', progress: 70, certified: true }, { name: 'Express.js', progress: 62 }, { name: 'MongoDB', progress: 58, certified: true }] },
    { group: 'Tools & more', icon: '✳', skills: [{ name: 'Git & GitHub', progress: 68 }, { name: 'Python', progress: 62 }, { name: 'REST APIs', progress: 64 }] },
  ],
  exploring: 'Working towards the full MERN stack (MongoDB, Express, React, Node.js)',
  projects: [
    { title: 'Aarogya Drishti', category: 'Health technology', description: 'A health focused project designed to make useful information easier to reach.', tech: ['React', 'JavaScript', 'CSS'], accent: 'mint' },
    { title: 'Smart Split', category: 'Productivity', description: 'A practical app concept for splitting shared costs and keeping groups in sync.', tech: ['JavaScript', 'React', 'Node.js'], accent: 'violet' },
    { title: 'CourseNest', category: 'Learning platform', description: 'An approachable learning experience with clear paths for curious learners.', tech: ['React', 'CSS', 'Node.js'], accent: 'amber' },
  ],
  moreProjects: [{ title: 'Lensora', description: 'A visual home for photography and creative work.', tech: ['HTML', 'CSS', 'JavaScript'] }, { title: 'NeoTrip', description: 'A travel planning experience for discovering places and building itineraries.', tech: ['React', 'JavaScript'] }],
  education: [{ course: 'Bachelor of Technology', field: 'Computer Science and Engineering', school: 'India', period: '2022 — 2026' }],
  verifyUrl: 'https://verify.onwingspan.com',
  certificates: [
    { title: 'Server-side Programming with Node.js for Beginners', issuer: 'Infosys Springboard', completed: 'November 19, 2026', issued: 'November 23, 2026', file: '/certificates/nodejs-certificate.pdf', preview: '/certificates/nodejs-certificate.png', tags: ['Node.js', 'Server-side', 'Backend'] },
    { title: 'Learning MongoDB', issuer: 'Infosys Springboard', completed: 'November 21, 2026', issued: 'November 23, 2026', file: '/certificates/mongodb-certificate.pdf', preview: '/certificates/mongodb-certificate.png', tags: ['MongoDB', 'Databases', 'NoSQL'] },
  ],
};
