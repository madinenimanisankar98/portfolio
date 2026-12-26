// Edit this file to update your portfolio content.
// Empty arrays / "TODO" values are intentional placeholders: nothing is invented.

export const profile = {
  name: 'M. Mani Sankar',
  title: 'Aspiring Software Engineer | AI & Data Science Student',
  intro:
    'I am an AI & Data Science student building software that blends clean engineering with intelligent systems. I love turning ideas into working products, and I am equally drawn to storytelling through cinema and filmmaking.',
  phone: '9676892486',
  email: 'madinenimanisankar98@gmail.com',
  github: 'https://github.com/madinenimanisankar98',
  linkedin: 'https://www.linkedin.com/in/TODO-your-linkedin',
  resumeUrl: '/resume.pdf',
  photo: '/profile.jpg', // put your photo at public/profile.jpg
};

export const education = [
  { level: 'School', name: 'M.C.H.S', detail: 'SSC (10th Class), 2022–2023' },
  { level: 'Intermediate', name: 'Sri Chaitanya College, Nellore', detail: '11th: 2023–2024, 12th: 2024–2025' },
  { level: 'Current Education', name: 'B.Tech, Artificial Intelligence and Data Science', detail: '2nd Year' },
];

export const skills = {
  Programming: ['Python', 'Java', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  'Technology Interests': ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Web Development'],
};

export const projects = [
  {
    name: 'SmartFin: Personal Financial Calculator',
    description:
      'A Flask and Chart.js web app for savings, EMI, GST and percentage calculations, with visual charts for quick financial planning.',
    technologies: ['Flask', 'Chart.js', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://smartfin-calculator.netlify.app/',
    githubUrl: '',
    screenshot: '/screenshot-smartfin.png',
  },
  {
    name: 'AI Personal Learning Assistant',
    description:
      'A learning web app with an AI teacher, code generator, quiz system and progress dashboard, with English and Telugu support.',
    technologies: ['Flask', 'AI APIs', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://learning-three-gilt.vercel.app/',
    githubUrl: 'https://github.com/madinenimanisankar98/learning',
    screenshot: '/screenshot-ai-learning.png',
  },
];

// Placeholders only. Add real entries when you have them.
export const achievements = [];
export const certifications = [];
export const experience = [];

export const goals = [
  { title: 'Become a Software Engineer', text: 'Build reliable, well-engineered software used by real people.' },
  { title: 'Build Advanced AI Projects', text: 'Create AI-powered applications that solve meaningful problems.' },
  { title: 'Become a Film Director', text: 'Tell stories on screen with the same craft I bring to code.' },
];
