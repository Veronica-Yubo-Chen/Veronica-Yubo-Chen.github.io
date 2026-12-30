export const NAV_SECTIONS = [
  'about', 'summary', 'skills', 'experience', 'education', 'publications', 'projects', 'awards',
];

export const CONTACT_LINKS = [
  { href: 'mailto:veronicaworkingnow@gmail.com', icon: '📧', label: 'Email Me' },
  { href: 'https://www.linkedin.com/in/yubo-chen-71a78a183/', icon: '💼', label: 'LinkedIn', external: true },
  { href: 'https://github.com/Veronica-Yubo-Chen', icon: '🔗', label: 'GitHub', external: true },
];

export const PILLARS = [
  { icon: '🛡️', title: 'Enterprise AI Governance', desc: 'Organisation-level Bedrock Guardrails baseline validated by a Python test suite — 170/173 tests passing with no false blocks on routine business content.' },
  { icon: '🚀', title: 'Applied GenAI & Agents', desc: 'Internal LLM products across Azure and AWS: retrieval-grounded Q&A with citations, LangGraph summarisation, and AgentCore migration agents.' },
  { icon: '☁️', title: 'Cloud Platform Engineering', desc: 'AWS & Azure automation — cross-account StackSets templates, multi-account access, VPC endpoints, CI/CD, and package/artifact delivery.' },
  { icon: '📊', title: 'AI FinOps & Cost Visibility', desc: 'AI cost and TCO mapping across 40 AWS accounts, unifying three cost sources into one reporting view for attribution and budgeting.' },
];

export const VALUES = [
  { icon: '✨', text: 'Clarity over complexity' },
  { icon: '🧪', text: 'Measured experimentation' },
  { icon: '🛠️', text: 'Practical craftsmanship' },
  { icon: '🌱', text: 'Sustainable growth' },
  { icon: '🤍', text: 'User empathy' },
  { icon: '📏', text: 'Evidence guided' },
];

export const METRICS = [
  { value: '170/173', label: 'Guardrails Tests Passing', sub: 'Enterprise Bedrock safety baseline' },
  { value: '40', label: 'AWS Accounts Mapped', sub: 'AI cost, TCO & FinOps attribution' },
  { value: '6', label: 'LLM-as-Judge Evaluators', sub: 'Retrieval · grounding · safety · quality' },
  { value: '3', label: 'Research Publications', sub: 'Trustworthy AI & medical imaging' },
];

export const QUICK_FACTS = [
  { icon: '🏢', label: 'Current Role', value: 'Senior Analyst – Data & AI Engineering, Rio Tinto' },
  { icon: '☁️', label: 'Cloud Stack', value: 'AWS + Azure' },
  { icon: '📈', label: 'Focus', value: 'AI Platform · Guardrails · FinOps · Agents' },
  { icon: '🔬', label: 'Research Degree', value: 'MPhil (Biomedical Engineering & Computer Science)' },
  { icon: '🏛️', label: 'University', value: 'Queensland University of Technology' },
  { icon: '🌐', label: 'Languages', value: 'English, Mandarin' },
];

export const SIDEBAR_SKILLS = [
  { group: 'Programming', items: ['Python (FastAPI / Quart / pytest / Pandas)', 'C# (.NET)', 'TypeScript', 'React.js', 'Node.js', 'Django', 'SQL', 'REST APIs'] },
  { group: 'AI & GenAI', items: ['AWS Bedrock / AgentCore / Guardrails', 'Strands Agents SDK', 'LangGraph', 'Azure OpenAI', 'Azure AI Search', 'Bedrock Knowledge Bases', 'RAG / Hybrid Retrieval', 'LLM-as-a-Judge'] },
  { group: 'Evaluation & Observability', items: ['Arize', 'OpenTelemetry', 'OpenInference', 'Regression Testing', 'Dynatrace'] },
  { group: 'Cloud & Data', items: ['AWS IAM · VPC Endpoints · Secrets Manager', 'CloudFormation StackSets · S3', 'Azure SQL · Entra · APIM', 'Databricks · Blob · Cosmos DB', 'Terraform / OpenTofu'] },
  { group: 'DevOps & Delivery', items: ['GitHub Actions', 'Azure DevOps Pipelines', 'JFrog Artifactory', 'Docker', 'pytest / CI-CD'] },
  { group: 'ML & Optimisation', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'Transfer Learning', 'Knowledge Distillation', 'Semi-Supervised Learning', 'Linear Programming & Heuristics'] },
];

export const EXPLORING = [
  'Agentic Systems', 'LLM Evaluation', 'AI FinOps', 'Cloud Cost Observability',
  'Infrastructure Automation', 'Vector Databases', 'Grounded Generation', 'AI Reliability',
];

export const SKILLS_GRID = [
  {
    title: 'LLM / GenAI',
    body: '<strong>AWS Bedrock</strong> (Guardrails, Knowledge Bases, <strong>AgentCore</strong>), <strong>Strands Agents SDK</strong>, <strong>LangGraph</strong> orchestration, <span class="hl">RAG with hybrid retrieval and citations</span> (<strong>Azure AI Search</strong>), intent classification and conditional routing. ML frameworks: <strong>PyTorch</strong>, <strong>TensorFlow</strong>, <strong>Hugging Face</strong>.',
  },
  {
    title: 'Evaluation & Observability',
    body: '<span class="hl">LLM-as-a-judge evaluation pipelines</span> (6 evaluators), curated test sets, regression checks in CI, and <strong>Arize</strong> / <strong>OpenTelemetry</strong> / <strong>OpenInference</strong> tracing for session-level root-cause analysis. <strong>Dynatrace</strong> observability.',
  },
  {
    title: 'Backend',
    body: 'Python (<strong>FastAPI</strong>, <strong>Quart</strong>, <strong>pytest</strong>, Pandas), Node.js, REST APIs, C#/.NET, SQL, data pipelines, unit/integration testing.',
  },
  {
    title: 'Cloud / Infra',
    body: '<strong>AWS</strong> (Bedrock, IAM, multi-account, <span class="hl">VPC endpoints</span>, Secrets Manager, <span class="hl">CloudFormation StackSets</span>, S3), <strong>Azure</strong> (OpenAI, AI Search, SQL, Entra, APIM, Databricks), <strong>Terraform/OpenTofu</strong>.',
  },
  {
    title: 'Platform / DevOps',
    body: '<strong>GitHub Actions</strong>, <strong>Azure DevOps Pipelines</strong>, <strong>JFrog Artifactory</strong> reusable package workflows, Docker, <span class="hl">multi-account access automation</span>, <span class="hl">AI FinOps / cost attribution</span>.',
  },
  {
    title: 'Bonus & Languages',
    body: 'Linear programming, heuristic optimisation (LNS), operations research, system modelling. Languages: English, Mandarin.',
  },
];

export const EXPERIENCE = [
  {
    title: 'Senior Analyst – Data & AI Engineering',
    date: 'Aug 2026 – Present',
    location: 'Rio Tinto, Brisbane, Australia',
    tags: ['AWS Bedrock','Guardrails','AgentCore','AI FinOps','CloudFormation StackSets','Azure','Terraform','Platform Engineering'],
    points: [
      'Promoted from Graduate Software Engineer in <strong>August 2026</strong>; now working on <span class="hl">enterprise AI platform, governance and enablement</span> for internal engineering teams.',
      'Built the <span class="hl">organisation-level Bedrock Guardrails baseline</span> with a Python validation suite across three review rounds including Cyber Security — <strong>170/173 tests passing</strong> with no false blocks on routine business content; a separate <strong>3,119-sample benchmark</strong> located and excluded a false-blocking filter (controlled-test billed text units fell by ~33%; not a bill saving).',
      'Mapped <strong>40 AWS accounts</strong> to owners and cost codes and unified three AI cost sources into one <strong>Azure SQL</strong> reporting view for <span class="hl">AI cost, TCO and FinOps</span> attribution; surfaced budget-attribution gaps to senior stakeholders.',
      'Authored reusable <span class="hl">CloudFormation StackSets gateway deployment templates</span> and rollout standards for cross-account infrastructure, and piloted <strong>Bedrock Knowledge Bases</strong> with Entra-certificate access to SharePoint.',
      'Enabled engineering teams on enterprise AI tooling, including <strong>Claude Code</strong> access through the AI Gateway (<strong>APIM</strong>), unblocking four internal projects.',
    ],
  },
  {
    title: 'Graduate Software Engineer',
    date: 'Aug 2024 – Jul 2026',
    location: 'Rio Tinto, Brisbane, Australia',
    tags: ['Python','AWS','Azure','LangGraph','Azure OpenAI','Azure AI Search','Arize','OpenTelemetry','GitHub Actions','Azure DevOps','JFrog Artifactory','React','Quart','C#/.NET','Linear Programming'],
    rotations: [
      {
        heading: 'Data & AI Platform Engineering',
        points: [
          'Owned <strong>two epics</strong> within a seven-stage, human-in-the-loop Databricks migration agent programme on <strong>AWS Bedrock AgentCore</strong> — engagement and target-architecture agents, S3/Azure DevOps integration, architecture-diagram generation, intent routing, tracing isolation and production root-cause analysis.',
          'Built <span class="hl">AWS multi-account access automation</span> and reusable <span class="hl">Azure DevOps / JFrog Artifactory workflows</span> for package publishing across four ecosystems; the JFrog automation was recognised with a <strong>Rio Tinto Rock Star Award</strong>.',
          'Implemented <span class="hl">cross-region VPC endpoint automation</span> with deployment and smoke-test coverage.',
        ],
      },
      {
        heading: 'Applied AI Engineering',
        points: [
          'Built internal LLM products with a <strong>React</strong> frontend and async <strong>Python/Quart</strong> backend: <span class="hl">retrieval-grounded SharePoint Q&A</span> (Azure AI Search hybrid retrieval, cited answers) and a <strong>LangGraph</strong> summarisation product with undo/restore/regenerate.',
          'Built offline evaluation with <strong>6 LLM-as-a-judge evaluators</strong> and 15 curated test prompts in <strong>GitHub Actions</strong>, plus <strong>Arize</strong> tracing for regression analysis.',
          'Instrumented an investment-modelling agent with <strong>OpenTelemetry / OpenInference / OTLP-gRPC</strong> for session-level trace replay in Arize.',
        ],
      },
      {
        heading: 'Optimisation R&D',
        points: [
          'Prototyped <strong>linear programming</strong> and <span class="hl">heuristic (LNS) approaches</span> for scheduling problems, benchmarking runtime, solution quality and maintainability with reproducible experiments.',
        ],
      },
      {
        heading: 'Software Engineering',
        points: [
          'Delivered features for a <span class="hl">long-horizon mine-planning optimisation</span> application in <strong>C#/.NET</strong>, including statistical and linear optimisation components and six AMPL integration fixes.',
          'Refactored core modules and expanded <span class="hl">automated unit-test coverage</span> on key production paths.',
        ],
      },
    ],
  },
  {
    title: 'Sessional Tutor / Marker',
    date: '2023 – Present',
    location: 'QUT (Queensland University of Technology), Brisbane, Australia',
    tags: ['Teaching','Machine Learning','Embedded Systems','AI Literacy','Data Science','Mentoring'],
    points: [
      'Tutor and marker across <strong>7 QUT courses</strong>: Tutor + Marker for <strong>CAB202</strong> (Microprocessors and Digital Systems), <strong>QUT001</strong>, <strong>QUT008</strong> and <strong>QUT009</strong>; Marker for <strong>CAB420</strong> (Machine Learning), <strong>QUT005</strong> and <strong>QUT006</strong>.',
      'Guide students through <span class="hl">AI literacy</span>, <span class="hl">computational thinking</span>, <span class="hl">embedded systems</span> and <span class="hl">machine-learning fundamentals</span>, adapting from introductory to advanced levels.',
    ],
  },
  {
    title: 'Research Assistant (Contract)',
    date: 'Apr 2023 – Jul 2023',
    location: 'QUT (Queensland University of Technology), Brisbane, Australia',
    tags: ['Python','Pandas','Data Cleaning','Documentation'],
    points: [
      'Collected and consolidated datasets from <span class="hl">public repositories</span>, cleaned and normalised heterogeneous raw data, and documented <span class="hl">reproducible preprocessing workflows</span> with Python/Pandas.',
    ],
  },
  {
    title: 'She Codes Plus — Professional Development',
    date: 'Sep 2025 – Mar 2026',
    location: 'She Codes Australia, Brisbane, Australia · Part-time',
    tags: ['HTML','CSS','Python','Django','React','Git/GitHub'],
    points: [
      'Completed the six-month part-time programme on a competitive <strong>Rio Tinto</strong>-sponsored <span class="hl">full scholarship</span>, building five full-stack projects with HTML, CSS, Python, Django and React alongside full-time work.',
    ],
  },
];

export const EDUCATION = [
  {
    title: 'Master of Philosophy (MPhil) – Biomedical Engineering & Computer Science',
    date: 'Aug 2023 – Sep 2025',
    location: 'Queensland University of Technology (QUT)',
    tags: ['Deep Learning','3D Point Clouds','Semi-Supervised','Uncertainty','Medical Imaging','Python'],
    researchTopic: {
      text: 'Deep Semi-Supervised Point Cloud-Based Models with Uncertainty Awareness for Efficient Abnormality Detection in 3D Medical Imaging',
      href: 'https://eprints.qut.edu.au/259810/',
    },
    awards: [
      {
        heading: 'Scholarship',
        items: [
          { title: 'Trustworthy Deep Learning for Biomedical Engineering – MPhil Scholarship', meta: 'Queensland University of Technology (QUT) · Aug 2023', desc: 'Competitive full scholarship supporting research into deep semi-supervised, uncertainty-aware 3D medical imaging models (9 semi-supervised configurations; anomaly-class 85% recall / 73% precision / F1 0.79 in research evaluation).' },
        ],
      },
    ],
  },
  {
    title: 'Bachelor of Engineering (Software) – First Class Honours',
    date: 'Feb 2019 – Jul 2023',
    location: 'Queensland University of Technology (QUT)',
    tags: ['Software Engineering','Algorithms','Systems Design','Data Structures','Machine Learning Foundations','Databases','Embedded Systems'],
    honours: 'Awarded First Class Honours for academic excellence and research achievement.',
    awards: [
      {
        heading: 'Awards',
        items: [
          { title: 'Bachelor of Engineering (Software Systems) – First Class Honours', meta: 'Faculty of Engineering, QUT · Jul 2023', desc: 'Conferred for sustained academic distinction and high-impact honours research outcomes.' },
          { title: 'Vacation Research Experience Scheme (2022/2023) – Best Poster Award', meta: 'Faculty of Engineering, QUT · Feb 2023', desc: 'Recognised for excellence in communicating methodology and applied impact in medical imaging AI research.' },
        ],
      },
    ],
  },
];

export const PUBLICATIONS = [
  { title: 'MEFF — A Model Ensemble Feature Fusion Approach for Tackling Adversarial Attacks in Medical Imaging', venue: 'Intelligent Systems with Applications · 2024', href: 'https://www.sciencedirect.com/science/article/pii/S2667305324000310' },
  { title: 'Reliable Deep Learning Framework for Ground Penetrating Radar Data to Locate Horizontal Variation in Levee Soil Compaction', venue: 'Engineering Applications of Artificial Intelligence · 2024', href: 'https://www.sciencedirect.com/science/article/pii/S0952197623018110' },
  { title: 'Learning Through Guidance: Knowledge Distillation for Endoscopic Image Classification', venue: 'arXiv preprint · 2023', href: 'https://arxiv.org/abs/2308.08731' },
];

export const PROJECTS = [
  {
    title: 'Enterprise Bedrock Guardrails Baseline',
    date: '2026',
    location: 'Rio Tinto · Internal platform work',
    tags: ['AWS Bedrock','Guardrails','Python','pytest','Cyber Security Review'],
    intro: 'Organisation-level safety baseline for enterprise GenAI, validated end to end.',
    points: [
      'Designed the baseline and a <span class="hl">Python validation suite</span> through three review rounds including Cyber Security.',
      '<strong>170/173 tests passing</strong> with no false blocks on routine business content.',
      'Ran a separate <strong>3,119-sample benchmark</strong> to locate and exclude a false-blocking filter; controlled-test billed text units fell by ~33% (not a bill saving).',
    ],
  },
  {
    title: 'AI Cost, TCO & FinOps',
    date: '2026',
    location: 'Rio Tinto · Internal platform work',
    tags: ['AWS','Azure SQL','Terraform','Databricks','FinOps'],
    intro: 'Making enterprise AI spend attributable across accounts and cost sources.',
    points: [
      'Mapped <strong>40 AWS accounts</strong> to owners and cost codes.',
      'Unified three AI cost sources into one <strong>Azure SQL</strong> reporting view; configured Databricks read-only access via <strong>Terraform</strong>.',
      'Reported budget-attribution gaps to senior stakeholders.',
    ],
  },
  {
    title: 'Databricks Migration Agents (AgentCore)',
    date: '2025 – 2026',
    location: 'Rio Tinto · Internal platform work',
    tags: ['AWS Bedrock AgentCore','Strands Agents SDK','S3','Azure DevOps','Tracing'],
    intro: 'Agents supporting a seven-stage, human-in-the-loop migration workflow.',
    points: [
      'Owned <strong>two epics</strong>: engagement and target-architecture agents.',
      'Built S3/Azure DevOps integration, architecture-diagram generation and intent routing.',
      'Implemented tracing isolation and production root-cause analysis.',
    ],
  },
  {
    title: 'Enterprise SharePoint Q&A (Azure)',
    date: '2025',
    location: 'Rio Tinto · Internal product',
    tags: ['Azure AI Search','Azure OpenAI','RAG','LLM-as-a-Judge','Arize','GitHub Actions'],
    intro: 'Retrieval-grounded Q&A over enterprise SharePoint content, with citations.',
    points: [
      '<strong>Azure AI Search</strong> hybrid retrieval with <span class="hl">cited generation</span> and pytest retrieval/citation checks.',
      '<strong>6 LLM-as-a-judge evaluators</strong> and 15 curated test prompts running in GitHub Actions.',
      '<strong>Arize</strong> tracing for regression analysis.',
    ],
  },
  {
    title: 'LangGraph Summary Product',
    date: '2025',
    location: 'Rio Tinto · Internal product',
    tags: ['LangGraph','Python','React','Intent Classification'],
    intro: 'Agentic document summarisation with human control at every step.',
    points: [
      'Python state management with <strong>React</strong> controls for undo, restore and regenerate.',
      'Intent classification with <span class="hl">conditional routing</span> for section-level re-summarisation.',
    ],
  },
  {
    title: 'Developer Platform & Package Automation',
    date: '2025 – 2026',
    location: 'Rio Tinto · Internal platform work',
    tags: ['JFrog Artifactory','Azure DevOps','PowerShell','AWS','APIM'],
    intro: 'Reusable delivery pipelines and access automation for engineering teams.',
    points: [
      'Reusable <strong>JFrog Artifactory</strong> Azure DevOps pipelines across four package ecosystems; PowerShell automation recognised with a <strong>Rio Tinto Rock Star Award</strong>.',
      'AWS multi-account access automation and cross-region VPC endpoint configuration with smoke tests.',
      'Enabled <strong>Claude Code</strong> via the enterprise AI Gateway (APIM), unblocking four internal projects.',
    ],
  },
  {
    title: 'AI-driven Endoscopic Abnormality Detection (Student Project)',
    date: 'Sep 2022 – Feb 2023',
    location: 'Student Researcher · QUT · Australia',
    tags: ['Python','PyTorch','Deep Learning','Medical Imaging','Evaluation'],
    intro: 'End-to-end pipeline for endoscopic abnormality classification using public datasets (KVASIR, NERTHUS). Best Poster Award.',
    points: [
      'Curated datasets into a <span class="hl">reproducible pipeline</span> with consistent preprocessing and labels.',
      'Trained <strong>ResNet</strong> baselines, transfer-learning and knowledge-distillation variants in <strong>PyTorch</strong>.',
    ],
  },
  {
    title: 'Autonomous UAV Target Detection & Air Quality Payload (Student Project)',
    date: 'Jul 2022 – Nov 2022',
    location: 'Student Researcher · QUT · Australia',
    tags: ['Python','YOLOv5','Edge Computing','Object Detection'],
    intro: 'UAV payload for onboard target detection and air-quality sensing.',
    points: [
      'Deployed <strong>YOLOv5</strong> on a System-on-Chip device for near real-time edge inference.',
      'Built a data collection and labelling workflow for robustness across lighting and scale.',
    ],
  },
  {
    title: 'Wildlife Species Recognition for Ecological Research (Student Project)',
    date: 'Jan 2022 – Nov 2022',
    location: 'Student Researcher · QUT · Australia',
    tags: ['Python','Representation Learning','K-Means','KNN','Clustering'],
    intro: 'ML methods for wildlife species recognition in ecological datasets.',
    points: [
      'Compared representation learning and clustering baselines, including <strong>K-means</strong> and <strong>KNN</strong>.',
      'Documented human-in-the-loop annotation and retrieval considerations.',
    ],
  },
  {
    title: 'Personal Portfolio — veronica-yubo-chen.github.io',
    date: 'Mar 2026',
    location: 'Personal Project',
    tags: ['React 19','Vite','CSS Custom Properties','GitHub Actions','GitHub Pages'],
    intro: 'This portfolio site: a modern React SPA with a Little Prince–inspired theme.',
    points: [
      'Component-per-section layout with a single <span class="hl">data-driven content layer</span>.',
      'Day/night theme toggle and an <span class="hl">animated starfield</span> respecting <strong>prefers-reduced-motion</strong>.',
      'Deployed via <strong>GitHub Actions</strong> CI/CD to GitHub Pages.',
    ],
    href: 'https://github.com/Veronica-Yubo-Chen/Veronica-Yubo-Chen.github.io',
  },
];

export const AWARDS = [
  { title: 'Rio Tinto Rock Star Award — JFrog Automation', meta: 'Rio Tinto · Internal client recognition' },
  { title: 'MPhil Full Scholarship — Trustworthy Deep Learning for Biomedical Engineering', meta: 'Queensland University of Technology · Aug 2023' },
  { title: 'Best Poster Award — Vacation Research Experience Scheme (2022/2023)', meta: 'Faculty of Engineering, QUT · Feb 2023' },
  { title: 'Rio Tinto-Sponsored She Codes Plus Scholarship', meta: 'She Codes Australia · Brisbane · Sep 2025' },
];
