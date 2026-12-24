export type NavItem = { id: string; label: string };

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ProjectLink = {
  label: string;
  href: string | null;
  note?: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  detail?: string;
  stack: string[];
  status: string;
  links: ProjectLink[];
  monogram: string;
  featured?: boolean;
  comingSoon?: boolean;
};

export type Activity = {
  title: string;
  org: string;
  role?: string;
  points: string[];
};

export type Interest = { title: string; blurb: string };

export const profile = {
  fullName: 'Nesma Mohamed Abdellatif',
  firstName: 'Nesma',
  title: 'Computer Science Student | Aspiring Software Developer',
  university: 'Innovation University (IU), Egypt',
  level: 'Second-year Computer Science student',
  location: 'Egypt',
  heroHeading: 'Hello, I’m Nesma Mohamed Abdellatif.',
  heroIntro: [
    'I’m a Computer Science student passionate about technology, continuous learning, and exploring how software and intelligent systems can solve meaningful real-world problems.',
    'I’m interested in Software Development, Artificial Intelligence, Data Science, and Bioinformatics, and I’m constantly working to expand my knowledge through projects, technical activities, and collaborative experiences.',
  ],
  mission:
    'My personal mission is to continuously learn, explore different areas of technology, and build meaningful solutions that can positively impact people’s lives.',
  cvPath: 'cv/Nesma-Mohamed-Abdellatif-CV.pdf',
};

export const nav: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'activities', label: 'Activities' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const about: string[] = [
  'I’m in my second year of a Computer Science degree at Innovation University in Egypt. Most of what I know has come from following coursework further than it strictly asked: reading past the topic, rebuilding things to see how they work, and working with other people on projects that have a deadline.',
  'Software development is where I spend most of my time, but my curiosity does not stay in one lane. I have taken part in technical bootcamps and hackathons, including the NASA Space Apps Challenge with the Ctrl+Earth team, AI activities with the Microsoft Student Club, an LLMs bootcamp, and a robotics bootcamp run with IEEE at my university. Bioinformatics interests me because it sits where computing meets biology, and large language models because they are still being worked out in public.',
  'What I want from the next few years is to learn in rooms I have not been in yet: international programmes, internships, research groups, and teams building technology that reaches the people usually left out of it.',
];

export const skills: SkillGroup[] = [
  {
    title: 'Programming',
    items: ['C++', 'Object-Oriented Programming'],
  },
  {
    title: 'Computer science fundamentals',
    items: ['Data Structures', 'Algorithms', 'Problem solving', 'Database fundamentals'],
  },
  {
    title: 'Tools and technologies',
    items: ['Git', 'GitHub', 'Qt', 'Arduino'],
  },
  {
    title: 'AI and emerging technologies',
    items: [
      'Artificial intelligence, foundations',
      'Large language models, introductory',
      'Transformers and attention',
      'Fine-tuning and supervised fine-tuning, concepts',
    ],
  },
];

export const skillsNote =
  'Each of these is something I have studied or used in coursework and projects. I have left proficiency levels off on purpose: a label would claim more than the work does.';

export const projects: Project[] = [
  {
    id: 'audio-signal-analysis',
    index: '01',
    title: 'Audio Signal Analysis',
    tagline: 'Mathematics (3) course project · MATLAB',
    description:
      'A MATLAB study of a short audio recording, built as a team project for Mathematics (3). The script rebuilds the clip with Fourier series at 5, 15 and 50 harmonics, then compares a numerical transform against MATLAB’s own FFT on the same frequency grid.',
    detail:
      'It goes on to add white noise and remove it with a 1,500 Hz low-pass filter while printing the signal-to-noise ratio before and after, and finishes by compressing the clip to the K largest frequency bins and plotting the reconstruction error as K grows.',
    stack: ['MATLAB', 'Fourier analysis', 'FFT', 'Filtering'],
    status: 'Course project',
    links: [
      {
        label: 'GitHub repository',
        href: 'https://github.com/nesma-nassar/audio-signal-analysis',
        note: 'Fork of the team’s repository, with the README rewritten',
      },
    ],
    monogram: 'AS',
    featured: true,
  },
  {
    id: 'earth-listens',
    index: '02',
    title: 'Earth Listens',
    tagline: 'NASA Space Apps Challenge 2026 · Team Ctrl+Earth',
    description:
      'An accessibility-focused project that makes Earth science information reachable through voice-based interaction and audio experiences, particularly for blind and visually impaired users. The concept connects NASA Earth science information with accessible, audio-first experiences.',
    stack: ['Accessibility', 'Voice interaction', 'NASA Earth science data'],
    status: 'Hackathon project',
    links: [
      { label: 'Project website', href: 'https://earth-listens-alpha.vercel.app/', note: 'Live build' },
      { label: 'Demo video', href: null, note: 'Coming soon' },
    ],
    monogram: 'EL',
  },
  {
    id: 'dna-analysis',
    index: '03',
    title: 'DNA Analysis',
    tagline: 'Under development',
    description:
      'A project in progress exploring the intersection of computer science and biological data analysis. It is early: the questions and the approach are being worked out, and nothing here is finished or published yet.',
    stack: [],
    status: 'Coming soon',
    links: [],
    monogram: 'DNA',
    comingSoon: true,
  },
];

export const activities: Activity[] = [
  {
    title: 'NASA Space Apps Challenge 2026',
    org: 'Team Ctrl+Earth',
    role: 'Participant',
    points: [
      'Worked on Earth Listens, an accessibility-focused concept for NASA Earth science data.',
      'Focus areas: accessibility, Earth science data, and voice-based interaction.',
    ],
  },
  {
    title: 'Microsoft Student Club',
    org: 'AI activities',
    role: 'Participant',
    points: ['Took part in AI-related student activities and sessions run by the club.'],
  },
  {
    title: 'Large Language Models Bootcamp',
    org: 'Microsoft Student Club · AOU',
    role: 'Participant',
    points: [
      'Transformers and attention.',
      'Building applications with large language models.',
      'Fine-tuning and supervised fine-tuning concepts.',
      'Deployment concepts for LLM applications.',
    ],
  },
  {
    title: 'Robotics Bootcamp',
    org: 'IEEE · Innovation University',
    role: 'Participant',
    points: ['Took part in a robotics bootcamp organised with IEEE at Innovation University.'],
  },
  {
    title: 'University technical activities',
    org: 'Innovation University',
    role: 'Participant',
    points: ['Hackathons, student activities and collaborative technical projects alongside coursework.'],
  },
];

export const achievementsNote =
  'Certificates and awards are listed here only once they exist. The slots below are ready for files as they are issued, and nothing has been written in that has not happened.';

export const achievements: { title: string; status: string }[] = [
  { title: 'Bootcamp certificates', status: 'To be added' },
  { title: 'Hackathon participation', status: 'NASA Space Apps 2026' },
  { title: 'Workshops and training programmes', status: 'To be added' },
  { title: 'Academic achievements', status: 'To be added' },
];

export const education = {
  institution: 'Innovation University (IU)',
  place: 'Egypt',
  degree: 'Bachelor of Computer Science',
  level: 'Second year, in progress',
  points: [
    'Coursework across programming, data structures, algorithms, databases and computer architecture.',
    'Mathematics and probability alongside the computing modules.',
  ],
};

export const interests: Interest[] = [
  { title: 'Artificial Intelligence', blurb: 'How models learn, and what they still get wrong.' },
  { title: 'Bioinformatics', blurb: 'Computing applied to biological data and questions.' },
  { title: 'Data Science', blurb: 'Turning a messy dataset into something that can be argued from.' },
  { title: 'Software Engineering', blurb: 'Building things that other people can read, run and keep.' },
  { title: 'Computational Biology', blurb: 'The overlap between algorithms and living systems.' },
  { title: 'Accessible Technology', blurb: 'Interfaces that assume a wider range of people.' },
  { title: 'Technology for Social Impact', blurb: 'Work that reaches people usually left out of it.' },
];

export const interestsNote =
  'These are directions I want to learn in, not specialisations I already claim.';

export const contact = {
  primaryEmail: 'nesmmamohmd@gmail.com',
  academicEmail: 'nesma.abdellatif.25030205@iu.edu.eg',
  linkedin: 'https://www.linkedin.com/in/nesma-nassar-81231240a/',
  github: 'https://github.com/nesma-nassar',
  blurb:
    'Email is the fastest way to reach me, whether it is about a project, a programme, a hackathon team or a question about anything on this page. I read everything and I answer.',
};
