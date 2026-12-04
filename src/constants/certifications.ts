import ccieBadge from '../assets/certs/ccie.png';
import ccnaBadge from '../assets/certs/ccna.png';
import ccnpBadge from '../assets/certs/ccnp.png';
import aPlusBadge from '../assets/certs/comptia-a-plus.png';
import networkPlusBadge from '../assets/certs/comptia-network-plus.png';
import { brand } from './theme';

export type CertVendor = 'Cisco' | 'CompTIA';

export interface CertExamInfo {
  examCodes: string[];
  deliveredBy: string;
  format: string;
  note: string;
}

export interface ExamDomain {
  name: string;
  /** Percentage of the exam. */
  weight: number;
}

export interface ExamBlueprint {
  title: string;
  details: string;
  domains: ExamDomain[];
}

export interface CertFaq {
  question: string;
  answer: string;
}

export interface Certification {
  slug: string;
  vendor: CertVendor;
  name: string;
  shortName: string;
  badge: string;
  level: string;
  tagline: string;
  duration: string;
  overview: string;
  whoShouldTake: string[];
  prerequisites: string[];
  skillsLearned: string[];
  careerOpportunities: string[];
  examInfo: CertExamInfo;
  /** Published domain weightings, one entry per exam (or exam version). */
  blueprints: ExamBlueprint[];
  prepTips: string[];
  faqs: CertFaq[];
  salaryInsight: string;
}

export const certifications: Certification[] = [
  {
    slug: 'ccna',
    vendor: 'Cisco',
    name: 'Cisco Certified Network Associate (CCNA)',
    shortName: 'CCNA',
    badge: ccnaBadge,
    level: 'Associate',
    tagline: 'The foundational credential for networking careers.',
    duration: '8-12 weeks',
    overview:
      'CCNA validates a broad range of fundamentals for IT careers with a single exam, 200-301. The current v1.1 exam covers network fundamentals, network access, IP connectivity, IP services, security fundamentals, and automation and programmability. Cisco is replacing it with v2.0 on 3 February 2027, which adds more troubleshooting and AI in network operations.',
    whoShouldTake: [
      'Aspiring network technicians and administrators',
      'IT support staff looking to specialize in networking',
      'Computer science / IT students building job-ready skills',
      'Career changers entering the technology sector',
    ],
    prerequisites: [
      'No formal prerequisite certification is required',
      'Basic computer literacy is recommended',
      'Familiarity with fundamental IT concepts is helpful but not mandatory',
    ],
    skillsLearned: [
      'Network components, topologies, and IPv4/IPv6 addressing and subnetting',
      'VLANs, trunking, EtherChannel, and Rapid PVST+ Spanning Tree',
      'Static routing, OSPF, and first hop redundancy protocols',
      'IP services including NAT, NTP, DHCP, DNS, SNMP, and syslog',
      'Access control lists, Layer 2 security, VPN concepts, and AAA',
      'Wireless principles, architectures, and security',
      'Automation, REST APIs, Ansible, and AI in network operations',
    ],
    careerOpportunities: [
      'Network Administrator',
      'Network Support Technician',
      'Network Engineer',
      'Network Support Engineer',
      'Sales Engineer / Account Manager',
    ],
    examInfo: {
      examCodes: ['200-301 CCNA'],
      deliveredBy: 'Pearson VUE',
      format: 'One 120-minute exam: multiple choice, drag and drop, and other question types',
      note: "The last test date for v1.1 is 2 February 2027 and v2.0 testing starts on 3 February 2027. Confirm dates and local pricing on Cisco's site before booking.",
    },
    blueprints: [
      {
        title: '200-301 CCNA v1.1 (last test date: 2 February 2027)',
        details: '120 minutes · US$300 list price',
        domains: [
          { name: 'Network Fundamentals', weight: 20 },
          { name: 'Network Access', weight: 20 },
          { name: 'IP Connectivity', weight: 25 },
          { name: 'IP Services', weight: 10 },
          { name: 'Security Fundamentals', weight: 15 },
          { name: 'Automation and Programmability', weight: 10 },
        ],
      },
      {
        title: '200-301 CCNA v2.0 (testing from 3 February 2027)',
        details: '120 minutes',
        domains: [
          { name: 'Network Infrastructure and Connectivity', weight: 25 },
          { name: 'Switching and Network Access', weight: 25 },
          { name: 'IP Routing', weight: 20 },
          { name: 'Network Services and Security', weight: 20 },
          { name: 'AI, and Network Operations and Management', weight: 10 },
        ],
      },
    ],
    prepTips: [
      "Decide early which version you will sit, then study from that version's exam topics",
      'Follow the Networking Academy path: Introduction to Networks; Switching, Routing, and Wireless Essentials; Enterprise Networking, Security, and Automation',
      'Get hands-on with Cisco Packet Tracer or real/virtual lab gear early',
      "Practice subnetting until it's automatic",
    ],
    faqs: [
      {
        question: 'Should I take v1.1 or wait for v2.0?',
        answer:
          'If you can be exam-ready by 2 February 2027, you can still sit v1.1. Otherwise, prepare for v2.0.',
      },
      {
        question: 'Do I need prior IT experience to start CCNA?',
        answer:
          'No. CCNA is designed as an entry point. Motivated beginners succeed with consistent study and hands-on lab practice.',
      },
      {
        question: 'Can I study part-time while working?',
        answer:
          'Yes, Hyperion offers flexible evening and weekend class schedules alongside self-paced study resources.',
      },
    ],
    salaryInsight:
      'Entry-to-mid level networking roles requiring CCNA generally command competitive local IT-sector salaries, with variation by country, employer, and experience.',
  },
  {
    slug: 'ccnp',
    vendor: 'Cisco',
    name: 'Cisco Certified Network Professional (CCNP) Enterprise',
    shortName: 'CCNP Enterprise',
    badge: ccnpBadge,
    level: 'Professional',
    tagline: 'Enterprise core plus advanced routing: ENCOR and ENARSI.',
    duration: '3-6 months',
    overview:
      'CCNP Enterprise requires two exams: a core exam and a concentration exam. Our track pairs the core, 350-401 ENCOR (enterprise network core technologies), with the 300-410 ENARSI concentration (enterprise advanced routing and services). Each exam you pass also earns its own Cisco Certified Specialist certification.',
    whoShouldTake: [
      'Network administrators ready to move into engineering roles',
      'CCNA holders seeking career advancement',
      'IT professionals specializing in enterprise infrastructure',
    ],
    prerequisites: [
      'No formal prerequisite certification is enforced by Cisco',
      'Solid working knowledge of CCNA-level topics is strongly recommended',
      '3+ years of hands-on networking experience is typical',
    ],
    skillsLearned: [
      'Enterprise network architecture and virtualization',
      'Advanced troubleshooting of EIGRP, OSPF, and BGP, including redistribution and path control',
      'VPN technologies: MPLS Layer 3 VPN and DMVPN',
      'Infrastructure security: AAA, access control lists, uRPF, and control plane policing',
      'Infrastructure services and assurance: SNMP, logging, DHCP, IP SLA, and NetFlow',
      'Network automation and AI',
    ],
    careerOpportunities: [
      'Senior Network Engineer',
      'Network Design Engineer',
      'Systems Engineer',
      'Network Operations Engineer',
    ],
    examInfo: {
      examCodes: ['350-401 ENCOR (core)', '300-410 ENARSI (concentration)'],
      deliveredBy: 'Pearson VUE',
      format: 'Two exams: ENCOR (120 minutes) and ENARSI (90 minutes)',
      note: 'ENCOR is also the qualifying exam for the CCIE Enterprise lab exams. Confirm current exam topics and local pricing with Cisco before booking.',
    },
    blueprints: [
      {
        title: '350-401 ENCOR v1.2 (core)',
        details: '120 minutes · US$400 list price',
        domains: [
          { name: 'Architecture', weight: 15 },
          { name: 'Virtualization', weight: 10 },
          { name: 'Infrastructure', weight: 30 },
          { name: 'Network Assurance', weight: 10 },
          { name: 'Security', weight: 20 },
          { name: 'Automation and Artificial Intelligence', weight: 15 },
        ],
      },
      {
        title: '300-410 ENARSI v1.1 (concentration)',
        details: '90 minutes · US$300 list price',
        domains: [
          { name: 'Layer 3 Technologies', weight: 35 },
          { name: 'VPN Technologies', weight: 20 },
          { name: 'Infrastructure Security', weight: 20 },
          { name: 'Infrastructure Services', weight: 25 },
        ],
      },
    ],
    prepTips: [
      'Master CCNA fundamentals before starting CCNP',
      'Follow the Networking Academy courses CCNP Enterprise: Core Networking and CCNP Enterprise: Advanced Routing',
      'Build a home or virtual lab and practice troubleshooting, which ENARSI emphasizes',
      'Study automation and Python basics',
    ],
    faqs: [
      {
        question: 'Do I need to hold CCNA before attempting CCNP?',
        answer:
          'Cisco does not formally require it, but CCNA-level knowledge is foundational and strongly recommended.',
      },
      {
        question: 'How many exams does CCNP Enterprise require?',
        answer:
          'Two: the ENCOR core exam plus one concentration exam. Our track uses ENARSI.',
      },
    ],
    salaryInsight:
      'Professional-level Cisco certification holders typically earn a premium over associate-level peers, reflecting greater scope of responsibility.',
  },
  {
    slug: 'ccie',
    vendor: 'Cisco',
    name: 'Cisco Certified Internetwork Expert (CCIE) Enterprise Infrastructure',
    shortName: 'CCIE',
    badge: ccieBadge,
    level: 'Expert',
    tagline: 'The pinnacle of Cisco networking certification.',
    duration: '6-12+ months',
    overview:
      "CCIE is Cisco's expert-level certification. For CCIE Enterprise Infrastructure you pass the 350-401 ENCOR qualifying exam and then an 8-hour hands-on lab exam.",
    whoShouldTake: [
      'Senior network engineers with several years of experience',
      'CCNP holders aiming for the top tier of network engineering',
      'Architects responsible for large, complex network environments',
    ],
    prerequisites: [
      'No formal prerequisite certification required by Cisco',
      'Significant real-world experience is essential (commonly 5-7+ years)',
      'Deep comfort with CCNP-level topics',
    ],
    skillsLearned: [
      'Complex enterprise network design and optimization',
      'Advanced troubleshooting under time pressure',
      'Large-scale automation and orchestration',
      'Security, QoS, and multi-domain integration at expert level',
    ],
    careerOpportunities: [
      'Principal / Lead Network Engineer',
      'Network Architect',
      'Senior Infrastructure Consultant',
      'Technical Director (Networking)',
    ],
    examInfo: {
      examCodes: ['350-401 ENCOR (qualifying)', 'CCIE Enterprise Infrastructure v1.1 lab'],
      deliveredBy: 'Pearson VUE (qualifying exam) and Cisco (lab exam)',
      format: '120-minute qualifying exam (US$400 list price), then an 8-hour practical lab (US$1,600 list price)',
      note: 'The certification is valid for three years. Recertify with Continuing Education credits or by retaking exams.',
    },
    blueprints: [],
    prepTips: [
      'Do not attempt CCIE without solid CCNP-level mastery',
      'Build extensive lab time, this exam is overwhelmingly hands-on',
      'Study real-world failure scenarios, not just textbook configurations',
    ],
    faqs: [
      {
        question: 'How difficult is the CCIE lab exam?',
        answer:
          'Widely regarded as one of the most demanding IT certification exams in the world.',
      },
    ],
    salaryInsight:
      'CCIE holders are typically among the highest-compensated network engineering professionals in their market.',
  },
  {
    slug: 'comptia-a-plus',
    vendor: 'CompTIA',
    name: 'CompTIA A+',
    shortName: 'A+',
    badge: aPlusBadge,
    level: 'Core',
    tagline: 'The industry standard for launching an IT career.',
    duration: '6-10 weeks',
    overview:
      'CompTIA A+ (V15) validates the skills for IT support roles across two exams. Core 1 covers mobile devices, networking, hardware, virtualization and cloud, and troubleshooting. Core 2 covers operating systems, security, software troubleshooting, and operational procedures.',
    whoShouldTake: [
      'Newcomers to IT support and help-desk roles',
      'Students seeking a widely-recognized entry credential',
      'Career changers moving into technology',
    ],
    prerequisites: [
      'No formal prerequisites',
      'CompTIA recommends 12 months of hands-on experience in an IT support specialist role',
    ],
    skillsLearned: [
      'Installing, configuring, and maintaining computers, mobile devices, and end-user software',
      'Networking basics and basic cybersecurity methods',
      'Diagnosing and documenting hardware and software issues',
      'Working with Windows, Linux, macOS, and mobile operating systems',
      'Virtualization, cloud, and scripting basics',
      'Customer support and operational procedures',
    ],
    careerOpportunities: [
      'IT Support Specialist',
      'Help Desk Technician',
      'Service Desk Analyst',
      'Technical Support Specialist',
    ],
    examInfo: {
      examCodes: ['220-1201 (Core 1)', '220-1202 (Core 2)'],
      deliveredBy: 'Pearson VUE',
      format: 'Two exams, each up to 90 questions in 90 minutes: multiple choice, drag and drop, and performance-based',
      note: 'V15 launched on 25 March 2025, with retirement estimated in 2028. Both exams must be from the same version.',
    },
    blueprints: [
      {
        title: 'Core 1 (220-1201)',
        details: 'Up to 90 questions · 90 minutes · passing score 675 (scale of 100-900)',
        domains: [
          { name: 'Mobile Devices', weight: 13 },
          { name: 'Networking', weight: 23 },
          { name: 'Hardware', weight: 25 },
          { name: 'Virtualization and Cloud Computing', weight: 11 },
          { name: 'Hardware and Network Troubleshooting', weight: 28 },
        ],
      },
      {
        title: 'Core 2 (220-1202)',
        details: 'Up to 90 questions · 90 minutes · passing score 700 (scale of 100-900)',
        domains: [
          { name: 'Operating Systems', weight: 28 },
          { name: 'Security', weight: 28 },
          { name: 'Software Troubleshooting', weight: 23 },
          { name: 'Operational Procedures', weight: 21 },
        ],
      },
    ],
    prepTips: [
      'Get hands-on with real hardware',
      'Use official CompTIA study guides and practice questions',
      'Study both exams together since topics overlap',
    ],
    faqs: [
      {
        question: 'Do I need both Core 1 and Core 2 exams?',
        answer: 'Yes, CompTIA A+ certification requires passing both exams.',
      },
    ],
    salaryInsight:
      'A+ is typically associated with entry-level IT support compensation, serving as a stepping stone toward higher-paying specialized roles.',
  },
  {
    slug: 'comptia-network-plus',
    vendor: 'CompTIA',
    name: 'CompTIA Network+',
    shortName: 'Network+',
    badge: networkPlusBadge,
    level: 'Core',
    tagline: 'Vendor-neutral networking fundamentals that complement Cisco training.',
    duration: '6-10 weeks',
    overview:
      'CompTIA Network+ (V9) validates vendor-neutral networking skills: networking concepts, implementation, operations, security, and troubleshooting.',
    whoShouldTake: [
      'IT support technicians expanding into networking',
      'Students who want vendor-neutral grounding before or alongside Cisco tracks',
      'Junior network administrators',
    ],
    prerequisites: [
      'No mandatory prerequisite',
      'CompTIA recommends A+ plus 9 to 12 months of hands-on experience in a junior network administrator or network support role',
    ],
    skillsLearned: [
      'Network architecture and topologies',
      'Network operations and monitoring',
      'Network security fundamentals',
      'Troubleshooting methodology',
      'Industry standards, protocols, and services',
    ],
    careerOpportunities: [
      'Technical Support Specialist',
      'Network Operations Specialist',
      'Systems Administrator',
      'Network Support Technician',
    ],
    examInfo: {
      examCodes: ['N10-009'],
      deliveredBy: 'Pearson VUE',
      format: 'One exam, up to 90 multiple-choice and performance-based questions in 90 minutes',
      note: 'V9 launched on 20 June 2024, with retirement estimated in 2027. Passing score is 720 on a scale of 100-900.',
    },
    blueprints: [
      {
        title: 'Network+ (N10-009)',
        details: 'Up to 90 questions · 90 minutes · passing score 720 (scale of 100-900)',
        domains: [
          { name: 'Networking Concepts', weight: 23 },
          { name: 'Network Implementation', weight: 20 },
          { name: 'Network Operations', weight: 19 },
          { name: 'Network Security', weight: 14 },
          { name: 'Network Troubleshooting', weight: 24 },
        ],
      },
    ],
    prepTips: [
      'Pair Network+ study with hands-on lab practice, not memorization alone',
      'Use it as a strong complement to (not replacement for) CCNA',
      'Focus on troubleshooting methodology',
    ],
    faqs: [
      {
        question: 'Should I take Network+ before or after CCNA?',
        answer: 'Either order works, our instructors can help you choose based on your goals.',
      },
    ],
    salaryInsight:
      'Network+ holders often see improved eligibility for junior networking roles, with compensation comparable to other associate-level IT certifications.',
  },
];

export function getCertification(slug: string | undefined): Certification | undefined {
  return certifications.find((c) => c.slug === slug);
}

/** Vendor-derived accent colours, mirroring the mockup's `certsWithHandlers` mapping. */
export interface VendorAccent {
  accent: string;
  accentSoft: string;
  glassBg: string;
  glassBorder: string;
}

export function vendorAccent(vendor: CertVendor): VendorAccent {
  return vendor === 'Cisco'
    ? {
        accent: brand.blueBright,
        accentSoft: 'oklch(0.5 0.2 264 / 0.35)',
        glassBg: 'oklch(0.5 0.2 264 / 0.28)',
        glassBorder: 'oklch(0.65 0.18 264 / 0.5)',
      }
    : {
        accent: brand.gold,
        accentSoft: 'oklch(0.79 0.135 84 / 0.35)',
        glassBg: 'oklch(0.79 0.135 84 / 0.28)',
        glassBorder: 'oklch(0.85 0.1 88 / 0.6)',
      };
}

/** Copy for the three certification list variants (all / Cisco / CompTIA). */
export interface CertGroupCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export const certGroupCopy: Record<'all' | 'cisco' | 'comptia', CertGroupCopy> = {
  all: {
    eyebrow: 'Certification Tracks',
    title: 'Five certifications. One clear path forward.',
    description:
      "Whether you're starting out or advancing toward expert level, there's a structured track waiting for you.",
  },
  cisco: {
    eyebrow: 'Cisco Training',
    title: 'Cisco Networking Academy tracks',
    description:
      'CCNA, CCNP, and CCIE, taught by an accredited Cisco Networking Academy instructor.',
  },
  comptia: {
    eyebrow: 'CompTIA Training',
    title: 'Vendor-neutral CompTIA tracks',
    description:
      'CompTIA A+ and Network+, a strong foundation on their own or alongside Cisco training.',
  },
};
