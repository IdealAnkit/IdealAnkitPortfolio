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
    when: 'Aug to Sep 2023',
    start: '2023-08',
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
    text: 'B.Tech in Computer Science and Engineering. Also qualified as a Digital candidate in TCS NQT 2026.',
  },
  {
    id: 'pashupatastra',
    when: 'Jun 2026 to now',
    start: '2026-06',
    type: 'work',
    title: 'Software Developer',
    place: 'Pashupatastra Solutions',
    text: 'Joined as an intern, now full-time. Builds web apps, mobile apps, APIs and AI features, and helps run them in production.',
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
  date: string;
  iso: string;
  url?: string;
  kind: 'ai' | 'network' | 'web' | 'programming' | 'leadership';
}

export const certs: Cert[] = [
  { name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle', date: 'Aug 2025', iso: '2025-08-15', url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=C6DE29D318151FAB401D18A7E1D3A06B998CBDA712960C0C652E2A06CB2DE4BF', kind: 'ai' },
  { name: 'Python Essentials 2', issuer: 'Cisco, with OpenEDG Python Institute', date: 'May 2025', iso: '2025-05', url: 'https://www.credly.com/badges/fbc0e261-a100-45b3-aa89-ff6d1d55c841/public_url', kind: 'programming' },
  { name: 'Python Essentials 1', issuer: 'Cisco, with OpenEDG Python Institute', date: 'Apr 2025', iso: '2025-04', url: 'https://www.credly.com/badges/d55abacd-7096-423d-8345-3b32a8e14526/public_url', kind: 'programming' },
  { name: 'Programming in Java, top 1%', issuer: 'NPTEL', date: '2024', iso: '2024', kind: 'programming' },
  { name: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild', date: 'Feb 2024', iso: '2024-02-11', url: 'https://www.credly.com/go/GLObLbey', kind: 'ai' },
  { name: 'Full Stack Web Development, grade S', issuer: 'NIELIT Patna', date: 'Jun 2025', iso: '2025-06-28', kind: 'web' },
  { name: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', date: 'Jan 2024', iso: '2024-01-05', kind: 'network' },
  { name: 'CCNA: Switching, Routing and Wireless Essentials', issuer: 'Cisco Networking Academy', date: 'Feb 2024', iso: '2024-02-29', kind: 'network' },
  { name: 'CCNA: Enterprise Networking, Security and Automation', issuer: 'Cisco Networking Academy', date: 'Apr 2024', iso: '2024-04-22', kind: 'network' },
  { name: 'Cybersecurity Essentials', issuer: 'Cisco Networking Academy', date: 'Apr 2023', iso: '2023-04-23', kind: 'network' },
  { name: 'Web Development Training', issuer: 'Internshala Trainings', date: 'Jan 2024', iso: '2024-01-31', url: 'https://trainings.internshala.com/view_certificate/9brqnlyuwbi/faelhbizc5n/', kind: 'web' },
  { name: 'Web Development Fundamentals', issuer: 'IBM SkillsBuild', date: 'Dec 2023', iso: '2023-12-12', url: 'https://www.credly.com/go/X7pdr713', kind: 'web' },
  { name: 'FLY-Scholar leadership programme', issuer: 'Competitiveness Mindset Institute', date: 'May 2024', iso: '2024-05', kind: 'leadership' },
];
