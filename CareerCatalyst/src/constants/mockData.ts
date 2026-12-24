import { Job, ResumeTemplate, CareerRecommendation, CompanyRecommendation } from '../types';

export const MOCK_JOBS: Job[] = [
  {
    id: "j1",
    title: "Intelligence Systems Engineer",
    company: "Aether Dynamics",
    location: "Global Remote",
    type: "Full-time",
    salary: "$140k - $190k",
    description: "Architecting the next generation of autonomous AI mesh networks. Expertise in TypeScript and low-latency stream processing mandatory.",
    skills: ["TypeScript", "React", "Node.js", "AI/ML"],
    logo: "⚡",
    postedAt: "2h ago"
  },
  {
    id: "j2",
    title: "Strategic UI Architect",
    company: "Loom.io",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$160k - $210k",
    description: "Defining the visual language for quantum computing dashboards. Obsession with micro-interactions and atomic design required.",
    skills: ["React", "Framer Motion", "Tailwind CSS", "Design Systems"],
    logo: "🌀",
    postedAt: "5h ago"
  },
  {
    id: "j3",
    title: "Protocol Security Intern",
    company: "Cipher Protocol",
    location: "Remote",
    type: "Internship",
    salary: "$5k - $8k / month",
    description: "Shadowing lead security researchers in identifying edge-case vulnerabilities in smart contract aggregates.",
    skills: ["Solidity", "Security Audits", "TypeScript"],
    logo: "🛡️",
    postedAt: "1d ago"
  },
  {
    id: "j4",
    title: "Backend Core Dev (R&D)",
    company: "Origin Force",
    location: "London, UK",
    type: "Full-time",
    salary: "£90k - £130k",
    description: "Developing hyper-scale distributed databases for decentralized identity verification.",
    skills: ["Go", "Rust", "Distributed Systems", "SQL"],
    logo: "💠",
    postedAt: "3d ago"
  },
  {
    id: "j5",
    title: "Product Growth Specialist",
    company: "Vortex Labs",
    location: "Remote",
    type: "Full-time",
    salary: "$110k - $150k",
    description: "Deploying viral loop mechanics within our enterprise productivity suite using quantitative analytics.",
    skills: ["Data Analysis", "Growth Hacking", "React"],
    logo: "🌪️",
    postedAt: "4d ago"
  },
  {
    id: "j6",
    title: "Frontend Development Intern",
    company: "Spark Digital",
    location: "New York, NY",
    type: "Internship",
    salary: "$4k - $6k / month",
    description: "Building responsive internal tooling for data visualization clusters. Mentorship provided by senior staff.",
    skills: ["React", "CSS", "HTML", "JavaScript"],
    logo: "✨",
    postedAt: "6d ago"
  }
];

export const COMPANY_DATA = [
  {
    id: 'c1',
    name: 'TCS',
    label: 'Hiring Now',
    link: 'https://careers.tcs.com',
    badge: 'Top Hiring',
    logo: '🏢',
    color: 'bg-blue-600',
    industry: 'IT Services',
    hiringStatus: 'Hiring' as const,
    matchPercentage: 94,
    whyRecommended: 'High demand for your technical foundation and scale-ready skills.'
  },
  {
    id: 'c2',
    name: 'Infosys',
    label: 'Open Roles',
    link: 'https://www.infosys.com/careers',
    badge: 'Strategic Partner',
    logo: '🌏',
    color: 'bg-indigo-600',
    industry: 'Consulting',
    hiringStatus: 'Hiring' as const,
    matchPercentage: 88,
    whyRecommended: 'Perfect alignment with global consulting and engineering benchmarks.'
  },
  {
    id: 'c3',
    name: 'Wipro',
    label: 'Hiring Now',
    link: 'https://careers.wipro.com',
    badge: 'Leading Giant',
    logo: '💠',
    color: 'bg-purple-600',
    industry: 'Digital Strategy',
    hiringStatus: 'Hiring' as const,
    matchPercentage: 82,
    whyRecommended: 'Strong match for your versatile developer profile and toolset.'
  },
  {
    id: 'c4',
    name: 'Google',
    label: 'Now Recruiting',
    link: 'https://careers.google.com',
    badge: 'Innovation Hub',
    logo: '🔍',
    color: 'bg-rose-500',
    industry: 'Product Tech',
    hiringStatus: 'Hiring' as const,
    matchPercentage: 91,
    whyRecommended: 'Exceptional match for your high-impact project logic and innovation.'
  }
];

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  { id: 'professional', name: 'Executive ATS', category: 'ATS-friendly', preview: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=400' },
  { id: 'modern', name: 'Silicon Valley', category: 'Professional', preview: 'https://images.unsplash.com/photo-1626197031507-c17099753214?auto=format&fit=crop&q=80&w=400' },
  { id: 'minimal', name: 'Zenith White', category: 'Minimal', preview: 'https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?auto=format&fit=crop&q=80&w=400' },
  { id: 'creative', name: 'Neo-Tokyo', category: 'Creative', preview: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400' }
];

export const CAREER_DATA: CareerRecommendation[] = [
  {
    id: '1',
    title: 'Senior Frontend Architect',
    company: 'Quantum Logic Systems',
    location: 'Remote / SF',
    description: 'Leading the development of next-gen tactical interfaces using React, TypeScript, and WebGL for high-performance dashboards.',
    type: 'Full-time',
    link: '#',
    matchScore: 94,
    tags: ['React', 'TypeScript', 'System Design']
  },
  {
    id: '2',
    title: 'AI Strategy Intern',
    company: 'Neural Nexus',
    location: 'Austin, TX',
    description: 'Assisting in the deployment of LLM-based predictive analysis for market trends and behavioral synthesis.',
    type: 'Internship',
    link: '#',
    matchScore: 82,
    tags: ['Python', 'LLM', 'Product']
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: 'Cipher Cloud',
    location: 'London, UK',
    description: 'Building secure, distributed cloud architectures for enterprise intelligence nodes mapping global data flows.',
    type: 'Full-time',
    link: '#',
    matchScore: 78,
    tags: ['Node.js', 'PostgreSQL', 'Cloud']
  },
  {
    id: '4',
    title: 'Data Science Intern',
    company: 'Vector Dynamics',
    location: 'Remote',
    description: 'Exploring semantic mapping and vector embeddings for large-scale data extraction processes across the edge.',
    type: 'Internship',
    link: '#',
    matchScore: 65,
    tags: ['PyTorch', 'Data Mapping', 'SQL']
  },
  {
    id: '5',
    title: 'Interaction Designer',
    company: 'Catalyst UX',
    location: 'New York, NY',
    description: 'Crafting high-fidelity components for mission-critical professional tools that define the future of workforce telemetry.',
    type: 'Full-time',
    link: '#',
    matchScore: 89,
    tags: ['Figma', 'UX Research', 'Design Systems']
  },
  {
    id: '6',
    title: 'DevOps Security Intern',
    company: 'Shield Protocol',
    location: 'Berlin, GR',
    description: 'Optimizing CI/CD pipelines with integrated security audit telemetry and automated vulnerability mapping.',
    type: 'Internship',
    link: '#',
    matchScore: 72,
    tags: ['Docker', 'Kubernetes', 'Security']
  },
  {
    id: '7',
    title: 'Product Growth Manager',
    company: 'Scale Ops',
    location: 'Remote',
    description: 'Driving market alignment strategies for emerging SaaS platforms using data-driven growth hacking methodologies.',
    type: 'Full-time',
    link: '#',
    matchScore: 61,
    tags: ['Marketing', 'Analytics', 'Growth']
  },
  {
    id: '8',
    title: 'Backend Systems Engineer',
    company: 'Iron Core',
    location: 'Singapore',
    description: 'Developing high-performance Rust-based engines for data processing and distributed ledger verification.',
    type: 'Full-time',
    link: '#',
    matchScore: 85,
    tags: ['Rust', 'Distributed Systems', 'Go']
  },
  {
    id: '9',
    title: 'Machine Learning Engineer',
    company: 'Alpha Mind',
    location: 'Palo Alto, CA',
    description: 'Designing neural networks for real-time anomaly detection in high-frequency financial intelligence streams.',
    type: 'Full-time',
    link: '#',
    matchScore: 91,
    tags: ['TensorFlow', 'Python', 'Mathematics']
  },
  {
    id: '10',
    title: 'UX/UI Engineering Intern',
    company: 'Pixel Perfect',
    location: 'Tokyo, JP',
    description: 'Blending core design principles with rapid React prototyping for international e-commerce evolution.',
    type: 'Internship',
    link: '#',
    matchScore: 75,
    tags: ['React', 'CSS', 'Storybook']
  }
];
