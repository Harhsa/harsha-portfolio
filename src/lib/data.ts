export const siteConfig = {
  name: "Harsha Vardhan Dasari",
  title: "Harsha Vardhan Dasari — Security-Focused AI Engineer",
  description:
    "Building secure AI-powered systems, scalable backend architectures, and intelligent engineering solutions.",
  url: "https://harshadasari.dev",
  links: {
    github: "https://github.com/Harhsa",
    linkedin: "https://www.linkedin.com/in/harsha-vardhan-dasari-no1/",
    credly: "https://www.credly.com/users/harsha-vardhan-dasari/badges#credly",
    email: "mailto:dasariharshavardhan2002@gmail.com",
    whatsapp: "https://wa.me/qr/AUGM3DDVQO6PH1",
    instagram: "https://www.instagram.com/harshano.1?igsh=MTA4ZW4wYmx2dnNidA==",
  },
};

export const rotatingTitles = [
  "Security-Focused AI Engineer",
  "ML Systems Developer",
  "Cybersecurity Engineer",
  "Data Science Engineer",
  "Intelligent Systems Builder",
];

export const currentFocus = [
  {
    title: "AI Career Intelligence System",
    description:
      "NLP-powered semantic job matching engine with TF-IDF cosine similarity and AI-driven career recommendations. Live on Streamlit.",
    status: "Live",
    icon: "brain",
    url: "https://ai-career-intelligence-system.streamlit.app/",
  },
  {
    title: "IVF Trigger Prediction",
    description:
      "Clinical ML pipeline with PostgreSQL ETL, Logistic Regression, MLflow tracking, and Docker containerization for structured medical data.",
    status: "Building",
    icon: "cpu",
    url: null,
  },
  {
    title: "Secure File Vault",
    description:
      "End-to-end encrypted file storage with zero-knowledge architecture, authentication, and secure cloud deployment on Render.",
    status: "Live",
    icon: "shield",
    url: "https://secure-file-vault-mpkk.onrender.com/",
  },
  {
    title: "Automated Vulnerability Scanner",
    description:
      "Cybersecurity automation tool covering OWASP Top 10 with intelligent crawling and detailed remediation reports.",
    status: "Building",
    icon: "scan",
    url: null,
  },
];

export const timeline = [
  {
    year: "2024",
    title: "Cybersecurity Foundation",
    items: [
      "Certified Ethical Hacker v12 (CEH) — EC-Council",
      "AWS Cloud Practitioner & Developer Associate",
      "OWASP Top 10 mastery & VAPT tooling",
      "Penetration testing with Burp Suite, Nmap, Wireshark",
    ],
  },
  {
    year: "2025",
    title: "AI & ML Engineering",
    items: [
      "ML Internship at AiSpry — production computer vision pipelines",
      "NLP systems: TF-IDF, semantic search, transformers",
      "MLflow, Docker, PostgreSQL ETL pipelines",
      "Streamlit & Flask deployment on cloud platforms",
    ],
  },
  {
    year: "2025–2026",
    title: "Full-Stack Intelligence",
    items: [
      "Backend engineering — Java, Spring Boot, REST APIs",
      "Cloud integration — AWS, Firebase, Render",
      "Data Science — Tableau, Pandas, Scikit-learn",
      "Secure systems design & production deployment",
    ],
  },
];

export const stats = [
  { value: 50000, suffix: "+", label: "Fitbit Records Processed" },
  { value: 30, suffix: "+", label: "Vulnerabilities Identified" },
  { value: 4200, suffix: "+", label: "Annotated Images Trained" },
  { value: 7, suffix: "", label: "Deployed / Live Projects" },
  { value: 5, suffix: "+", label: "AI/ML Pipelines Built" },
];

export const skillCategories = [
  {
    title: "AI Engineering",
    icon: "brain",
    skills: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "NLP",
      "TF-IDF",
      "Transformers",
      "MLflow",
      "Scikit-learn",
    ],
  },
  {
    title: "Cybersecurity",
    icon: "shield",
    skills: [
      "Burp Suite",
      "OWASP ZAP",
      "Nmap",
      "Wireshark",
      "SQLMap",
      "Metasploit",
      "VAPT",
      "CEH",
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    skills: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Flask",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
      "Node.js",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      "AWS",
      "Firebase",
      "Docker",
      "Render",
      "Vercel",
      "GitHub Actions",
      "Linux",
      "CI/CD",
    ],
  },
  {
    title: "Data & Analytics",
    icon: "chart",
    skills: [
      "Pandas",
      "NumPy",
      "Tableau",
      "Plotly",
      "Streamlit",
      "Feature Engineering",
      "EDA",
      "Visualization",
    ],
  },
];

export const projects = [
  {
    id: "ai-career-intelligence",
    title: "AI Career Intelligence System",
    shortDescription:
      "NLP-powered job matching engine with semantic TF-IDF similarity, AI resume parsing, and real-time career pathway recommendations.",
    fullDescription:
      "An intelligent career platform that uses NLP and semantic search to match resumes with job descriptions. Built with TF-IDF vectorization and cosine similarity for accurate skill gap analysis and AI-driven career recommendations. Deployed live on Streamlit.",
    category: "AI/ML · NLP",
    tags: ["NLP", "TF-IDF", "Cosine Similarity", "Career Tech", "Streamlit"],
    stack: ["Python", "NLP", "TF-IDF", "Streamlit", "Scikit-learn"],
    image: "/images/projects/career-ai.png",
    github: "https://github.com/Harhsa",
    demo: "https://ai-career-intelligence-system.streamlit.app/",
    liveStatus: "live",
    metrics: ["Semantic Job Matching", "Resume Parser", "Skill Gap Analysis"],
    challenges: [
      "Building accurate skill extraction from unstructured resume text",
      "Optimizing cosine similarity for real-time job matching at scale",
      "Designing meaningful career pathway recommendation logic",
    ],
    architecture:
      "Resume Upload → NLP Preprocessing → TF-IDF Vectorization → Cosine Similarity Engine → Job Match Scoring → Streamlit UI",
    security: [
      "Data anonymization pipeline",
      "No PII storage by default",
      "GDPR-aligned data handling",
    ],
    future: [
      "Transformer-based semantic embeddings",
      "GPT-powered interview prep",
      "Integration with LinkedIn Jobs API",
    ],
  },
  {
    id: "ivf-trigger-prediction",
    title: "IVF Trigger Prediction System",
    shortDescription:
      "Clinical ML pipeline with PostgreSQL ETL, Logistic Regression classifier, MLflow experiment tracking, and Docker containerization.",
    fullDescription:
      "A production-grade ML pipeline for predicting IVF trigger timing from structured clinical data. Features PostgreSQL ETL pipeline, feature engineering on clinical biomarkers, Logistic Regression classifier with MLflow tracking, and Docker deployment for reproducibility.",
    category: "ML · Healthcare",
    tags: ["MLflow", "Docker", "PostgreSQL", "Logistic Regression", "Clinical ML"],
    stack: ["Python", "PostgreSQL", "MLflow", "Docker", "Scikit-learn", "Pandas"],
    image: "/images/projects/ivf-prediction.png",
    github: "https://github.com/Harhsa",
    demo: null,
    liveStatus: "building",
    metrics: ["ETL Pipeline", "MLflow Tracking", "Docker Containerized"],
    challenges: [
      "Handling missing clinical data and biomarker outliers",
      "Building reproducible ML experiments with MLflow",
      "Containerizing the full pipeline with Docker Compose",
    ],
    architecture:
      "Clinical Data → PostgreSQL ETL → Feature Engineering → Logistic Regression → MLflow Tracking → Docker Container → API Endpoint",
    security: [
      "HIPAA-aligned clinical data handling",
      "Encrypted DB connections",
      "Anonymized patient records",
    ],
    future: [
      "XGBoost ensemble upgrade",
      "Real-time prediction API",
      "Clinical dashboard with Streamlit",
    ],
  },
  {
    id: "secure-file-vault",
    title: "Secure File Vault",
    shortDescription:
      "End-to-end encrypted file storage with authentication, zero-knowledge architecture, and live cloud deployment on Render.",
    fullDescription:
      "A secure cloud storage system built with security-first architecture. Features encrypted file storage, user authentication, secure sharing with time-limited tokens, and deployed live on Render. Designed around OWASP security principles.",
    category: "Cybersecurity · Backend",
    tags: ["Encryption", "Authentication", "OWASP", "Cloud", "Secure Backend"],
    stack: ["Python", "Flask", "Render", "MongoDB", "Cryptography"],
    image: "/images/projects/secure-vault.png",
    github: "https://github.com/Harhsa",
    demo: "https://secure-file-vault-mpkk.onrender.com/",
    liveStatus: "live",
    metrics: ["AES Encryption", "Auth System", "Live on Render"],
    challenges: [
      "Implementing zero-knowledge architecture from scratch",
      "Secure file sharing with granular access controls",
      "Deploying encrypted storage on cloud with minimal latency",
    ],
    architecture:
      "File Upload → Client-side Encryption → Encrypted Storage → Auth Gateway → Time-limited Token → Secure Download",
    security: [
      "AES encryption at rest",
      "Time-limited access tokens",
      "Rate limiting & IP filtering",
      "OWASP-compliant design",
    ],
    future: [
      "Hardware security module (HSM) integration",
      "Blockchain audit trail",
      "Multi-cloud redundancy",
    ],
  },
  {
    id: "loan-default-risk",
    title: "Loan Default Risk Prediction",
    shortDescription:
      "ML classification system with imbalance handling, ROC-AUC optimization, and real-time default risk prediction deployed on Streamlit.",
    fullDescription:
      "A financial risk prediction system that classifies loan default probability using ML. Features SMOTE imbalance handling, ROC-AUC optimized classifiers, feature engineering on financial metrics, and live real-time prediction deployed on Streamlit.",
    category: "Data Science · FinTech",
    tags: ["Classification", "SMOTE", "ROC-AUC", "Risk Analysis", "FinTech"],
    stack: ["Python", "Scikit-learn", "SMOTE", "Streamlit", "Pandas", "Plotly"],
    image: "/images/projects/loan-default.png",
    github: "https://github.com/Harhsa",
    demo: "https://harsha-loan-default-risk.streamlit.app/",
    liveStatus: "live",
    metrics: ["Imbalance Handling", "ROC-AUC Optimized", "Real-time Inference"],
    challenges: [
      "Handling severe class imbalance in financial datasets",
      "Optimizing ROC-AUC without overfitting",
      "Building explainable predictions for financial context",
    ],
    architecture:
      "Financial Data → EDA → SMOTE Balancing → Feature Engineering → Classifier Training → ROC-AUC Eval → Streamlit Deployment",
    security: [
      "No real PII stored",
      "Model input validation",
      "Secure Streamlit deployment",
    ],
    future: [
      "XGBoost + LightGBM ensemble",
      "SHAP explainability layer",
      "Real-time scoring API",
    ],
  },
  {
    id: "road-sign-detection",
    title: "Road Sign Detection System",
    shortDescription:
      "Real-time YOLOv8 traffic sign detection with 4,200+ annotated training images, OpenCV inference, and Flask API deployment.",
    fullDescription:
      "A computer vision system for real-time traffic sign detection using YOLOv8 architecture trained on 4,200+ annotated images. Features OpenCV inference pipeline, Flask API for integration, and achieves high accuracy across varying lighting conditions.",
    category: "Computer Vision · AI",
    tags: ["YOLOv8", "OpenCV", "Object Detection", "Flask", "Real-time"],
    stack: ["Python", "YOLOv8", "OpenCV", "Flask", "PyTorch", "Roboflow"],
    image: "/images/projects/road-sign.png",
    github: "https://github.com/Harhsa",
    demo: null,
    liveStatus: "github",
    metrics: ["4,200+ Annotated Images", "Real-time Inference", "YOLOv8 Architecture"],
    challenges: [
      "Handling varying lighting conditions and weather effects",
      "Achieving real-time inference speeds on edge devices",
      "Building robust annotation pipeline for 4,200+ images",
    ],
    architecture:
      "Image Dataset → Roboflow Annotation → Data Augmentation → YOLOv8 Training → OpenCV Inference → Flask API → Real-time Stream",
    security: [
      "Input validation for image uploads",
      "Model integrity verification",
      "Secure API endpoints",
    ],
    future: [
      "Edge deployment with TensorRT",
      "Multi-sign tracking across frames",
      "Integration with navigation systems",
    ],
  },
  {
    id: "vulnerability-scanner",
    title: "Automated Vulnerability Scanner",
    shortDescription:
      "Cybersecurity automation tool with OWASP Top 10 coverage, intelligent web crawling, and detailed PDF remediation reports.",
    fullDescription:
      "A comprehensive automated security assessment tool that scans web applications for OWASP Top 10 vulnerabilities. Features intelligent URL crawling, SQLi/XSS/CSRF detection, risk scoring, and generates detailed PDF reports with remediation steps.",
    category: "Cybersecurity · Automation",
    tags: ["OWASP", "Security", "SQLi", "XSS", "Automation"],
    stack: ["Python", "Selenium", "BeautifulSoup", "SQLMap", "Nmap"],
    image: "/images/projects/vuln-scanner.png",
    github: "https://github.com/Harhsa",
    demo: null,
    liveStatus: "github",
    metrics: ["OWASP Top 10", "Auto Crawling", "PDF Reports"],
    challenges: [
      "Minimizing false positives in vulnerability detection",
      "Building intelligent crawling for SPA applications",
      "Generating actionable remediation reports",
    ],
    architecture:
      "Target URL → Intelligent Spider → Passive Analysis → Active Probing (SQLi/XSS/CSRF) → Risk Scoring → PDF Report",
    security: [
      "Rate-limited scanning to avoid DoS",
      "Scope-restricted crawling",
      "Encrypted scan result storage",
    ],
    future: [
      "AI-powered vulnerability classification",
      "CI/CD pipeline integration",
      "Real-time monitoring dashboard",
    ],
  },
  {
    id: "fitbit-analytics",
    title: "Fitbit Analytics Dashboard",
    shortDescription:
      "Comprehensive Tableau health analytics platform processing 50,000+ Fitbit records with predictive insights and interactive visualizations.",
    fullDescription:
      "An advanced health analytics dashboard processing and visualizing 50,000+ Fitbit health records. Features trend analysis, anomaly detection, predictive health insights, and interactive Tableau dashboards. Publicly deployed on Tableau Public.",
    category: "Data Analytics · Health Tech",
    tags: ["Tableau", "Analytics", "Data Pipeline", "Visualization", "Health"],
    stack: ["Python", "Pandas", "Tableau", "Plotly", "Scikit-learn"],
    image: "/images/projects/fitbit-analytics.png",
    github: "https://github.com/Harhsa",
    demo: "https://public.tableau.com/app/profile/dasari.harsha.vardhan/viz/FitbitDashboard_17242296141880/Home",
    liveStatus: "live",
    metrics: ["50,000+ Records", "Anomaly Detection", "Tableau Public"],
    challenges: [
      "Processing and cleaning 50,000+ raw health records",
      "Designing meaningful health metric visualizations",
      "Building predictive models for health trend analysis",
    ],
    architecture:
      "Fitbit API Export → Pandas ETL → Feature Engineering → Anomaly Detection → Plotly Dashboards → Tableau Public",
    security: [
      "Health data encryption at rest",
      "HIPAA-aligned data handling",
      "Anonymized data processing",
    ],
    future: [
      "Real-time data streaming",
      "ML-powered health recommendations",
      "Wearable device API integration",
    ],
  },
];

export const experience = [
  {
    role: "Machine Learning Intern",
    company: "AiSpry",
    period: "2025",
    description:
      "Developed ML models for production systems. Built end-to-end data pipelines, trained computer vision models with YOLOv8, and deployed inference endpoints. Worked on feature engineering and model versioning with MLflow.",
    tags: ["Python", "YOLOv8", "MLflow", "Computer Vision", "Data Pipelines"],
  },
  {
    role: "Software Development Intern",
    company: "GrrowUp",
    period: "2024",
    description:
      "Contributed to backend development and API design using Java and Spring Boot. Implemented authentication systems and optimized MongoDB queries for platform scalability.",
    tags: ["Java", "Spring Boot", "REST APIs", "MongoDB", "Authentication"],
  },
];

export const certifications = [
  {
    title: "Certified Ethical Hacker (CEH v12)",
    issuer: "EC-Council",
    year: "2024",
    icon: "shield",
    color: "accent",
    description: "Hands-on penetration testing, OWASP, and ethical hacking methodologies",
    credlyUrl: "https://www.credly.com/users/harsha-vardhan-dasari/badges#credly",
    linkedinPost: "https://www.linkedin.com/feed/update/urn:li:activity:7180756661832232960/",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    icon: "cloud",
    color: "cyan",
    description: "AWS core services, cloud architecture, security, and billing fundamentals",
    credlyUrl: "https://www.credly.com/users/harsha-vardhan-dasari/badges#credly",
    linkedinPost: null,
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    year: "2024",
    icon: "cloud",
    color: "cyan",
    description: "AWS infrastructure, compute, storage, and networking foundations",
    credlyUrl: "https://www.credly.com/users/harsha-vardhan-dasari/badges#credly",
    linkedinPost: null,
  },
  {
    title: "AWS Developer Associate",
    issuer: "Amazon Web Services",
    year: "2024",
    icon: "cloud",
    color: "cyan",
    description: "Developing, deploying, and debugging cloud-based applications on AWS",
    credlyUrl: "https://www.credly.com/users/harsha-vardhan-dasari/badges#credly",
    linkedinPost: null,
  },
  {
    title: "Red Hat EX183",
    issuer: "Red Hat",
    year: "2024",
    icon: "server",
    color: "accent",
    description: "Enterprise Java development and deployment on Red Hat platforms",
    credlyUrl: "https://www.credly.com/users/harsha-vardhan-dasari/badges#credly",
    linkedinPost: null,
  },
];

export const blogPosts = [
  {
    title: "Building Secure ML Pipelines: From Data to Deployment",
    excerpt:
      "How to integrate security practices into every stage of your ML pipeline — from data ingestion to model serving.",
    category: "AI Engineering",
    readTime: "8 min",
    date: "2025",
  },
  {
    title: "OWASP Top 10: A Hands-On Testing Guide",
    excerpt:
      "Practical walkthrough of testing web applications against the OWASP Top 10 vulnerabilities using open-source tools.",
    category: "Cybersecurity",
    readTime: "12 min",
    date: "2025",
  },
  {
    title: "Real-Time Object Detection with YOLOv8",
    excerpt:
      "End-to-end guide on training, optimizing, and deploying YOLOv8 models for production computer vision applications.",
    category: "Computer Vision",
    readTime: "10 min",
    date: "2025",
  },
  {
    title: "NLP-Powered Job Matching: TF-IDF vs Transformers",
    excerpt:
      "A deep-dive comparison of TF-IDF cosine similarity and transformer-based embeddings for semantic job matching.",
    category: "NLP",
    readTime: "9 min",
    date: "2025",
  },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
