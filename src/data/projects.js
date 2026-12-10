
// Add a new project by copying one object. `links` is optional.

export const projects = [
  {
    when: 'Dec 2026 – Present · Currently Building · Live Demo Expected: Dec 11, 2026',
    title: 'Real-World Problem Discovery & Collaboration Platform',
    points: [
      'Developing a platform that connects individuals, students, developers, startups and organizations to share real-world problems and collaborate on practical solutions.',
      'Designing public, restricted and invitation-only problem publishing with domain-based discovery, skill-based filtering and personalized problem exploration.',
      'Building collaboration workflows that enable individuals and teams to express interest, connect with problem owners and work together on solutions.',
      'Planning a scalable backend architecture with user authentication, role-based permissions, problem management, collaboration requests and solution tracking.',
    ],
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
  },
  {
    when: 'Full-stack · Live',
    title: 'LinkedIn Post Generator',
    points: [
      'AI-powered app: enter a topic, pick a tone and get a title, LinkedIn-ready post, hashtags and emoji suggestions.',
      'React frontend talks to a FastAPI backend that securely handles Google Gemini generation.',
      'Post regeneration, copy buttons, LinkedIn character-limit tracking, dark and light mode, responsive UI.',
      'API keys kept in environment variables; frontend on Vercel, backend on Render.',
    ],
    tags: ['React', 'Vite', 'FastAPI', 'Gemini AI', 'Axios'],
    links: [
      { label: 'Live demo', href: 'https://linkedin-post-generator-wheat.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Ranga-18/Linkedin-post-Generator' },
    ],
  },
  {
    when: 'Jan 2026 – May 2026',
    title: 'Time-Based Access Control Healthcare System',
    points: [
      'Blockchain-enabled system for secure storage and sharing of patient medical records.',
      'OTP authentication, secret-key verification and role-based access control protect patient data.',
      'Time-limited access lets records be shared temporarily and securely.',
    ],
    tags: ['FastAPI', 'Ganache', 'MySQL'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Ranga-18/Healthcare_Blockchain' },
    ],
  },
  {
    when: 'Jan 2025 – Apr 2025',
    title: 'Real-Time Medicinal Plant Identification',
    points: [
      'Deep learning classifier for medicinal plant species, trained on 12,000+ leaf images with EfficientNet as the teacher model.',
      'Knowledge distillation into a lightweight MobileNetV3 for faster inference on resource-constrained devices.',
      'Built the full training and evaluation pipeline in PyTorch.',
    ],
    tags: ['PyTorch', 'OpenCV', 'EfficientNet', 'MobileNetV3'],
  },
]
