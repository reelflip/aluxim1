


import type { Product, Service, Industry, Job, Page } from './types';
import { ShieldCheckIcon, CubeTransparentIcon, CogIcon, FireIcon, MapIcon, EyeIcon, UserGroupIcon, CodeBracketIcon, BriefcaseIcon, GlobeAltIcon, ServerStackIcon, WrenchScrewdriverIcon, AcademicCapIcon, BeakerIcon } from './components/Icons';

export const NAV_LINKS: Page[] = ['Home', 'Products', 'Services', 'Industries', 'About', 'Careers', 'Contact'];

export const PRODUCTS: Product[] = [
  {
    id: 'worker-safety',
    title: 'SafetyVision – Worker Safety AI',
    description: 'Ensure PPE compliance, monitor unsafe actions and worker posture, and track restricted area violations to maintain workplace safety.',
    icon: ShieldCheckIcon,
    keyFeatures: ['Real-time PPE Detection (helmets, vests, gloves)', 'Unsafe Posture Tracking (lifting, bending)', 'Fatigue & Drowsiness Alerts', 'Restricted Zone Monitoring'],
    useCases: ['Construction Sites', 'Manufacturing Plants', 'Warehouses', 'Energy Sector'],
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'fire-smoke',
    title: 'HazardAI – Smart Fire & Smoke Detection',
    description: 'Automatically detect fires, smoke, spills, chemical leaks, and other hazardous conditions using AI-powered visual intelligence for rapid response.',
    icon: FireIcon,
    keyFeatures: ['Early-stage Flame & Smoke Pattern Detection', 'Chemical Spill Identification', 'Instant Mobile & Dashboard Notifications', 'Reduced False Alarms'],
    useCases: ['Industrial Plants', 'Warehouses', 'Parking Structures', 'Chemical Storage Facilities'],
    imageUrl: 'https://images.unsplash.com/photo-1561642443-1b9c93d5c534?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'edge-guard',
    title: 'EdgeGuard – AI for Edge Devices',
    description: 'Deploy advanced safety analytics on embedded platforms for low-latency, on-site hazard detection without cloud dependency.',
    icon: ServerStackIcon,
    keyFeatures: ['Low-latency On-device Processing', 'Offline Functionality', 'Secure & Private Data Handling', 'Optimized for Low-power Hardware'],
    useCases: ['Remote Industrial Sites', 'In-Vehicle Monitoring', 'Locations with limited connectivity', 'Real-time critical applications'],
    imageUrl: 'https://images.unsplash.com/photo-1614036322891-739050a7f16d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'equipment-fault',
    title: 'Industrial Equipment Fault Detection',
    description: 'Our AI vision monitors machines for signs of wear, overheating, or malfunctions, enabling predictive maintenance.',
    icon: CogIcon,
    keyFeatures: ['Thermal Anomaly Detection', 'Spark & Smoke Identification', 'Unusual Vibration Analysis', 'Integration with IoT Sensors'],
    useCases: ['Factories', 'Power Plants', 'Heavy Machinery Operations', 'Assembly Lines'],
    imageUrl: 'https://images.unsplash.com/photo-1580982327341-9cd048797f5a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'traffic-hazard',
    title: 'Traffic & Vehicle Hazard Detection',
    description: 'AI-powered monitoring of traffic intersections, highways, and industrial zones for potential collisions or rule violations.',
    icon: MapIcon,
    keyFeatures: ['Collision Prediction', 'Pedestrian Safety Monitoring', 'Traffic Rule Violation Detection', 'Vehicle Speed Tracking'],
    useCases: ['Smart Cities', 'Industrial Transport Zones', 'Logistics Hubs', 'Parking Lots'],
    imageUrl: 'https://images.unsplash.com/photo-1520699912595-65135a165b30?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'intrusion-security',
    title: 'Intrusion & Security AI',
    description: 'Protect sensitive industrial areas from unauthorized access with intelligent, real-time threat detection.',
    icon: EyeIcon,
    keyFeatures: ['Intruder Detection & Tracking', 'Restricted Area Entry Alerts', 'Perimeter Breach Detection', 'Integration with CCTV & Alarms'],
    useCases: ['Warehouses', 'Data Centers', 'Factories', 'Construction Sites after hours'],
    imageUrl: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=2070&auto=format&fit=crop',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'integration',
    title: 'AI Integration & Deployment',
    description: 'Seamlessly integrate our AI solutions with your existing CCTV and IoT infrastructure. Our team handles the full deployment process, ensuring minimal disruption and maximum performance.',
    icon: ServerStackIcon
  },
  {
    id: 'custom-model',
    title: 'VisionIQ – Custom AI Model Development',
    description: 'Have a unique challenge? Our data scientists and ML engineers can develop custom AI vision models tailored to your specific operational needs and environmental conditions.',
    icon: BeakerIcon
  },
  {
    id: 'monitoring-support',
    title: '24/7 Monitoring & Support',
    description: 'Our dedicated support team provides round-the-clock monitoring and technical assistance to ensure your safety systems are always online and operating at peak efficiency.',
    icon: WrenchScrewdriverIcon
  },
  {
    id: 'training',
    title: 'Platform Training & Onboarding',
    description: 'We provide comprehensive training for your team to effectively use our platforms, interpret alerts, and leverage the data-driven insights for continuous safety improvements.',
    icon: AcademicCapIcon
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description: 'Enhance worker safety, prevent equipment failure, and secure your facilities with AI that understands the complexities of a modern factory floor.',
    imageUrl: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=2070&auto=format&fit=crop',
    relatedProducts: ['Worker Safety Monitoring AI', 'Industrial Equipment Fault Detection', 'Intrusion & Security AI']
  },
  {
    id: 'construction',
    name: 'Construction',
    description: 'From PPE compliance to perimeter security and environmental monitoring, our AI solutions provide comprehensive safety oversight for dynamic construction environments.',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop',
    relatedProducts: ['Worker Safety Monitoring AI', 'Intrusion & Security AI']
  },
  {
    id: 'smart-cities',
    name: 'Smart Cities & Transportation',
    description: 'Improve public safety and traffic flow with intelligent monitoring of intersections, public spaces, and transport hubs. Detect hazards in real-time to create safer, more efficient urban environments.',
    imageUrl: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?q=80&w=2070&auto=format&fit=crop',
    relatedProducts: ['Traffic & Vehicle Hazard Detection', 'Smart Fire & Smoke Detection']
  },
  {
    id: 'logistics',
    name: 'Warehousing & Logistics',
    description: 'Optimize safety and security in your warehouses and logistics hubs. Monitor for unsafe actions, prevent vehicle collisions, and detect unauthorized access to keep your operations running smoothly.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-069242114a79?q=80&w=2070&auto=format&fit=crop',
    relatedProducts: ['Worker Safety Monitoring AI', 'Traffic & Vehicle Hazard Detection', 'Intrusion & Security AI']
  }
];

export const JOBS: Job[] = [
  {
    id: 'ml-engineer',
    title: 'Senior AI/ML Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design, develop, and deploy cutting-edge computer vision models for our hazard detection platform.',
    responsibilities: [
      'Architect and implement robust, scalable machine learning models for real-time video analysis.',
      'Collaborate with software engineers to integrate AI models into our production systems.',
      'Optimize models for performance on both cloud and edge devices.',
      'Stay up-to-date with the latest advancements in computer vision and deep learning.',
      'Conduct experiments and analysis to improve model accuracy and efficiency.'
    ],
    qualifications: [
      '5+ years of experience in a similar role.',
      'Master’s or Ph.D. in Computer Science, AI, or a related field.',
      'Expert proficiency in Python and deep learning frameworks (TensorFlow, PyTorch).',
      'Experience with MLOps practices and tools (e.g., Docker, Kubernetes, MLflow).',
      'Proven track record of deploying machine learning models into production environments.'
    ]
  },
  {
    id: 'frontend-dev',
    title: 'React Frontend Developer',
    location: 'Pune, India',
    type: 'Full-time',
    description: 'Build intuitive and responsive user interfaces for our AI monitoring dashboards.',
    responsibilities: [
      'Develop and maintain user-facing features using React.js and TypeScript.',
      'Build reusable components and front-end libraries for future use.',
      'Translate designs and wireframes into high-quality, responsive code.',
      'Optimize components for maximum performance across a vast array of web-capable devices and browsers.',
      'Collaborate with backend developers to integrate APIs and services.'
    ],
    qualifications: [
      '3+ years of professional experience with React and TypeScript.',
      'Strong proficiency in JavaScript, CSS, and HTML.',
      'Experience with modern front-end build pipelines and tools (e.g., Vite, Webpack).',
      'Familiarity with data visualization libraries like D3.js or Chart.js.',
      'A keen eye for design and user experience.'
    ]
  },
  {
    id: 'sales-director',
    title: 'Sales Director, Industrial Sector',
    location: 'Pune, India',
    type: 'Full-time',
    description: 'Lead our sales efforts in the industrial and manufacturing sectors. Proven track record in B2B technology sales and a deep understanding of industrial safety needs.',
    responsibilities: [
      'Develop and execute a strategic sales plan to expand our customer base in the industrial sector.',
      'Build and maintain strong, long-lasting customer relationships.',
      'Lead and mentor a team of sales representatives.',
      'Partner with marketing to identify new opportunities and create effective sales campaigns.',
      'Provide accurate sales forecasts and reports to the executive team.'
    ],
    qualifications: [
      '10+ years of experience in B2B technology sales, with at least 5 years in a leadership role.',
      'Demonstrated ability to meet and exceed sales targets.',
      'Deep understanding of the industrial and manufacturing sectors.',
      'Excellent communication, negotiation, and presentation skills.',
      'Bachelor’s degree in Business, Marketing, or a related field.'
    ]
  }
];