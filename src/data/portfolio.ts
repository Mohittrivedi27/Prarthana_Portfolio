export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  icon: 'users' | 'megaphone' | 'trending' | 'message';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  responsibilities: string[];
  tags: string[];
}

export interface InternshipItem {
  id: string;
  company: string;
  industry: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  fullOverview: string;
  contributions: string[];
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'briefcase' | 'handshake' | 'users' | 'laptop';
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  meta: string[];
  badge: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  icon: 'spreadsheet' | 'document' | 'megaphone';
}

export const PORTFOLIO_PROFILE = {
  name: 'Prarthana Singh',
  brandMark: 'PRARTHANA SINGH',
  greeting: "HELLO, I'M",
  headlineTitle: 'MBA Student | Marketing | Sales | Human Resources | Business Development',
  introStatement:
    'Transforming ideas into meaningful business experiences through strategic thinking, customer engagement, and creative problem-solving.',
  supportingDescription:
    'An agriculture graduate pursuing an MBA, with professional experience in patient care, customer relationship management, sales, and agribusiness.',
  location: 'Varanasi, Uttar Pradesh, India',
  phone: '9695628339',
  phoneHref: 'tel:+919695628339',
  email: 'prarthana1109@gmail.com',
  emailHref: 'mailto:prarthana1109@gmail.com',
  // Only rendered when a real LinkedIn profile URL is provided
  linkedinUrl: '',
  // Place a real photograph at public/images/portrait.jpg to replace the editorial placeholder
  portraitImage: '/images/portrait.jpg',
  resumePdfPath: '/Prarthana_Singh_Resume.pdf',
  footerTagline: 'MBA Student | Marketing & Business Development',
  footerNote: 'Designed with purpose. Built with passion.',
};

export const HERO_BADGES = [
  'MBA Candidate',
  'Sales & Customer Relations',
  'Marketing Enthusiast',
];

export const ABOUT_CONTENT = {
  heading: 'About Me',
  subtitle: 'A little about my journey and aspirations.',
  paragraphs: [
    "I am Prarthana Singh, an MBA student at Lovely Professional University with a Bachelor's degree in Agriculture. My academic background, combined with professional experience at HexaHealth, has helped me develop a strong understanding of customer relationships, sales, communication, and business operations.",
    'I have gained practical exposure to agribusiness through internships at Bighaat and Corteva Agriscience. Alongside my academic journey, I have worked on marketing and entrepreneurship projects that strengthened my understanding of branding, product positioning, consumer behaviour, and business development.',
    'I am passionate about exploring opportunities in Marketing, Human Resources, Sales, and Business Development.',
  ],
};

export const ABOUT_HIGHLIGHTS: HighlightCard[] = [
  {
    id: 'crm',
    title: 'Customer Relationship Management',
    description:
      'Building lasting rapport through empathetic listening, structured lead follow-ups, and attentive client care.',
    icon: 'users',
  },
  {
    id: 'marketing',
    title: 'Marketing & Branding',
    description:
      'Crafting clear product positioning, brand storytelling, and consumer-centred promotional strategies.',
    icon: 'megaphone',
  },
  {
    id: 'sales',
    title: 'Sales & Business Development',
    description:
      'Applying consultative selling, objection handling, and pipeline discipline to guide meaningful conversions.',
    icon: 'trending',
  },
  {
    id: 'communication',
    title: 'Communication & Leadership',
    description:
      'Coordinating across teams with clarity, adaptability, and a collaborative mindset focused on outcomes.',
    icon: 'message',
  },
];

export const PROFESSIONAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'hexahealth',
    role: 'Executive Patient Care Specialist',
    company: 'Vianam Health Tech Pvt. Ltd. – HexaHealth',
    location: 'Delhi NCR',
    responsibilities: [
      'Managed patient enquiries and provided counselling regarding healthcare services and treatment options.',
      'Handled prospective customer leads and maintained consistent follow-ups.',
      'Explained treatment procedures, healthcare packages, and payment options.',
      'Applied consultative selling and objection-handling techniques.',
      'Coordinated with internal teams to facilitate smooth patient experiences.',
      'Worked towards sales targets, lead conversions, and customer satisfaction.',
    ],
    tags: ['Sales', 'Customer Engagement', 'Lead Management', 'CRM', 'Communication'],
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'bighaat',
    company: 'Bighaat',
    industry: 'Agricultural E-commerce & Agribusiness',
    image: '/images/internship-bighaat.jpg',
    imageAlt: 'Agricultural e-commerce and agribusiness operations visual representation',
    highlights: [
      'Gained exposure to the agricultural e-commerce sector.',
      'Developed an understanding of agricultural marketing.',
      'Learned about farmer engagement and agribusiness operations.',
    ],
  },
  {
    id: 'corteva',
    company: 'Corteva Agriscience',
    industry: 'Agricultural Inputs',
    image: '/images/internship-corteva.jpg',
    imageAlt: 'Agricultural inputs and crop science industry visual representation',
    highlights: [
      'Gained exposure to the agricultural inputs industry.',
      'Developed an understanding of agricultural products.',
      'Explored the agribusiness industry.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'daily-pouch',
    slug: 'daily-pouch',
    category: 'Marketing & Branding',
    title: 'Daily Pouch – Tote Bag Marketing Project',
    shortDescription:
      'Developed a tote bag brand as part of an academic marketing project, focusing on branding, pricing, product positioning, and promotional strategies.',
    fullOverview:
      'Daily Pouch was conceptualised and developed as an academic marketing initiative aimed at building a consumer-ready lifestyle tote bag brand from the ground up. The project examined how everyday utility products can stand out through thoughtful brand identity, accessible pricing architecture, and targeted promotional messaging informed by buyer behaviour.',
    contributions: [
      'Product positioning.',
      'Pricing strategy.',
      'Branding and promotion.',
      'Consumer preference research.',
      'Customer buying behaviour analysis.',
    ],
    focusAreas: ['Brand Identity', 'Pricing Strategy', 'Product Positioning', 'Consumer Behaviour'],
    image: '/images/project-daily-pouch.jpg',
    imageAlt: 'Minimalist structured canvas tote bag styled for the Daily Pouch marketing project',
  },
  {
    id: 'farmer-survey',
    slug: 'farmer-survey',
    category: 'Market Research',
    title: 'Farmer Survey Project',
    shortDescription:
      "Conducted surveys to understand farmers' requirements, agricultural practices, and rural market behaviour.",
    fullOverview:
      'Drawing on an agricultural academic foundation, the Farmer Survey Project focused on direct field interaction and structured primary research within rural markets. The objective was to gather grounded insights into cultivation practices, input needs, and decision-making patterns among farmers.',
    contributions: [
      'Primary data collection.',
      'Farmer interaction.',
      'Market research.',
      'Data analysis.',
      'Understanding rural consumer behaviour.',
    ],
    focusAreas: ['Primary Research', 'Field Surveys', 'Rural Market Analysis', 'Data Interpretation'],
    image: '/images/project-farmer-survey.jpg',
    imageAlt: 'Agricultural field research amidst green crops for the Farmer Survey Project',
  },
  {
    id: 'preserva',
    slug: 'preserva',
    category: 'Entrepreneurship & Business Development',
    title: 'PRESERVA – Resin Art Business Project',
    shortDescription:
      'Developed a student-focused resin art business concept with a focus on creative product development, branding, pricing, and customer engagement.',
    fullOverview:
      'PRESERVA explored the end-to-end journey of launching a creative, student-focused handcrafted resin art venture. Beyond crafting aesthetic keepsake pieces, the initiative emphasised commercial viability—balancing product design with structured pricing, social media storytelling, direct customer engagement, and early-stage sales planning.',
    contributions: [
      'Business concept development.',
      'Product development.',
      'Pricing strategy.',
      'Social media marketing.',
      'Customer engagement.',
      'Sales and business planning.',
    ],
    focusAreas: ['Entrepreneurship', 'Social Media Marketing', 'Product Design', 'Sales Planning'],
    image: '/images/project-preserva.jpg',
    imageAlt: 'Handcrafted botanical resin art pieces styled for the PRESERVA business project',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'marketing-business',
    title: 'Marketing & Business',
    icon: 'briefcase',
    skills: [
      'Digital Marketing',
      'Market Research',
      'Consumer Behaviour',
      'Branding',
      'Business Development',
    ],
  },
  {
    id: 'sales-crm',
    title: 'Sales & Customer Relations',
    icon: 'handshake',
    skills: [
      'Sales',
      'Lead Generation',
      'Lead Management',
      'Customer Relationship Management',
      'Customer Counselling',
      'Negotiation',
    ],
  },
  {
    id: 'hr-professional',
    title: 'Human Resources & Professional',
    icon: 'users',
    skills: [
      'Human Resource Management',
      'Communication',
      'Teamwork',
      'Problem-Solving',
      'Adaptability',
    ],
  },
  {
    id: 'technical-digital',
    title: 'Technical & Digital',
    icon: 'laptop',
    skills: [
      'Microsoft Excel',
      'Microsoft Word',
      'Microsoft PowerPoint',
      'Presentation Skills',
      'Report Writing',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'mba',
    degree: 'MBA – Master of Business Administration',
    institution: 'Lovely Professional University, Punjab',
    meta: ['Specializations: Marketing, Sales, Human Resources & Business Development'],
    badge: 'Currently Pursuing',
  },
  {
    id: 'bsc-agri',
    degree: "Bachelor's Degree in Agriculture",
    institution: 'Lovely Professional University, Punjab',
    meta: ['Duration: 4-Year Programme', 'Graduation Year: 2026'],
    badge: 'Graduated 2026',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'excel',
    title: 'Microsoft Excel',
    icon: 'spreadsheet',
  },
  {
    id: 'word',
    title: 'Microsoft Word',
    icon: 'document',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: 'megaphone',
  },
];

export const CORE_COMPETENCIES: string[] = [
  'Verbal & Written Communication',
  'Teamwork & Collaboration',
  'Problem-Solving',
  'Analytical Thinking',
  'Adaptability',
  'Quick Learning',
  'Customer-Focused Approach',
  'Presentation Skills',
  'Interpersonal Skills',
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
