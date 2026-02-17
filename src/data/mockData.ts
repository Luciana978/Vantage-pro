import { Lead, Statistics, SearchHistory } from '@/types';

export const mockLeads: Lead[] = [
  {
    id: '1',
    title: 'Need a Python Developer for Web Scraping Project',
    platform: 'Reddit',
    budget: '$5,000 - $10,000',
    quality_score: 9,
    quality_class: 'High Ticket',
    quality_reason: 'Clear budget range, specific requirements, active engagement',
    green_flags: ['Specific budget mentioned', 'Technical requirements detailed', 'Multiple responses'],
    red_flags: [],
    url: 'https://reddit.com/r/forhire/abc123',
    author: 'tech_entrepreneur',
    description: 'Looking for an experienced Python developer to build a web scraping tool for market research. Must have experience with Scrapy and Selenium.',
    keywords_matched: 'Python, web scraping',
    found_date: '2025-01-15T10:30:00Z',
    estimated_value: 'USD 5,000 - 10,000',
    status: 'nuevo'
  },
  {
    id: '2',
    title: 'React Frontend Developer for SaaS Dashboard',
    platform: 'X/Twitter',
    budget: '$3,000 - $5,000',
    quality_score: 8,
    quality_class: 'High Ticket',
    quality_reason: 'Professional profile, clear requirements, SaaS context',
    green_flags: ['SaaS project', 'Professional company background', 'Long term potential'],
    red_flags: [],
    url: 'https://twitter.com/startup_hiring/status/123456789',
    author: 'SaaSFounder',
    description: 'Building a SaaS analytics dashboard. Need React expert with TypeScript and Tailwind CSS experience.',
    keywords_matched: 'React, frontend',
    found_date: '2025-01-14T14:20:00Z',
    estimated_value: 'USD 3,000 - 5,000',
    status: 'contactado'
  },
  {
    id: '3',
    title: 'Full Stack Developer for MVP',
    platform: 'LinkedIn',
    budget: '$8,000 - $15,000',
    quality_score: 10,
    quality_class: 'High Ticket',
    quality_reason: 'Excellent opportunity - funded startup, clear scope, high budget',
    green_flags: ['VC backed startup', 'High budget', 'Long term contract'],
    red_flags: [],
    url: 'https://linkedin.com/jobs/view/123456789',
    author: 'StartupCTO',
    description: 'Funded startup looking for full stack developer to build MVP. Tech stack: React, Node.js, PostgreSQL.',
    keywords_matched: 'full stack, developer, MVP',
    found_date: '2025-01-13T09:15:00Z',
    estimated_value: 'USD 8,000 - 15,000',
    status: 'en_negociacion'
  },
  {
    id: '4',
    title: 'Simple Website for Local Business',
    platform: 'Reddit',
    budget: '$500 - $1,000',
    quality_score: 5,
    quality_class: 'Mid',
    quality_reason: 'Low budget but legitimate local business',
    green_flags: ['Local business', 'Clear requirements'],
    red_flags: ['Low budget'],
    url: 'https://reddit.com/r/forhire/def456',
    author: 'localbizowner',
    description: 'Need a simple 5-page website for my restaurant. WordPress preferred.',
    keywords_matched: 'website',
    found_date: '2025-01-12T16:45:00Z',
    estimated_value: 'USD 500 - 1,000',
    status: 'nuevo'
  },
  {
    id: '5',
    title: 'Mobile App Developer Needed',
    platform: 'Hacker News',
    budget: '$10,000 - $20,000',
    quality_score: 9,
    quality_class: 'High Ticket',
    quality_reason: 'High budget, technical depth, startup context',
    green_flags: ['High budget', 'Technical specifications', 'Startup'],
    red_flags: [],
    url: 'https://news.ycombinator.com/item?id=12345678',
    author: 'AppFounder',
    description: 'Building a fintech mobile app. Need React Native expert with backend API experience.',
    keywords_matched: 'mobile app, developer',
    found_date: '2025-01-11T11:30:00Z',
    estimated_value: 'USD 10,000 - 20,000',
    status: 'nuevo'
  }
];

export const mockArchivedLeads: Lead[] = [
  {
    id: 'a1',
    title: 'Cheap website needed ASAP',
    platform: 'Reddit',
    budget: '$100',
    quality_score: 2,
    quality_class: 'Low',
    quality_reason: 'Unrealistic budget, vague requirements',
    green_flags: [],
    red_flags: ['Very low budget', 'ASAP urgency', 'Vague requirements'],
    url: 'https://reddit.com/r/forhire/cheap123',
    author: 'student_budget',
    description: 'Need a website for cheap. Must be done by tomorrow.',
    keywords_matched: 'website',
    found_date: '2025-01-10T08:00:00Z',
    estimated_value: 'USD 100',
    status: 'nuevo'
  }
];

export const mockStatistics: Statistics = {
  total_leads: 156,
  total_archived: 89,
  total_processed: 245,
  leads_today: 12,
  high_tickets: 23,
  avg_quality_score: 7.2,
  approval_rate: 64,
  by_quality_class: {
    'High Ticket': 23,
    'Mid': 98,
    'Low': 35
  },
  by_platform: {
    'Reddit': 87,
    'X/Twitter': 45,
    'LinkedIn': 56,
    'Hacker News': 34,
    'IndieHackers': 23
  },
  daily_leads: {
    '2025-01-15': 12,
    '2025-01-14': 18,
    '2025-01-13': 15,
    '2025-01-12': 22,
    '2025-01-11': 19,
    '2025-01-10': 14
  },
  total_searches: 45
};

export const mockSearchHistory: SearchHistory[] = [
  {
    search_date: '2025-01-15 10:30:00',
    keywords: 'Python developer, web scraping',
    platforms: 'Reddit, X/Twitter',
    leads_found: 25,
    leads_approved: 12,
    leads_archived: 13
  },
  {
    search_date: '2025-01-14 14:00:00',
    keywords: 'React frontend, TypeScript',
    platforms: 'LinkedIn, Hacker News',
    leads_found: 18,
    leads_approved: 8,
    leads_archived: 10
  },
  {
    search_date: '2025-01-13 09:00:00',
    keywords: 'full stack developer, MVP',
    platforms: 'IndieHackers, Reddit',
    leads_found: 32,
    leads_approved: 15,
    leads_archived: 17
  }
];

export const defaultConfig = {
  keywords: ['Python developer', 'React frontend', 'Web scraping'],
  platforms: ['Reddit', 'X/Twitter'],
  min_budget: 100,
  min_quality: 7,
  scoring_mode: 'local' as const,
  demo_mode: true,
  max_results: 5
};
