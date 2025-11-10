

import type { Product, Service, Industry, Job, Page } from './types';
import { ShieldCheckIcon, CubeTransparentIcon, CogIcon, FireIcon, MapIcon, EyeIcon, UserGroupIcon, CodeBracketIcon, BriefcaseIcon, GlobeAltIcon, ServerStackIcon, WrenchScrewdriverIcon, AcademicCapIcon, BeakerIcon } from './components/Icons';

export const NAV_LINKS: Page[] = ['Home', 'Products', 'Services', 'Industries', 'About', 'Careers', 'Contact'];

export const PRODUCTS: Product[] = [
  {
    id: 'worker-safety',
    title: 'Worker Safety Monitoring AI',
    description: 'Monitor worker posture, PPE compliance, and fatigue levels in real-time to prevent accidents before they happen.',
    icon: ShieldCheckIcon,
    keyFeatures: ['Real-time PPE Detection (helmets, vests, gloves)', 'Unsafe Posture Tracking (lifting, bending)', 'Fatigue & Drowsiness Alerts', 'Restricted Zone Monitoring'],
    useCases: ['Construction Sites', 'Manufacturing Plants', 'Warehouses', 'Energy Sector'],
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: 'equipment-fault',
    title: 'Industrial Equipment Fault Detection',
    description: 'Our AI vision monitors machines for signs of wear, overheating, or malfunctions, enabling predictive maintenance.',
    icon: CogIcon,
    keyFeatures: ['Thermal Anomaly Detection', 'Spark & Smoke Identification', 'Unusual Vibration Analysis', 'Integration with IoT Sensors'],
    useCases: ['Factories', 'Power Plants', 'Heavy Machinery Operations', 'Assembly Lines'],
    imageUrl: 'https://images.unsplash.com/photo-1678846395128-1b3a3d5e975a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'fire-smoke',
    title: 'Smart Fire & Smoke Detection',
    description: 'Advanced, real-time detection of fire, smoke, and chemical hazards for rapid response and mitigation.',
    icon: FireIcon,
    keyFeatures: ['Early-stage Flame & Smoke Pattern Detection', 'Chemical Spill Identification', 'Instant Mobile & Dashboard Notifications', 'Reduced False Alarms'],
    useCases: ['Industrial Plants', 'Warehouses', 'Parking Structures', 'Chemical Storage Facilities'],
    imageUrl: 'https://images.unsplash.com/photo-1604021204689-53e090a93463?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 'traffic-hazard',
    title: 'Traffic & Vehicle Hazard Detection',
    description: 'AI-powered monitoring of traffic intersections, highways, and industrial zones for potential collisions or rule violations.',
    icon: MapIcon,
    keyFeatures: ['Collision Prediction', 'Pedestrian Safety Monitoring', 'Traffic Rule Violation Detection', 'Vehicle Speed Tracking'],
    useCases: ['Smart Cities', 'Industrial Transport Zones', 'Logistics Hubs', 'Parking Lots'],
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1964&auto=format&fit=crop',
  },
  {
    id: 'environmental-hazard',
    title: 'Environmental Hazard Monitoring',
    description: 'Automatically detect unsafe environmental conditions such as poor air quality or flooding in critical areas.',
    icon: GlobeAltIcon,
    keyFeatures: ['Air Quality Analysis (dust, smoke, gases)', 'Flood & Water Leakage Detection', 'Noise Level Monitoring', 'Temperature Anomaly Alerts'],
    useCases: ['Urban Monitoring', 'Construction Sites', 'Factories', 'Mining Operations'],
    imageUrl: 'https://images.unsplash.com/photo-1580823675433-3507d9a111a3?q=80&w=1932&auto=format&fit=crop',
  },
  {
    id: 'intrusion-security',
    title: 'Intrusion & Security AI',
    description: 'Protect sensitive industrial areas from unauthorized access with intelligent, real-time threat detection.',
    icon: EyeIcon,
    keyFeatures: ['Intruder Detection & Tracking', 'Restricted Area Entry Alerts', 'Perimeter Breach Detection', 'Integration with CCTV & Alarms'],
    useCases: ['Warehouses', 'Data Centers', 'Factories', 'Construction Sites after hours'],
    imageUrl: 'https://images.unsplash.com/photo-1585028435735-be1870f75741?q=80&w=2070&auto=format&fit=crop',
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
    title: 'Custom AI Model Development',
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
    relatedProducts: ['Worker Safety Monitoring AI', 'Environmental Hazard Monitoring', 'Intrusion & Security AI']
  },
  {
    id: 'smart-cities',
    name: 'Smart Cities & Transportation',
    description: 'Improve public safety and traffic flow with intelligent monitoring of intersections, public spaces, and transport hubs. Detect hazards in real-time to create safer, more efficient urban environments.',
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop',
    relatedProducts: ['Traffic & Vehicle Hazard Detection', 'Smart Fire & Smoke Detection', 'Environmental Hazard Monitoring']
  },
  {
    id: 'logistics',
    name: 'Warehousing & Logistics',
    description: 'Optimize safety and security in your warehouses and logistics hubs. Monitor for unsafe actions, prevent vehicle collisions, and detect unauthorized access to keep your operations running smoothly.',
    imageUrl: 'https://images.unsplash.com/photo-1565610222536-ef125c59da2e?q=80&w=2070&auto=format&fit=crop',
    relatedProducts: ['Worker Safety Monitoring AI', 'Traffic & Vehicle Hazard Detection', 'Intrusion & Security AI']
  }
];

export const JOBS: Job[] = [
  {
    id: 'ml-engineer',
    title: 'Senior AI/ML Engineer',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design, develop, and deploy cutting-edge computer vision models for our hazard detection platform. Strong experience with Python, TensorFlow/PyTorch, and cloud environments required.'
  },
  {
    id: 'frontend-dev',
    title: 'React Frontend Developer',
    location: 'New York, NY',
    type: 'Full-time',
    description: 'Build intuitive and responsive user interfaces for our AI monitoring dashboards. Proficiency in React, TypeScript, and data visualization libraries is essential.'
  },
  {
    id: 'sales-director',
    title: 'Sales Director, Industrial Sector',
    location: 'Houston, TX',
    type: 'Full-time',
    description: 'Lead our sales efforts in the industrial and manufacturing sectors. Proven track record in B2B technology sales and a deep understanding of industrial safety needs.'
  }
];