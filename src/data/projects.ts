export type Kind = 'ai' | 'web' | 'vision' | 'mobile' | 'systems';

export interface Project {
  slug: string;
  title: string;
  short: string; // board name, up to 24 letters
  year: number;
  kinds: Kind[];
  stack: string[];
  board: string; // short stack for the board
  live?: string;
  repo: string;
  image?: string; // file in src/assets/projects
  imageAlt?: string;
  art?: 'faces' | 'split' | 'boundary' | 'sockets';
  summary: string; // one or two sentences, stands alone
  problem: string;
  how: { step: string; text: string }[];
  notes: { title: string; text: string }[];
  keywords: string[];
  caution?: string;
  post?: string; // related blog slug
}

export const kinds: { id: Kind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'Generative AI' },
  { id: 'web', label: 'Full-stack web' },
  { id: 'vision', label: 'ML & vision' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'systems', label: 'Systems' },
];

export const projects: Project[] = [
  {
    slug: 'cortexai-agent',
    title: 'CortexAI Agent',
    short: 'CortexAI Agent',
    year: 2026,
    kinds: ['ai', 'web'],
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'LangGraph', 'LangChain', 'PostgreSQL', 'pgvector', 'Groq', 'Gemini embeddings'],
    board: 'React, FastAPI, pgvector',
    live: 'https://cortex-ai-agent-delta.vercel.app',
    repo: 'https://github.com/IdealAnkit/CortexAI-Agent',
    image: 'cortex.png',
    imageAlt: 'CortexAI Agent chat screen answering a question',
    summary:
      'An AI assistant that chats, reads your PDFs and shows the page each answer came from. It can also use tools such as web search, Wikipedia, GitHub search and a calculator.',
    problem:
      'Chatbots answer with confidence even when they are wrong. For questions about a document, you need to see where the answer came from, and the bot must say so when the document does not contain it.',
    how: [
      { step: 'Read', text: 'A PDF is split into overlapping chunks, and every chunk keeps its page number.' },
      { step: 'Index', text: 'Gemini turns each chunk into an embedding, stored in Postgres with the pgvector extension.' },
      { step: 'Find', text: 'A question is embedded the same way and the closest chunks are pulled from the database.' },
      { step: 'Answer', text: 'The language model answers only from those chunks and cites the page numbers.' },
    ],
    notes: [
      { title: 'Private by visitor', text: 'Each browser sees only its own chats and documents, without a sign-up form.' },
      { title: 'Kept affordable', text: 'Daily limits protect the free model quota, so the public demo stays usable.' },
      { title: 'One database', text: 'Chats, documents and vectors all sit in one Postgres database instead of three separate stores.' },
    ],
    keywords: ['RAG', 'AI agent', 'tool calling', 'pgvector', 'PDF chat', 'FastAPI AI'],
    post: 'rag-with-page-citations-pgvector',
  },
  {
    slug: 'erp-graph-explorer',
    title: 'ERP Graph Explorer',
    short: 'ERP Graph Explorer',
    year: 2026,
    kinds: ['ai', 'web'],
    stack: ['React', 'React Flow', 'Node.js', 'Express', 'PostgreSQL', 'Gemini', 'Server-Sent Events'],
    board: 'React Flow, Node.js, SQL',
    live: 'https://dodge-ai-task-erp-graph-explorer.vercel.app',
    repo: 'https://github.com/IdealAnkit/DODGE_AI_task_ERP_Graph_Explorer',
    image: 'erp.png',
    imageAlt: 'ERP Graph Explorer showing 580 linked business records next to a question panel',
    summary:
      'A map of 580 linked SAP order-to-cash records that you can explore by eye or by asking questions in plain English. Gemini turns each question into a safe SQL query.',
    problem:
      'An order, its delivery, its bill and its payment live in different ERP tables. Finding one broken link, such as goods delivered but never billed, normally takes someone who knows both SQL and the data.',
    how: [
      { step: 'Model', text: 'SAP order-to-cash data is loaded into normalised PostgreSQL tables.' },
      { step: 'Draw', text: 'React Flow draws 580 records and 655 links, from customer to payment.' },
      { step: 'Ask', text: 'Gemini writes a SQL query for a plain-English question. Guardrails block anything that is not a safe read.' },
      { step: 'Stream', text: 'The answer streams in with Server-Sent Events, and the matching records light up on the map.' },
    ],
    notes: [
      { title: 'Guardrails first', text: 'Off-topic questions are refused, and the AI queries run with a read-only database role.' },
      { title: 'Follow-up questions', text: 'The chat remembers the conversation, so "show only the unpaid ones" works.' },
      { title: 'Full flow tracing', text: 'One click follows an order through delivery, billing, journal entry and payment.' },
    ],
    keywords: ['natural language to SQL', 'knowledge graph', 'SAP order to cash', 'React Flow', 'Gemini API'],
  },
  {
    slug: 'world-chat',
    title: 'World Chat',
    short: 'World Chat',
    year: 2026,
    kinds: ['web'],
    stack: ['Python', 'FastAPI', 'WebSockets', 'MongoDB Atlas', 'JWT', 'bcrypt', 'JavaScript'],
    board: 'FastAPI, WebSockets',
    live: 'https://world-chat-kla6.onrender.com',
    repo: 'https://github.com/IdealAnkit/World_Chat_Real-time_Global_Chat_Application',
    image: 'chat.png',
    imageAlt: 'World Chat sign-in card with a continue as guest button',
    summary:
      'A real-time chat room for anyone. Messages, typing indicators and the online list update instantly over WebSockets, and guests can join without an account.',
    problem:
      'Real-time features look simple until several people type, join and drop off at once. This project handles all of that on one small server.',
    how: [
      { step: 'Sign in', text: 'Passwords are hashed with bcrypt. A JWT carries the role: guest, user or admin.' },
      { step: 'Connect', text: 'Each browser opens one WebSocket to an async FastAPI server.' },
      { step: 'Broadcast', text: 'The server sends messages, typing events and join or leave events to everyone online.' },
      { step: 'Store', text: 'Messages are saved in MongoDB Atlas, after a filter masks abusive words.' },
    ],
    notes: [
      { title: 'Role-based access', text: 'Guests can chat, users keep an identity, and admins can moderate.' },
      { title: 'Stays awake', text: 'Uptime checks stop the free server from sleeping, so visitors do not wait for a cold start.' },
      { title: 'Light front end', text: 'Plain HTML, CSS and JavaScript, with light and dark themes and emoji support.' },
    ],
    keywords: ['real-time chat', 'FastAPI WebSocket', 'JWT authentication', 'MongoDB Atlas'],
  },
  {
    slug: 'land-records-ai-assistant',
    title: 'Land Records AI Assistant',
    short: 'Land Records AI',
    year: 2026,
    kinds: ['ai', 'web'],
    stack: ['React', 'Node.js', 'Express', 'Gemini', 'Tailwind CSS'],
    board: 'React, Node.js, Gemini',
    live: 'https://revenue-land-reforms-department-ai.vercel.app',
    repo: 'https://github.com/IdealAnkit/Revenue_-_Land_Reforms_Department_AI_Assistant_ChatBOT',
    image: 'land.png',
    imageAlt: 'Land Records AI Assistant demo start screen, marked as not a government website',
    summary:
      'A demo chat assistant that explains Bihar land and revenue topics in simple words. It keeps chat history and exports a conversation as a PDF.',
    problem:
      'Land paperwork in Bihar is full of terms most families only meet once or twice in their lives. The idea came from an internship at the Department of Revenue and Land Reforms.',
    how: [
      { step: 'Ask', text: 'The visitor types a question in a React chat screen.' },
      { step: 'Check', text: 'An Express server checks the request before it goes to the model.' },
      { step: 'Explain', text: 'Gemini answers with instructions tuned for land and revenue topics.' },
      { step: 'Keep', text: 'Chats stay in the browser and can be exported as a PDF.' },
    ],
    notes: [
      { title: 'Your own key', text: 'Visitors bring a free Gemini key. It stays in their browser and is never stored on the server.' },
      { title: 'Readable answers', text: 'Lists, tables and headings are formatted properly, not shown as raw text.' },
    ],
    keywords: ['Bihar land records chatbot', 'Gemini chatbot', 'government AI assistant demo'],
    caution:
      'This is an independent demo project. It is not a government website and its answers are not legal advice.',
  },
  {
    slug: 'mynotes',
    title: 'MyNotes',
    short: 'MyNotes',
    year: 2026,
    kinds: ['web'],
    stack: ['Python', 'FastAPI', 'Jinja2', 'PostgreSQL', 'Vercel'],
    board: 'FastAPI, PostgreSQL',
    live: 'https://mynotes-fastapi.vercel.app',
    repo: 'https://github.com/IdealAnkit/FastAPI-MyNotes',
    image: 'notes.png',
    imageAlt: 'MyNotes page with a form to add a note',
    summary:
      'A small notes app rendered on the server with FastAPI. Every visitor gets a private notebook without signing up.',
    problem:
      'Not every app needs a large front-end framework. This one shows how little is needed for a fast, private, working product.',
    how: [
      { step: 'Visit', text: 'The first visit sets a secure random cookie that identifies the notebook.' },
      { step: 'Write', text: 'Notes are checked on the server and saved in Postgres.' },
      { step: 'Render', text: 'Jinja2 builds the page on the server, so it also works on slow phones.' },
    ],
    notes: [
      { title: 'Moved, not patched', text: 'The original database had disappeared, so the app was rewritten for Postgres and moved to serverless hosting.' },
      { title: 'Private by default', text: 'One visitor can never open another visitor\'s notes.' },
    ],
    keywords: ['FastAPI CRUD', 'Jinja2', 'serverless Python', 'Neon Postgres'],
    post: 'free-hosting-that-stays-awake',
  },
  {
    slug: 'multi-face-recognition-attendance',
    title: 'Multi-Face Recognition Attendance',
    short: 'Face Attendance',
    year: 2026,
    kinds: ['vision'],
    stack: ['Python', 'PyTorch', 'OpenCV', 'FaceNet', 'MTCNN'],
    board: 'PyTorch, FaceNet',
    repo: 'https://github.com/IdealAnkit/Multi-Face-Recognition-System',
    art: 'faces',
    summary:
      'An attendance system that recognises several faces in one camera frame. An early version won third prize at the District Science Fair 2025 in Purnea.',
    problem:
      'Calling names takes minutes out of every class. A camera at the door can mark a whole group at once, if it copes with different angles and light.',
    how: [
      { step: 'Detect', text: 'MTCNN finds every face in the frame and its landmarks.' },
      { step: 'Encode', text: 'FaceNet (InceptionResnetV1) turns each face into 512 numbers.' },
      { step: 'Compare', text: 'Those numbers are compared with enrolled faces using cosine similarity.' },
      { step: 'Mark', text: 'A match above the tuned threshold marks the person present.' },
    ],
    notes: [
      { title: 'Enrolled from many angles', text: 'Each person is saved in several poses, so a turned head still matches.' },
      { title: 'No retraining', text: 'Adding a person means storing new embeddings. The model itself does not change.' },
      { title: 'Threshold tuning', text: 'The match limit was tested to balance wrong matches against missed ones.' },
      { title: 'The fifth design', text: 'Haar cascades, multi-angle capture, MediaPipe and dlib were tried first. MTCNN with FaceNet was the one that held up.' },
      { title: 'Installs like normal software', text: 'It is packaged as a Windows app with a setup file, runs on a CPU or a GPU, and exports attendance as CSV.' },
      { title: 'A college project', text: 'Built for semester 7 at Purnea College of Engineering and presented there with a teammate.' },
    ],
    keywords: ['face recognition attendance system', 'FaceNet', 'MTCNN', 'PyTorch computer vision'],
    post: 'real-time-multi-face-recognition',
  },
  {
    slug: 'aerial-watch-drone-detection',
    title: 'Aerial Watch',
    short: 'Aerial Watch',
    year: 2026,
    kinds: ['vision'],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Flask'],
    board: 'YOLOv8, OpenCV',
    repo: 'https://github.com/IdealAnkit/Aerial-Watch-Drone-Based-Intruder-Detection-System',
    image: 'aerial.jpg',
    imageAlt: 'Overhead video frame with detected people marked by red boxes',
    summary:
      'A system that watches an overhead video feed, finds people with YOLOv8 and saves a snapshot when someone enters the area.',
    problem:
      'Nobody can watch hours of empty footage carefully. The software watches instead, and keeps only the moments that matter.',
    how: [
      { step: 'Capture', text: 'OpenCV reads frames from a drone feed, webcam or video file.' },
      { step: 'Detect', text: 'YOLOv8 Nano finds people, and weak detections are dropped.' },
      { step: 'Confirm', text: 'A cooldown stops one person from raising the same alert again and again.' },
      { step: 'Show', text: 'Flask streams the marked video to a browser and stores event snapshots.' },
    ],
    notes: [
      { title: 'Built for speed', text: 'The smallest YOLOv8 model keeps the delay low on ordinary hardware.' },
      { title: 'Events, not footage', text: 'Only confirmed events are saved, which keeps storage small.' },
      { title: 'A college project', text: 'Made in the final year at Purnea College of Engineering, with a teammate contributing.' },
    ],
    keywords: ['YOLOv8 person detection', 'drone surveillance', 'OpenCV Flask streaming'],
    post: 'drone-based-intruder-detection-yolov8',
  },
  {
    slug: 'gender-vision',
    title: 'GenderVision',
    short: 'GenderVision',
    year: 2025,
    kinds: ['vision'],
    stack: ['Python', 'TensorFlow', 'scikit-learn', 'OpenCV'],
    board: 'TensorFlow, OpenCV',
    repo: 'https://github.com/IdealAnkit/Gender-Vision',
    art: 'split',
    summary:
      'A face classification experiment that sets a neural network against a classical random forest on the same task.',
    problem:
      'Deep learning is not always the right first choice. This project trains both kinds of model on the same faces and compares their mistakes.',
    how: [
      { step: 'Find', text: 'OpenCV finds faces from a webcam, one image or a folder of images.' },
      { step: 'Classify', text: 'A TensorFlow CNN predicts first. A random forest is the fallback.' },
      { step: 'Compare', text: 'Confusion matrices and training curves show where each model fails.' },
    ],
    notes: [
      { title: 'Two models, one test', text: 'Running both on the same images makes the trade-off visible.' },
      { title: 'A learning project', text: 'Labels guessed from a face can be wrong and unfair, so this is not meant for decisions about real people.' },
    ],
    keywords: ['CNN vs random forest', 'TensorFlow image classification', 'OpenCV face detection'],
  },
  {
    slug: 'breast-cancer-classifier-pytorch',
    title: 'Breast Cancer Classifier',
    short: 'Tumour Classifier',
    year: 2026,
    kinds: ['vision'],
    stack: ['Python', 'PyTorch', 'scikit-learn', 'pandas', 'Jupyter'],
    board: 'PyTorch, from scratch',
    repo: 'https://github.com/IdealAnkit/breast-cancer-detection-pytorch',
    art: 'boundary',
    summary:
      'Logistic regression written from scratch in PyTorch, with the weights, loss and training loop done by hand on the Wisconsin Diagnostic dataset.',
    problem:
      'Calling a library function hides what learning really is. Writing the maths by hand shows how a model improves, step by step.',
    how: [
      { step: 'Prepare', text: 'Thirty measurements per sample are cleaned and scaled.' },
      { step: 'Predict', text: 'Weights and a sigmoid turn those numbers into a probability.' },
      { step: 'Learn', text: 'Cross-entropy loss and gradient descent are coded by hand.' },
      { step: 'Improve', text: 'A second version uses PyTorch modules. Test accuracy in the notebook goes from 91.23% to 96.49%.' },
    ],
    notes: [
      { title: 'Two versions', text: 'The same model by hand and with PyTorch modules, side by side.' },
      { title: 'Small and fast', text: 'It trains in seconds on a normal laptop.' },
    ],
    keywords: ['logistic regression from scratch', 'PyTorch tutorial', 'Wisconsin breast cancer dataset'],
    caution: 'This is a study project on a public dataset. It is not a medical tool.',
    post: 'breast-cancer-detection-pytorch',
  },
  {
    slug: 'student-management-system',
    title: 'Student Management System',
    short: 'Student Records',
    year: 2025,
    kinds: ['web'],
    stack: ['React', 'PHP', 'MySQL', 'REST API'],
    board: 'React, PHP, MySQL',
    repo: 'https://github.com/IdealAnkit/Student_Management_System',
    image: 'student.jpg',
    imageAlt: 'Student database screen with a table of sample student records',
    summary:
      'A web app for a college office to add, find, edit and print student records, with a sign-in and a responsive React screen.',
    problem:
      'Many small colleges still keep student records in registers and loose spreadsheets. This puts them in one searchable place.',
    how: [
      { step: 'Screen', text: 'A responsive React interface with light and dark themes.' },
      { step: 'API', text: 'PHP REST endpoints create, read, update and delete records.' },
      { step: 'Store', text: 'A normalised MySQL schema keeps the data consistent.' },
    ],
    notes: [
      { title: 'Runs on simple hosting', text: 'PHP and MySQL work on the low-cost hosting that small institutions already have.' },
    ],
    keywords: ['student management system React PHP MySQL', 'CRUD REST API'],
  },
  {
    slug: 'timekeeper',
    title: 'TimeKeeper',
    short: 'TimeKeeper',
    year: 2025,
    kinds: ['mobile'],
    stack: ['React Native', 'Expo', 'TypeScript', 'AsyncStorage'],
    board: 'React Native, Expo',
    repo: 'https://github.com/IdealAnkit/Timekeeper',
    image: 'timekeeper.jpg',
    imageAlt: 'Two TimeKeeper phone screens: the main dashboard and a day counter',
    summary:
      'A phone app that counts up from a date or down to one, sends reminders and keeps your timers on the device.',
    problem:
      'Exam dates, streaks and appointments all need the same thing: a glance that says how long is left, or how long it has been.',
    how: [
      { step: 'Count', text: 'Timers count up or down in real time.' },
      { step: 'Save', text: 'AsyncStorage keeps every timer on the phone, with no account needed.' },
      { step: 'Remind', text: 'Expo Notifications schedules an alert for the right moment.' },
    ],
    notes: [
      { title: 'One codebase', text: 'The same TypeScript code targets Android and iOS.' },
      { title: 'Material design', text: 'Light and dark themes built with React Native Paper.' },
    ],
    keywords: ['React Native timer app', 'Expo TypeScript app', 'countdown app'],
  },
  {
    slug: 'tcp-chat-in-c',
    title: 'TCP Chat in C',
    short: 'TCP Chat in C',
    year: 2026,
    kinds: ['systems'],
    stack: ['C', 'Winsock2', 'TCP/IP'],
    board: 'C, Winsock2',
    repo: 'https://github.com/IdealAnkit/TCP-Chat-Application',
    art: 'sockets',
    summary:
      'A client and server that talk over raw TCP sockets, written in C with Winsock2. No framework, only the network.',
    problem:
      'Web frameworks hide how computers really talk. This project goes one level down, to the socket.',
    how: [
      { step: 'Listen', text: 'The server binds to an address and port and waits for a client.' },
      { step: 'Connect', text: 'TCP sets up a reliable connection between both sides.' },
      { step: 'Talk', text: 'Messages go both ways until one side closes the connection cleanly.' },
    ],
    notes: [
      { title: 'Why it matters', text: 'Knowing sockets makes WebSockets, proxies and timeouts much easier to debug.' },
    ],
    keywords: ['TCP chat application in C', 'Winsock2 socket programming'],
  },
];

export const liveProjects = projects.filter((p) => p.live);
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
