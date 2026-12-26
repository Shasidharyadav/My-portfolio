export const links = {
  github: 'https://github.com/Shasidharyadav',
  linkedin: 'https://www.linkedin.com/in/shasidharyadavr/',
};

export const experience = [
  {
    company: 'Meesho',
    team: 'AI Services · Bengaluru',
    roles: [
      {
        title: 'Software Development Engineer',
        dates: 'Nov 2025 – Present',
        highlights: [
          'Led the rollout of a shared catalogue for model, voice and provider configuration across services.',
          'Designed self-service onboarding workflows and built chat-based testing tools for conversational AI agents.',
          'Own backend CRM integrations and support API reliability, release coordination and production operations.',
        ],
      },
      {
        title: 'Software Development Engineer Trainee',
        dates: 'May 2025 – Nov 2025',
        highlights: [
          'Built CRM integration services for enterprise voice agents and delivered integrations from requirements through rollout.',
        ],
      },
    ],
  },
  {
    company: 'Broken Atom',
    team: 'Hyderabad',
    roles: [
      {
        title: 'Software Engineer Intern',
        dates: 'May 2024 – Aug 2024',
        highlights: ['Built responsive web applications with React and Node.js, integrating backend APIs.'],
      },
    ],
  },
  {
    company: 'Recure LLP',
    team: 'Hybrid',
    roles: [
      {
        title: 'Full Stack Development Intern',
        dates: 'Apr 2024 – May 2024',
        highlights: ['Built a clinic website and booking system with Next.js, and a donor-recipient platform with real-time notifications.'],
      },
    ],
  },
];

export const skills = [
  { group: 'AI engineering', items: ['Voice & conversational AI', 'LLM evaluation', 'Agent configuration', 'Integration workflows', 'TensorFlow', 'Keras'] },
  { group: 'Backend & infrastructure', items: ['Python', 'Java', 'Node.js', 'Flask', 'REST APIs', 'AWS', 'Docker', 'Git'] },
  { group: 'Product & data', items: ['JavaScript', 'React', 'Next.js', 'SQL', 'MySQL', 'MongoDB', 'Redis'] },
];

export const projects = [
  {
    name: 'Hisaab',
    category: 'Voice-native AI · Team project',
    description: 'A conversational prototype for small businesses that translates voice or typed requests into reviewable shop operations, with stock, sales and credit updates gated by explicit confirmation.',
    detail: 'Gemini handles intent and tool selection; deterministic application logic validates business writes. Built as a team project for Build with Gemini.',
    stack: ['Gemini', 'Python', 'ADK', 'Docker'],
    link: 'https://github.com/Shasidharyadav/Hisaab',
    feature: true,
  },
  {
    name: 'MediaPipe Pose Estimation',
    category: 'Computer vision',
    description: 'Real-time body landmark detection and angle analysis in a browser using MediaPipe Pose Landmarker.',
    stack: ['React', 'JavaScript', 'MediaPipe'],
    link: 'https://github.com/Shasidharyadav/Mediapipe-pose-estimation',
  },
  {
    name: 'SurplusServe',
    category: 'Full-stack · Hackathon',
    description: 'A platform connecting food donors with recipients through discovery, authentication and real-time notifications.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/Shasidharyadav/SurplusServe',
  },
  {
    name: 'Chitti',
    category: 'Applied NLP · Hackathon',
    description: 'An experimental conversational chatbot exploring mental health-related intents using a Flask backend and NLP models.',
    stack: ['Python', 'Flask', 'NLTK', 'TensorFlow'],
    link: 'https://github.com/Shasidharyadav/Mental-Health',
  },
];
