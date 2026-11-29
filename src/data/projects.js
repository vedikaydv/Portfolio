// Projects Data for "Little Ideas, Real Projects" Section

export const projectsData = [
  {
    id: 'streetsignal',
    title: 'StreetSignal',
    category: 'Complaint Management / Hackathon Project',
    tag: 'Hackathon Concept',
    badge: '🏆 Built at Hacktoberfest',
    description: "Built during the Hacktoberfest hackathon, StreetSignal helps cities make sense of residents' complaints by grouping related reports, identifying common issues, showing locations and timelines, and suggesting the team responsible for handling each issue.",
    keyHighlight: "Connects fragmented multiple complaints into one unified, trackable issue for rapid municipal resolution.",
    tags: ['Complaint Aggregation', 'Issue Clustering', 'Smart Urban Tech', 'Civic Tech'],
    rotation: '-1.5deg',
    tape: 'tape-top-left',
    // 5 Required Project Details
    problemStatement: "Urban residents face fragmented channels, lack of status tracking, and language barriers when reporting municipal defects. Meanwhile, city administrations are overwhelmed by hundreds of duplicate reports for identical issues, leading to delayed repairs and accountability gaps.",
    solutionArchitecture: "Dual-portal system: Citizens submit photo proof (validated with perceptual pHash), GPS location, and voice/multilingual text (translated via deep-translator). Complaints are clustered using TF-IDF vectorization and cosine similarity (≥0.30 threshold), automatically routed to designated departments, and monitored by a 72-hour SLA auto-escalation engine.",
    techStack: [
      'Python',
      'Flask',
      'Flask-SQLAlchemy',
      'SQLite',
      'scikit-learn (TF-IDF)',
      'Pillow (pHash)',
      'OpenStreetMap API',
      'Tailwind CSS',
      'JavaScript',
      'Web Speech API'
    ],
    myContribution: 'Team project (Team "The Madhav Matrix" at Hacktoberfest). Developed the StreetSignal Frontend Dashboard, designing the citizen reporting form, GPS coordinates & photo upload interface, live resolution status tracking, and integrating client components with the Flask backend API.',
    repoUrl: 'https://github.com/Hardikagg2008/The_Madhav_Matrix',
    liveDemoUrl: null, // No live deployment link available
    hasCertificate: true
  },
  {
    id: 'sih-platform',
    title: 'SIH 2026 — AI-Enabled Learning Platform',
    category: 'AI / Education / Hackathon Project',
    tag: 'Smart India Hackathon',
    badge: 'Smart India Hackathon 2026',
    description: "An AI-enabled learning platform concept designed to identify competency gaps, recommend personalized training, integrate with the iGOT Karmayogi ecosystem, and generate quizzes and multiple-choice questions from uploaded learning materials.",
    keyHighlight: "Automates quiz generation from lecture notes while aligning civil service skill development with competency frameworks.",
    tags: ['AI Learning', 'iGOT Karmayogi Concept', 'Automated Quiz Gen', 'Smart Education'],
    rotation: '1.2deg',
    tape: 'tape-top-right',
    // 5 Required Project Details
    problemStatement: "Government administrative bodies like MoSPI face difficulties scaling competency training across statistical officers. Traditional training programs lack personalized skill-gap identification and require extensive manual effort to author assessments from dense policy documentation.",
    solutionArchitecture: "Learner competency profiling → AI skill-gap comparison against official role competency maps → personalized iGOT Karmayogi course recommendations → RAG-powered automated MCQ and quiz generation from uploaded PDFs/presentations → dynamic competency rescoring and departmental analytics.",
    techStack: [
      'Concept Stage',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'LangChain (RAG)',
      'iGOT Karmayogi APIs'
    ],
    myContribution: 'Team project (Team "CodeBuilders" for SIH 2026). Contributed to the platform architectural design, competency-mapping workflow, problem statement analysis for MoSPI (Problem SIH26101), and authored the technical presentation deck.',
    repoUrl: null, // No public code repository exists for this design proposal
    presentationUrl: '/SIH_2026_Code_Bilders_AI_Learning_Platform.pdf',
    hasCertificate: false
  }
];

export const achievementsData = [
  {
    id: "hacktoberfest",
    title: "Hacktoberfest (hackathon)",
    date: "October 2026",
    badge: "🏆 HACKATHON PARTICIPATION",
    description: "Built StreetSignal during the hackathon, creating an intelligent civic complaint aggregation and tracking platform.",
    actionText: "View Certificate",
    modalType: "hacktoberfest"
  },
  {
    id: "worldquant-challenge",
    title: "WorldQuant Challenge®",
    date: "2026",
    badge: "🥇 GOLD, SILVER & BRONZE",
    description: "Awarded Gold, Silver, and Bronze Level Accomplishment Certificates in the WorldQuant Challenge® for developing quantitative alpha trading models.",
    actionText: "View Certificates",
    modalType: "worldquant"
  }
];
