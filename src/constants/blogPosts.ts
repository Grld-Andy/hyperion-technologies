export interface BlogPost {
  category: string;
  /** ISO date string. */
  date: string;
  title: string;
  excerpt: string;
}

export const blogPosts: BlogPost[] = [
  {
    category: 'Study Tips',
    date: '2026-03-10',
    title: 'Five Habits That Make Networking Labs Click',
    excerpt:
      'Hands-on lab time is where CCNA concepts actually stick. Here are five habits that help our students most.',
  },
  {
    category: 'Career Guidance',
    date: '2026-02-03',
    title: 'Choosing Your First IT Certification: CompTIA vs. Cisco',
    excerpt:
      'A practical guide to deciding between CompTIA A+, Network+, and Cisco CCNA as your entry point into IT.',
  },
  {
    category: 'Announcements',
    date: '2026-01-15',
    title: 'Welcome to Hyperion Technologies',
    excerpt:
      'An introduction to our mission, our training programs, and what to expect from this blog.',
  },
];
