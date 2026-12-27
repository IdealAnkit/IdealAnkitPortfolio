export interface Skill {
  name: string;
  note: string; // where it was used, in plain words
  projects?: string[]; // project slugs
}
export interface Coach {
  id: string;
  title: string;
  line: string;
  color: 'blue' | 'maroon' | 'green' | 'ink' | 'red';
  skills: Skill[];
}

export const coaches: Coach[] = [
  {
    id: 'ai',
    title: 'Generative AI',
    line: 'Features built on language models that people can check and trust.',
    color: 'blue',
    skills: [
      { name: 'RAG', note: 'PDF answers with page numbers', projects: ['cortexai-agent'] },
      { name: 'AI agents', note: 'An assistant that picks the right tool', projects: ['cortexai-agent'] },
      { name: 'Tool calling', note: 'Web search, Wikipedia, GitHub and calculator tools', projects: ['cortexai-agent'] },
      { name: 'Gemini API', note: 'Questions turned into SQL, and embeddings', projects: ['erp-graph-explorer', 'land-records-ai-assistant'] },
      { name: 'LangChain', note: 'Models, prompts and text splitting in CortexAI', projects: ['cortexai-agent'] },
      { name: 'LangGraph', note: 'Runs the steps of the CortexAI agent', projects: ['cortexai-agent'] },
      { name: 'pgvector', note: 'Vector search inside Postgres', projects: ['cortexai-agent'] },
      { name: 'Whisper', note: 'Self-hosted speech-to-text service at work' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    line: 'Services that stay up, with clear errors and safe logins.',
    color: 'maroon',
    skills: [
      { name: 'Python', note: 'Main language for APIs and AI work', projects: ['cortexai-agent', 'world-chat', 'mynotes'] },
      { name: 'FastAPI', note: 'Used at work and in three live projects', projects: ['cortexai-agent', 'world-chat', 'mynotes'] },
      { name: 'Node.js', note: 'Used at work and in two live projects', projects: ['erp-graph-explorer', 'land-records-ai-assistant'] },
      { name: 'Express', note: 'REST APIs and request checks', projects: ['erp-graph-explorer', 'land-records-ai-assistant'] },
      { name: 'WebSockets', note: 'Live chat and speech streaming', projects: ['world-chat'] },
      { name: 'SSE streaming', note: 'AI answers that appear as they are written', projects: ['erp-graph-explorer'] },
      { name: 'JWT & roles', note: 'Sign-in with guest, user and admin roles', projects: ['world-chat'] },
      { name: 'Microservices', note: 'API gateway and auth service at work' },
    ],
  },
  {
    id: 'frontend',
    title: 'Web & mobile apps',
    line: 'Screens that load fast and work on small phones.',
    color: 'green',
    skills: [
      { name: 'React', note: 'Used at work and in most projects', projects: ['cortexai-agent', 'erp-graph-explorer', 'land-records-ai-assistant'] },
      { name: 'React Native', note: 'Phone apps at work and in TimeKeeper', projects: ['timekeeper'] },
      { name: 'TypeScript', note: 'Safer front-end and mobile code', projects: ['cortexai-agent', 'timekeeper'] },
      { name: 'JavaScript', note: 'Everyday language on both sides', projects: ['world-chat', 'erp-graph-explorer'] },
      { name: 'Tailwind CSS', note: 'Consistent styling', projects: ['land-records-ai-assistant', 'cortexai-agent'] },
      { name: 'React Flow', note: 'A map of 580 linked records', projects: ['erp-graph-explorer'] },
      { name: 'Expo', note: 'Builds and notifications for mobile', projects: ['timekeeper'] },
      { name: 'Astro', note: 'This website' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine learning',
    line: 'Models trained, tested and compared, not only called.',
    color: 'blue',
    skills: [
      { name: 'PyTorch', note: 'Face recognition, and a model written by hand', projects: ['multi-face-recognition-attendance', 'breast-cancer-classifier-pytorch'] },
      { name: 'TensorFlow', note: 'Image classification', projects: ['gender-vision'] },
      { name: 'scikit-learn', note: 'Classical models and evaluation', projects: ['gender-vision', 'breast-cancer-classifier-pytorch'] },
      { name: 'OpenCV', note: 'Video frames and face detection', projects: ['aerial-watch-drone-detection', 'multi-face-recognition-attendance'] },
      { name: 'YOLOv8', note: 'Finding people in overhead video', projects: ['aerial-watch-drone-detection'] },
      { name: 'FaceNet', note: 'Faces as 512 numbers', projects: ['multi-face-recognition-attendance'] },
      { name: 'pandas', note: 'Cleaning and exploring data', projects: ['breast-cancer-classifier-pytorch'] },
      { name: 'NumPy', note: 'The maths underneath', projects: ['gender-vision'] },
    ],
  },
  {
    id: 'data',
    title: 'Databases',
    line: 'The right store for the job, with a schema that lasts.',
    color: 'maroon',
    skills: [
      { name: 'PostgreSQL', note: 'Used at work and in three live projects', projects: ['cortexai-agent', 'erp-graph-explorer', 'mynotes'] },
      { name: 'MongoDB', note: 'Used at work and in World Chat', projects: ['world-chat'] },
      { name: 'MySQL', note: 'Student records', projects: ['student-management-system'] },
      { name: 'SQLite', note: 'Small services at work' },
      { name: 'SQL', note: 'Queries, joins and schema design', projects: ['erp-graph-explorer'] },
      { name: 'Neon', note: 'Free Postgres that wakes on demand', projects: ['cortexai-agent', 'mynotes'] },
    ],
  },
  {
    id: 'devops',
    title: 'Deployment',
    line: 'Getting it online, and keeping it there.',
    color: 'ink',
    skills: [
      { name: 'Docker', note: 'Packaging services at work' },
      { name: 'AWS', note: 'Cloud servers and hosting' },
      { name: 'Ubuntu Linux', note: 'The servers I deploy to at work' },
      { name: 'Nginx', note: 'Reverse proxy and SSL at work' },
      { name: 'GitHub Actions', note: 'Automatic builds, including this site' },
      { name: 'Vercel', note: 'Hosts four of the live projects', projects: ['cortexai-agent', 'erp-graph-explorer', 'mynotes'] },
      { name: 'Render', note: 'Hosts World Chat', projects: ['world-chat'] },
      { name: 'Git', note: 'Every project, every day' },
    ],
  },
  {
    id: 'cs',
    title: 'Core computer science',
    line: 'The fundamentals under everything else.',
    color: 'red',
    skills: [
      { name: 'DSA', note: '874 LeetCode problems solved' },
      { name: 'C++', note: 'Language of choice for problem solving' },
      { name: 'Java', note: 'Top 1% in the NPTEL Java course' },
      { name: 'C', note: 'Raw socket programming', projects: ['tcp-chat-in-c'] },
      { name: 'Networks', note: 'Three CCNA courses with Cisco Networking Academy', projects: ['tcp-chat-in-c'] },
      { name: 'OOP & DBMS', note: 'B.Tech core subjects' },
      { name: 'Operating systems', note: 'B.Tech core subject' },
    ],
  },
];
