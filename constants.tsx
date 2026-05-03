import React from 'react';
import { 
  Sun, 
  Wind, 
  Cpu, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Zap, 
  Layers, 
  PenTool, 
  BrainCircuit, 
  Database, 
  Search, 
  CloudLightning, 
  Microchip, 
  Globe, 
  Award 
} from 'lucide-react';
import { Publication, Education, Experience, Skill, Milestone } from './types';

export const PROFILE = {
  name: "Roby Mohajon",
  role: "Future PhD Candidate | Electrical & Electronic Engineer",
  specialization: "Integrating Electrical & Computer Engineering with AI for next-gen energy systems",
  location: "Chattogram, Bangladesh",
  email: "robymohajon@gmail.com",
  phone: "+8801817348995",
  linkedin: "https://www.linkedin.com/in/robymohajon",
  github: "https://github.com/robymohajon",
  researchgate: "https://www.researchgate.net/profile/Roby-Mohajon",
  googlescholar: "https://scholar.google.com/citations?user=M8B-KHsAAAAJ&hl=en",
  cvLink: "https://drive.google.com/file/d/1ImRr5Cb29O6V4p3XnMFXIsdqLLnhyrUm/view?usp=sharing",
  summary: "I am a B.Sc. graduate in Electrical and Electronic Engineering, currently preparing for Ph.D. applications, with a research focus on renewable energy systems, power electronics, and sustainable technologies. My academic interests include electrical machines, power systems, and the integration of machine learning techniques for modeling and improving system performance. I am particularly interested in interdisciplinary approaches that combine electrical engineering with computational methods to address challenges in modern energy systems. My experience involves simulation-based analysis and research-oriented problem solving in energy and electrical systems. I aim to further develop my research capabilities through Ph.D. studies in Electrical Engineering or Electrical & Computer Engineering, with a focus on sustainable and intelligent energy solutions.",
  
  /**
   * PERMANENT IMAGE SETTINGS:
   * Paste your Google Drive link or direct image URL below.
   * Note: The website will automatically fix Google Drive links to show the image.
   */
  profileImage: "https://drive.google.com/file/d/1q5cAGHj2AR5fWxvv5C6adQvX3FHFBq1Q/view?usp=sharing" 
};

export const PUBLICATIONS: Publication[] = [
  {
    id: "pub19",
    title: "Long-Term Energy Yield Prediction of a Commercial Building Photovoltaic System Using Machine Learning",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This study utilizes advanced machine learning algorithms to predict the long-term energy yield of photovoltaic systems integrated into commercial buildings. By analyzing historical performance data and environmental variables, the research provides a robust framework for energy management and financial forecasting in urban solar installations.",
    doi: "#",
    keywords: ["Machine Learning", "Energy Prediction", "BIPV", "Commercial Buildings", "Solar Forecasting"],
    type: "Conference"
  },
  {
    id: "pub18",
    title: "Performance Superiority of Amorphous Stator Cores in Conventional 50 Hz Induction Motors",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This research demonstrates the performance advantages of utilizing amorphous stator cores in standard 50 Hz induction motors. The comparative analysis reveals significant reductions in core losses and improvements in overall motor efficiency, offering a path toward more sustainable industrial power systems.",
    doi: "#",
    keywords: ["Amorphous Core", "Induction Motor", "Motor Efficiency", "Energy Saving", "Electrical Machines"],
    type: "Conference"
  },
  {
    id: "pub17",
    title: "System-Level Finemet–SMC–Litz Integration for High-Speed Aerospace Generators: A Benchmark Against Hiperco-50",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This paper evaluates a system-level integration of Finemet, Soft Magnetic Composites (SMC), and Litz wire for high-speed aerospace generators. Benchmarked against the industry-standard Hiperco-50, the study highlights superior performance in terms of weight reduction, thermal management, and magnetic efficiency for next-generation aviation.",
    doi: "#",
    keywords: ["Aerospace Generators", "Finemet", "SMC", "Litz Wire", "Hiperco-50 Benchmarking"],
    type: "Conference"
  },
  {
    id: "pub16",
    title: "Experimental Evaluation of Coupled Thermal and Angular Effects in a Water-Cooled Single-Axis Tracked PV System",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This research provides an experimental evaluation of the combined thermal and angular effects on a water-cooled, single-axis tracked photovoltaic system. The study quantifies the efficiency gains achieved through active cooling and precision tracking, particularly in high-temperature tropical environments.",
    doi: "#",
    keywords: ["PV Tracking", "Active Cooling", "Thermal Effects", "Angular Performance", "Energy Optimization"],
    type: "Conference"
  },
  {
    id: "pub15",
    title: "Performance and Economic Evaluation of Wave Energy Systems in Estuarine Zones",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This study assesses the performance and economic feasibility of wave energy conversion systems specifically deployed in estuarine zones. Through environmental modeling and financial analysis, the research identifies the potential of low-intensity wave resources for decentralized coastal power generation.",
    doi: "#",
    keywords: ["Wave Energy", "Estuarine Zones", "Economic Feasibility", "Renewable Energy", "Coastal Power"],
    type: "Conference"
  },
  {
    id: "pub14",
    title: "A Dual-Function Photovoltaic Noise-Barrier System for High-Traffic Tropical Highways: Design, Performance, and Dust-Sensitivity Analysis",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This paper introduces a dual-function photovoltaic noise-barrier system designed for tropical highways. The research analyzes the system's acoustic performance and energy generation, with a specific focus on the impacts of dust accumulation in high-traffic corridors, offering solutions for smarter transportation infrastructure.",
    doi: "#",
    keywords: ["PV Noise Barriers", "Highways", "Tropical Climates", "Dust Sensitivity", "Sustainable Infrastructure"],
    type: "Conference"
  },
  {
    id: "pub13",
    title: "Fully Off-Grid Solar PV–Battery EV Charging Hub: Design, Energy Yield, and Economic Robustness",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This research designs a completely off-grid solar-powered electric vehicle (EV) charging hub integrated with battery storage. The study analyzes the energy yield and economic robustness of the system, providing a scalable model for zero-emission transportation infrastructure in regions with limited grid access.",
    doi: "#",
    keywords: ["Off-Grid Solar", "EV Charging Hub", "Battery Storage", "Economic Robustness", "Green Transport"],
    type: "Conference"
  },
  {
    id: "pub12",
    title: "Bio-Carbon Nano-Interlayer Thickness Engineering for Interface Recombination Suppression in Lead-Free Tin Perovskite Solar Cells",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This study investigates the engineering of bio-carbon nano-interlayer thickness to suppress interface recombination in lead-free tin perovskite solar cells. The research explores material optimization strategies to enhance the stability and efficiency of eco-friendly photovoltaic technologies.",
    doi: "#",
    keywords: ["Tin Perovskite", "Bio-Carbon", "Interface Recombination", "Lead-Free Solar Cells", "Nano-Engineering"],
    type: "Conference"
  },
  {
    id: "pub11",
    title: "A Vertical Bifacial Agrivoltaic System for Tropical Climates: 3D Crop-Level Validation and Techno-Economic Performance",
    venue: "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) [Accepted]",
    year: "2026",
    abstract: "This paper presents a vertical bifacial agrivoltaic system designed for tropical climates, featuring 3D crop-level validation and comprehensive techno-economic performance analysis. The study highlights the dual-use of land for energy and agriculture, optimizing environmental and economic synergy.",
    doi: "#",
    keywords: ["Bifacial Solar", "Agrivoltaics", "Tropical Climates", "3D Modeling", "Techno-Economic Analysis"],
    type: "Conference"
  },
  {
    id: "pub10",
    title: "Numerical SCAPS Comparison of Sb₂Se₃ and SnSe Thin-Film Solar Cells",
    venue: "2026 6th International Conference on Trends in Material Science and Inventive Materials (ICTMIM) [Accepted]",
    year: "2026",
    abstract: "This research evaluates and compares the performance of Sb₂Se₃ and SnSe thin-film solar cells using numerical simulations in SCAPS-1D. The study focuses on optimizing device performance through material parameter variations and interface analysis, contributing to the development of higher efficiency, low-cost photovoltaic technologies.",
    doi: "#",
    keywords: ["SCAPS-1D", "Sb₂Se₃", "SnSe", "Thin-Film Solar Cells", "Numerical Comparison"],
    type: "Conference"
  },
  {
    id: "pub9",
    title: "Distributed Solar for All: A Third Party Financing Model from the CODEC–UNHCR Project in Bangladesh",
    venue: "2025 IEEE 7th International Conference on Sustainable Technologies For Industry 5.0 (STI)",
    year: "2025",
    abstract: "This paper presents a third-party financing model for distributed solar systems, specifically analyzing the CODEC–UNHCR project's impact in Bangladesh. The research focuses on increasing energy access for vulnerable communities through innovative financial frameworks and sustainable distributed energy resources.",
    doi: "https://doi.org/10.1109/STI69347.2025.11367568",
    keywords: ["Distributed Solar", "Financing Model", "CODEC–UNHCR", "Sustainable Technologies", "Bangladesh"],
    type: "Conference"
  },
  {
    id: "pub8",
    title: "Efficiency enhancement and cost analysis of a low-frequency induction motor using Metglas stator core: a comparative study with traditional designs",
    venue: "International Journal of Emerging Electric Power Systems",
    year: "2026",
    abstract: "This study investigates the efficiency improvements and economic viability of low-frequency induction motors utilizing Metglas stator cores. Through a comparative analysis with traditional motor designs, the research highlights significant loss reduction and enhanced performance characteristics for industrial applications.",
    doi: "https://doi.org/10.1515/ijeeps-2025-0428",
    keywords: ["Induction Motor", "Metglas", "Efficiency Enhancement", "Cost Analysis", "Stator Core"],
    type: "Journal"
  },
  {
    id: "pub5",
    title: "A High-Efficiency Radial Flux Generator Using Finemet and Soft Magnetic Composite Materials: Performance and Techno-Economic Comparison with Conventional Aerospace Designs",
    venue: "Power Electronics and Drives (PEAD)",
    year: "2026",
    abstract: "A high-speed radial flux generator using Finemet stator, SMC rotor, and Litz wire windings achieved 59% higher output power and 60% loss reduction. Provides a lightweight and thermally stable solution for electrified aircraft systems.",
    doi: "https://doi.org/10.2478/pead-2026-0003",
    keywords: ["Aerospace", "Radial-Flux", "Finemet", "High-Speed Generator", "AI for Energy"],
    type: "Journal"
  },
  {
    id: "pub6",
    title: "Design and Techno-Environmental Assessment of a Semi-Transparent BIPV System: A Case Study in Barisal, Bangladesh",
    venue: "IEEE WIECON-ECE 2025",
    year: "2025",
    abstract: "This research presents a comprehensive design and techno-environmental evaluation of semi-transparent Building Integrated Photovoltaic (BIPV) systems tailored for the Barisal region. Using high-fidelity modeling and multi-parameter analysis, the study assesses energy generation potential, thermal stability, and environmental sustainability, offering a scalable framework for green building transitions in Bangladesh.",
    doi: "#",
    keywords: ["BIPV", "Techno-Environmental", "Renewable Energy", "Barisal", "Sustainability"],
    type: "Conference"
  },
  {
    id: "pub7",
    title: "Comparative Analysis of 1 MW Utility-Scale Solar PV Systems for Optimal Regional Deployment in Bangladesh",
    venue: "IEEE PEEIACON 2025",
    year: "2025",
    abstract: "Compares 1 MW grid-connected PV systems in Dhaka, Chattogram, Rajshahi, and Sylhet. Sylhet achieved the highest yield and lowest LCOE, emphasizing site-specific climatic conditions in solar deployment strategies.",
    doi: "#",
    keywords: ["Utility-Scale", "Regional Optimization", "Grid-Connected", "Economic Analysis"],
    type: "Conference"
  },
  {
    id: "pub1",
    title: "A Critical Review of Development, Challenges and Techno-Economical Impacts of Floating Solar PV Systems: Bangladesh Case Study",
    venue: "IJEEE (Springer)",
    year: "2024",
    abstract: "This review evaluates Floating Solar PV systems with a focus on Bangladesh. Using NASA POWER data and hydrographic surveys, the study estimates FPV could supply 15–20% of national electricity demand and reduce up to 10 million tons of CO₂ annually.",
    doi: "https://doi.org/10.57647/j.ijeee.2024.1501.03",
    keywords: ["Floating Solar", "Bangladesh", "Renewable Energy", "LCOE"],
    type: "Journal"
  },
  {
    id: "pub2",
    title: "Performance Analysis of a Transformer Utilizing Medium Frequency Metglas 2605SA1 and Soft Iron Cores with Litz Wire Windings",
    venue: "IEEE ECCE 2025",
    year: "2025",
    abstract: "Investigates loss characteristics of a transformer using Metglas 2605SA1 amorphous alloy cores and Litz wire windings at 2000 Hz for high-efficiency power electronics in EV charging and smart grids.",
    doi: "https://doi.org/10.1109/ECCE64574.2025.11013303",
    keywords: ["Metglas", "Litz Wire", "Transformer Loss", "Power Electronics"],
    type: "Conference"
  },
  {
    id: "pub3",
    title: "Advancing Fish Farming through Deep Learning: Applications, Opportunities, Challenges, and Future Directions",
    venue: "Pathfinder Publisher",
    year: "2024",
    abstract: "A systematic review of 41 peer-reviewed articles focusing on CNNs, RNNs, and GANs in aquaculture to optimize feeding strategies and monitor fish health.",
    doi: "https://doi.org/10.69937/pf.por.2.3.39",
    keywords: ["Deep Learning", "Aquaculture", "Smart Farming", "AI"],
    type: "Journal"
  }
];

export const EDUCATIONS: Education[] = [
  {
    id: "edu1",
    degree: "B.Sc. in Electrical and Electronic Engineering (EEE)",
    institution: "Barisal Engineering College, University of Dhaka",
    period: "2020 – 2025",
    gpa: "3.43",
    thesis: "Evaluating the Performance and Potential of Floating Solar Power Plants in Southern Bangladesh: A Case Study of Baluhar Baor",
    description: "Specialized in Power Systems, Renewable Energy Engineering, and AI-driven control systems."
  },
  {
    id: "edu2",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Islamia Degree College, Chattogram",
    period: "2017 – 2019",
    description: "Advanced studies in Physics, Higher Mathematics, and Chemistry. Major: Science."
  },
  {
    id: "edu3",
    degree: "Secondary School Certificate (SSC)",
    institution: "Abdul Hamid Sawdagor High School, Chattogram",
    period: "2012 – 2017",
    description: "Foundational education with a focus on core sciences. Major: Science."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp5",
    role: "Research Supervisor",
    company: "Advanced Solar & Energy System Lab (ASES Lab), ResearchBuddy AI (Remote)",
    period: "April 2026 – Present",
    description: [
      "Leading research on AI-based solar and hybrid energy systems.",
      "Supervising team projects on Solar PV and smart grid technologies.",
      "Managing lab activities, research coordination, and technical development."
    ],
    icon: "Search"
  },
  {
    id: "exp1",
    role: "Lead Academic Instructor & Mentor",
    company: "Scholars ARTs (Remote)",
    period: "2025 – Present",
    description: [
      "Mentoring 100+ students in renewable energy concepts and academic writing methodologies.",
      "Assisting in the development of research projects for international peer-reviewed venues.",
      "Facilitating technical workshops on PVsyst for undergraduate peers."
    ],
    icon: "GraduationCap"
  },
  {
    id: "exp4",
    role: "Campus Researcher",
    company: "Pathfinder Research and Consultancy Center (PRCC), Barisal",
    period: "2023 – 2024",
    description: [
      "Conducted renewable energy research and sustainability studies.",
      "Organized seminars and supported student publications.",
      "Collaborated with faculty on interdisciplinary environmental engineering projects."
    ],
    icon: "FileText"
  },
  {
    id: "exp2",
    role: "Industrial Training Intern",
    company: "TICI (Training Institute for Chemical Industries)",
    period: "2025",
    description: [
      "Hands-on training in High Voltage switchgear, Power Transformer protection, and PLC automation.",
      "Developing safety protocols for industrial electrical distribution networks.",
      "Analyzing variable frequency drives (VFDs) and industrial motor control centers."
    ],
    icon: "Zap"
  },
  {
    id: "exp3",
    role: "Solar Design Engineer (Intern)",
    company: "Ulterior Engineering",
    period: "2025",
    description: [
      "Designed over 15 industrial rooftop solar PV systems using AutoCAD and PVsyst simulations.",
      "Performed shading analysis and yield optimization for urban BIPV projects.",
      "Collaborated with procurement teams for solar inverter and panel selection."
    ],
    icon: "Sun"
  }
];

export const SKILLS: Skill[] = [
  { name: "Research Paper Writing", level: 95 },
  { name: "Renewable Energy Design", level: 95 },
  { name: "Solar Infrastructure Design", level: 94 },
  { name: "Power System Analysis", level: 88 },
  { name: "Machine Learning & XAI", level: 88 },
  { name: "PVsyst & Solar Modeling", level: 94 }
];

export const TECH_STACK = [
  { name: "PVsyst", icon: <Sun className="w-6 h-6" /> },
  { name: "AutoCAD", icon: <PenTool className="w-6 h-6" /> },
  { name: "Solar Infrastructure", icon: <Layers className="w-6 h-6" /> },
  { name: "SketchUp", icon: <Layers className="w-6 h-6" /> },
  { name: "COMSOL", icon: <CloudLightning className="w-6 h-6" /> },
  { name: "Explainable AI", icon: <BrainCircuit className="w-6 h-6" /> },
  { name: "Data Science", icon: <Database className="w-6 h-6" /> }
];

export const MILESTONES: Milestone[] = [
  {
    id: "m16",
    title: "Best Presenter Award – IEEE QPAIN 2026",
    description: "Received the prestigious Best Presenter Award at the 2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN) for excellence in research presentation.",
    icon: "Trophy",
    image: "https://drive.google.com/file/d/1nhMriC_m0gRHym6qwLisWHdmP9Fi5q6Z/view?usp=sharing",
    featured: true
  },
  {
    id: "m17",
    title: "Professional Solar PV Power Plant Design – Ulterior Engineering",
    description: "Successfully completed an intensive 51-hour professional training program specializing in solar power plant design, covering on-grid/off-grid systems and advanced simulations utilizing PVsyst and 3D modeling with SketchUp.",
    icon: "Zap",
    image: "https://drive.google.com/file/d/1p271lRygD_mYh3W97a4U45RmnTumYNCO/view?usp=sharing",
    featured: true
  },
  {
    id: "m4",
    title: "Technical Session & Appreciation – IEEE WIECON-ECE 2025",
    description: "Honored with a Certificate of Appreciation for technical contributions at the 11th IEEE International WIE Conference (WIECON-ECE) held in Cox's Bazar.",
    icon: "Mic",
    image: "https://drive.google.com/file/d/1blbBRY4zMAITOjPZvu5cZTRnDYx6Bg2W/view?usp=drive_link",
    additionalImages: ["https://drive.google.com/file/d/1I8EKTeTBLzBXnjQwL5tTV1-aac8rB7mn/view?usp=sharing"],
    featured: true
  },
  {
    id: "m2",
    title: "Certificate of Presentation – ICTMIM-2026",
    description: "Recognition for presenting the research paper 'Numerical SCAPS Comparison of Sb2Se3 and SnSe Thin-Film Solar Cells' at the 6th International Conference on Trends in Material Science (ICTMIM) in Tamil Nadu, India.",
    icon: "Presentation",
    image: "https://drive.google.com/file/d/1Wt3mHGXFs3Bmht8nVGJ4L4CD6DTGKJE_/view?usp=drive_link"
  },
  {
    id: "m3",
    title: "Certificate of Appreciation – IEEE PEEIACON 2025",
    description: "Acknowledged for authoring the research piece 'Comparative Analysis of 1 MW Utility-Scale Solar PV Systems for Optimal Regional Deployment in Bangladesh' at Southeast University, Dhaka.",
    icon: "Trophy",
    image: "https://drive.google.com/file/d/16s8QO2NZBhY_F-ofs_kjuO4QX13UcsgE/view?usp=sharing",
    featured: true
  },
  {
    id: "m5",
    title: "Workshop on IoT & Connectivity – ElectronicsBee",
    description: "Participated in a workshop on 'Journey into Connectivity: From Microcontrollers to IoT with JRC Board' conducted by FronTech Ltd.",
    icon: "Award",
    image: "https://drive.google.com/file/d/1iWuKoXfja9CmN0ne4TARfMTzh_VqgKgf/view?usp=sharing"
  },
  {
    id: "m6",
    title: "Industrial Technology Training – TICI Polash",
    description: "Successfully completed industrial training on 'Electrical Engineering & Instrumentation' at the Training Institute for Chemical Industries (TICI).",
    icon: "FileCheck",
    image: "https://drive.google.com/file/d/1R5O6OeUYViDLaF80z9xCCLJGtLgn9sG_/view?usp=sharing"
  },
  {
    id: "m7",
    title: "Industrial Automation Engineering – Ulterior Engineering",
    description: "Certificate of Participation for completing a workshop on 'Industrial Automation Engineering' conducted by Ulterior Engineering.",
    icon: "Award",
    image: "https://drive.google.com/file/d/1CPeWoQvYR7Ox9FyacpLluqZ3fBdNR8Kx/view?usp=sharing"
  },
  {
    id: "m8",
    title: "Basics of Machine Learning Algorithms – UniAthena",
    description: "Successfully completed the course delivered by UniAthena in partnership with Cambridge International Qualifications, UK, covering fundamental ML algorithms.",
    icon: "Award",
    image: "https://drive.google.com/file/d/1UZgTHEYAjkVynB0I1g1tzSngRRu_gyou/view?usp=sharing"
  },
  {
    id: "m9",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 622)",
    description: "Presented research on 'A Vertical Bifacial Agrivoltaic System for Tropical Climates: 3D Crop-Level Validation and Techno-Economic Performance' at the IEEE 2nd QPAIN Conference in CUET, Bangladesh.",
    icon: "Mic",
    image: "https://drive.google.com/file/d/1RGl5QH9jgjLoqalI3KKjkQ-knIT2ClJw/view?usp=sharing",
    featured: true
  },
  {
    id: "m10",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 649)",
    description: "Presented the study 'Bio-Carbon Nano-Interlayer Thickness Engineering for Interface Recombination Suppression in Lead-Free Tin Perovskite Solar Cells' at IEEE QPAIN 2026.",
    icon: "Presentation",
    image: "https://drive.google.com/file/d/13jU8Sx_kAUThZmLfjPWV5HJjzbLzlNVe/view?usp=sharing"
  },
  {
    id: "m11",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 656)",
    description: "Successful presentation of the paper 'Fully Off-Grid Solar PV-Battery EV Charging Hub Design, Energy Yield, and Economic Robustness' exploring zero-emission transport solutions.",
    icon: "Mic",
    image: "https://drive.google.com/file/d/1mB_YAyX6ivDlzqLG2NyrTsYBRuY4iHyQ/view?usp=sharing",
    featured: true
  },
  {
    id: "m12",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 706)",
    description: "Presented the research 'A Dual-Function Photovoltaic Noise-Barrier System for High-Traffic Tropical Highways' focusing on sustainable transportation infrastructure.",
    icon: "Presentation",
    image: "https://drive.google.com/file/d/18ghtrXBEw-Qlt6TRcTcueKLGZ8WVqT4U/view?usp=sharing"
  },
  {
    id: "m13",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 864)",
    description: "Contribution to the research 'Performance and Economic Evaluation of Wave Energy Systems in Estuarine Zones' presented at the IEEE QPAIN 2026 conference.",
    icon: "Mic",
    image: "https://drive.google.com/file/d/1HgL84TR72P56A9YlAu1psseWAiPXakcT/view?usp=sharing"
  },
  {
    id: "m14",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 1065)",
    description: "Presented experimental evaluations in the paper 'Experimental Evaluation of Coupled Thermal and Angular Effects in a Water-Cooled Single-Axis Tracked PV System'.",
    icon: "Presentation",
    image: "https://drive.google.com/file/d/1HgL84TR72P56A9YlAu1psseWAiPXakcT/view?usp=sharing"
  },
  {
    id: "m15",
    title: "Certificate of Presentation – IEEE QPAIN 2026 (Paper 2048)",
    description: "Honored for the presentation of 'Performance Superiority of Amorphous Stator Cores in Conventional 50 Hz Induction Motors' as the lead researcher at QPAIN 2026.",
    icon: "Mic",
    image: "https://drive.google.com/file/d/1dYBCngebzb-c8Iv_b_2n-OcBNG0sWVbL/view?usp=sharing",
    featured: true
  }
];