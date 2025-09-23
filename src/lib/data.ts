import { Bot, Code, Zap, Workflow, BrainCircuit, SearchCheck } from 'lucide-react';
import { N8nIcon } from '@/components/ui/n8n-icon';
import { LinkedinIcon } from '@/components/ui/linkedin-icon';

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    icon: Bot,
    title: 'AI Chatbot Development',
    description: 'Building intelligent, conversational chatbots to automate customer support and engagement.',
  },
  {
    icon: N8nIcon,
    title: 'n8n Workflow Automation',
    description: 'Expertise in creating complex, multi-step automations using n8n to connect apps and services.',
  },
  {
    icon: Zap,
    title: 'Custom API Integrations',
    description: 'Seamlessly connecting your business systems and third-party APIs for unified data flow.',
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI Solutions',
    description: 'Leveraging models like GPT to automate content creation, data analysis, and decision-making.',
  },
  {
    icon: Workflow,
    title: 'Process Optimization',
    description: 'Analyzing existing workflows to identify and implement automation opportunities for peak efficiency.',
  },
  {
    icon: Code,
    title: 'Custom Scripting & Tools',
    description: 'Developing bespoke scripts and internal tools to solve unique business challenges.',
  },
];

export const portfolioItems = [
  {
    id: '1',
    title: 'AI-Powered Customer Support',
    description: 'Developed a multi-channel AI chatbot that reduced customer wait times by 80% and handled 65% of all incoming inquiries without human intervention. The system was integrated with existing CRM and knowledge base platforms.',
    imageUrl: 'https://img.freepik.com/free-photo/3d-rendering-biorobots-concept_23-2149524383.jpg',
    dataAiHint: 'robot headset',
    technologies: ['Dialogflow', 'n8n', 'Node.js', 'PostgreSQL', 'Stripe API'],
    liveUrl: '#',
  },
  {
    id: '2',
    title: 'Automated Data Processing Pipeline',
    description: 'Built a robust data processing pipeline using n8n that automates the collection, cleaning, and loading of data from various sources into a centralized data warehouse. This saved the analytics team over 20 hours per week.',
    imageUrl: 'https://img.freepik.com/free-photo/notebook-used-by-ai-it-experts-close-up_482257-120182.jpg',
    dataAiHint: 'AI notebook',
    technologies: ['n8n', 'Python', 'Google BigQuery', 'REST APIs'],
    liveUrl: '#',
  },
  {
    id: '3',
    title: 'Intelligent Lead Generation Bot',
    description: 'Created an AI-powered lead generation and qualification bot for a B2B SaaS company. The bot engages website visitors, qualifies leads based on predefined criteria, and schedules demos directly on sales reps\' calendars, increasing qualified leads by 40%.',
    imageUrl: 'https://img.freepik.com/free-photo/robot-handshake-human-background-futuristic-digital-age_53876-129770.jpg',
    dataAiHint: 'robot handshake',
    technologies: ['GPT-4', 'Typebot', 'n8n', 'HubSpot API', 'Calendly API'],
    liveUrl: '#',
  },
  {
    id: '4',
    title: 'E-commerce Order Automation',
    description: 'Designed and implemented an end-to-end order processing automation for an e-commerce store. The workflow handles order confirmation, inventory updates, shipping label generation, and customer notifications across multiple platforms.',
    imageUrl: 'https://img.freepik.com/premium-photo/cyber-monday-laptop-screen-closeup-laptop-screen-displaying-cyber-monday-landing-page_339701-21959.jpg',
    dataAiHint: 'cyber monday',
    technologies: ['n8n', 'Shopify', 'ShipStation API', 'SendGrid'],
    liveUrl: '#',
  },
];

export const experienceItems = [
  {
    date: '2021 - Present',
    title: 'Freelance AI & Automation Consultant',
    company: 'Self-Employed',
    description: 'Partnering with businesses to design and implement custom AI and automation solutions. Specializing in n8n, generative AI, and API integrations to streamline operations and drive growth.',
  },
  {
    date: '2019 - 2021',
    title: 'Automation Specialist',
    company: 'Tech Solutions Inc.',
    description: 'Led the internal automation team, focusing on optimizing business processes. Developed and maintained over 50 automated workflows, saving thousands of man-hours annually.',
  },
  {
    date: '2017 - 2019',
    title: 'Full Stack Developer',
    company: 'Innovate Co.',
    description: 'Developed and maintained web applications for various clients. Gained extensive experience with front-end frameworks, back-end services, and database management.',
  },
];

export const testimonialsData = [
    {
      quote:
        "Arslan transformed our operations. His automation expertise on n8n is unparalleled, saving us over 20 hours of manual work weekly. A true professional and a pleasure to work with.",
      name: "Jane Doe",
      title: "CEO, InnovateNow",
      image: "https://picsum.photos/seed/201/100/100",
      dataAiHint: "professional woman"
    },
    {
      quote:
        "The AI chatbot Arslan developed for us has been a game-changer. It's like having a 24/7 support agent that's always learning. Our customer satisfaction has skyrocketed.",
      name: "John Smith",
      title: "Marketing Director, ScaleUp",
      image: "https://picsum.photos/seed/202/100/100",
      dataAiHint: "professional man"
    },
    {
      quote:
        "Working with Arslan was the best decision we made for our startup. He quickly understood our complex needs and built a custom solution that integrated all our disparate systems flawlessly.",
      name: "Alex Ray",
      title: "Founder, ConnectAll",
      image: "https://picsum.photos/seed/203/100/100",
      dataAiHint: "professional person"
    },
  ];

export const socialLinks = [
    { name: 'GitHub', url: '#', icon: Code },
    { name: 'LinkedIn', url: '#', icon: LinkedinIcon },
];
