import type { Product, Service, Industry, Job, Page, BlogPost } from './types';
import { ShieldCheckIcon, CubeTransparentIcon, CogIcon, FireIcon, MapIcon, EyeIcon, UserGroupIcon, CodeBracketIcon, BriefcaseIcon, GlobeAltIcon, ServerStackIcon, WrenchScrewdriverIcon, AcademicCapIcon, BeakerIcon } from './components/Icons';

export const NAV_LINKS: Page[] = ['Home', 'Products', 'Services', 'Industries', 'About', 'Careers', 'Blog', 'Contact'];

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
    imageUrl: '/hazard-ai-hero.jpg',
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

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ai-hazard-detection-revolution',
    title: 'How AI-Powered Hazard Detection Is Revolutionizing Industrial Safety',
    description: 'A deep dive into how modern AI, like HazardAI, is shifting industrial safety from a reactive to a predictive model, preventing disasters before they strike.',
    imageUrl: '/hazard-ai-hero.jpg',
    content: [
      { type: 'heading', text: 'The Hidden Risks Inside Every Facility' },
      { type: 'paragraph', text: 'Factories and industrial sites operate under immense pressure — high temperatures, complex machinery, electrical systems, and human interactions all running in sync. Yet, even a small delay in detecting a fire, smoke, gas leak, or equipment malfunction can cause catastrophic loss of life, property, and production time. Traditional safety systems often react after a hazard has already occurred, leaving little room for prevention.' },
      { type: 'heading', text: 'Why Hazard Detection Matters' },
      { type: 'paragraph', text: 'Every second counts during a fire or smoke incident. Studies show that early detection can reduce damage by up to 80% and prevent workplace injuries by nearly 60%. Beyond safety, there’s a major economic benefit:\n\n🔥 Reduced downtime: Faster alerts mean minimal disruption to operations.\n💰 Cost savings: Early intervention can save millions in damage repair and insurance claims.\n⚙️ Equipment longevity: Continuous monitoring prevents overheating and electrical faults before they escalate.' },
      { type: 'heading', text: 'Enter HazardAI – Smart Fire & Smoke Detection' },
      { type: 'paragraph', text: 'Modern AI systems like HazardAI leverage computer vision and deep learning to continuously monitor live camera feeds. Unlike traditional sensors that react to smoke or heat, HazardAI detects visual signs of hazards — such as sparks, flames, or unusual smoke patterns — in real time. It can trigger alerts instantly, even before the human eye notices danger.' },
      { type: 'heading', text: 'Key Features:' },
      { type: 'paragraph', text: '• Real-time detection of fire, smoke, and abnormal heat sources\n• Integration with existing CCTV infrastructure\n• Edge AI deployment for on-site intelligence\n• Instant alerts to safety teams or control rooms' },
      { type: 'heading', text: 'The ROI of Prevention' },
      { type: 'paragraph', text: 'A single fire incident in a medium-sized factory can cost anywhere from ₹10–50 lakh in equipment loss and downtime — not to mention the human risk. AI-driven safety systems typically recover their cost within 6–8 months, making them one of the smartest investments for manufacturing, warehousing, and logistics sectors.' },
      { type: 'heading', text: 'Building Safer Workplaces with AI' },
      { type: 'paragraph', text: 'At Aluxim Tech, we believe prevention is smarter than reaction. Through AI-based hazard detection, we help industries transition from traditional safety systems to intelligent monitoring ecosystems that save lives, reduce losses, and ensure operational resilience.\n\nThe future of safety isn’t just reactive — it’s predictive.' },
    ],
  },
  {
    id: 'edge-ai-vs-cloud',
    title: 'Edge AI vs. Cloud AI: Which Is Right for Your Safety System?',
    description: 'Dive into the key differences between on-site Edge AI and remote Cloud AI for industrial safety, and discover which approach—or a hybrid model—best suits your operational needs.',
    imageUrl: 'https://images.unsplash.com/photo-1614036322891-739050a7f16d?q=80&w=2070&auto=format&fit=crop',
    content: [
      { type: 'heading', text: 'Understanding the Shift in Industrial Safety' },
      { type: 'paragraph', text: 'As industries adopt smarter, more connected safety systems, one key question often arises —\nShould we deploy AI on the Edge or in the Cloud?\nBoth have their strengths, but the choice depends on the critical balance between speed, reliability, and data control — especially when safety and hazard detection are on the line.' },
      { type: 'heading', text: '🔹 What Is Edge AI?' },
      { type: 'paragraph', text: 'Edge AI means running artificial intelligence models directly on local devices — such as cameras, sensors, or gateways — without relying heavily on cloud servers.\nIn safety systems, Edge AI can detect fire, smoke, or abnormal human behavior instantly, even in low-connectivity environments.' },
      { type: 'heading', text: 'Benefits of Edge AI:' },
      { type: 'paragraph', text: '⚡ Real-Time Response: Zero or minimal latency — crucial during hazards.\n\n🔒 Data Privacy: Sensitive video and sensor data stay on-site.\n\n🌐 Offline Operation: Works even without internet connectivity.\n\n💰 Lower Cloud Costs: Reduces bandwidth and cloud compute expenses.' },
      { type: 'heading', text: 'Best suited for:' },
      { type: 'paragraph', text: 'Factories, warehouses, remote plants, and hazardous environments requiring split-second decision-making.' },
      { type: 'heading', text: '🔹 What Is Cloud AI?' },
      { type: 'paragraph', text: 'Cloud AI leverages remote data centers to process information, train models, and deliver large-scale analytics.\nIt’s ideal for pattern recognition, historical data analysis, and predictive maintenance, where long-term insights matter more than real-time response.' },
      { type: 'heading', text: 'Benefits of Cloud AI:' },
      { type: 'paragraph', text: '🧠 Scalable Processing Power: Handles massive datasets easily.\n\n🧩 Centralized Updates: Models can be trained and updated remotely.\n\n📊 Deep Insights: Useful for trend detection, reporting, and analytics.' },
      { type: 'heading', text: 'Best suited for:' },
      { type: 'paragraph', text: 'Large enterprises with stable internet access, multi-site analytics, or centralized monitoring systems.' },
      { type: 'heading', text: '🔹 Edge AI vs. Cloud AI — Quick Comparison' },
      { type: 'paragraph', text: 'Feature\tEdge AI\tCloud AI\nLatency\tMilliseconds\tSeconds to minutes\nConnectivity Needed\tLow / Offline capable\tAlways online\nData Security\tLocal & private\tRemote (potential risk)\nMaintenance\tOn-site updates\tCentralized updates\nBest For\tReal-time hazard & safety monitoring\tPredictive analytics, reporting' },
      { type: 'heading', text: '🔹 The Hybrid Approach: Best of Both Worlds' },
      { type: 'paragraph', text: 'Modern safety systems often combine Edge + Cloud AI for maximum efficiency.\nFor example:\n\n• Edge AI handles real-time detection of fire or smoke using on-site cameras.\n\n• Cloud AI aggregates incident data for long-term analytics and optimization.\n\nThis hybrid model ensures immediate response while continuously improving accuracy through cloud learning.' },
      { type: 'heading', text: '🔹 Choosing the Right AI Strategy' },
      { type: 'paragraph', text: 'When lives and assets are at stake, the deployment choice must match your operational needs.\n\n• If your priority is real-time action, go with Edge AI.\n\n• If your focus is on big-picture analytics, choose Cloud AI.\n\n• If you need both — opt for a hybrid model that balances instant response with strategic insights.' },
      { type: 'heading', text: '🚀 Building the Future of Intelligent Safety' },
      { type: 'paragraph', text: 'At Aluxim Tech, we specialize in Edge AI-based hazard and safety detection systems that protect facilities from fire, smoke, and operational risks.\nBy integrating AI intelligence at the edge and leveraging the cloud for optimization, we help industries achieve smarter, safer, and more autonomous safety infrastructure.\n\nEdge or Cloud — your safety deserves the smartest choice.' }
    ],
  },
  {
    id: 'ppe-compliance-ai',
    title: 'Boosting PPE Compliance with Computer Vision',
    description: 'Discover how AI-powered Computer Vision automates PPE monitoring, turning existing cameras into 24/7 safety officers to reduce injuries, ensure compliance, and save costs.',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop',
    content: [
      { type: 'heading', text: 'The Human Factor in Industrial Safety' },
      { type: 'paragraph', text: 'In high-risk industries, Personal Protective Equipment (PPE) — like helmets, gloves, vests, and masks — is the first line of defense. Yet, despite strict regulations, non-compliance remains one of the top causes of workplace injuries.\nManual monitoring can’t cover every worker, every shift, or every corner of a large facility — and that’s where AI-powered Computer Vision steps in.' },
      { type: 'heading', text: '🔹 The Problem: Inconsistent Compliance' },
      { type: 'paragraph', text: 'Even the most experienced safety officers face challenges:\n\n• Workers may remove helmets or vests during non-supervised periods.\n• Monitoring hundreds of employees simultaneously is nearly impossible.\n• Traditional CCTV systems record incidents but rarely prevent them.\n\nThese gaps lead to avoidable injuries, regulatory penalties, and downtime — all of which can cost industries millions each year.' },
      { type: 'heading', text: '🔹 The Solution: Computer Vision for PPE Monitoring' },
      { type: 'paragraph', text: 'Modern AI systems now use real-time video analytics to detect whether workers are properly equipped with safety gear.\nWith Computer Vision, cameras powered by AI can:\n\n✅ Identify workers without helmets, gloves, or vests\n🚨 Trigger instant alerts to supervisors or control rooms\n📈 Log compliance data for audits and training\n🔄 Integrate with existing CCTV infrastructure — no new hardware needed' },
      { type: 'heading', text: '🔹 How It Works' },
      { type: 'paragraph', text: 'Detection – AI models analyze video frames to detect human presence.\n\nClassification – The system checks for PPE items such as helmets, vests, or safety goggles.\n\nAlerting – If PPE is missing, it instantly notifies safety officers via dashboard or SMS.\n\nReporting – Compliance reports are generated for analysis and continuous improvement.\n\nThis automated vigilance turns every camera into a 24×7 digital safety officer.' },
      { type: 'heading', text: '🔹 Real Impact: Saving Time, Money, and Lives' },
      { type: 'paragraph', text: 'Companies adopting AI-driven PPE monitoring have reported:\n\n• 90% faster incident detection\n• Up to 70% reduction in non-compliance within the first few months\n• Significant cost savings on accident-related downtime and insurance claims\n\nBeyond financial gains, it fosters a culture of safety, where employees are more aware and proactive about compliance.' },
      { type: 'heading', text: '🔹 The Future of Smart Safety' },
      { type: 'paragraph', text: 'When combined with Edge AI, PPE detection can happen directly on-site — even without internet connectivity.\nWith Cloud integration, the data can further help management track long-term safety trends and optimize training programs.\nThis synergy enables real-time protection today and smarter safety planning tomorrow.' },
      { type: 'heading', text: '🧠 Aluxim Tech’s Vision for Safer Workplaces' },
      { type: 'paragraph', text: 'At Aluxim Tech, we’re building AI-powered safety systems that go beyond detection — systems that understand, learn, and prevent hazards before they occur.\nOur PPE compliance solutions empower industries to protect their people, streamline audits, and maintain zero-incident goals — all through intelligent automation.\n\nSafety isn’t optional — it’s measurable, actionable, and now, AI-driven.' },
    ],
  },
];