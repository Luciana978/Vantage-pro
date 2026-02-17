export interface Lead {
  id: string;
  title: string;
  platform: string;
  budget: string;
  quality_score: number;
  quality_class: 'High Ticket' | 'Mid' | 'Low';
  quality_reason: string;
  green_flags: string[];
  red_flags: string[];
  url: string;
  author: string;
  description: string;
  keywords_matched: string;
  found_date: string;
  estimated_value: string;
  status: 'nuevo' | 'contactado' | 'en_negociacion' | 'descartado';
}

export interface SearchConfig {
  keywords: string[];
  platforms: string[];
  min_budget: number;
  min_quality: number;
  scoring_mode: 'local' | 'openai';
  demo_mode: boolean;
  max_results: number;
}

export interface Statistics {
  total_leads: number;
  total_archived: number;
  total_processed: number;
  leads_today: number;
  high_tickets: number;
  avg_quality_score: number;
  approval_rate: number;
  by_quality_class: Record<string, number>;
  by_platform: Record<string, number>;
  daily_leads: Record<string, number>;
  total_searches: number;
}

export interface SearchHistory {
  search_date: string;
  keywords: string;
  platforms: string;
  leads_found: number;
  leads_approved: number;
  leads_archived: number;
}

export type PageType = 'dashboard' | 'search' | 'leads' | 'archive' | 'analytics' | 'settings';
