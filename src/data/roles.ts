/** The kinds of work Ankit does, each with something to check it. Shown on the About page and in llms-full.txt. */
export interface RoleFit { name: string; text: string; href: string; cta: string }

export const roles: RoleFit[] = [
  { name: 'Software developer', text: 'My job title. I work on web and mobile apps at Pashupatastra Solutions, from the first screen to the running server.', href: '/resume/', cta: 'Resume' },
  { name: 'Full-stack developer', text: 'React and React Native on the front, Python, FastAPI and Node.js behind it, and PostgreSQL or MongoDB underneath.', href: '/projects/world-chat/', cta: 'World Chat' },
  { name: 'GenAI engineer', text: 'RAG assistants that read documents and show the page each answer came from, and plain English turned into SQL.', href: '/projects/erp-graph-explorer/', cta: 'ERP Graph Explorer' },
  { name: 'Agentic AI engineer', text: 'AI agents that pick their own tools, such as web search, GitHub search and a calculator, built with LangGraph and LangChain.', href: '/projects/cortexai-agent/', cta: 'CortexAI Agent' },
  { name: 'Machine learning engineer', text: 'Face recognition, person detection from overhead video and image classifiers with PyTorch, TensorFlow and OpenCV.', href: '/projects/multi-face-recognition-attendance/', cta: 'Face recognition attendance' },
];
