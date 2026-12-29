export interface StartingPoint {
  id: string;
  label: string;
  /** Slug of the recommended certification. */
  slug: string;
  reason: string;
}

/** Answers "which certification should I start with?" from the FAQ and course data. */
export const startingPoints: StartingPoint[] = [
  {
    id: 'new',
    label: "I'm new to IT",
    slug: 'comptia-a-plus',
    reason: 'A+ suits complete beginners and has no formal prerequisites. It leads to help desk and IT support roles.',
  },
  {
    id: 'support',
    label: 'I already do IT support',
    slug: 'comptia-network-plus',
    reason: 'Network+ takes support technicians into networking without tying you to one vendor.',
  },
  {
    id: 'networking',
    label: 'I want a networking career',
    slug: 'ccna',
    reason: 'CCNA is a strong direct entry point for networking. You need basic computer literacy, not experience.',
  },
  {
    id: 'admin',
    label: 'I run networks today',
    slug: 'ccnp',
    reason: 'CCNP Enterprise moves network administrators into engineering roles. CCNA-level knowledge is strongly recommended.',
  },
  {
    id: 'senior',
    label: "I'm a senior engineer",
    slug: 'ccie',
    reason: 'CCIE is Cisco’s expert level, for engineers with several years of hands-on experience.',
  },
];
