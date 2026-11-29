export interface Profile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  summary: string;
}

export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: string[];
  category: 'AI & Security' | 'CLI & Automation' | 'Networking';
  status: 'completed' | 'in-progress';
  featured: boolean;
  githubUrl: string;
  year: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  score: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  location: string;
  type: 'Full-Time' | 'Internship' | 'Virtual Internship';
  current?: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  detail: string;
  period: string;
}

export const profile: Profile = {
  name: 'Jay Trivedi',
  role: 'Solution Consultant — Workforce Management (SaaS)',
  tagline: 'Aligning Enterprise Workforce Management & SaaS Capabilities with Business Outcomes',
  location: 'Pune, Maharashtra, India',
  email: 'jayustrivedi1214@gmail.com',
  phone: '+91-9427680299',
  linkedin: 'https://www.linkedin.com/in/jay-trivedi-work/',
  github: 'https://github.com/Jayu1214',
  resumeUrl: '/portfolio/Jay_Trivedi_Resume.pdf',
  summary:
    'Solution Consultant specializing in Workforce Management (WFM) at UKG, with experience progressing from internship to full-time role. Computer Science background with hands-on exposure to technology solutions, data analytics, software development, machine learning, and cybersecurity. Focused on aligning technology capabilities with business needs.',
};

export const experiences: Experience[] = [
  {
    id: 'ukg-fulltime',
    company: 'UKG',
    position: 'Solution Consultant — Workforce Management',
    period: 'July 2026 – Present',
    location: 'Pune, India',
    type: 'Full-Time',
    current: true,
    description:
      'Aligning enterprise workforce management business requirements with scalable SaaS technology capabilities and driving customer-focused solution outcomes.',
    responsibilities: [
      'Support workforce management solution consulting by aligning business requirements with relevant technology capabilities.',
      'Participate in discovery discussions and stakeholder interactions to understand business challenges and solution needs.',
      'Communicate solution approaches and workforce management capabilities to relevant stakeholders.',
      'Collaborate with cross-functional teams to support solution consulting activities and customer outcomes.',
    ],
    technologies: ['Workforce Management (WFM)', 'Enterprise SaaS', 'Requirements Discovery', 'Stakeholder Communication', 'Solution Alignment'],
  },
  {
    id: 'ukg-intern',
    company: 'UKG',
    position: 'Solution Consultant Intern — Workforce Management',
    period: 'January 2026 – July 2026',
    location: 'Pune, India',
    type: 'Internship',
    description:
      'Gained hands-on exposure to enterprise Workforce Management solution consulting, customer use cases, and product capabilities.',
    responsibilities: [
      'Gained hands-on exposure to Workforce Management solution consulting and related business use cases.',
      'Supported solution consulting activities and developed understanding of workforce requirements and product capabilities.',
      'Strengthened technical communication and understanding of customer-focused solution approaches.',
    ],
    technologies: ['Workforce Management (WFM)', 'Solution Consulting', 'SaaS', 'Business Needs Analysis'],
  },
  {
    id: 'ongc-intern',
    company: 'Oil and Natural Gas Corporation (ONGC)',
    position: 'Data Science Intern',
    period: 'December 2024 – January 2025',
    location: 'India',
    type: 'Internship',
    description:
      'Built predictive machine-learning models to forecast crude oil production across operational units and delivered executive analytics.',
    responsibilities: [
      'Developed machine-learning models to forecast crude oil production across operational units.',
      'Analyzed historical operational data and prepared visualizations to communicate actionable insights to management.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Forecasting', 'Data Visualization'],
  },
  {
    id: 'infosys-intern',
    company: 'Infosys Springboard',
    position: 'Machine Learning Intern',
    period: 'June 2024 – August 2024',
    location: 'Virtual',
    type: 'Virtual Internship',
    description:
      'Engineered an interactive AI storyteller application integrating image-generation APIs across frontend and backend components.',
    responsibilities: [
      'Developed an AI storyteller application integrating image-generation APIs.',
      'Collaborated on frontend and backend components to support end-to-end application functionality.',
    ],
    technologies: ['Python', 'Generative AI', 'Image APIs', 'Frontend & Backend Integration'],
  },
  {
    id: 'cisco-intern',
    company: 'Cisco Networking Academy',
    position: 'Network Systems Analyst Intern',
    period: 'April 2024 – July 2024',
    location: 'Virtual',
    type: 'Virtual Internship',
    description:
      'Simulated campus-scale network infrastructure in Cisco Packet Tracer with full routing, switching, VLAN, and security configurations.',
    responsibilities: [
      'Simulated college network infrastructure using Cisco Packet Tracer.',
      'Configured routers, switches, VLANs, and enterprise security protocols.',
    ],
    technologies: ['Cisco Packet Tracer', 'VLANs', 'Routing & Switching', 'Network Security'],
  },
];

export const projects: Project[] = [
  {
    id: 'the-shield-llm',
    title: 'The Shield — LLM AI Safety Application',
    period: 'Sep 2024 – Present',
    description:
      'An LLM safety layer incorporating content filtering, prompt engineering, and threat detection classifiers to identify potentially harmful AI outputs.',
    longDescription:
      'Engineered a dedicated AI safety middleware layer designed to evaluate prompts and large language model responses in real time. Combines structured content filtering, prompt engineering guardrails, and safety classifiers to detect and mitigate harmful or policy-violating outputs.',
    highlights: [
      'Developed an LLM safety layer incorporating content filtering and threat detection mechanisms.',
      'Implemented prompt engineering guardrails and safety classifiers to identify potentially harmful AI outputs.',
      'Designed modular policy checks suitable for enterprise AI governance workflows.',
    ],
    technologies: ['Python', 'LLMs', 'AI Security', 'Prompt Engineering', 'Safety Classifiers'],
    category: 'AI & Security',
    status: 'in-progress',
    featured: true,
    githubUrl: 'https://github.com/Jayu1214',
    year: 2024,
  },
  {
    id: 'easy-installer',
    title: 'Easy-Installer — Software Installation Tool',
    period: 'Jan 2024 – Apr 2024',
    description:
      'Cross-platform software installation CLI achieving a 95% installation success rate with structured logging and error handling across Windows, macOS, and Linux.',
    longDescription:
      'A developer-friendly command-line automation tool built in Python to streamline multi-OS software provisioning. Incorporates OS detection, structured logging, and resilient error recovery to maintain a 95% installation success rate across Windows, macOS, and Linux environments.',
    highlights: [
      'Built a cross-platform software installation CLI with a 95% installation success rate.',
      'Implemented comprehensive logging and error handling for Windows, macOS, and Linux.',
      'Simplified environment bootstrapping through clean CLI ergonomics.',
    ],
    technologies: ['Python', 'CLI', 'Cross-Platform', 'Logging', 'Error Handling'],
    category: 'CLI & Automation',
    status: 'completed',
    featured: true,
    githubUrl: 'https://github.com/Jayu1214',
    year: 2024,
  },
  {
    id: 'network-traffic-analyzer',
    title: 'Network Traffic Analyzer',
    period: 'Nov 2023 – Feb 2024',
    description:
      'Python automation suite analyzing Wireshark packet-capture data to identify unusual network connections and document potential security threats.',
    longDescription:
      'A lightweight network forensics toolkit combining Python parsing scripts with Wireshark packet-capture (PCAP) datasets to flag anomalous connections, unusual traffic spikes, and potential security threats for structured investigation.',
    highlights: [
      'Developed Python scripts to analyze network traffic and identify unusual connections.',
      'Leveraged Wireshark packet-capture data to investigate and document potential security threats.',
      'Produced clear anomaly summaries to support incident triage.',
    ],
    technologies: ['Python', 'Wireshark', 'Packet Analysis', 'Network Security'],
    category: 'Networking',
    status: 'completed',
    featured: true,
    githubUrl: 'https://github.com/Jayu1214',
    year: 2024,
  },
];

export const education: Education[] = [
  {
    id: 'sit-pune',
    institution: 'Symbiosis Institute of Technology, Pune',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science',
    period: 'Aug 2022 – May 2026',
    score: 'CGPA: 7.2 / 10',
    location: 'Pune, Maharashtra, India',
    description:
      'Comprehensive Computer Science engineering program spanning software development, machine learning, data analytics, networking, and cybersecurity.',
    highlights: [
      'Progressed from Solution Consultant Intern to Full-Time Solution Consultant at UKG.',
      'Completed industry internships at UKG, ONGC, Infosys Springboard, and Cisco Networking Academy.',
      'Built production-focused projects across LLM AI Safety, Cross-Platform CLI tooling, and Network Analysis.',
    ],
  },
  {
    id: 'kv-mehsana',
    institution: 'Kendriya Vidyalaya ONGC, Mehsana',
    degree: 'Higher Secondary Certificate (CBSE)',
    field: 'Mathematics & Science',
    period: 'June 2022',
    score: '74% (Mathematics & Science)',
    location: 'Mehsana, Gujarat, India',
    description:
      'Strong academic foundation in Physics, Chemistry, Mathematics, and analytical problem-solving under the CBSE curriculum.',
    highlights: [
      'Completed CBSE Higher Secondary education with focus on Mathematics & Science.',
      'Built analytical and quantitative foundations for Computer Science engineering.',
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'consulting',
    title: 'Solution Consulting & Domain',
    items: [
      'Workforce Management (WFM)',
      'Solution Consulting',
      'SaaS',
      'Requirements Discovery',
      'Stakeholder Communication',
      'Business Needs Analysis',
      'Solution Communication',
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Data',
    items: ['Python', 'Java', 'SQL', 'HTML/CSS', 'Bash', 'Machine Learning', 'Data Analysis'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    items: [
      'Git',
      'VS Code',
      'Flask',
      'Streamlit',
      'Power BI',
      'MongoDB',
      'MySQL',
      'Wireshark',
      'Cisco Packet Tracer',
      'Burp Suite',
      'Kali Linux',
    ],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    items: [
      'Analytical Thinking',
      'Problem-Solving',
      'Collaboration',
      'Communication',
      'Adaptability',
      'Learning Agility',
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: 'google-cybersec',
    name: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    detail: 'Security frameworks and risk management',
    period: 'Certified',
  },
  {
    id: 'cisco-net',
    name: 'Cisco Networking Essentials',
    issuer: 'Cisco Networking Academy',
    detail: 'Network tracing and network security',
    period: 'Certified',
  },
  {
    id: 'akshar-paaul',
    name: 'Akshar Paaul NGO',
    issuer: 'Community Service Learning',
    detail: '6 months of community service learning',
    period: '6 Months',
  },
];
