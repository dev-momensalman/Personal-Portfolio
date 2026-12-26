export interface NavLinkItem {
  name: string;
  href: string;
  id: string;
}

export interface MobileTabItem {
  label: string;
  href: string;
  id: string;
  matchIds: string[];
}

export interface HeroMetric {
  value: string;
  label: string;
  accent: 'primary' | 'secondary' | 'tertiary' | 'terra';
  href?: string;
}

export interface PillarItem {
  title: string;
  description: string;
  iconName: 'architecture' | 'sync' | 'ux' | 'analytics';
  tone: 'primary' | 'tertiary';
}

export interface SkillCategory {
  title: string;
  badge: string;
  proficiencyLabel: string;
  proficiencyPercent: number;
  iconName: 'mobile' | 'architecture' | 'cloud' | 'database' | 'design' | 'tools';
  tone: 'primary' | 'secondary';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  period: string;
  current: boolean;
  tone: 'primary' | 'secondary' | 'tertiary';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  organizationType: string;
  year: string;
  credentialType: string;
  iconName: 'mobile' | 'analytics' | 'scada';
  tone: 'primary' | 'secondary' | 'tertiary';
  description: string;
  skills: string[];
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  arabicTitle?: string;
  subtitle: string;
  statusTag: string;
  badgeText: string;
  description: string;
  tech: string[];
  features: string[];
  tone: 'primary' | 'secondary';
  image?: string;
  imageAlt: string;
  visualType: 'khaleek' | 'iot' | 'presenter' | 'weather';
  screenshots?: ProjectScreenshot[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  demoNote?: string;
  footerMeta: string;
}

export const SITE_INFO = {
  name: 'Momen Salman',
  shortLogo: 'M',
  role: 'Flutter & Mobile Architect',
  heroSubtitle: 'Mobile App Developer & Computer Engineering Student',
  tagline:
    'Crafting performant, production-ready cross-platform mobile apps with Flutter, Dart & Clean Architecture. Bridging clean UI craft with offline-first persistence and smooth native physics.',
  availability: 'Available for opportunities • Egypt & Worldwide Remote',
  email: 'hello@momen.info',
  phoneDisplay: '+20 11 01029309',
  whatsappUrl: 'https://wa.me/201101029309',
  phoneUrl: 'tel:+201101029309',
  githubUrl: 'https://github.com/dev-momensalman',
  linkedinUrl: 'https://linkedin.com/in/momensalman',
  linkedinDisplay: 'linkedin.com/in/momensalman',
  location: 'Red Sea, Egypt',
  workModel: 'Open for Remote Worldwide & Hybrid in Egypt',
  cvUrl: `${import.meta.env.BASE_URL}Momen_Salman_CV.pdf?v=20261226b`,
  cvPreviewImage: `${import.meta.env.BASE_URL}cv-preview.webp?v=20261226b`,
  formspreeEndpoint: 'https://formspree.io/f/mlgwoygb',
  portfolioUrl: 'https://www.momen.info/',
  copyrightYear: '2026',
};

export const NAV_LINKS: NavLinkItem[] = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Education', href: '#education', id: 'education' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const MOBILE_BOTTOM_TABS: MobileTabItem[] = [
  { label: 'Home', href: '#home', id: 'home', matchIds: ['home', 'about'] },
  { label: 'Apps', href: '#projects', id: 'projects', matchIds: ['projects'] },
  { label: 'Stack', href: '#skills', id: 'skills', matchIds: ['skills'] },
  { label: 'Journey', href: '#experience', id: 'experience', matchIds: ['experience', 'certifications', 'education'] },
  { label: 'Contact', href: '#contact', id: 'contact', matchIds: ['contact'] },
];

export const HERO_METRICS: HeroMetric[] = [
  { value: '2+', label: 'Years Experience', accent: 'primary' },
  { value: '5+', label: 'Projects Built', accent: 'secondary', href: '#projects' },
  { value: '3+', label: 'Certifications', accent: 'primary', href: '#certifications' },
  { value: '100+', label: 'Users', accent: 'terra', href: '#projects' },
];

export const GEO_HUBS = [
  {
    title: 'BHI — El Behira',
    subtitle: 'B.Sc. in Computer Engineering (2023 – 2027)',
    tone: 'primary' as const,
    iconName: 'school' as const,
  },
  {
    title: 'Alexandria Tech Corridor',
    subtitle: 'Cross-Platform Mobile Dev Training & Architecture',
    tone: 'secondary' as const,
    iconName: 'laptop' as const,
  },
  {
    title: 'Red Sea Roots',
    subtitle: 'Open for Remote Worldwide & Hybrid in Egypt',
    tone: 'tertiary' as const,
    iconName: 'pin' as const,
  },
];

export const PILLARS: PillarItem[] = [
  {
    title: 'Mobile Architecture',
    description:
      'Clean Architecture separating Presentation, Domain, and Data layers. Practical mastery of BLoC and Provider for testable state flows.',
    iconName: 'architecture',
    tone: 'primary',
  },
  {
    title: 'Offline-First & Sync',
    description:
      'Instant local persistence with Hive NoSQL and structured storage, paired with Firebase, Supabase, and resilient RESTful APIs.',
    iconName: 'sync',
    tone: 'tertiary',
  },
  {
    title: 'Intuitive UI/UX',
    description:
      'Figma-to-Flutter precision, responsive layouts across Android & iOS, tactile micro-interactions, and accessible typography.',
    iconName: 'ux',
    tone: 'primary',
  },
  {
    title: 'Data Analytics',
    description:
      'Microsoft & MCIT certified Power BI capabilities — turning datasets and telemetry into structured SQL models and clear dashboards.',
    iconName: 'analytics',
    tone: 'tertiary',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Mobile Core',
    badge: 'Primary',
    proficiencyLabel: 'Advanced / Production',
    proficiencyPercent: 92,
    iconName: 'mobile',
    tone: 'primary',
    skills: ['Flutter 3.x', 'Dart (OOP)', 'Android', 'iOS', 'Cross-Platform UI'],
  },
  {
    title: 'Architecture & State',
    badge: 'Specialist',
    proficiencyLabel: 'Clean Modular Code',
    proficiencyPercent: 88,
    iconName: 'architecture',
    tone: 'primary',
    skills: ['BLoC / Cubit', 'Clean Architecture', 'Provider', 'Repository Pattern', 'DSA & OOP'],
  },
  {
    title: 'Backend & Cloud',
    badge: 'Integrator',
    proficiencyLabel: 'Real-World Apps',
    proficiencyPercent: 85,
    iconName: 'cloud',
    tone: 'primary',
    skills: ['Firebase', 'Supabase', 'REST APIs', 'JSON & HTTP', 'Push Notifications'],
  },
  {
    title: 'Local Persistence',
    badge: 'Offline-First',
    proficiencyLabel: 'Fast Local Cache',
    proficiencyPercent: 88,
    iconName: 'database',
    tone: 'secondary',
    skills: ['Hive NoSQL', 'Local Caching', 'SharedPreferences', 'Audio Buffering'],
  },
  {
    title: 'UI & Design',
    badge: 'Pixel-Perfect',
    proficiencyLabel: 'High Fidelity',
    proficiencyPercent: 86,
    iconName: 'design',
    tone: 'primary',
    skills: ['Figma', 'Prototyping', 'User Research', 'Responsive Layouts', 'Micro-Animations'],
  },
  {
    title: 'Tools & Analytics',
    badge: 'Workflow',
    proficiencyLabel: 'Engineering Toolkit',
    proficiencyPercent: 84,
    iconName: 'tools',
    tone: 'secondary',
    skills: ['Git & GitHub', 'Power BI', 'SQL & Visualization', 'VS Code / Android Studio', 'C++ & Embedded'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'depi-flutter-internship',
    title: 'Mobile App Development Trainee (Flutter)',
    company: 'Digital Egypt Pioneers Initiative (DEPI)',
    location: 'Alexandria, Egypt • Hybrid',
    type: 'Internship',
    period: 'Nov 2025 – Jul 2026',
    current: false,
    tone: 'primary',
    summary:
      'Graduated from the 9-month Digital Egypt Pioneers Initiative (DEPI) Flutter track, delivering Clean Architecture mobile apps with BLoC/Cubit, Hive & SQLite storage, Dio REST APIs, Firebase, and automated unit & widget testing.',
    highlights: [
      'Built responsive Flutter UIs with Dart OOP & Null Safety',
      'Implemented BLoC & Cubit state management with Clean Architecture',
      'Integrated Firebase (Auth, Firestore, FCM), Hive, SQLite & Dio APIs',
      'Wrote unit & widget tests and delivered the capstone project',
    ],
    tags: ['Flutter', 'Dart', 'BLoC & Cubit', 'Firebase & Hive', 'Unit & Widget Testing'],
  },
  {
    id: 'mcit-powerbi',
    title: 'Data Analyst (Power BI)',
    company: 'MCIT – "Tawar We Ghayar"',
    location: 'Remote, Egypt',
    type: 'Trainee',
    period: 'Oct 2025',
    current: false,
    tone: 'secondary',
    summary:
      'Completed intensive data analytics training delivered by Microsoft Egypt & MCIT, transforming raw datasets into executive Power BI dashboards.',
    highlights: [
      'Completed training by Microsoft Egypt & MCIT',
      'Analyzed datasets using Power BI for actionable insights',
      'Created interactive visualizations for decision making',
    ],
    tags: ['Power BI', 'Data Modeling', 'Data Visualization', 'Business Intelligence'],
  },
  {
    id: 'eetc-scada',
    title: 'Operations & Control Sector',
    company: 'Egyptian Electricity Transmission Co. (EETC)',
    location: 'Ismailia, Egypt',
    type: 'Trainee',
    period: 'Jul – Aug 2025',
    current: false,
    tone: 'tertiary',
    summary:
      'Field engineering training focused on national grid SCADA systems, industrial communication workflows, and high-reliability telemetry.',
    highlights: [
      'Learned SCADA systems architecture and fundamentals',
      'Observed industrial communication workflows',
      'Studied national electricity transmission systems',
    ],
    tags: ['SCADA Systems', 'Industrial Telemetry', 'Control Networks'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'depi-flutter',
    name: 'Software Development - Cross Platform Mobile App Developer',
    issuer: 'Digital Egypt Pioneers Initiative (DEPI)',
    organizationType: 'MCIT Egypt • Hybrid Track, Alexandria',
    year: 'Jul 2026',
    credentialType: 'Professional Certification',
    iconName: 'mobile',
    tone: 'primary',
    description:
      'Official DEPI graduation credential validating production Flutter & Dart engineering, BLoC/Cubit state management, Clean Architecture, Hive & SQLite storage, Firebase, REST APIs (Dio), and unit & widget testing.',
    skills: ['Flutter', 'Dart', 'BLoC & Cubit', 'Clean Architecture', 'Firebase & Dio', 'Hive & SQLite'],
  },
  {
    id: 'microsoft-mcit-data',
    name: 'Web Data Analysis',
    issuer: 'Microsoft Egypt & MCIT',
    organizationType: 'Microsoft & Ministry of Communications',
    year: 'Oct 2025',
    credentialType: 'Government & Enterprise Accreditation',
    iconName: 'analytics',
    tone: 'secondary',
    description:
      'National digital empowerment initiative certified by Microsoft Egypt and MCIT ("Tawar We Ghayar"). Focused on enterprise data analytics, modeling, reporting dashboards, and business intelligence.',
    skills: ['Power BI', 'Data Modeling', 'Data Visualization', 'Business Intelligence', 'Analytics'],
  },
  {
    id: 'eetc-scada',
    name: 'SCADA Systems & Control Engineering',
    issuer: 'EETC (Egyptian Electricity Transmission Co.)',
    organizationType: 'National Power Transmission Authority',
    year: 'Aug 2025',
    credentialType: 'Engineering Certification',
    iconName: 'scada',
    tone: 'tertiary',
    description:
      'Specialized industrial engineering training in Supervisory Control and Data Acquisition (SCADA), real-time telemetry monitoring, industrial automation, and reliable network protocols.',
    skills: ['SCADA Systems', 'Industrial Automation', 'Telemetry', 'Control Systems', 'Hardware Protocols'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Computer Engineering',
  institution: 'High Institute of Engineering and Technology (BHI)',
  location: 'El Behira, Egypt',
  period: '2023 – 2027 (Expected)',
  status: 'Active Undergraduate • Computer Engineering',
  description:
    'Pursuing a 5-year engineering curriculum focused on modern software engineering, cross-platform mobile architectures, embedded microcontrollers, and computer network infrastructures.',
  coreAreas: [
    'Object-Oriented Programming (OOP) & Clean Code',
    'Data Structures & Algorithms',
    'Cross-Platform Mobile App Development',
    'Embedded Systems & Hardware Interfacing',
    'Database Management & SQL Systems',
    'Computer Networks & Distributed Systems',
  ],
  focusAreas: [
    {
      title: 'Algorithmic Efficiency',
      detail: 'Applying data structures and complexity thinking to keep Flutter widget trees lean and responsive at 60fps.',
    },
    {
      title: 'Hardware Connectivity',
      detail: 'Bridging C++ and embedded systems knowledge with Bluetooth Classic and IoT mobile controllers.',
    },
  ],
  achievements: [
    'Active member and contributor in student technology communities',
    'Participant in competitive programming & hackathon challenges',
    'Consistent strong academic standing in engineering coursework',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'khaleek-momen',
    title: 'Khaleek Momen',
    arabicTitle: 'خليك مؤمن',
    subtitle: 'Islamic Audio Hub',
    statusTag: 'Published on Google Play',
    badgeText: '100+ Users',
    description:
      'A comprehensive Islamic audio platform built with Flutter featuring Quran recitation, prayer times, Adhan scheduling, live radio, daily Azkar, and a Qibla compass with full Arabic/English localization.',
    tech: ['Flutter', 'Dart', 'Provider', 'Hive NoSQL'],
    features: [
      'Quran recitation with 100+ users',
      'Prayer times & Adhan scheduler',
      'Daily Azkar with interactive counters',
      'Qibla compass & live Islamic radio',
    ],
    tone: 'primary',
    image: `${import.meta.env.BASE_URL}khaleek-momen.webp`,
    imageAlt: 'Khaleek Momen (خليك مؤمن) Pixel 9 Pro app showcase by Momen Salman',
    visualType: 'khaleek',
    screenshots: [
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_01.webp`, caption: 'Your Daily Islamic Companion' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_02.webp`, caption: 'Accurate Prayer Times & Adhan' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_03.webp`, caption: 'Complete Offline Mushaf' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_04.webp`, caption: 'Top Reciters & Instant Search' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_05.webp`, caption: '47 Live Quran Radio Stations' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_06.webp`, caption: 'Morning, Evening & Sleep Azkar' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_07.webp`, caption: 'High-Precision Qibla Direction' },
      { src: `${import.meta.env.BASE_URL}projects/khaleek/screen_08.webp`, caption: 'Elegant Light & Dark Modes' },
    ],
    demo: 'https://play.google.com/store/apps/details?id=com.islamicaudiohub.islamic_audio_hub&pli=1',
    demoLabel: 'Google Play Store',
    footerMeta: 'Live on Android',
  },
  {
    id: 'iot-controller',
    title: 'Arduino Bluetooth Car (RC)',
    subtitle: 'Bluetooth Robotics Controller',
    statusTag: 'Published on Google Play',
    badgeText: 'Google Play • Bluetooth',
    description:
      'A published Flutter Bluetooth Classic controller for Arduino RC cars, robotics, and DIY IoT builds featuring an animated 3D Arduino car Onboarding flow, zero-latency D-Pad, 4-speed PWM gearbox, E-STOP safety cutoff, live Serial Terminal, Firebase Analytics & Crashlytics, and AdMob monetization.',
    tech: ['Flutter', 'Dart', 'Bluetooth', 'Firebase & AdMob'],
    features: [
      'Zero-latency D-Pad with 4-speed PWM gearbox',
      'Animated 4-step Onboarding with 3D Arduino car',
      'L298N wiring guide, Serial Terminal & C++ code',
      'Firebase Analytics, Crashlytics & AdMob ready',
    ],
    tone: 'secondary',
    image: `${import.meta.env.BASE_URL}iot-controller.webp`,
    imageAlt: 'Arduino Bluetooth Car (RC) Pixel 9 Pro showcase by Momen Salman',
    visualType: 'iot',
    screenshots: [
      { src: `${import.meta.env.BASE_URL}projects/iot/screen_01.webp`, caption: 'Control Deck' },
      { src: `${import.meta.env.BASE_URL}projects/iot/screen_02.webp`, caption: 'Expert Gear Mode' },
      { src: `${import.meta.env.BASE_URL}projects/iot/screen_03.webp`, caption: 'HC-05 & L298N Wiring' },
      { src: `${import.meta.env.BASE_URL}projects/iot/screen_04.webp`, caption: 'Arduino C++ Code' },
      { src: `${import.meta.env.BASE_URL}projects/iot/screen_05.webp`, caption: 'Custom Serial Terminal' },
    ],
    github: 'https://github.com/dev-momensalman/IOT_Controller',
    demo: 'https://play.google.com/store/apps/details?id=com.rccontroller.rc_controller',
    demoLabel: 'Google Play Store',
    footerMeta: 'Live on Android',
  },
  {
    id: 'presenter',
    title: 'Presenter',
    arabicTitle: 'ريموت كنترول للكمبيوتر',
    subtitle: 'Bluetooth HID Slide & PC Remote',
    statusTag: 'Closed Testing • Google Play',
    badgeText: 'Bluetooth HID • Zero PC App',
    description:
      'A native Bluetooth HID wireless presentation remote built with Flutter & Kotlin that turns Android phones into a slide clicker, stage timer, touchpad mouse, keyboard, and media controller — requiring zero PC software or Wi-Fi.',
    tech: ['Flutter', 'Kotlin', 'Bluetooth HID', 'AdMob'],
    features: [
      'Slide controls & circular stage timer (ad-free)',
      'Wireless touchpad mouse & phone keyboard',
      'Native Bluetooth HID (zero laptop software)',
      'Bilingual Arabic RTL / English + 4-step setup',
    ],
    tone: 'primary',
    image: `${import.meta.env.BASE_URL}presenter-app.webp`,
    imageAlt: 'Presenter (ريموت كنترول للكمبيوتر) wireless Bluetooth HID presentation remote app preview by Momen Salman',
    visualType: 'presenter',
    screenshots: [
      { src: `${import.meta.env.BASE_URL}projects/presenter/screen_01.webp`, caption: 'Slide Remote & Stage Timer' },
      { src: `${import.meta.env.BASE_URL}projects/presenter/screen_02.webp`, caption: 'Touchpad & Phone Keyboard' },
      { src: `${import.meta.env.BASE_URL}projects/presenter/screen_03.webp`, caption: 'Quick Shortcuts' },
      { src: `${import.meta.env.BASE_URL}projects/presenter/screen_04.webp`, caption: 'Media & Volume Control' },
      { src: `${import.meta.env.BASE_URL}projects/presenter/screen_05.webp`, caption: 'Bluetooth Pairing & Devices' },
      { src: `${import.meta.env.BASE_URL}projects/presenter/screen_06.webp`, caption: '4-Step Guided Onboarding' },
    ],
    demo: 'https://wa.me/201101029309?text=Hi%20Momen%2C%20I%27d%20like%20to%20join%20the%20Presenter%20closed%20beta%20on%20Google%20Play.%0AMy%20Google%20Play%20Gmail%3A%20%5BWrite%20your%20Gmail%20here%5D',
    demoLabel: 'Request Beta Access',
    demoNote: 'Closed Beta: Tap below and send your Google Play Gmail to receive your personal Play Store opt-in link.',
    footerMeta: 'Android • Native HID',
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    subtitle: 'Real-Time Weather',
    statusTag: 'REST API • BLoC',
    badgeText: 'BLoC Pattern',
    description:
      'A sleek weather application providing real-time atmospheric conditions and forecasts using the BLoC pattern for clean state management, REST API integration, and resilient error handling.',
    tech: ['Flutter', 'Dart', 'BLoC', 'REST API'],
    features: [
      'Real-time weather data fetching',
      'Location-based forecasts',
      'BLoC state management & Clean Architecture',
      'Graceful offline & API error handling',
    ],
    tone: 'primary',
    imageAlt: 'Weather App Flutter BLoC application preview by Momen Salman',
    visualType: 'weather',
    github: 'https://github.com/dev-momensalman/Weather_App',
    footerMeta: 'Clean Architecture',
  },
];

export interface CvQuickStat {
  value: string;
  label: string;
  tone: 'primary' | 'secondary' | 'tertiary' | 'terra';
}

export interface CvSkillGroup {
  category: string;
  items: string[];
}

export interface CvProjectSummary {
  title: string;
  badge: string;
  linkLabel?: string;
  linkUrl?: string;
  highlight: string;
}

export const CV_QUICK_OVERVIEW = {
  fullName: 'Momen Hassan Mohamed',
  title: 'Flutter and Cross-Platform Mobile App Developer',
  location: 'Red Sea, Egypt',
  documentMeta: 'ATS-Ready • 1 Page A4',
  quickStats: [
    { value: '2+ Years', label: 'Mobile Dev', tone: 'primary' },
    { value: '100+ Users', label: '2 Live + 1 Beta', tone: 'terra' },
    { value: '117 Tests', label: 'CI/CD Suite', tone: 'primary' },
    { value: '3 Certs', label: 'DEPI / MS / EETC', tone: 'secondary' },
  ] as CvQuickStat[],
  summaryBullets: [
    '2+ years building production Android & iOS applications using Flutter, Dart, Kotlin platform channels, and Cross-Platform Mobile Development best practices.',
    'Specialized in Feature-First Clean Architecture, BLoC, Cubit, Provider state management, Dio REST APIs, Firebase (Auth, Firestore, Analytics, Crashlytics, FCM), and offline-first Hive NoSQL persistence.',
    'Published Google Play developer with 2 live production apps (100+ active users) and 1 app in Closed Testing featuring Arabic RTL / English LTR Localization, Google AdMob monetization, and 9-month DEPI Flutter track graduation.',
    'Experienced with CI/CD (GitHub Actions), Unit & Widget Testing (117 automated tests), native Bluetooth (HID, Classic, BLE GATT), and certified in Power BI (Microsoft & MCIT) and SCADA Systems (EETC).',
  ],
  skills: [
    {
      category: 'Mobile & Architecture',
      items: ['Flutter 3.x', 'Dart (OOP, Null Safety)', 'Kotlin', 'Platform Channels', 'Clean Architecture', 'BLoC / Cubit', 'Provider', 'get_it DI', 'Localization (l10n)'],
    },
    {
      category: 'Backend, Cloud & Monetization',
      items: ['Firebase Crashlytics & Analytics', 'Firebase (Auth, Firestore, FCM)', 'Supabase', 'Google AdMob', 'REST API (Dio)', 'Hive NoSQL', 'SQLite', 'Unit & Widget Testing', 'GitHub Actions CI/CD'],
    },
    {
      category: 'Hardware, IoT & Release',
      items: ['Bluetooth HID', 'Bluetooth Classic', 'BLE (GATT)', 'Foreground Services', 'Embedded Systems', 'Google Play Console', 'R8/ProGuard', 'SCADA & Power BI'],
    },
  ] as CvSkillGroup[],
  experience: [
    {
      role: 'Mobile App Development Trainee (Flutter)',
      organization: 'Digital Egypt Pioneers Initiative (DEPI)',
      period: 'Nov 2025 – Jul 2026',
      location: 'Alexandria, Egypt (Hybrid)',
      highlight: '9-month intensive track; built 3+ modular Flutter apps with Clean Architecture, BLoC/Cubit, Hive, Firebase, and automated unit & widget tests.',
    },
    {
      role: 'Data Analyst Trainee (Power BI)',
      organization: 'Microsoft Egypt & MCIT – "Tawar We Ghayar"',
      period: 'Oct 2025',
      location: 'Remote, Egypt',
      highlight: '1-month intensive analytics training; built interactive Power BI dashboards and normalized SQL data models.',
    },
    {
      role: 'Operations, Control & Communication Trainee',
      organization: 'Egyptian Electricity Transmission Co. (EETC)',
      period: 'Jul – Aug 2025',
      location: 'Ismailia, Egypt',
      highlight: '2-month engineering training analyzing national grid SCADA systems, real-time telemetry, and industrial protocols.',
    },
  ],
  projects: [
    {
      title: 'Khaleek Momen – Islamic Audio Hub',
      badge: 'Google Play • 100+ Users',
      linkLabel: 'Google Play',
      linkUrl: 'https://play.google.com/store/apps/details?id=com.islamicaudiohub.islamic_audio_hub',
      highlight: '6+ core modules (Quran audio, Adhan, radio, Azkar, Qibla) with Arabic RTL / English LTR Localization and offline-first Hive NoSQL caching.',
    },
    {
      title: 'Presenter (ريموت كنترول للكمبيوتر) — Bluetooth HID Slide Remote',
      badge: 'Closed Testing • Kotlin & Flutter',
      linkLabel: 'Request Beta',
      linkUrl: 'https://wa.me/201101029309?text=Hi%20Momen%2C%20I%27d%20like%20to%20join%20the%20Presenter%20closed%20beta%20on%20Google%20Play.%0AMy%20Google%20Play%20Gmail%3A%20%5BWrite%20your%20Gmail%20here%5D',
      highlight: 'Native Kotlin BluetoothHidDevice & Foreground Service bridge with Flutter: slide clicker, stage timer, touchpad, keyboard & media remote with zero PC software and AdMob.',
    },
    {
      title: 'Arduino Bluetooth Car (RC) — IoT Robotics Controller',
      badge: 'Google Play • Bluetooth Classic',
      linkLabel: 'Google Play',
      linkUrl: 'https://play.google.com/store/apps/details?id=com.rccontroller.rc_controller',
      highlight: 'Low-latency Bluetooth Classic controller with 4-speed PWM gearbox, E-STOP cutoff, live Serial Terminal, C++ Watchdog firmware, Firebase Analytics/Crashlytics & approved AdMob.',
    },
    {
      title: 'OBD Vision – Intelligent OBD-II Vehicle Diagnostics',
      badge: 'BLE GATT • 117 CI Tests',
      linkLabel: 'Landing Page & APK',
      linkUrl: 'https://dev-momensalman.github.io/obd-vision-landing/',
      highlight: '10-module Feature-First Clean Architecture Flutter app with ESP32 BLE GATT telemetry, Supabase Auth, and deterministic RuleEngine + AI inference.',
    },
  ] as CvProjectSummary[],
  education: {
    degree: 'Bachelor of Science in Computer Engineering (B.Sc.)',
    school: 'High Institute of Engineering and Technology (BHI) • El Behira, Egypt',
    period: 'Sep 2023 – Jun 2027 (Expected)',
    coursework: 'OOP, Clean Code, Data Structures & Algorithms, Cross-Platform Mobile Dev, Embedded Systems, SQL, Computer Networks.',
  },
};
