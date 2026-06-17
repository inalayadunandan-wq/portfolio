export const projects = [
  {
    id: 'mnpi-guard',
    title: 'MNPI Guard',
    subtitle: 'Insider Trading Risk Detection System',
    description:
      'A full-stack compliance platform that detects insider trading by correlating employee access to sensitive documents with trading activity — combining NLP, time-series analysis, and explainable risk scoring.',
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'Python', 'SQLite'],
    badge: null,
    metrics: [
      { label: 'Entity Extraction', value: 'NLP' },
      { label: 'Risk Scoring', value: 'Explainable' },
      { label: 'Trade Correlation', value: 'Real-time' },
    ],
    backHeadline: 'Compliance Intelligence',
    highlights: ['Entity Extraction', 'Trade Correlation', 'Risk Scoring', 'Audit Trail'],
    overview:
      'MNPI Guard is a compliance intelligence platform built for financial institutions. It monitors and correlates two streams of data — document access logs and trade records — to flag potential insider trading activity before it becomes a legal liability.',
    problem:
      'Financial institutions face enormous regulatory risk when employees access material non-public information (MNPI) and trade on it. Existing compliance tools rely on manual review or simple rule-based alerts that produce excessive false positives and miss nuanced, time-delayed patterns.',
    solution:
      'A full-stack platform that automatically extracts company entities from sensitive documents, builds a timeline of who accessed what and when, then correlates that timeline with trade records in configurable windows. Every risk flag ships with a plain-English explanation — not just a score.',
    architecture: [
      { layer: 'Frontend', detail: 'Next.js + TypeScript dashboard — alert feed, case management, audit export' },
      { layer: 'API', detail: 'FastAPI — document ingestion, trade correlation, scoring endpoints' },
      { layer: 'NLP', detail: 'spaCy entity extraction pipeline identifies company names, tickers, and financial signals' },
      { layer: 'Correlation', detail: 'Time-windowed join engine (1h / 24h / 7d) matches access events to trades' },
      { layer: 'Storage', detail: 'SQLite — lightweight, auditable, portable for early-stage deployment' },
    ],
    challenges: [
      'Defining sensitivity tiers for different document types without access to real proprietary data',
      'Tuning time-window parameters to minimize false positives while catching genuine risk',
      'Making risk scores explainable enough to satisfy compliance officer requirements',
    ],
    learnings: [
      'Compliance products need to center explainability from day one, not as an afterthought',
      'Time-series correlation at the feature level is more nuanced than a simple JOIN',
      'Designing for audit trails changes your data model significantly',
    ],
    results: 'Functional MVP with end-to-end pipeline: document ingestion → NLP extraction → trade correlation → risk dashboard with explainable alerts.',
    github: 'https://github.com/inalayadunandan-wq',
    demo: '#',
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection System',
    subtitle: 'IEEE Published Research — Hybrid Deep Learning Architecture',
    description:
      'A hybrid deep learning system for detecting AI-manipulated face images, combining XceptionNet feature extraction, SVM classification, and autoencoder-GAN anomaly detection.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'SVM', 'GAN'],
    badge: 'IEEE Published',
    metrics: [
      { label: 'Validation Accuracy', value: '99%' },
      { label: 'Test Accuracy', value: '93%' },
      { label: 'Publication', value: 'IEEE' },
    ],
    backHeadline: 'Research Results',
    highlights: ['99% Validation Accuracy', '93% Test Accuracy', 'IEEE Publication', 'Hybrid Architecture'],
    overview:
      'A peer-reviewed deepfake detection system that combines three complementary approaches — spatial feature extraction, classical ML classification, and generative anomaly modeling — to achieve robust detection across multiple deepfake datasets.',
    problem:
      'Generative AI has made photo-realistic face manipulation accessible to anyone. Existing single-model detectors plateau in accuracy and fail to generalize across different GAN architectures. The field needed a hybrid approach that leverages both deep and classical techniques.',
    solution:
      'A three-stage ensemble: XceptionNet extracts fine-grained spatial features capturing compression artifacts; an RBF-kernel SVM provides robust classification on those features; an autoencoder-GAN trained only on real faces flags reconstructions with high error as anomalies. Ensemble voting combines all three signals.',
    architecture: [
      { layer: 'Stage 1 — Feature Extraction', detail: 'Fine-tuned XceptionNet extracts 2048-dim feature vectors capturing texture, boundary, and frequency artifacts' },
      { layer: 'Stage 2 — SVM Classifier', detail: 'RBF-kernel Support Vector Machine trained on extracted features for binary classification' },
      { layer: 'Stage 3 — GAN Anomaly', detail: 'Autoencoder-GAN trained on authentic faces — high reconstruction error signals synthetic origin' },
      { layer: 'Ensemble', detail: 'Weighted majority vote across all three stage outputs for final verdict' },
      { layer: 'Evaluation', detail: 'FaceForensics++, Celeb-DF, DFDC benchmark datasets' },
    ],
    challenges: [
      'Preventing XceptionNet from overfitting to a single GAN architecture',
      'Calibrating ensemble weights — SVM, XceptionNet, and GAN contribute differently across datasets',
      'Computational cost of training the autoencoder-GAN alongside the main pipeline',
    ],
    learnings: [
      'Hybrid architectures significantly outperform single-model approaches on cross-dataset generalization',
      'Frequency-domain artifacts are often more reliable signals than spatial ones',
      'Academic reproducibility requires meticulous data pipeline documentation',
    ],
    results: '99% validation accuracy and 93% test accuracy across benchmark datasets. Published in IEEE proceedings.',
    github: 'https://github.com/inalayadunandan-wq/Deepfake-Detection-',
    demo: '#',
    paper: 'https://ieeexplore.ieee.org/document/11171414',
  },
  {
    id: 'skin-lesion-analyzer',
    title: 'Skin Lesion Analyzer',
    subtitle: 'AI Medical Image Classification System',
    description:
      'A clinical decision-support system that classifies skin lesions from dermoscopy images using deep learning, with a web interface for real-time predictions.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'ML'],
    badge: null,
    metrics: [
      { label: 'Prediction', value: 'Real-time' },
      { label: 'Classification', value: 'Multi-class' },
      { label: 'Interface', value: 'Web App' },
    ],
    backHeadline: 'Medical AI',
    highlights: ['Real-Time Prediction', 'Medical AI', 'Image Classification', 'ABCDE Features'],
    overview:
      'A web-deployable AI system that assists in early detection of skin cancer by classifying dermoscopy images into multiple disease categories — melanoma, basal cell carcinoma, benign keratosis, and others.',
    problem:
      'Dermatologists are scarce in rural and underserved regions, while skin cancer — particularly melanoma — has near-100% survival rates when caught early. Manual screening is slow, inconsistent, and unavailable at scale.',
    solution:
      'A transfer-learning model trained on the ISIC dataset, preceded by a rigorous preprocessing pipeline (hair removal, CLAHE contrast enhancement, illumination normalization), served through a Flask web application where clinicians upload images and receive instant classification results with confidence scores.',
    architecture: [
      { layer: 'Preprocessing', detail: 'Hair removal via morphological top-hat transform, CLAHE for contrast, illumination normalization' },
      { layer: 'Feature Extraction', detail: 'Fine-tuned CNN backbone extracts ABCDE-correlated features (Asymmetry, Border, Color, Diameter)' },
      { layer: 'Classification', detail: 'Multi-class softmax head outputs probability distribution across disease categories' },
      { layer: 'Backend', detail: 'Flask REST API handles image upload, preprocessing pipeline, and model inference' },
      { layer: 'Frontend', detail: 'Responsive web UI — upload, preview, prediction display, confidence meter' },
    ],
    challenges: [
      'Class imbalance in the ISIC dataset — melanoma is rare relative to benign lesions',
      'Preprocessing consistency: hair artifact removal without destroying lesion boundary information',
      'Making confidence scores clinically meaningful (calibrated probabilities vs raw softmax)',
    ],
    learnings: [
      'Medical AI requires a much higher standard of failure-mode analysis than standard ML',
      'Data augmentation strategy is the most impactful lever for imbalanced medical datasets',
      'UX for clinical tools must prioritize trust indicators alongside prediction results',
    ],
    results: 'Functional multi-class classifier with web interface deployed locally; real-time predictions with calibrated confidence scores across 7 disease categories.',
    github: 'https://github.com/inalayadunandan-wq',
    demo: '#',
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'C++', 'C', 'JavaScript'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'HTML', 'CSS'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'Flask', 'Node.js', 'REST APIs'],
  },
  {
    category: 'AI / ML',
    items: ['TensorFlow', 'OpenCV', 'Scikit-learn', 'Deep Learning', 'Machine Learning', 'NLP', 'GANs'],
  },
  {
    category: 'Core CS',
    items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS'],
  },
  {
    category: 'Tools',
    items: ['VS Code', 'Google Colab', 'GitHub', 'Git'],
  },
]

export const codingProfiles = [
  {
    platform: 'GitHub',
    handle: 'inalayadunandan-wq',
    url: 'https://github.com/inalayadunandan-wq',
    color: '#E5E7EB',
    description: 'Open-source projects & research code',
    chartData: null,
  },
  {
    platform: 'LinkedIn',
    handle: 'yadunandan-inala',
    url: 'https://www.linkedin.com/in/yadunandan-inala-969266293/',
    color: '#0A66C2',
    description: 'Professional profile & recommendations',
    chartData: null,
  },
  {
    platform: 'LeetCode',
    handle: 'Nandu_inala',
    url: 'https://leetcode.com/u/Nandu_inala/',
    color: '#FFA116',
    description: 'Algorithmic problem solving',
    statsProvider: 'leetcode',
    stat: '157 problems solved',
    chartData: {
      total: 157,
      segments: [
        { label: 'Easy',   count: 51,  color: '#00B8A3' },
        { label: 'Medium', count: 85,  color: '#FFC01E' },
        { label: 'Hard',   count: 21,  color: '#FF375F' },
      ],
    },
  },
  {
    platform: 'GeeksforGeeks',
    handle: 'inalayadhf0v',
    url: 'https://www.geeksforgeeks.org/user/inalayadhf0v/',
    color: '#2F8D46',
    description: 'CS fundamentals & interview prep',
    statsProvider: 'gfg',
    stat: '122 problems solved',
    chartData: {
      total: 122,
      segments: [
        { label: 'Basic',  count: 12,  color: '#86EFAC' },
        { label: 'Easy',   count: 32,  color: '#4ADE80' },
        { label: 'Medium', count: 62,  color: '#FCD34D' },
        { label: 'Hard',   count: 16,  color: '#F87171' },
      ],
    },
  },
  {
    platform: 'CodeChef',
    handle: 'yadunandan07',
    url: 'https://www.codechef.com/users/yadunandan07',
    color: '#5B4638',
    description: 'Competitive programming contests',
    stat: 'View profile',
    statIsLink: true,
    chartData: null,
  },
  {
    platform: 'HackerRank',
    handle: 'inalayadunandan',
    url: 'https://www.hackerrank.com/profile/inalayadunandan',
    color: '#00EA64',
    description: 'Skills certifications & badges',
    stat: 'View profile',
    statIsLink: true,
    chartData: null,
  },
]

export const resume = {
  path: '/resume.pdf',
  filename: 'Yadunandan-Inala-Resume.pdf',
  title: 'Yadunandan Inala — Resume',
  subtitle: 'AI Engineer · Full Stack Developer · IEEE Researcher',
}

export const metrics = [
  { value: '1',   label: 'IEEE Publication' },
  { value: '3+',  label: 'AI Projects' },
  { value: '15+', label: 'Technologies' },
  { value: '99%', label: 'Best Model Accuracy' },
]
