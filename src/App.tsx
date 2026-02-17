import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/components/Dashboard';
import { SearchPage } from '@/components/SearchPage';
import { LeadsPage } from '@/components/LeadsPage';
import { ArchivePage } from '@/components/ArchivePage';
import { AnalyticsPage } from '@/components/AnalyticsPage';
import { SettingsPage } from '@/components/SettingsPage';
import { PageType, SearchConfig, Lead } from '@/types';
import { mockLeads, mockArchivedLeads, mockStatistics, mockSearchHistory, defaultConfig } from '@/data/mockData';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [config, setConfig] = useState<SearchConfig>(defaultConfig);
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [archivedLeads, setArchivedLeads] = useState<Lead[]>(mockArchivedLeads);
  const [stats] = useState(mockStatistics);

  const handleSearchComplete = (approved: Lead[], archived: Lead[]) => {
    setLeads([...approved, ...leads]);
    setArchivedLeads([...archived, ...archivedLeads]);
  };

  const handlePromoteFromArchive = (id: string) => {
    const lead = archivedLeads.find(l => l.id === id);
    if (lead) {
      setArchivedLeads(archivedLeads.filter(l => l.id !== id));
      setLeads([...leads, { ...lead, status: 'nuevo' as const }]);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard stats={stats} recentLeads={leads.filter(l => l.quality_class === 'High Ticket').slice(0, 5)} />;
      case 'search':
        return <SearchPage config={config} onSearchComplete={handleSearchComplete} />;
      case 'leads':
        return <LeadsPage leads={leads} />;
      case 'archive':
        return <ArchivePage archivedLeads={archivedLeads} onPromote={handlePromoteFromArchive} />;
      case 'analytics':
        return <AnalyticsPage stats={stats} searchHistory={mockSearchHistory} />;
      case 'settings':
        return <SettingsPage stats={stats} />;
      default:
        return <Dashboard stats={stats} recentLeads={leads.filter(l => l.quality_class === 'High Ticket').slice(0, 5)} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0E1117]">
      <Sidebar
        currentPage={currentPage}
        config={config}
        onPageChange={setCurrentPage}
        onConfigChange={setConfig}
      />
      <main className="flex-1 min-w-0 overflow-y-auto h-screen overflow-x-hidden p-8">
        <div className="max-w-5xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
