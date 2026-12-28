export interface QA {
  q: string;
  a: string; // plain text, also used in structured data
  href?: string;
  cta?: string;
  words: string; // extra search words for the enquiry counter
  home?: boolean; // offered as a quick question
}

export const faq: QA[] = [
  {
    q: 'Who is Ankit Kumar (IdealAnkit)?',
    a: 'Ankit Kumar, known online as IdealAnkit, is a software developer and AI engineer from Bihar, India. Ankit works at Pashupatastra Solutions, holds a B.Tech in Computer Science and Engineering from Purnea College of Engineering (2026), and builds web apps, mobile apps, APIs and AI features.',
    href: '/about/', cta: 'Read more about Ankit',
    words: 'about yourself introduce introduction name profile bio background person idealankit developer engineer kaun', home: true,
  },
  {
    q: 'Is Ankit Kumar a full-stack developer or an AI engineer?',
    a: 'Both. The job title is Software Developer, and the work is full-stack: React and React Native in front, Python, FastAPI and Node.js behind. Ankit also works as a GenAI and agentic AI engineer: RAG assistants, AI agents that use tools, and machine learning projects in computer vision. This portfolio shows 12 projects, 5 of them live.',
    href: '/about/#roles', cta: 'See each role with a project',
    words: 'role roles title full stack fullstack software developer engineer ai genai agentic agents ml machine learning backend frontend web react python portfolio type kind',
  },
  {
    q: 'What does Ankit Kumar do?',
    a: 'Ankit is a full-stack software developer who also builds AI features. Day-to-day work covers React and React Native screens, Python, FastAPI and Node.js services, databases, and deployment on Ubuntu servers with Docker and Nginx.',
    href: '/about/', cta: 'See the full journey',
    words: 'job work working role company employer pashupatastra current position occupation experience office resume cv kaam kya karte',
  },
  {
    q: 'Which projects can I try right now?',
    a: 'Five projects are live and free to open: CortexAI Agent (chat with PDFs), ERP Graph Explorer (ask questions about business data), World Chat (real-time chat), Land Records AI Assistant (a demo) and MyNotes (private notes). The other projects have public source code on GitHub.',
    href: '/projects/', cta: 'Open the projects',
    words: 'live demo demos project projects try open portfolio work samples built apps show see github', home: true,
  },
  {
    q: 'What AI and machine learning work has Ankit done?',
    a: 'Ankit has built a RAG assistant that cites PDF page numbers, a tool that turns plain English into SQL, a multi-face recognition attendance system with FaceNet and MTCNN, a YOLOv8 person detector for overhead video, and a self-hosted Whisper speech-to-text service at work.',
    href: '/projects/cortexai-agent/', cta: 'See CortexAI Agent',
    words: 'ai ml aiml artificial intelligence machine learning deep genai generative llm rag agent chatbot vision computer face yolo model models pytorch tensorflow langchain', home: true,
  },
  {
    q: 'What is Ankit\'s tech stack?',
    a: 'Front end: React, React Native, TypeScript and Tailwind CSS. Back end: Python, FastAPI, Node.js and Express. AI: RAG, tool calling, Gemini, LangChain, LangGraph, PyTorch and OpenCV. Data: PostgreSQL, pgvector, MongoDB and MySQL. Deployment: Docker, AWS, Ubuntu Linux, Nginx, GitHub Actions, Vercel and Render.',
    href: '/#skills', cta: 'Walk through the skills',
    words: 'skills skill technology technologies tools languages framework frameworks programming stack know react node python fastapi database docker typescript aws amazon cloud ubuntu linux server deployment', home: true,
  },
  {
    q: 'Can I hire Ankit for a project?',
    a: 'Yes. Ankit takes small, clearly defined projects: websites, web apps, AI assistants, APIs, mobile apps and deployment help. Starting prices are listed on the services page, and the final price is agreed before any work starts.',
    href: '/services/', cta: 'See services and prices',
    words: 'hire freelance freelancer available availability contract client build website app quote', home: true,
  },
  {
    q: 'How much does a project cost?',
    a: 'Starting prices are ₹3,000 for deployment help, ₹4,000 for an API, ₹5,000 for a business website, ₹10,000 for an AI assistant, ₹12,000 for a full-stack web app and ₹15,000 for a mobile app. For clients outside India, prices start at $60.',
    href: '/services/', cta: 'Compare services',
    words: 'price pricing cost charge charges rate rates fee fees budget money rupees dollar much expensive cheap kitna paisa',
  },
  {
    q: 'How do I contact Ankit?',
    a: 'Send the ticket form on this site, email mrankitkumar1530@gmail.com, or message on WhatsApp or LinkedIn. English and Hindi are both fine.',
    href: '/contact/', cta: 'Go to contact',
    words: 'contact email mail phone number whatsapp linkedin message reach call talk connect touch', home: true,
  },
  {
    q: 'What did Ankit study, and where?',
    a: 'B.Tech in Computer Science and Engineering at Purnea College of Engineering, Bihar, from November 2022 to May 2026, with a CGPA of 8.79. Before that, Class 12 in science with computer science at Kendriya Vidyalaya, Bihta.',
    href: '/about/', cta: 'See education',
    words: 'education study studied degree college university btech cgpa school marks graduate graduation purnea',
  },
  {
    q: 'What certifications does Ankit have?',
    a: 'Ankit was in the top 1% of NPTEL Programming in Java (IIT Kharagpur, 2024), qualified for the Digital category in TCS NQT 2026, and is an Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate. There are also certificates in cloud computing (NPTEL), three CCNA courses and Python Essentials (Cisco), AI, web and cybersecurity (IBM SkillsBuild), Azure AI learning paths (Microsoft Learn) and full-stack web development (NIELIT Patna, grade S). The face recognition project won third prize at the District Science Fair 2025 in Purnea. Almost every one has a link to check it.',
    href: '/about/#certificates', cta: 'See all certificates',
    words: 'certificate certificates certification certifications certified oracle cisco ccna nptel nielit ibm microsoft azure credly badge badges tcs nqt digital award awards prize topper achievement achievements verify proof course courses credential',
  },
  {
    q: 'How many LeetCode problems has Ankit solved?',
    a: '874 problems as of 27 December 2026: 219 easy, 474 medium and 181 hard. The public profile is leetcode.com/u/IdealAnkit.',
    href: 'https://leetcode.com/u/IdealAnkit/', cta: 'Open LeetCode',
    words: 'leetcode dsa problems problem solving data structures algorithms coding competitive solved',
  },
  {
    q: 'Where is Ankit based?',
    a: 'Delhi NCR, India. Ankit is from Bihar: school in Bihta, Patna, then college in Purnea. Ankit works with people anywhere online. The time zone is India Standard Time (UTC+5:30).',
    href: '/contact/', cta: 'Get in touch',
    words: 'where location city live lives based delhi ncr bihar patna bihta purnea purnia india address timezone time zone remote from',
  },
  {
    q: 'Which languages does Ankit speak?',
    a: 'Hindi and English. This site also has a short Hindi page.',
    href: '/hi/', cta: 'हिन्दी में पढ़ें',
    words: 'speak spoken language hindi english hinglish',
  },
  {
    q: 'There are many people named Ankit Kumar. Which one is this?',
    a: 'This site belongs to the Ankit Kumar who uses the name IdealAnkit on GitHub, LinkedIn and LeetCode: a 2026 Computer Science graduate of Purnea College of Engineering, Bihar, and a software developer at Pashupatastra Solutions.',
    href: '/about/', cta: 'Check the profile links',
    words: 'which same other another different real correct person name common ankit kumar',
  },
];
