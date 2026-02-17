import { useState } from 'react';
import { SearchConfig, Lead } from '@/types';
import { mockLeads, mockArchivedLeads } from '@/data/mockData';
import { performSearch, storeLeads, storeSearchHistory } from '@/services/api';

interface SearchPageProps {
  config: SearchConfig;
  onSearchComplete: (approved: Lead[], archived: Lead[]) => void;
}

export function SearchPage({ config, onSearchComplete }: SearchPageProps) {
  const [isSearching, setIsSearching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [searchResults, setSearchResults] = useState<{ approved: Lead[]; archived: Lead[] } | null>(null);
  const [activeTab, setActiveTab] = useState<'approved' | 'archived'>('approved');

  const handleSearch = async () => {
    if (config.keywords.length === 0) {
      alert('Ingresá al menos una keyword');
      return;
    }
    if (config.platforms.length === 0) {
      alert('Seleccioná al menos una plataforma');
      return;
    }

    setIsSearching(true);
    setProgress(0);
    setProgressText('⏳ Iniciando motor de búsqueda...');

    try {
      if (config.demo_mode) {
        // Demo mode - usar datos mock
        const steps = [
          { progress: 15, text: '🔍 Escaneando plataformas...' },
          { progress: 40, text: `🧠 Analizando seriedad de ${mockLeads.length + mockArchivedLeads.length} leads...` },
          { progress: 65, text: '⭐ Filtrando por calidad...' },
          { progress: 80, text: '💾 Almacenando resultados...' },
          { progress: 100, text: '✅ Análisis completado' },
        ];

        for (const step of steps) {
          await new Promise(resolve => setTimeout(resolve, 600));
          setProgress(step.progress);
          setProgressText(step.text);
        }

        setSearchResults({ approved: mockLeads, archived: mockArchivedLeads });
        onSearchComplete(mockLeads, mockArchivedLeads);
      } else {
        // Real API mode
        setProgress(15);
        setProgressText('🔍 Escaneando plataformas con Tavily...');

        const { approved, archived } = await performSearch(config);

        setProgress(65);
        setProgressText('⭐ Filtrando por calidad...');
        await new Promise(resolve => setTimeout(resolve, 500));

        setProgress(80);
        setProgressText('💾 Almacenando resultados...');
        storeLeads(approved, archived);

        // Store search history
        storeSearchHistory({
          keywords: config.keywords.join(', '),
          platforms: config.platforms.join(', '),
          leads_found: approved.length + archived.length,
          leads_approved: approved.length,
          leads_archived: archived.length
        });

        setProgress(100);
        setProgressText('✅ Análisis completado');
        await new Promise(resolve => setTimeout(resolve, 500));

        setSearchResults({ approved, archived });
        onSearchComplete(approved, archived);
      }
    } catch (error: any) {
      console.error('Search error:', error);
      alert(`Error en la búsqueda: ${error.message || 'Error desconocido'}`);
      setProgress(0);
    } finally {
      setIsSearching(false);
    }
  };

  const results = searchResults?.approved || [];
  const archivedResults = searchResults?.archived || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">🔍 Buscar Nuevos Leads</h2>
        <p className="text-gray-400 mt-2">
          La IA busca, analiza la seriedad y <strong className="text-white">solo aprueba los leads que valen tu tiempo</strong>.
        </p>
        <div className="tech-line"></div>
      </div>

      {/* Config Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <h4 className="text-white font-semibold mb-2">🔑 KEYWORDS</h4>
          <div className="space-y-1">
            {config.keywords.map((kw, i) => (
              <code key={i} className="block bg-gray-900 text-cyan-400 px-2 py-1 rounded text-sm">{kw}</code>
            ))}
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <h4 className="text-white font-semibold mb-2">🌐 PLATAFORMAS</h4>
          <div className="space-y-1">
            {config.platforms.map((p, i) => (
              <span key={i} className="tech-badge">📍 {p}</span>
            ))}
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <h4 className="text-white font-semibold mb-2">💰 BUDGET MÍN</h4>
          <span className="text-2xl font-bold text-green-400">${config.min_budget}</span>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
          <h4 className="text-white font-semibold mb-2">⭐ SCORE MÍN</h4>
          <span className="text-2xl font-bold text-yellow-400">{config.min_quality}/10</span>
        </div>
      </div>

      <div className="tech-line"></div>

      {/* Search Button */}
      <div>
        <button
          className="btn-primary"
          onClick={handleSearch}
          disabled={isSearching}
        >
          {isSearching ? '⏳ BUSCANDO...' : '🚀 LANZAR BÚSQUEDA IA'}
        </button>
      </div>

      {/* Progress */}
      {isSearching && (
        <div className="space-y-3">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-gray-400 text-sm">{progressText}</p>
        </div>
      )}

      {/* Results */}
      {searchResults && (
        <>
          <div className="tech-line"></div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="alert-success">
              ✅ <strong>{results.length}</strong> aprobados
            </div>
            <div className="alert-warning">
              🗄️ <strong>{archivedResults.length}</strong> archivados
            </div>
            <div className="alert-info">
              🔄 <strong>0</strong> duplicados
            </div>
            <div className="metric-card">
              <p className="text-gray-400 text-xs uppercase">TASA APROBACIÓN</p>
              <p className="text-xl font-bold text-white">
                {results.length > 0 ? Math.round((results.length / (results.length + archivedResults.length)) * 100) : 0}%
              </p>
            </div>
          </div>

          <div className="tech-line"></div>

          {/* Tabs */}
          <div className="tabs-container">
            <button
              className={`tab-btn ${activeTab === 'approved' ? 'active' : ''}`}
              onClick={() => setActiveTab('approved')}
            >
              ✅ Aprobados ({results.length})
            </button>
            <button
              className={`tab-btn ${activeTab === 'archived' ? 'active' : ''}`}
              onClick={() => setActiveTab('archived')}
            >
              🗄️ Archivados ({archivedResults.length})
            </button>
          </div>

          {/* Results Table */}
          <div className="mt-4">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Score</th>
                  <th>Clase</th>
                  <th>Título</th>
                  <th>Plataforma</th>
                  <th>Budget</th>
                  <th>URL</th>
                </tr>
              </thead>
              <tbody>
                {(activeTab === 'approved' ? results : archivedResults).map((lead) => {
                  const scoreEmoji = lead.quality_score >= 8 ? '🟢' : lead.quality_score >= 5 ? '🟡' : '🔴';
                  const classEmoji = lead.quality_class === 'High Ticket' ? '🏆' : lead.quality_class === 'Mid' ? '🟡' : '🔴';
                  return (
                    <tr key={lead.id}>
                      <td>{scoreEmoji} {lead.quality_score}/10</td>
                      <td>{classEmoji} {lead.quality_class}</td>
                      <td>{lead.title.slice(0, 55)}</td>
                      <td>{lead.platform}</td>
                      <td className="text-green-400">{lead.budget}</td>
                      <td>
                        <a href={lead.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                          Abrir →
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Export Buttons */}
          {activeTab === 'approved' && results.length > 0 && (
            <div className="flex gap-4 mt-6">
              <button className="btn-primary">📄 DESCARGAR PDF</button>
              <button className="btn-secondary">📊 DESCARGAR CSV</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
