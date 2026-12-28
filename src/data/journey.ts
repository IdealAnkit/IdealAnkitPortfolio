export interface Stop {
  id: string;
  when: string; // shown
  start: string; // ISO month, for sorting and <time>
  type: 'work' | 'study' | 'training' | 'award';
  title: string;
  place: string;
  text: string;
  points?: string[];
}

/** Oldest first. The route line on the page runs in this order. */
export const stops: Stop[] = [
  {
    id: 'school',
    when: 'Mar 2022',
    start: '2022-03',
    type: 'study',
    title: 'Class 12 with 86%',
    place: 'Kendriya Vidyalaya, Bihta',
    text: 'Physics, chemistry and maths with computer science, where the interest in programming began.',
  },
  {
    id: 'btech',
    when: 'Nov 2022',
    start: '2022-11',
    type: 'study',
    title: 'Started B.Tech in Computer Science',
    place: 'Purnea College of Engineering, Purnea',
    text: 'Data structures, operating systems, databases and networks, with side projects along the way.',
  },
  {
    id: 'salesforce',
    when: 'Dec 2023 to Jan 2024',
    start: '2023-12',
    type: 'work',
    title: 'Salesforce Developer Intern (virtual)',
    place: 'SmartInternz, with AICTE and Salesforce',
    text: 'Designed CRM workflows and data models with Apex and Lightning components for practice business cases.',
  },
  {
    id: 'ccna',
    when: 'Jan to Apr 2024',
    start: '2024-01',
    type: 'training',
    title: 'Three CCNA courses',
    place: 'Cisco Networking Academy',
    text: 'Networks, switching and routing, then enterprise security and automation. Also finished FLY-Scholar, a leadership programme, in May 2024.',
  },
  {
    id: 'nptel',
    when: 'Jul to Oct 2024',
    start: '2024-07',
    type: 'award',
    title: 'Top 1% in Programming in Java',
    place: 'NPTEL, IIT Kharagpur',
    text: 'A 12-week national course with a supervised exam. Scored 85%, in a round where 15,570 people earned the certificate.',
  },
  {
    id: 'nielit',
    when: 'May to Jun 2025',
    start: '2025-05',
    type: 'training',
    title: 'Full-stack web development training',
    place: 'NIELIT Patna',
    text: 'Six weeks of industrial training with React, Node.js, PHP and MySQL. Finished with the top grade, S.',
  },
  {
    id: 'oracle',
    when: 'Aug 2025',
    start: '2025-08',
    type: 'award',
    title: 'Oracle AI Foundations Associate',
    place: 'Oracle Cloud Infrastructure 2025',
    text: 'Passed the certification that covers machine learning, deep learning and generative AI basics.',
  },
  {
    id: 'fair',
    when: '2025',
    start: '2025',
    type: 'award',
    title: 'Third prize, District Science Fair',
    place: 'Purnea, Bihar',
    text: 'Awarded for an early version of the face recognition attendance system.',
  },
  {
    id: 'revenue',
    when: 'Dec 2025 to Jan 2026',
    start: '2025-12',
    type: 'work',
    title: 'Technical Intern',
    place: 'Department of Revenue and Land Reforms, Government of Bihar, Patna',
    text: 'Studied how large public portals, servers and land record databases perform, then proposed fixes for speed, data structure and workflows.',
  },
  {
    id: 'graduated',
    when: 'May 2026',
    start: '2026-05',
    type: 'study',
    title: 'Graduated with a CGPA of 8.79',
    place: 'Purnea College of Engineering',
    text: 'B.Tech in Computer Science and Engineering. Also qualified for the Digital category in TCS NQT 2026.',
  },
  {
    id: 'pashupatastra',
    when: 'Jun 2026 to now',
    start: '2026-06',
    type: 'work',
    title: 'Software Developer',
    place: 'Pashupatastra Solutions',
    text: 'Joined as an intern in June 2026, full-time since November 2026. Builds web apps, mobile apps, APIs and AI features, and helps run them in production.',
    points: [
      'Web and mobile features in React and React Native, connected to Node.js and FastAPI services.',
      'A self-hosted Whisper speech-to-text service with REST and live WebSocket streaming.',
      'An API gateway and sign-in service with role-based access for a microservice platform.',
      'Deployments on Ubuntu servers with Docker and Nginx.',
    ],
  },
];

export interface Cert {
  name: string;
  issuer: string;
  date: string; // shown
  iso: string;
  kind: 'award' | 'ai' | 'code' | 'systems' | 'beyond';
  note?: string; // score, grade or what it covers
  url?: string; // where anyone can check it
  proof?: string; // name of that place
  big?: string; // awards only: the large words on the ticket
}

const credly = (id: string) => ({ url: `https://www.credly.com/badges/${id}`, proof: 'Credly' });
const drive = (id: string) => ({ url: `https://drive.google.com/file/d/${id}/view`, proof: 'Google Drive' });
const nptel = (path: string) => ({ url: `https://archive.nptel.ac.in/content/noc/${path}.pdf`, proof: 'NPTEL' });
const here = (file: string) => ({ url: `/certificates/${file}.jpg`, proof: 'this site' });
const cisco = 'Cisco Networking Academy', ibm = 'IBM SkillsBuild', iitr = 'iHUB DivyaSampark, IIT Roorkee', iitb = 'Spoken Tutorial Project, IIT Bombay';

/** Newest first inside each kind. */
export const certs: Cert[] = [
  { kind: 'award', big: 'Top 1%', name: 'Programming in Java', issuer: 'NPTEL, IIT Kharagpur', date: 'Jul to Oct 2024', iso: '2024-10', note: 'Elite certificate, 85%. 15,570 people were certified in that round.', ...nptel('NOC24/SEM2/Ecertificates/106/noc24-cs105/Course/NPTEL24CS105S55190033904150131') },
  { kind: 'award', big: 'Digital', name: 'TCS National Qualifier Test', issuer: 'Tata Consultancy Services', date: '2026', iso: '2026-04', note: 'Qualified for the Digital category in the national test.' },
  { kind: 'award', big: '3rd prize', name: 'District Science Fair, Purnea', issuer: 'Government of Bihar and Purnea district administration', date: '2025', iso: '2025', note: 'For the face recognition attendance project.', ...here('science-fair-2025-third-prize') },
  { kind: 'award', big: 'Oracle AI', name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle', date: 'Aug 2025', iso: '2025-08-15', note: 'Machine learning, deep learning and generative AI.', url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=C6DE29D318151FAB401D18A7E1D3A06B998CBDA712960C0C652E2A06CB2DE4BF', proof: 'Oracle' },

  { kind: 'ai', name: 'Cloud Computing', issuer: 'NPTEL, IIT Kharagpur', date: 'Apr 2025', iso: '2025-04', note: 'Elite, 76%', ...nptel('NOC25/SEM1/Ecertificates/106/noc25-cs11/Course/NPTEL25CS11S94240017704242226') },
  { kind: 'ai', name: 'Artificial Intelligence Fundamentals', issuer: ibm, date: 'Feb 2024', iso: '2024-02-11', ...credly('e0411e5d-10e6-4f0d-a522-0d04f6cb4a7e') },
  { kind: 'ai', name: 'Azure AI Fundamentals, five learning paths', issuer: 'Microsoft Learn', date: 'Jan 2024', iso: '2024-01-12', note: 'AI overview, computer vision, language, documents and generative AI', url: 'https://learn.microsoft.com/en-us/users/idealankit/', proof: 'Microsoft Learn' },
  { kind: 'ai', name: 'AI and Copilot for Security, learning path', issuer: 'Microsoft Learn', date: 'Jan 2024', iso: '2024-01-12', url: 'https://learn.microsoft.com/en-us/users/idealankit/', proof: 'Microsoft Learn' },

  { kind: 'code', name: 'Full Stack Web Development, industrial training', issuer: 'NIELIT Patna', date: 'Jun 2025', iso: '2025-06-28', note: 'Grade S', ...drive('1E2u_IZvij0MczlqSVvb1CnrveaGcnkcZ') },
  { kind: 'code', name: 'Python Essentials 2', issuer: 'Cisco, with OpenEDG Python Institute', date: 'May 2025', iso: '2025-05-04', ...credly('fbc0e261-a100-45b3-aa89-ff6d1d55c841') },
  { kind: 'code', name: 'Python Essentials 1', issuer: 'Cisco, with OpenEDG Python Institute', date: 'Apr 2025', iso: '2025-04-29', ...credly('d55abacd-7096-423d-8345-3b32a8e14526') },
  { kind: 'code', name: 'Bootstrap', issuer: iitb, date: 'Feb 2024', iso: '2024-02-29', note: 'Score 95%', ...here('bootstrap-training-iit-bombay') },
  { kind: 'code', name: 'Salesforce Developer Virtual Internship', issuer: 'SmartInternz, with AICTE and Salesforce', date: 'Feb 2024', iso: '2024-02-05', note: 'Eight weeks', ...here('salesforce-virtual-internship') },
  { kind: 'code', name: 'Web Development', issuer: 'Internshala Trainings', date: 'Jan 2024', iso: '2024-01', url: 'https://trainings.internshala.com/view_certificate/9brqnlyuwbi/faelhbizc5n/', proof: 'Internshala' },
  { kind: 'code', name: 'Python for Machine Learning, Data Science and Web Development', issuer: iitr, date: 'Dec 2023', iso: '2023-12-12', note: 'Grade A, 40 hours', ...drive('1s9UTVPy7LKOqEhNzdXrMlM0F3W8xHjxv') },
  { kind: 'code', name: 'Web Development Fundamentals', issuer: ibm, date: 'Dec 2023', iso: '2023-12-12', ...credly('97e45550-519f-4129-915c-0e84c64d3279') },

  { kind: 'systems', name: 'Internet of Things', issuer: iitr, date: 'Mar 2025', iso: '2025-03-11', note: '40 hours', ...drive('12hRAv3O1x906Z5fpFUz__qCzVeVkjeeC') },
  { kind: 'systems', name: 'CCNA: Enterprise Networking, Security and Automation', issuer: cisco, date: 'Apr 2024', iso: '2024-04-22', ...credly('d360f79d-06f9-4fbf-8030-46c31ae3c31a') },
  { kind: 'systems', name: 'CCNA: Switching, Routing and Wireless Essentials', issuer: cisco, date: 'Feb 2024', iso: '2024-02-29', ...credly('c91c0d90-904d-406d-90fb-61c8d09c3620') },
  { kind: 'systems', name: 'Linux', issuer: iitb, date: 'Jan 2024', iso: '2024-01-29', note: 'Score 80%', ...here('linux-training-iit-bombay') },
  { kind: 'systems', name: 'CCNA: Introduction to Networks', issuer: cisco, date: 'Jan 2024', iso: '2024-01-05', ...credly('2ca63ac3-f30a-4029-8869-c9b1c737e255') },
  { kind: 'systems', name: 'Cybersecurity Fundamentals', issuer: ibm, date: 'Dec 2023', iso: '2023-12-12', ...credly('25e8cfd9-daba-489a-9ba9-b8272ffca0a4') },
  { kind: 'systems', name: 'IT Essentials', issuer: cisco, date: 'Jul 2023', iso: '2023-07-13', ...credly('64ec459b-90ef-46bf-bcfb-67150ff3b0fd') },
  { kind: 'systems', name: 'Cybersecurity Essentials', issuer: cisco, date: 'Apr 2023', iso: '2023-04-23', ...credly('5027c7df-6a28-4d58-a37c-0a2cb75202fd') },
  { kind: 'systems', name: 'Introduction to Cybersecurity', issuer: cisco, date: 'Feb 2023', iso: '2023-02-11', ...credly('ff336458-0bbc-4d18-98ce-29fc70882c4e') },

  { kind: 'beyond', name: 'FLY-Scholar leadership programme', issuer: 'Competitiveness Mindset Institute, USA', date: 'May 2024', iso: '2024-05', ...here('fly-scholar') },
  { kind: 'beyond', name: 'Explorations into Mindfulness', issuer: ibm, date: 'Dec 2023', iso: '2023-12-13', ...credly('51700e96-9228-4220-a4cc-636e5b7e2bdc') },
];

/** Only the ones a visitor can open and check. */
export const certCount = certs.filter((c) => c.url).length;
