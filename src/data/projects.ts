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
  /** Longer sections after "How it works". Words in `backticks` become code. */
  parts?: { title: string; text: string[]; code?: string; lang?: 'c' | 'python' | 'sql' | 'powershell' | 'text' }[];
  updated?: string; // date of the last real change to this page, for the sitemap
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
      { step: 'Visit', text: 'The first visit sets a random ID in a cookie. That ID is your notebook.' },
      { step: 'Write', text: 'The server checks the title and the text before anything is saved.' },
      { step: 'Save', text: 'The note goes into Postgres together with your ID.' },
      { step: 'Render', text: 'Jinja2 builds the finished page on the server, so there is very little for a slow phone to do.' },
    ],
    parts: [
      {
        title: 'Private without an account',
        text: [
          'The cookie lasts one year. Scripts on the page cannot read it (`HttpOnly`), a form on another website cannot use it (`SameSite=Lax`), and on the live site it travels only over HTTPS.',
          'Every query on the notes of a visitor includes the visitor ID. Deleting needs both IDs, the one of the note and yours, so knowing the ID of a note that belongs to someone else is not enough.',
          'There is a price for having no password. If you clear your cookies or change your browser, the app cannot find your notes again. The page also asks you not to keep private details in it.',
        ],
        code: `connection.execute(
    "DELETE FROM notes WHERE id = %s AND visitor_id = %s", (note_id, visitor_id)
)`, lang: 'python',
      },
      {
        title: 'Limits that hold when two people click at once',
        text: [
          'A public demo without sign-up needs limits: 50 notes for each visitor, and 500 new notes a day for everybody together.',
          'Counting first and saving second leaves a gap. Two requests in the same moment could both count 49 notes and both save one. So the app takes an advisory lock in Postgres before it counts. The lock ends with the transaction, and the requests take their turn one by one.',
        ],
        code: `connection.execute("SELECT pg_advisory_xact_lock(727003)")
counts = connection.execute(
    """SELECT (SELECT count(*) FROM notes WHERE visitor_id = %s) AS mine,
              (SELECT count(*) FROM notes WHERE created_at > now() - interval '1 day') AS today""",
    (visitor_id,),
).fetchone()`, lang: 'python',
      },
      {
        title: 'A database that falls asleep',
        text: [
          'The data is on the free plan of Neon, which pauses when nobody uses it. Connections from before the pause are dead afterwards. That is why the pool tests a connection before using it, opens only when the first request arrives, and may shrink to zero.',
          'If the database still does not answer, you get a short message and your text stays in the form. A note that is empty or too long gets the same treatment. After a successful save the app redirects, so refreshing the page does not save the note twice.',
        ],
      },
      {
        title: 'Run it yourself',
        text: ['Put the address of a Postgres database into a file called `.env` as `DATABASE_URL`. The table is created on the first visit, at `http://localhost:8000`.'],
        code: `pip install -r requirements.txt
uvicorn main:app --reload`, lang: 'powershell',
      },
    ],
    notes: [
      { title: 'Moved, not patched', text: 'The original database had disappeared, so the app was rewritten for Postgres and moved to serverless hosting.' },
      { title: 'Easy to watch', text: 'The address /health asks the database a tiny question, so a monitor can tell whether the whole app works.' },
    ],
    updated: '2026-12-30',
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
      'A face classification experiment with two models, a neural network and a classical random forest. You choose which one looks at the picture.',
    problem:
      'Deep learning is not always the right first choice. This project puts a neural network and a much simpler model behind the same camera, so you can try both on the same faces.',
    how: [
      { step: 'Find', text: 'OpenCV finds faces from a webcam, one image or a folder of images.' },
      { step: 'Classify', text: 'You pick the neural network or the random forest. If the network cannot be loaded, the random forest takes over.' },
      { step: 'Show', text: 'Each face gets a box, a label and the confidence of the model. Press S to save a picture.' },
      { step: 'Train', text: 'A separate script trains the network and draws a confusion matrix and the training curves.' },
    ],
    parts: [
      {
        title: 'Two ways to look at a face',
        text: [
          'The random forest never sees the picture. It gets 15 numbers calculated from it: how bright the face is, how many edges it has, how much the top, middle and bottom thirds vary, how alike the left and right halves are, and so on.',
          'The neural network gets the picture itself, 100 by 100 pixels in colour. Four convolution layers look for patterns, and dropout after each of them makes it harder to learn the training photos by heart.',
        ],
      },
      {
        title: 'How the network is trained',
        text: [
          'The script reads a dataset from Kaggle that is already split into training and validation folders. It trains for at most 10 rounds. If the validation accuracy does not improve for three rounds, training stops and the best weights come back. When the loss stops falling, the learning rate becomes five times smaller.',
        ],
        code: `early_stop = EarlyStopping(
    monitor='val_accuracy',
    patience=3,
    restore_best_weights=True,
    verbose=1
)`, lang: 'python',
      },
      {
        title: 'A bug hiding in the colours',
        text: [
          'OpenCV stores colours in the order blue, green, red. The training script keeps that order. The detector changes it to red, green, blue before it asks the network. So the network learns with one order and works with another.',
          'Nothing crashes, which makes this mistake easy to miss, but it can quietly make the answers worse. The cure is to prepare the pictures in one shared function that both scripts use.',
        ],
      },
      {
        title: 'What it does not prove',
        text: [
          'The same validation photos decide when training stops and also give the final score, so that score is too kind. A fair test needs photos the model has never met. The repository has no training code for the random forest either, so this is not a fair race between the two. That is why this page shows no accuracy number.',
        ],
      },
      {
        title: 'Run it yourself',
        text: ['TensorFlow is not in the requirements file. Without it the program still works and uses the random forest. For the neural network, add `pip install tensorflow`.'],
        code: `pip install -r requirements.txt
python face_detector_clean.py`, lang: 'powershell',
      },
    ],
    notes: [
      { title: 'A learning project', text: 'Labels guessed from a face can be wrong and unfair, so this is not meant for decisions about real people.' },
      { title: 'Nothing leaves the computer', text: 'Pictures are read, classified and saved on the same machine. No online service is called.' },
    ],
    updated: '2026-12-30',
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
      { step: 'Sign in', text: 'PHP compares the password with a stored hash and starts a session.' },
      { step: 'Screen', text: 'A responsive React dashboard with a light theme and a dark neon one.' },
      { step: 'API', text: 'Small PHP files create, read, update and delete records and answer in JSON.' },
      { step: 'Store', text: 'MySQL keeps admins, students and marks in three tables.' },
    ],
    parts: [
      {
        title: 'What the office can do',
        text: [
          'Add a student with name, email, roll number, course and class. Search by any of these five fields, alone or together. Enter marks subject by subject and open them as a report card. Print the student list or a single report card.',
        ],
      },
      {
        title: 'Searching while you type',
        text: [
          'The dashboard loads all students once and filters them in the browser. The list changes with every letter, without another trip to the server.',
          'That suits a small college. With many thousands of records, the search should move into MySQL and return one page at a time.',
        ],
      },
      {
        title: 'Printing from a phone',
        text: [
          'On a computer, the app opens a clean page in a new window and prints it. On a phone it puts the same page into a hidden frame and prints that, so no pop-up is needed. If that fails too, it shows the page on the screen with a close button.',
        ],
      },
      {
        title: 'Marks that never lose their student',
        text: [
          'Every mark belongs to a student. If a student is deleted, MySQL deletes the marks as well, so no numbers are left without an owner.',
          'Queries that contain something typed by a user are prepared statements. Text from a form is treated as a value and can never become part of the SQL command.',
        ],
        code: `CREATE TABLE IF NOT EXISTS marks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  subject VARCHAR(100),
  marks INT,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);`, lang: 'sql',
      },
      {
        title: 'What has to change before real use',
        text: [
          'The sign-in protects the screen, but the student endpoints do not check the session themselves yet. On a single computer that is fine for learning. Online it would not be, so this comes first. Next would be pages for long lists and proper error codes.',
        ],
      },
      {
        title: 'Run it yourself',
        text: ['You need XAMPP and Node.js. Copy the `backend` folder to `C:/xampp/htdocs/StudentManagementSystem/backend` and import `SQL_SCHEMA.sql` in phpMyAdmin. The README explains how to create the first admin. Then start the screen from the `frontend` folder.'],
        code: `npm install
npm run dev`, lang: 'powershell',
      },
    ],
    notes: [
      { title: 'Runs on simple hosting', text: 'PHP and MySQL work on the low-cost hosting that small institutions already have.' },
      { title: 'Easy to read', text: 'There is no PHP framework. Each file does one job, such as add.php, marks.php or login.php.' },
    ],
    updated: '2026-12-30',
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
      { step: 'Listen', text: 'The server opens a socket, binds it to port 8080 and waits for a client.' },
      { step: 'Connect', text: 'The client connects to this computer, or to the address and port you type after its name.' },
      { step: 'Talk', text: 'The client writes first. After that, both sides take turns.' },
      { step: 'Close', text: 'Typing exit on either side ends the chat, and both programs free their sockets.' },
    ],
    parts: [
      {
        title: 'The calls behind one chat',
        text: [
          'A web framework hides a handful of system calls. Here they are in the open. The server runs `WSAStartup`, `socket`, `bind`, `listen` and `accept`, then reads with `recv` and answers with `send`. The client is shorter: `WSAStartup`, `socket` and `connect`, then the same `send` and `recv`.',
          'Each of these can fail, so each one is checked. The program prints which call failed and the Windows error number, closes what it had opened and stops. If you start the client while no server is running, you see this. Error 10061 means that nobody is listening at that address.',
        ],
        code: 'connect() failed: 10061', lang: 'text',
      },
      {
        title: 'Why both sides take turns',
        text: [
          'Reading from the keyboard stops the program until you press Enter. Reading from the network stops it until something arrives. One thread can wait for only one of them, so the client sends a line and then waits for the answer, while the server does the opposite.',
          'That keeps the code short and easy to follow. The price is that nobody can send two messages in a row. Two threads, one for the keyboard and one for the network, would solve it.',
        ],
      },
      {
        title: 'TCP sends bytes, not messages',
        text: [
          '`recv` returns whatever has arrived so far, up to the 511 bytes that fit. The last byte of the buffer is kept for the zero that ends every string in C. A result of 0 means that the other side has closed the connection.',
          'TCP does not know where a message ends. With short lines typed by hand, one `send` normally arrives as one `recv`. A bigger program cannot count on that. It would send the length first and keep reading until the whole message is there.',
        ],
        code: `ret = recv(client, msg, (int)sizeof(msg) - 1, 0);
if (ret == SOCKET_ERROR)
{
  fprintf(stderr, "recv() failed: %d\\n", WSAGetLastError());
  break;
}
else if (ret == 0)
{
  printf("Client disconnected\\n");
  break;
}
msg[ret] = '\\0';`, lang: 'c',
      },
      {
        title: 'What breaks it',
        text: [
          'An empty line does. If you press Enter without typing anything, the client sends 0 bytes, so nothing leaves the computer. Then it waits for an answer, while the server is still waiting for a message. Both are stuck. Skipping empty lines before `send` would fix it.',
          'The other limits are simpler: one client at a time, IPv4 only, Windows only, and no encryption, so it belongs on your own network and not on the internet.',
        ],
      },
      {
        title: 'Run it yourself',
        text: ['You need Windows and GCC from MinGW. Build both programs, start the server, then start the client in a second window. To reach another computer, add its address and port: `.\\chat_client.exe 192.168.1.100 8080`.'],
        code: `gcc -o chat_server.exe chat_server.c -lws2_32
gcc -o chat_client.exe chat_client.c -lws2_32
.\\chat_server.exe
.\\chat_client.exe`, lang: 'powershell',
      },
    ],
    notes: [
      { title: 'Two small files', text: 'About 100 lines each for the server and the client. The only library is Winsock2, which comes with Windows.' },
      { title: 'Why it matters', text: 'Knowing sockets makes WebSockets, proxies and timeouts much easier to debug.' },
    ],
    updated: '2026-12-30',
    keywords: ['TCP chat application in C', 'Winsock2 socket programming'],
  },
];

export const liveProjects = projects.filter((p) => p.live);
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
