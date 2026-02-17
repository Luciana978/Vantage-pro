import { Lead, SearchConfig, Statistics, SearchHistory } from '@/types';

// API Configuration
const API_CONFIG = {
  openai: {
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini'
  },
  tavily: {
    baseUrl: 'https://api.tavily.com'
  }
};

// Get API keys from localStorage
const getApiKeys = () => {
  return {
    openai: localStorage.getItem('openai_api_key') || '',
    tavily: localStorage.getItem('tavily_api_key') || ''
  };
};

// Search leads using Tavily API
export const searchLeadsWithTavily = async (
  keywords: string[],
  platforms: string[],
  maxResults: number = 5
): Promise<any[]> => {
  const { tavily } = getApiKeys();
  
  if (!tavily) {
    throw new Error('Tavily API key not configured');
  }

  const results: any[] = [];

  for (const keyword of keywords) {
    for (const platform of platforms) {
      try {
        const query = buildSearchQuery(keyword, platform);
        
        const response = await fetch(`${API_CONFIG.tavily.baseUrl}/search`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${tavily}`
          },
          body: JSON.stringify({
            query,
            max_results: maxResults,
            search_depth: 'advanced',
            include_domains: getPlatformDomains(platform),
            include_answer: false
          })
        });

        if (!response.ok) {
          console.error(`Tavily API error for ${keyword} on ${platform}:`, response.statusText);
          continue;
        }

        const data = await response.json();
        
        if (data.results && Array.isArray(data.results)) {
          results.push(...data.results.map((r: any) => ({
            title: r.title || 'Untitled',
            url: r.url || '',
            description: r.content || '',
            platform,
            keywords_matched: keyword,
            found_date: new Date().toISOString(),
            raw_score: r.score || 0
          })));
        }
      } catch (error) {
        console.error(`Error searching ${keyword} on ${platform}:`, error);
      }
    }
  }

  return results;
};

// Build search query based on platform
const buildSearchQuery = (keyword: string, platform: string): string => {
  const platformQueries: Record<string, string> = {
    'Reddit': `site:reddit.com/r/forhire OR site:reddit.com/r/freelance "${keyword}" hiring`,
    'X/Twitter': `site:twitter.com "${keyword}" hiring OR looking for`,
    'LinkedIn': `site:linkedin.com/jobs "${keyword}"`,
    'Hacker News': `site:news.ycombinator.com "${keyword}" hiring`,
    'IndieHackers': `site:indiehackers.com "${keyword}" looking for`
  };

  return platformQueries[platform] || `"${keyword}" hiring`;
};

// Get platform domains for filtering
const getPlatformDomains = (platform: string): string[] => {
  const domains: Record<string, string[]> = {
    'Reddit': ['reddit.com'],
    'X/Twitter': ['twitter.com', 'x.com'],
    'LinkedIn': ['linkedin.com'],
    'Hacker News': ['news.ycombinator.com'],
    'IndieHackers': ['indiehackers.com']
  };

  return domains[platform] || [];
};

// Score leads using OpenAI
export const scoreLeadsWithOpenAI = async (leads: any[]): Promise<Lead[]> => {
  const { openai } = getApiKeys();
  
  if (!openai) {
    throw new Error('OpenAI API key not configured');
  }

  const scoredLeads: Lead[] = [];

  for (const lead of leads) {
    try {
      const prompt = `Analyze this potential client lead and provide a quality assessment:

Title: ${lead.title}
Description: ${lead.description}
Platform: ${lead.platform}
URL: ${lead.url}

Provide your analysis in JSON format:
{
  "quality_score": <1-10>,
  "quality_class": "<High Ticket|Mid|Low>",
  "quality_reason": "<brief explanation>",
  "green_flags": ["<positive signal 1>", "<positive signal 2>"],
  "red_flags": ["<warning 1>", "<warning 2>"],
  "estimated_budget": "<USD range>",
  "estimated_value": "<USD range>",
  "author_credibility": "<1-10>"
}

Focus on:
- Budget indicators (explicit or implicit)
- Client seriousness (technical details, company info)
- Red flags (unrealistic expectations, very low budget, vague requirements)
- Green flags (specific needs, professional language, company background)`;

      const response = await fetch(`${API_CONFIG.openai.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openai}`
        },
        body: JSON.stringify({
          model: API_CONFIG.openai.model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert at evaluating freelance client leads. You help identify high-quality, serious clients with realistic budgets.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          response_format: { type: 'json_object' }
        })
      });

      if (!response.ok) {
        console.error(`OpenAI API error:`, response.statusText);
        continue;
      }

      const data = await response.json();
      const analysis = JSON.parse(data.choices[0].message.content);

      scoredLeads.push({
        id: generateId(),
        title: lead.title,
        platform: lead.platform,
        budget: analysis.estimated_budget || 'N/A',
        quality_score: analysis.quality_score || 5,
        quality_class: analysis.quality_class || 'Mid',
        quality_reason: analysis.quality_reason || '',
        green_flags: analysis.green_flags || [],
        red_flags: analysis.red_flags || [],
        url: lead.url,
        author: extractAuthor(lead.url),
        description: lead.description.substring(0, 500),
        keywords_matched: lead.keywords_matched,
        found_date: lead.found_date,
        estimated_value: analysis.estimated_value || 'USD 500 - 2,000',
        status: 'nuevo'
      });

    } catch (error) {
      console.error('Error scoring lead:', error);
    }
  }

  return scoredLeads;
};

// Local scoring (free alternative)
export const scoreLeadsLocally = (leads: any[]): Lead[] => {
  return leads.map(lead => {
    const analysis = analyzeLeadLocally(lead);
    
    return {
      id: generateId(),
      title: lead.title,
      platform: lead.platform,
      budget: analysis.budget,
      quality_score: analysis.score,
      quality_class: analysis.class,
      quality_reason: analysis.reason,
      green_flags: analysis.greenFlags,
      red_flags: analysis.redFlags,
      url: lead.url,
      author: extractAuthor(lead.url),
      description: lead.description.substring(0, 500),
      keywords_matched: lead.keywords_matched,
      found_date: lead.found_date,
      estimated_value: analysis.estimatedValue,
      status: 'nuevo'
    };
  });
};

// Local lead analysis using keywords and patterns
const analyzeLeadLocally = (lead: any) => {
  const text = `${lead.title} ${lead.description}`.toLowerCase();
  
  let score = 5;
  const greenFlags: string[] = [];
  const redFlags: string[] = [];
  
  // Budget detection
  const budgetMatch = text.match(/\$\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)\s*(?:-|to)\s*\$?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/);
  let budget = 'N/A';
  let estimatedValue = 'USD 500 - 2,000';
  
  if (budgetMatch) {
    const min = parseInt(budgetMatch[1].replace(/,/g, ''));
    budget = `$${budgetMatch[1]} - $${budgetMatch[2]}`;
    estimatedValue = `USD ${budgetMatch[1]} - ${budgetMatch[2]}`;
    
    if (min >= 5000) {
      score += 3;
      greenFlags.push('High budget range mentioned');
    } else if (min >= 1000) {
      score += 1;
      greenFlags.push('Reasonable budget mentioned');
    } else if (min < 500) {
      score -= 2;
      redFlags.push('Low budget');
    }
  } else if (text.match(/\$\s*\d{4,}/)) {
    const amount = text.match(/\$\s*(\d{1,3}(?:,\d{3})*)/)?.[1];
    if (amount) {
      budget = `$${amount}+`;
      greenFlags.push('Budget mentioned');
      score += 1;
    }
  }
  
  // Green flags
  if (text.match(/startup|company|business|funded|vc/)) {
    greenFlags.push('Company/startup context');
    score += 1;
  }
  
  if (text.match(/long.?term|ongoing|contract|full.?time/)) {
    greenFlags.push('Long-term opportunity');
    score += 2;
  }
  
  if (text.match(/specific|detail|requirement|tech stack|technology/)) {
    greenFlags.push('Technical details provided');
    score += 1;
  }
  
  if (text.match(/saas|platform|mvp|product/)) {
    greenFlags.push('Product/SaaS context');
    score += 1;
  }
  
  // Red flags
  if (text.match(/asap|urgent|immediately|today|tomorrow/)) {
    redFlags.push('Unrealistic urgency');
    score -= 1;
  }
  
  if (text.match(/cheap|low.?cost|budget.?friendly|free/)) {
    redFlags.push('Budget-focused language');
    score -= 2;
  }
  
  if (text.match(/simple|easy|quick|basic/) && text.length < 200) {
    redFlags.push('Vague requirements');
    score -= 1;
  }
  
  if (text.match(/equity|profit.?share|no.?budget|no.?money/)) {
    redFlags.push('No cash payment');
    score -= 3;
  }
  
  // Normalize score
  score = Math.max(1, Math.min(10, score));
  
  // Determine class
  let qualityClass: 'High Ticket' | 'Mid' | 'Low';
  if (score >= 8) {
    qualityClass = 'High Ticket';
  } else if (score >= 5) {
    qualityClass = 'Mid';
  } else {
    qualityClass = 'Low';
  }
  
  // Generate reason
  let reason = '';
  if (score >= 8) {
    reason = 'Excellent opportunity - ' + greenFlags.slice(0, 2).join(', ');
  } else if (score >= 5) {
    reason = 'Decent lead - ' + (greenFlags[0] || 'standard opportunity');
  } else {
    reason = 'Low quality - ' + (redFlags[0] || 'limited information');
  }
  
  return {
    score,
    class: qualityClass,
    budget,
    estimatedValue,
    greenFlags,
    redFlags,
    reason
  };
};

// Extract author from URL
const extractAuthor = (url: string): string => {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/').filter(Boolean);
    
    if (url.includes('reddit.com')) {
      return pathParts[pathParts.indexOf('user') + 1] || 'Unknown';
    } else if (url.includes('twitter.com') || url.includes('x.com')) {
      return '@' + pathParts[0];
    } else if (url.includes('linkedin.com')) {
      return 'LinkedIn User';
    }
    
    return 'Unknown';
  } catch {
    return 'Unknown';
  }
};

// Generate unique ID
const generateId = (): string => {
  return `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Main search function
export const performSearch = async (config: SearchConfig): Promise<{ approved: Lead[], archived: Lead[] }> => {
  if (config.demo_mode) {
    throw new Error('Demo mode is enabled. Disable it to use real APIs.');
  }

  // Step 1: Search with Tavily
  const rawResults = await searchLeadsWithTavily(
    config.keywords,
    config.platforms,
    config.max_results
  );

  if (rawResults.length === 0) {
    return { approved: [], archived: [] };
  }

  // Step 2: Score leads
  let scoredLeads: Lead[];
  if (config.scoring_mode === 'openai') {
    scoredLeads = await scoreLeadsWithOpenAI(rawResults);
  } else {
    scoredLeads = scoreLeadsLocally(rawResults);
  }

  // Step 3: Filter by quality and budget
  const approved = scoredLeads.filter(lead => {
    const meetsQuality = lead.quality_score >= config.min_quality;
    const meetsBudget = extractMinBudget(lead.budget) >= config.min_budget;
    return meetsQuality && meetsBudget;
  });

  const archived = scoredLeads.filter(lead => {
    const meetsQuality = lead.quality_score >= config.min_quality;
    const meetsBudget = extractMinBudget(lead.budget) >= config.min_budget;
    return !meetsQuality || !meetsBudget;
  });

  return { approved, archived };
};

// Extract minimum budget from budget string
const extractMinBudget = (budgetStr: string): number => {
  const match = budgetStr.match(/\$?\s*(\d{1,3}(?:,\d{3})*)/);
  if (match) {
    return parseInt(match[1].replace(/,/g, ''));
  }
  return 0;
};

// Store leads in localStorage
export const storeLeads = (approved: Lead[], archived: Lead[]) => {
  const existingApproved = getStoredLeads();
  const existingArchived = getStoredArchivedLeads();
  
  const mergedApproved = [...approved, ...existingApproved];
  const mergedArchived = [...archived, ...existingArchived];
  
  localStorage.setItem('leads_approved', JSON.stringify(mergedApproved));
  localStorage.setItem('leads_archived', JSON.stringify(mergedArchived));
};

// Get stored leads
export const getStoredLeads = (): Lead[] => {
  const data = localStorage.getItem('leads_approved');
  return data ? JSON.parse(data) : [];
};

// Get stored archived leads
export const getStoredArchivedLeads = (): Lead[] => {
  const data = localStorage.getItem('leads_archived');
  return data ? JSON.parse(data) : [];
};

// Update lead status
export const updateLeadStatus = (id: string, status: Lead['status']) => {
  const leads = getStoredLeads();
  const updated = leads.map(lead => 
    lead.id === id ? { ...lead, status } : lead
  );
  localStorage.setItem('leads_approved', JSON.stringify(updated));
};

// Delete lead
export const deleteLead = (id: string) => {
  const leads = getStoredLeads();
  const filtered = leads.filter(lead => lead.id !== id);
  localStorage.setItem('leads_approved', JSON.stringify(filtered));
};

// Promote from archive
export const promoteFromArchive = (id: string) => {
  const archived = getStoredArchivedLeads();
  const approved = getStoredLeads();
  
  const lead = archived.find(l => l.id === id);
  if (!lead) return false;
  
  const newArchived = archived.filter(l => l.id !== id);
  const newApproved = [...approved, lead];
  
  localStorage.setItem('leads_archived', JSON.stringify(newArchived));
  localStorage.setItem('leads_approved', JSON.stringify(newApproved));
  
  return true;
};

// Calculate statistics
export const calculateStatistics = (): Statistics => {
  const approved = getStoredLeads();
  const archived = getStoredArchivedLeads();
  
  const total = approved.length;
  const totalArchived = archived.length;
  const totalProcessed = total + totalArchived;
  
  const today = new Date().toISOString().split('T')[0];
  const leadsToday = approved.filter(l => l.found_date.startsWith(today)).length;
  
  const highTickets = approved.filter(l => l.quality_class === 'High Ticket').length;
  
  const avgScore = total > 0
    ? approved.reduce((sum, l) => sum + l.quality_score, 0) / total
    : 0;
  
  const approvalRate = totalProcessed > 0
    ? Math.round((total / totalProcessed) * 100)
    : 0;
  
  const byQualityClass = approved.reduce((acc, lead) => {
    acc[lead.quality_class] = (acc[lead.quality_class] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const byPlatform = approved.reduce((acc, lead) => {
    acc[lead.platform] = (acc[lead.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const dailyLeads = approved.reduce((acc, lead) => {
    const date = lead.found_date.split('T')[0];
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const searchHistory = getSearchHistory();
  
  return {
    total_leads: total,
    total_archived: totalArchived,
    total_processed: totalProcessed,
    leads_today: leadsToday,
    high_tickets: highTickets,
    avg_quality_score: Math.round(avgScore * 10) / 10,
    approval_rate: approvalRate,
    by_quality_class: byQualityClass,
    by_platform: byPlatform,
    daily_leads: dailyLeads,
    total_searches: searchHistory.length
  };
};

// Store search history
export const storeSearchHistory = (history: Omit<SearchHistory, 'search_date'>) => {
  const existing = getSearchHistory();
  const newEntry: SearchHistory = {
    ...history,
    search_date: new Date().toISOString()
  };
  const updated = [newEntry, ...existing].slice(0, 50); // Keep last 50
  localStorage.setItem('search_history', JSON.stringify(updated));
};

// Get search history
export const getSearchHistory = (): SearchHistory[] => {
  const data = localStorage.getItem('search_history');
  return data ? JSON.parse(data) : [];
};
