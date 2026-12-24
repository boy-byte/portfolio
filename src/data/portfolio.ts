export type CaseCategory =
  | 'All'
  | 'Video & Motion'
  | 'Social & Strategy'
  | 'Events & Brand'
  | 'Digital & Product';

export interface VideoDeliverable {
  id: string;
  title: string;
  aspect: 'landscape' | 'portrait';
  duration: string;
  format: string;
  videoSrc: string;
  posterSrc: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  organization: string;
  relationship: string;
  period: string;
  category: Exclude<CaseCategory, 'All'>;
  myRole: string;
  context: string;
  objective: string;
  execution: string;
  deliverablesSummary: string[];
  outcome: string;
  outcomeDocumented: boolean;
  tools: string[];
  logoSrc?: string;
  logoDarkBg?: boolean;
  videos: VideoDeliverable[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  position: string;
  period: string;
  isLeadership?: boolean;
  responsibilities: string[];
  skillsDemonstrated: string[];
  evidenceLabel: string;
  relatedCaseId?: string;
  logoSrc?: string;
  logoDarkBg?: boolean;
}

export interface ClientCollaboration {
  name: string;
  relationship: 'Client Project' | 'Freelance Engagement' | 'Agency / Media Collaboration' | 'Leadership Role' | 'Internship';
  logoSrc?: string;
  logoDarkBg?: boolean;
}

export interface CapabilityGroup {
  id: string;
  label: string;
  summary: string;
  items: string[];
  evidenceNote: string;
}

export interface LeadershipInitiative {
  id: string;
  name: string;
  role: string;
  period: string;
  status: string;
  description: string;
  actions: string[];
  logoSrc?: string;
  logoDarkBg?: boolean;
  relatedCaseId?: string;
}

export const PROFILE = {
  name: 'Rishikesh',
  shortName: 'Rishi',
  roleHeadline: 'Creative Strategist, Video Editor & Digital Content Specialist',
  disciplinesLine:
    'Video Editing | Graphic Design | Social Media Management | Digital Marketing',
  heroTitle: 'Creative thinking. Strategic content. Visual execution.',
  heroSummary:
    'I work across video production, graphic design, content strategy, and digital marketing to help brands, student communities, and founders communicate clearly.',
  availabilityText: 'Open to creative, content & digital marketing roles and select client projects',
  location: 'Visakhapatnam, India',
  email: 'viarishi@gmail.com',
  whatsappNumberDisplay: '+91 63058 49665',
  whatsappUrl:
    'https://wa.me/916305849665?text=Hi%20Rishikesh%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect.',
  instagramHandle: '@rish1kesh',
  instagramUrl: 'https://www.instagram.com/rish1kesh/',
  portraitSrc: '/assets/profile/rishi-portrait.webp',
  socialMitraLogoSrc: '/assets/logos/social-mitra.webp',
  education: {
    institution: 'GITAM University, Visakhapatnam',
    degree: 'B.Tech in Computer Science and Engineering',
    note: 'Technical coursework supports structured problem-solving, web interfaces, and digital product workflows alongside creative production.',
  },
  aboutParagraph:
    'I am a Computer Science and Engineering student at GITAM University, Visakhapatnam, working at the intersection of visual storytelling and digital strategy. Since starting video editing in 2020 and taking on freelance and leadership roles from 2023 onward, I have learned how to pair hands-on execution—editing, motion graphics, graphic design, and frontend collaboration—with practical content planning.',
};

export const CASE_CATEGORIES: CaseCategory[] = [
  'All',
  'Video & Motion',
  'Social & Strategy',
  'Events & Brand',
  'Digital & Product',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'score-with-chitti',
    slug: 'score-with-chitti',
    title: 'Score With Chitti — Short-Form Content & App Promotion',
    organization: 'Score With Chitti',
    relationship: 'Leadership Role',
    period: '2024 – Present',
    category: 'Social & Strategy',
    myRole: 'Video Editing Head',
    context:
      'A student-oriented digital platform and social media content operation requiring consistent short-form video output across campus announcements, explainers, and app promotions.',
    objective:
      'Maintain a repeatable editing pipeline that keeps visual quality, pacing, and brand consistency cohesive across ongoing social campaigns.',
    execution:
      'Directed video editing and short-form storytelling structure across campus announcements and app features: integrated 3D camera-tracked display text in campus reels, animated mobile UI screens, and cleaned dialogue audio.',
    deliverablesSummary: [
      '3D text-tracked campus reel (“Gitamites During Exams”)',
      'UI motion app carousel showcase',
      'Campus outreach brand opener',
    ],
    outcome:
      'Established continuous multi-format video production across reels and app campaigns. Specific view/conversion numbers are intentionally omitted pending documented analytics export.',
    outcomeDocumented: false,
    tools: ['Adobe After Effects', 'CapCut', 'Adobe Podcast'],
    logoSrc: '/assets/logos/marquee-04.webp',
    logoDarkBg: true,
    videos: [
      {
        id: 'gitamites-exams-reel',
        title: '“Gitamites During Exams” — 3D Tracked Reel',
        aspect: 'portrait',
        duration: '00:32',
        format: '9:16 · Campus Content',
        videoSrc: '/assets/projects/gitamites-exams-reel.mp4',
        posterSrc: '/assets/posters/gitamites-exams-reel.webp',
        caption: '3D camera-tracked typography integrated into live classroom footage.',
      },
      {
        id: 'chitti-app-motion',
        title: 'Mobile App UI Motion Carousel',
        aspect: 'portrait',
        duration: '00:21',
        format: '9:16 · UI Motion',
        videoSrc: '/assets/projects/chitti-app-motion.mp4',
        posterSrc: '/assets/posters/chitti-app-motion.webp',
        caption: 'Screen motion showcase built to communicate mobile product flows.',
      },
      {
        id: 'score-chitti-campus',
        title: 'Campus Outreach Opener',
        aspect: 'landscape',
        duration: '00:23',
        format: '16:9 · Brand Feature',
        videoSrc: '/assets/projects/score-chitti-campus.mp4',
        posterSrc: '/assets/posters/score-chitti-campus.webp',
        caption: 'Widescreen stylized opener with curved display titles.',
      },
    ],
  },
  {
    id: 'demo-collage-edit',
    slug: 'demo-collage-edit',
    title: 'Mixed-Media Collage Reel (“Loan Rejected?”) — Demo Edit',
    organization: 'Independent Demo / Spec Work',
    relationship: 'Demo Edit',
    period: 'Spec Study',
    category: 'Video & Motion',
    myRole: 'Video Editor & Motion Compositor',
    context:
      'Independent demo edit exploring high-contrast mixed-media collage pacing, paper cutouts, and hook framing for financial-style talking-head content.',
    objective:
      'Practice rapid visual storytelling hooks combining cutout illustrations, motion typography, and dialogue emphasis.',
    execution:
      'Composited paper cutouts, layered behind-subject cutouts, bold typographic openers, and tight sound design as a standalone demo piece (not affiliated with Score With Chitti).',
    deliverablesSummary: [
      'Mixed-media demo edit (“Loan Rejected?”)',
    ],
    outcome:
      'Completed as a standalone motion & retention demo edit in the portfolio archive.',
    outcomeDocumented: false,
    tools: ['Adobe After Effects', 'CapCut'],
    videos: [
      {
        id: 'score-app-collage',
        title: '“Loan Rejected?” — Mixed-Media Collage Demo',
        aspect: 'portrait',
        duration: '00:40',
        format: '9:16 · Demo Edit',
        videoSrc: '/assets/projects/score-app-collage.mp4',
        posterSrc: '/assets/posters/score-app-collage.webp',
        caption: 'Independent mixed-media paper-cutout demo edit (not affiliated with Score With Chitti).',
      },
    ],
  },
  {
    id: 'social-mitra',
    slug: 'social-mitra',
    title: 'Social Mitra — Student Community & Digital Platform',
    organization: 'Social Mitra Student Community',
    relationship: 'Leadership & Independent Initiative',
    period: 'Ongoing',
    category: 'Digital & Product',
    myRole: 'Video Editing Head & Community Builder',
    context:
      'A student community initiative created to connect students through shared content, peer collaboration, and a dedicated digital platform.',
    objective:
      'Lead community video communication while shaping brand identity and digital product concepts for the Social Mitra website.',
    execution:
      'Overseeing video editing direction for community media alongside brand alignment and website/platform structure planning.',
    deliverablesSummary: [
      'Video editing direction for student community communications',
      'Brand symbol alignment and visual presentation',
      'Social Mitra website & digital platform architecture (in active development)',
    ],
    outcome:
      'Initiative and digital platform are currently under active development; adoption metrics are not overstated or claimed prior to full rollout.',
    outcomeDocumented: false,
    tools: ['Adobe After Effects', 'Figma', 'Canva', 'HTML/CSS/JS'],
    logoSrc: '/assets/logos/social-mitra.webp',
    logoDarkBg: false,
    videos: [],
  },
  {
    id: 'gitam-athletics-events',
    slug: 'gitam-athletics-events',
    title: 'GITAM Athletics Club & Campus Event Media',
    organization: 'GITAM Athletics Club / Campus Events',
    relationship: 'Campus Media Leadership',
    period: 'AY 2025 – 2026',
    category: 'Events & Brand',
    myRole: 'Head of Media (GITAM Athletics Club) & Lead Event Editor',
    context:
      'University athletic programs and large-scale campus events require coordinated coverage, fast turnaround highlights, and clear visual branding.',
    objective:
      'Direct media coverage workflows and produce event recap films and promotional visuals tailored for student audiences.',
    execution:
      'Coordinated content schedules, managed visual communication for athletic initiatives, and edited widescreen event recaps (such as the GUSAC Carnival campus film) combining live crowd energy with beat-matched pacing and color grading.',
    deliverablesSummary: [
      'Event coverage direction & content coordination',
      'Widescreen campus event highlight edit (16:9)',
      'Promotional social media creatives',
    ],
    outcome:
      'Delivered cohesive event media workflows and published recap films for campus audiences.',
    outcomeDocumented: false,
    tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Canva'],
    videos: [
      {
        id: 'gusac-carnival',
        title: 'GUSAC Carnival — Campus Event Film',
        aspect: 'landscape',
        duration: '00:40',
        format: '16:9 · Event Highlight',
        videoSrc: '/assets/projects/gusac-carnival.mp4',
        posterSrc: '/assets/posters/gusac-carnival.webp',
        caption: 'Rhythmic campus event recap with warm grading and live sound transition.',
      },
    ],
  },
  {
    id: 'webbheads-crm',
    slug: 'webbheads-crm',
    title: 'WebbHeads — CRM & Client Portal Workflows',
    organization: 'WebbHeads',
    relationship: 'Web Development Internship',
    period: 'Internship',
    category: 'Digital & Product',
    myRole: 'Web Development Intern',
    context:
      'Software and agency workflows require structured CRM interfaces and clear client collaboration portals to manage deliverables.',
    objective:
      'Support frontend implementation and explore client collaboration portal flows for web-based product management.',
    execution:
      'Worked on a CRM project contributing frontend UI structure, layout workflows, and interactive client portal interface concepts.',
    deliverablesSummary: [
      'CRM interface components & workflow layouts',
      'Client collaboration portal concepts',
      'Frontend implementation exposure',
    ],
    outcome:
      'Gained practical web product and frontend workflow experience bridging creative clarity with technical execution. Internal CRM code and client screens remain private.',
    outcomeDocumented: false,
    tools: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    logoSrc: '/assets/logos/marquee-07.webp',
    logoDarkBg: true,
    videos: [],
  },
  {
    id: 'foodex-avani-storytelling',
    slug: 'foodex-avani-storytelling',
    title: 'Foodex & Avani Organics — Brand & Social Reels',
    organization: 'Foodex & Avani Organics',
    relationship: 'Client Engagements',
    period: 'Freelance',
    category: 'Video & Motion',
    myRole: 'Freelance Video Editor & Content Creator',
    context:
      'Consumer food and organic brands needed authentic, approachable vertical reels to explain their offerings and highlight founder presence.',
    objective:
      'Turn raw storefront and field footage into clear, engaging stories suited for Instagram Reels.',
    execution:
      'Edited a monochrome founder documentary piece for Foodex with balanced dialogue leveling, and created educational market/garden reels for Avani Organics using depth-layered hook headlines and motion callouts.',
    deliverablesSummary: [
      'Monochrome founder story reel (Foodex)',
      'Garden FAQ reel with layered title hooks (Avani Organics)',
      'Produce market motion explainer (Avani Organics)',
    ],
    outcome:
      'Delivered platform-ready brand reels across documentary and educational short-form formats.',
    outcomeDocumented: false,
    tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'CapCut', 'Adobe Podcast'],
    logoSrc: '/assets/logos/marquee-02.webp',
    logoDarkBg: false,
    videos: [
      {
        id: 'foodex-founder-story',
        title: 'Inside Foodex — Monochrome Brand Story',
        aspect: 'portrait',
        duration: '01:15',
        format: '9:16 · Brand Storytelling',
        videoSrc: '/assets/projects/foodex-founder-story.mp4',
        posterSrc: '/assets/posters/foodex-founder-story.webp',
        caption: 'In-store founder narrative styled in monochrome with clean dialogue polish.',
      },
      {
        id: 'avani-organics-faq',
        title: 'Avani Organics — Garden FAQ Reel',
        aspect: 'portrait',
        duration: '00:35',
        format: '9:16 · Social Reel',
        videoSrc: '/assets/projects/avani-organics-faq.mp4',
        posterSrc: '/assets/posters/avani-organics-faq.webp',
        caption: 'Creator-led organic product reel with layered hook typography.',
      },
      {
        id: 'avani-organics-motion',
        title: 'Avani Organics — Produce Market Motion Edit',
        aspect: 'portrait',
        duration: '00:31',
        format: '9:16 · Motion & Storytelling',
        videoSrc: '/assets/projects/avani-organics-motion.mp4',
        posterSrc: '/assets/posters/avani-organics-motion.webp',
        caption: 'Visual callouts paired with on-location market footage.',
      },
    ],
  },
  {
    id: 'commercial-brand-promos',
    slug: 'commercial-brand-promos',
    title: 'Fastzo, Jackfroast & The Biking Store — Promotional Reels',
    organization: 'Fastzo / Jackfroast / The Biking Store Vizag',
    relationship: 'Freelance Client Engagements',
    period: 'Freelance',
    category: 'Events & Brand',
    myRole: 'Freelance Video Editor',
    context:
      'Regional retail and mobility/delivery brands needed crisp, energetic promotional videos built for quick social comprehension.',
    objective:
      'Hook viewers within the opening seconds while keeping brand messaging legible and naturally paced.',
    execution:
      'Built masked outdoor title composites behind moving talent for Fastzo, warm walk-and-talk retail edits for Jackfroast, and clean lavalier-polishing storefront edits for The Biking Store Vizag.',
    deliverablesSummary: [
      'Street promo reel with masked typography (Fastzo)',
      'In-store lifestyle promo (Jackfroast)',
      'Storefront gear spotlight reel (The Biking Store Vizag)',
    ],
    outcome:
      'Delivered vertical promotional edits ready for brand social channels.',
    outcomeDocumented: false,
    tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'CapCut', 'Adobe Podcast'],
    logoSrc: '/assets/logos/marquee-01.webp',
    logoDarkBg: true,
    videos: [
      {
        id: 'fastzo-brand-reel',
        title: 'Fastzo — Campus Street Promo',
        aspect: 'portrait',
        duration: '00:39',
        format: '9:16 · Promotional Reel',
        videoSrc: '/assets/projects/fastzo-brand-reel.mp4',
        posterSrc: '/assets/posters/fastzo-brand-reel.webp',
        caption: 'Masked kinetic titles tracked behind moving presenter.',
      },
      {
        id: 'jack-frost-promo',
        title: 'Jackfroast — Retail Lifestyle Promo',
        aspect: 'portrait',
        duration: '00:35',
        format: '9:16 · Brand Promo',
        videoSrc: '/assets/projects/jack-frost-promo.mp4',
        posterSrc: '/assets/posters/jack-frost-promo.webp',
        caption: 'Warm-graded walk-and-talk brand reel.',
      },
      {
        id: 'biking-store-vizag',
        title: 'The Biking Store Vizag — Gear Spotlight',
        aspect: 'portrait',
        duration: '00:34',
        format: '9:16 · Storefront Reel',
        videoSrc: '/assets/projects/biking-store-vizag.mp4',
        posterSrc: '/assets/posters/biking-store-vizag.webp',
        caption: 'Tightly paced presenter reel with audio cleanup.',
      },
    ],
  },
  {
    id: 'whyusmedia-motion-craft',
    slug: 'whyusmedia-motion-craft',
    title: 'WhyUsMedia & Motion / Retention Craft Studies',
    organization: 'WhyUsMedia & Independent Studies',
    relationship: 'Freelance Collaboration (2023–2025) & Independent',
    period: '2023 – 2025',
    category: 'Video & Motion',
    myRole: 'Freelance Video Editor & Motion Designer',
    context:
      'Agency deliverables and focused motion studies requiring crisp typography animation, 3D visual hooks, and retention-driven pacing.',
    objective:
      'Demonstrate versatility across studio podcast cuts, kinetic UI motion, 3D scene hooks, and outdoor cinematic rhythm.',
    execution:
      'Created 3D visual opening hooks for WhyUsMedia, editorial serif podcast cuts, radial UI kinetic teasers, talking-head caption edits, and outdoor travel films.',
    deliverablesSummary: [
      '3D visual hook (WhyUsMedia)',
      'Studio podcast editorial edit (“Perfectionism”)',
      'UI kinetic typography study',
      'Outdoor river cinematic edit & talking-head caption demo',
    ],
    outcome:
      'Expanded production range across agency turnarounds and motion-led storytelling.',
    outcomeDocumented: false,
    tools: ['Adobe After Effects', 'Adobe Premiere Pro', 'CapCut'],
    logoSrc: '/assets/logos/marquee-08.webp',
    logoDarkBg: true,
    videos: [
      {
        id: 'studio-perfectionism-reel',
        title: '“Perfectionism” — Studio Podcast Edit',
        aspect: 'portrait',
        duration: '00:33',
        format: '9:16 · Editorial Reel',
        videoSrc: '/assets/projects/studio-perfectionism-reel.mp4',
        posterSrc: '/assets/posters/studio-perfectionism-reel.webp',
        caption: 'Clean white-cyc studio reel with editorial typography and tight pacing.',
      },
      {
        id: 'saas-kinetic-promo',
        title: 'Kinetic UI & Motion Typography Study',
        aspect: 'landscape',
        duration: '00:10',
        format: '16:9 · Motion Graphics',
        videoSrc: '/assets/projects/saas-kinetic-promo.mp4',
        posterSrc: '/assets/posters/saas-kinetic-promo.webp',
        caption: 'Layered UI motion pills and smooth easing study.',
      },
      {
        id: 'why-us-media-motion',
        title: 'WhyUsMedia — 3D Visual Hook',
        aspect: 'portrait',
        duration: '00:07',
        format: '9:16 · Motion Hook',
        videoSrc: '/assets/projects/why-us-media-motion.mp4',
        posterSrc: '/assets/posters/why-us-media-motion.webp',
        caption: 'Atmospheric 3D chess opening visual for agency short-form.',
      },
      {
        id: 'treksome-river-film',
        title: '“Treksome Presents” — Outdoor River Edit',
        aspect: 'portrait',
        duration: '00:40',
        format: '9:16 · Cinematic Edit',
        videoSrc: '/assets/projects/treksome-river-film.mp4',
        posterSrc: '/assets/posters/treksome-river-film.webp',
        caption: 'Music-driven outdoor travel reel with title compositing.',
      },
      {
        id: 'talking-head-captions',
        title: 'Talking-Head Retention & Kinetic Captions',
        aspect: 'portrait',
        duration: '00:19',
        format: '9:16 · Retention Edit',
        videoSrc: '/assets/projects/talking-head-captions.mp4',
        posterSrc: '/assets/posters/talking-head-captions.webp',
        caption: 'Emphasis caption animation and vocal presence polish.',
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: 'exp-gitam',
    organization: 'GITAM Athletics Club',
    position: 'Head of Media',
    period: 'Academic Year 2025 – 2026',
    isLeadership: true,
    responsibilities: [
      'Media leadership and creative direction for university athletic activities.',
      'Event media production and on-ground content coordination.',
      'Visual communication for events, fixtures, and campaigns.',
    ],
    skillsDemonstrated: ['Creative Direction', 'Event Production', 'Content Coordination'],
    evidenceLabel: 'Campus Event Media Case Study',
    relatedCaseId: 'gitam-athletics-events',
  },
  {
    id: 'exp-chitti',
    organization: 'Score With Chitti',
    position: 'Video Editing Head',
    period: '2024 – Present',
    isLeadership: true,
    responsibilities: [
      'Video editing and short-form content production across social channels.',
      'Maintaining creative consistency across campaigns and reels.',
      'Supporting digital promotions and app awareness campaigns.',
    ],
    skillsDemonstrated: ['Short-Form Strategy', 'Motion Graphics', 'Audio & Pacing'],
    evidenceLabel: '3 Playable Video Deliverables',
    relatedCaseId: 'score-with-chitti',
    logoSrc: '/assets/logos/marquee-04.webp',
    logoDarkBg: true,
  },
  {
    id: 'exp-social-mitra',
    organization: 'Social Mitra Student Community',
    position: 'Video Editing Head',
    period: 'Ongoing Initiative',
    isLeadership: true,
    responsibilities: [
      'Leading video editing direction for student community storytelling.',
      'Contributing to community brand identity and Social Mitra website concepts.',
    ],
    skillsDemonstrated: ['Community Building', 'Brand Visuals', 'Product Thinking'],
    evidenceLabel: 'Social Mitra Initiative',
    relatedCaseId: 'social-mitra',
    logoSrc: '/assets/logos/social-mitra.webp',
    logoDarkBg: false,
  },
  {
    id: 'exp-webbheads',
    organization: 'WebbHeads',
    position: 'Web Development Intern',
    period: 'Internship',
    responsibilities: [
      'Worked on a CRM project with hands-on frontend development exposure.',
      'Explored client collaboration portal concepts and website interfaces.',
      'Structured digital product workflows alongside engineering tasks.',
    ],
    skillsDemonstrated: ['Frontend Interfaces', 'CRM Workflows', 'HTML / CSS / JS'],
    evidenceLabel: 'WebbHeads CRM Case Study',
    relatedCaseId: 'webbheads-crm',
    logoSrc: '/assets/logos/marquee-07.webp',
    logoDarkBg: true,
  },
  {
    id: 'exp-whyusmedia',
    organization: 'WhyUsMedia',
    position: 'Freelance Video Editor',
    period: '2023 – 2025',
    responsibilities: [
      'Delivered freelance video editing and motion-led hooks for agency projects.',
      'Adapted cuts to client briefs and tight social publishing schedules.',
    ],
    skillsDemonstrated: ['Motion Hooks', 'Client Turnaround', 'Short-Form Editing'],
    evidenceLabel: 'WhyUsMedia 3D Hook',
    relatedCaseId: 'whyusmedia-motion-craft',
    logoSrc: '/assets/logos/marquee-08.webp',
    logoDarkBg: true,
  },
  {
    id: 'exp-freelance',
    organization: 'Freelance Creative Professional',
    position: 'Video Editor, Designer & Content Specialist',
    period: '2023 – Present',
    responsibilities: [
      'Produced video edits, graphic design, social media creatives, and promotional content.',
      'Aligned visual storytelling with brand communication goals across diverse clients.',
    ],
    skillsDemonstrated: ['Graphic Design', 'Brand Communication', 'Campaign Execution'],
    evidenceLabel: 'Client Reels & Campaigns',
    relatedCaseId: 'foodex-avani-storytelling',
  },
  {
    id: 'exp-roxterm',
    organization: 'Roxterm',
    position: 'Founder / Creative Operator',
    period: '2020 – Present',
    responsibilities: [
      'Started editing-focused social media work in 2020.',
      'Built practical skill in rhythm, visual experimentation, and audience-oriented content.',
    ],
    skillsDemonstrated: ['Rhythm & Pacing', 'Creative Experimentation', 'Visual Storytelling'],
    evidenceLabel: 'Foundational Editing Craft',
  },
];

export const CLIENT_EXPOSURE: ClientCollaboration[] = [
  { name: 'Avani Organics', relationship: 'Client Project', logoSrc: '/assets/logos/marquee-03.webp', logoDarkBg: false },
  { name: 'Foodex', relationship: 'Client Project', logoSrc: '/assets/logos/marquee-02.webp', logoDarkBg: false },
  { name: 'Fastzo', relationship: 'Freelance Engagement', logoSrc: '/assets/logos/marquee-01.webp', logoDarkBg: true },
  { name: 'Jackfroast', relationship: 'Client Project', logoSrc: '/assets/logos/marquee-06.webp', logoDarkBg: false },
  { name: 'WebbHeads', relationship: 'Internship', logoSrc: '/assets/logos/marquee-07.webp', logoDarkBg: true },
  { name: 'WhyUsMedia', relationship: 'Agency / Media Collaboration', logoSrc: '/assets/logos/marquee-08.webp', logoDarkBg: true },
  { name: 'Score With Chitti', relationship: 'Leadership Role', logoSrc: '/assets/logos/marquee-04.webp', logoDarkBg: true },
  { name: 'Rioney Entertainments', relationship: 'Client Project', logoSrc: '/assets/logos/marquee-05.webp', logoDarkBg: false },
  { name: 'Creative Visuals Marketing Agency', relationship: 'Agency / Media Collaboration', logoSrc: '/assets/logos/marquee-09.webp', logoDarkBg: true },
  { name: 'My Longevity Guide', relationship: 'Freelance Engagement' },
  { name: 'The Biking Store Vizag', relationship: 'Client Project' },
  { name: 'Anantha Poolla Foundation', relationship: 'Freelance Engagement' },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'creative-production',
    label: 'Creative Production',
    summary: 'End-to-end video editing, motion graphics, and audio-visual pacing for short-form and widescreen formats.',
    items: [
      'Adobe After Effects',
      'CapCut',
      'Adobe Premiere Pro',
      'Motion graphics',
      'Video editing',
      'Short-form storytelling',
    ],
    evidenceNote: 'Demonstrated across 14+ playable project deliverables in Selected Work.',
  },
  {
    id: 'visual-design',
    label: 'Visual Design',
    summary: 'Clear typographic hierarchy, social creatives, and structured layout communication.',
    items: [
      'Canva',
      'Figma',
      'Graphic design',
      'Typography',
      'Layout design',
      'Branding',
      'Social media creatives',
    ],
    evidenceNote: 'Applied across Score With Chitti, GITAM Athletics, and Social Mitra brand visuals.',
  },
  {
    id: 'digital-strategy',
    label: 'Digital Strategy',
    summary: 'Connecting visual production to audience retention, campaign timing, and platform objectives.',
    items: [
      'Content planning',
      'Social media management',
      'Campaign execution',
      'Digital promotions',
      'Audience engagement',
      'Creative direction',
    ],
    evidenceNote: 'Executed in leadership roles at GITAM Athletics Club and Score With Chitti.',
  },
  {
    id: 'digital-product',
    label: 'Digital Product Development',
    summary: 'Technical foundation in modern interfaces, CRM workflows, and rapid portfolio/platform builds.',
    items: [
      'Figma',
      'Framer',
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Supabase',
    ],
    evidenceNote: 'Grounded in WebbHeads CRM internship, Framer site build, and Social Mitra web work.',
  },
];

export const LEADERSHIP_INITIATIVES: LeadershipInitiative[] = [
  {
    id: 'lead-social-mitra',
    name: 'Social Mitra Student Community',
    role: 'Video Editing Head & Community Builder',
    period: 'Active Initiative',
    status: 'In Active Development',
    description:
      'Student community initiative combining visual storytelling, peer engagement, brand identity, and the Social Mitra digital platform.',
    actions: [
      'Leading video editing direction for student community media.',
      'Building community brand recognition around the Social Mitra identity.',
      'Structuring website & digital platform workflows (in active development).',
    ],
    logoSrc: '/assets/logos/social-mitra.webp',
    logoDarkBg: false,
    relatedCaseId: 'social-mitra',
  },
  {
    id: 'lead-gitam',
    name: 'GITAM Athletics Club',
    role: 'Head of Media',
    period: 'Academic Year 2025–26',
    status: 'Campus Leadership',
    description:
      'Directed club media operations, live athletic event documentation, and visual communication for university campaigns.',
    actions: [
      'Coordinated event media teams and coverage schedules.',
      'Directed promotional video output and social media creatives.',
    ],
    relatedCaseId: 'gitam-athletics-events',
  },
  {
    id: 'lead-chitti',
    name: 'Score With Chitti',
    role: 'Video Editing Head',
    period: '2024 – Present',
    status: 'Ongoing Operations',
    description:
      'Owning video editing standards, short-form storytelling structure, and app promotion creative consistency.',
    actions: [
      'Delivered recurring reels, collage explainers, and motion UI showcases.',
      'Aligned video output with ongoing social operations and marketing campaigns.',
    ],
    logoSrc: '/assets/logos/marquee-04.webp',
    logoDarkBg: true,
    relatedCaseId: 'score-with-chitti',
  },
  {
    id: 'lead-roxterm',
    name: 'Roxterm',
    role: 'Founder / Creative Operator',
    period: '2020 – Present',
    status: 'Independent Creative Origin',
    description:
      'Started editing-focused social media content in 2020, building hands-on proficiency in rhythm, sound sync, and audience retention.',
    actions: [
      'Experimented continuously with pacing, transitions, and visual hooks.',
      'Laid the creative foundation that scaled into freelance and leadership roles.',
    ],
  },
];

export const LOGO_DIMENSIONS: Record<string, readonly [number, number]> = {
  '/assets/logos/marquee-01.webp': [280, 80],
  '/assets/logos/marquee-02.webp': [280, 218],
  '/assets/logos/marquee-03.webp': [280, 102],
  '/assets/logos/marquee-04.webp': [280, 134],
  '/assets/logos/marquee-05.webp': [280, 316],
  '/assets/logos/marquee-06.webp': [280, 264],
  '/assets/logos/marquee-07.webp': [259, 238],
  '/assets/logos/marquee-08.webp': [280, 270],
  '/assets/logos/marquee-09.webp': [280, 184],
  '/assets/logos/social-mitra.webp': [96, 92],
};

export function getLogoSize(src?: string): readonly [number, number] {
  return (src ? LOGO_DIMENSIONS[src] : undefined) ?? [280, 180];
}

export function getPosterThumbSrc(posterSrc: string): string {
  return posterSrc.replace(/\.webp$/, '-sm.webp');
}

export function getPosterSize(
  aspect: 'landscape' | 'portrait',
  _posterSrc: string,
  thumb = false
): readonly [number, number] {
  if (aspect === 'landscape') return thumb ? [280, 158] : [800, 450];
  return thumb ? [220, 392] : [540, 960];
}
