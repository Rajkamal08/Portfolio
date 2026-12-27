/* ============================================
   ALL PORTFOLIO CONTENT — Single Source of Truth
   ============================================ */

export const personalInfo = {
  name: 'Raj',
  fullName: 'Raj Kamal Mehta',

  headline: 'I build React Native apps and full-stack products.',
  subheadline: 'React Native Developer • Full Stack Engineer • Applied ML',
  about: `Computer Science graduate focused on React Native and full-stack development. I build mobile apps and web services with JavaScript, Node.js, and Python, and co-authored a TechRxiv preprint on smartphone-based PPG signal quality assessment.`,
  email: 'cheerychuckle07@gmail.com',
  phone: '+91-7632913157',
  location: 'Raipur, India',
  resumeFile: '/resume.pdf',
  social: {
    github: 'https://github.com/Rajkamal08',
    linkedin: 'https://linkedin.com/in/raj-kamal-mehta-105320269',
    email: 'mailto:cheerychuckle07@gmail.com',
  },
};

export const stats = [
  { value: '6', label: 'Portfolio Projects' },
  { value: '1', label: 'Research Preprint' },
  { value: '2', label: 'Internship & Training Roles' },
  { value: '1', label: 'Hackathon Finalist' },
];

export const experience = [
  {
    id: 'amen',
    role: 'Mobile & Web Development Intern',
    company: 'AMSN Syntax IT Solution Pvt. Ltd.',
    location: 'New Delhi, India',
    period: 'Jan 2026 — Apr 2026',
    description: [
      'Built responsive web and mobile screens in React.js and React Native from product design requirements.',
      'Resolved UI and cross-browser issues across existing web applications.',
    ],
    tech: ['React Native', 'React.js', 'REST APIs'],
  },
  {
    id: 'iiit',
    role: 'Machine Learning (ML) & Deep Learning Trainee',
    company: 'IIIT Naya Raipur',
    location: 'Raipur, India',
    period: 'July 2025 — Aug 2025',
    description: [
      'Built a smartphone PPG capture flow with React Native and a custom Kotlin camera and flash bridge.',
      'Implemented signal filtering and machine learning for PPG signal quality assessment through a FastAPI backend.',
      'Co-authored a TechRxiv preprint on smartphone-based PPG signal quality assessment.',
    ],
    tech: ['Python', 'React Native', 'FastAPI', 'Kotlin', 'Scikit-Learn'],
  },
];

export const skills = [
  {
    category: 'Mobile Development',
    icon: 'Smartphone',
    items: ['React Native', 'Kotlin', 'React Navigation'],
  },
  {
    category: 'Frontend',
    icon: 'Layout',
    items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    icon: 'Server',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT Auth'],
  },
  {
    category: 'Databases',
    icon: 'Database',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'AI / ML',
    icon: 'Brain',
    items: ['Python', 'XGBoost', 'Scikit-learn', 'SHAP', 'RAG', 'LLMs', 'ChromaDB'],
  },
  {
    category: 'Tools & DevOps',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'Docker', 'GitHub Actions', 'Firebase', 'Postman', 'Stripe'],
  },
];

export const projects = [
  {
    id: 'mitticard',
    title: 'MittiCard',
    subtitle: 'AI Soil Health Advisory App',
    tagline: ['Scan.', 'Analyze.', 'Recommend.'],
    description: 'AI-powered mobile app that scans ICAR Soil Health Cards using Groq Vision OCR and delivers crop-specific fertilizer recommendations with cost estimates in Hindi and English.',
    problem: 'Indian farmers struggle to interpret complex soil health cards and determine optimal fertilizer usage for their specific crops.',
    solution: 'Built an intelligent mobile assistant that scans, parses, and explains soil health data — then recommends fertilizers with cost estimates in the farmer\'s language.',
    metrics: ['7 crops supported', 'NPK deficiency detection', 'Soil scoring 0–100', 'Bilingual Hindi/English'],
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Groq Vision API', 'Firebase', 'Express.js'],
    github: 'https://github.com/Rajkamal08/MittiCard',
    year: '2026',
    featured: true,
    color: '#22C55E',
    image: '/projects/mitticard.png',
  },
  {
    id: 'bike-rental',
    title: 'Bike Rental Platform',
    subtitle: 'Vehicle Rental & Booking System',
    tagline: ['Book.', 'Ride.', 'Return.'],
    description: 'Cross-platform mobile application supporting end-to-end booking workflows, secure Stripe payments, and automated KYC via REST APIs.',
    problem: 'Bike rental services lack a seamless mobile booking experience with integrated payments and identity verification.',
    solution: 'Built a React Native rental app with KYC, bookings, subscriptions, wallet and Stripe payments, backed by a Node.js API and a web admin dashboard.',
    metrics: ['Mobile app + admin dashboard', 'Stripe + digital wallet', 'KYC workflow', 'Rental subscriptions'],
    tech: ['React Native', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
    github: 'https://github.com/Rajkamal08/bike',
    year: '2025',
    featured: true,
    color: '#F59E0B',
    image: '/projects/bike_rental.png',
  },
  {
    id: 'ppg-signal',
    title: 'PPG Signal Assessment',
    subtitle: 'Clinical Machine Learning Pipeline',
    tagline: ['Extract.', 'Filter.', 'Assess.'],
    description: 'A smartphone PPG pipeline that captures camera and flash signals, filters noise, and grades signal quality with machine learning.',
    problem: 'Medical-grade cardiovascular monitoring requires expensive, specialized hardware pulse oximeters which are highly inaccessible.',
    solution: 'Connected a React Native app to custom Kotlin camera capture and a FastAPI service, where Butterworth filtering and a Random Forest model assess signal quality.',
    metrics: ['React Native + Kotlin capture', 'Butterworth DSP filters', 'FastAPI inference', 'Random Forest SQI'],
    tech: ['React Native', 'Kotlin', 'FastAPI', 'Scikit-Learn', 'SciPy', 'Pandas'],
    github: 'https://github.com/Rajkamal08/PPG-Signal-Quality-Assessment',
    year: '2026',
    featured: true,
    color: '#E11D48',
    image: '/projects/ppg.png',
  },
  {
    id: 'contract-intelligence',
    title: 'AI Contract Intelligence',
    subtitle: 'Document Analyzer & Risk Scorer',
    tagline: ['Upload.', 'Analyze.', 'Score.'],
    description: 'Full-stack RAG platform to automate legal document analysis, using vector-based semantic search to extract critical clauses and generate automated risk scores.',
    problem: 'Legal document review is time-consuming and error-prone, requiring expensive expertise to identify critical clauses and liabilities.',
    solution: 'Built document ingestion and semantic retrieval with ChromaDB and SentenceTransformers, then generated answers from retrieved context with source citations.',
    metrics: ['RAG document search', 'Page-level citations', 'Confidence scoring', 'Structured extraction'],
    tech: ['React', 'FastAPI', 'ChromaDB', 'Groq', 'Llama 3.1 70B', 'SentenceTransformers'],
    github: 'https://github.com/Rajkamal08/rag-document-intelligence',
    year: '2025',
    featured: true,
    color: '#4F46E5',
    image: '/projects/contract.png',
  },
  {
    id: 'heart-failure',
    title: 'Heart Failure Prediction',
    subtitle: 'Clinical Prediction System',
    tagline: ['Predict.', 'Explain.', 'Report.'],
    description: 'An educational heart failure risk dashboard using XGBoost and SHAP explanations across 11 clinical features.',
    problem: 'Manual heart failure risk assessment is slow and lacks transparency in how clinical features influence predictions.',
    solution: 'Built an interactive Streamlit dashboard with risk classification, per-patient SHAP explanations, health scoring, and downloadable PDF reports.',
    metrics: ['11 clinical features', 'SHAP explanations', 'Risk classification', 'PDF reports'],
    tech: ['Python', 'XGBoost', 'SHAP', 'Streamlit', 'Scikit-learn'],
    github: 'https://github.com/Rajkamal08/heart-failure-prediction',
    year: '2025',
    featured: false,
    color: '#EF4444',
    image: '/projects/heart_failure.png',
  },
  {
    id: 'algoviz',
    title: 'AlgoViz',
    subtitle: 'Interactive Data Structures & Algorithms Visualizer',
    tagline: ['Explore.', 'Trace.', 'Understand.'],
    description: 'An interactive visualizer for data structures and algorithms with step controls, pseudocode highlighting, complexity notes, and live state inspection.',
    problem: 'It can be hard to connect algorithm pseudocode with the changing data structures and variables during execution.',
    solution: 'Created step-by-step visual lessons for trees, sorting, graphs, dynamic programming, hashing, and backtracking, with shareable routes and keyboard controls.',
    metrics: ['Step-by-step playback', 'Pseudocode highlighting', 'Complexity notes', 'Shareable demos'],
    tech: ['React', 'JavaScript', 'Vite', 'GitHub Actions'],
    github: 'https://github.com/Rajkamal08/algoviz-dsa-visualizer',
    demo: 'https://rajkamal08.github.io/algoviz-dsa-visualizer/',
    year: '2026',
    featured: false,
    color: '#8B5CF6',
  },
];

export const publication = {
  title: 'PPG Signal Quality Assessment & Artifact Detection for Smartphone-based Monitoring',
  authors: 'R. K. Mehta et al.',
  platform: 'TechRxiv',
  badge: 'TechRxiv Preprint',
  year: '2025',
  abstract: 'A smartphone-based PPG signal quality assessment pipeline using signal processing and machine learning. The work combines mobile signal acquisition with a React Native application and a Flask backend.',
  tech: ['Python', 'SVM', 'Random Forest', 'Flask', 'React Native', 'Signal Processing'],
  link: 'https://www.techrxiv.org/doi/full/10.36227/techrxiv.175756513.39439365/v1',
};

export const achievements = [
  {
    title: 'AI & ML Training Certification',
    org: 'Infosys Springboard',
    year: '2024',
    icon: 'Award',
    type: 'certification',
  },
  {
    title: 'ML & Deep Learning Internship Certificate',
    org: 'IIIT Naya Raipur',
    year: '2025',
    icon: 'GraduationCap',
    type: 'certification',
  },
  {
    title: 'Job-Ready MERN Full-Stack Web Development',
    org: '30 Days Coding',
    year: '2024',
    icon: 'Code',
    type: 'certification',
  },
  {
    title: 'IDEA-FIESTA Hackathon',
    org: 'Finalist',
    year: '2022',
    icon: 'Trophy',
    type: 'hackathon',
  },
];

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  institution: 'Krishna Vikas Institute of Technology, Raipur',
  period: '2022 — 2026',
  cgpa: '8.3 / 10',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#publication' },
  { label: 'Contact', href: '#contact' },
];
