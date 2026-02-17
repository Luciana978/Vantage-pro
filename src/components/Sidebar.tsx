import { PageType, SearchConfig } from '@/types';
import { useEffect, useState } from 'react';

interface SidebarProps {
  currentPage: PageType;
  config: SearchConfig;
  onPageChange: (page: PageType) => void;
  onConfigChange: (config: SearchConfig) => void;
}

const NAV_ITEMS: { id: PageType; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'search', label: 'Buscar Leads', icon: '🔍' },
  { id: 'leads', label: 'Leads Aprobados', icon: '✅' },
  { id: 'archive', label: 'Archivo', icon: '🗄️' },
  { id: 'analytics', label: 'Analytics', icon: '📊' },
  { id: 'settings', label: 'Configuración', icon: '⚙️' },
];

const PLATFORMS = ['Reddit', 'X/Twitter', 'LinkedIn', 'Hacker News', 'IndieHackers'];

export function Sidebar({ currentPage, config, onPageChange, onConfigChange }: SidebarProps) {
  const [apiConfigured, setApiConfigured] = useState(false);

  useEffect(() => {
    const openaiKey = localStorage.getItem('openai_api_key');
    const tavilyKey = localStorage.getItem('tavily_api_key');
    setApiConfigured(!!openaiKey && !!tavilyKey);
  }, []);

  const handleKeywordsChange = (value: string) => {
    const keywords = value.split('\n').map(k => k.trim()).filter(k => k);
    onConfigChange({ ...config, keywords });
  };

  const handlePlatformsChange = (platform: string) => {
    const newPlatforms = config.platforms.includes(platform)
      ? config.platforms.filter(p => p !== platform)
      : [...config.platforms, platform];
    onConfigChange({ ...config, platforms: newPlatforms });
  };

  return (
    <aside className="sidebar w-72 min-w-[288px] max-w-[288px] h-screen sticky top-0 overflow-y-auto p-4 flex flex-col z-40 bg-[#0E1117] border-r border-gray-800 box-border flex-shrink-0">
      {/* Logo */}
      <div className="text-center mb-6">
        <span className="text-4xl">🎯</span>
        <h1 className="text-xl font-extrabold mt-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Lead Sniper Pro
        </h1>
        <div className="tech-badge mt-2 justify-center">
          <span className="status-indicator status-online"></span>
          v3.0 ACTIVE
        </div>
      </div>

      <hr className="divider" />

      {/* Navigation */}
      <div className="mb-6">
        <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
          📍 NAVEGACIÓN
        </h3>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-pill ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => onPageChange(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <hr className="divider" />

      {/* Search Config */}
      <div className="flex-1 space-y-4">
        <h3 className="text-white font-semibold text-sm flex items-center gap-2">
          🔧 BÚSQUEDA
        </h3>

        {/* Keywords */}
        <div>
          <label className="text-white text-sm font-semibold block mb-2">
            🔑 Keywords (una por línea)
          </label>
          <textarea
            className="input-dark min-h-[100px] resize-none"
            placeholder="Python developer\nReact frontend\nWeb scraping"
            value={config.keywords.join('\n')}
            onChange={(e) => handleKeywordsChange(e.target.value)}
          />
        </div>

        {/* Platforms */}
        <div>
          <label className="text-white text-sm font-semibold block mb-2">
            🌐 Plataformas objetivo
          </label>
          <div className="space-y-2">
            {PLATFORMS.map((platform) => (
              <label key={platform} className="checkbox-container text-white text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.platforms.includes(platform)}
                  onChange={() => handlePlatformsChange(platform)}
                />
                {platform}
              </label>
            ))}
          </div>
        </div>

        {/* Min Budget */}
        <div>
          <label className="text-white text-sm font-semibold block mb-2">
            💰 Budget mínimo (USD): ${config.min_budget}
          </label>
          <input
            type="range"
            min="0"
            max="10000"
            step="50"
            value={config.min_budget}
            onChange={(e) => onConfigChange({ ...config, min_budget: Number(e.target.value) })}
            className="w-full accent-blue-500"
          />
        </div>

        <hr className="divider" />

        {/* Scoring Config */}
        <h3 className="text-white font-semibold text-sm flex items-center gap-2">
          🧠 SCORING IA
        </h3>

        {/* Min Quality */}
        <div>
          <label className="text-white text-sm font-semibold block mb-2">
            ⭐ Score mínimo: {config.min_quality}/10
          </label>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={config.min_quality}
            onChange={(e) => onConfigChange({ ...config, min_quality: Number(e.target.value) })}
            className="w-full accent-yellow-500"
          />
        </div>

        {/* Scoring Mode */}
        <div>
          <label className="text-white text-sm font-semibold block mb-2">
            Motor de análisis
          </label>
          <div className="space-y-2">
            <label
              className={`checkbox-container text-white text-sm cursor-pointer p-2 rounded-lg border ${
                config.scoring_mode === 'local' ? 'border-blue-500 bg-blue-500/10' : 'border-gray-600'
              }`}
            >
              <input
                type="radio"
                checked={config.scoring_mode === 'local'}
                onChange={() => onConfigChange({ ...config, scoring_mode: 'local' })}
              />
              🤖 Local (gratis)
            </label>
            <label
              className={`checkbox-container text-white text-sm cursor-pointer p-2 rounded-lg border ${
                config.scoring_mode === 'openai' ? 'border-blue-500 bg-blue-500/10' : 'border-gray-600'
              }`}
            >
              <input
                type="radio"
                checked={config.scoring_mode === 'openai'}
                onChange={() => onConfigChange({ ...config, scoring_mode: 'openai' })}
              />
              🧠 OpenAI (preciso)
            </label>
          </div>
        </div>

        <hr className="divider" />

        {/* Demo Mode */}
        <label className="checkbox-container text-white text-sm">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={config.demo_mode}
              onChange={(e) => onConfigChange({ ...config, demo_mode: e.target.checked })}
            />
            <span>🧪 Modo Demo</span>
          </div>
        </label>

        {/* API Status */}
        {!apiConfigured && !config.demo_mode && (
          <div className="p-3 bg-yellow-900/20 border border-yellow-700 rounded-lg">
            <p className="text-yellow-400 text-xs">
              ⚠️ APIs no configuradas. Ir a Configuración.
            </p>
          </div>
        )}
        
        {apiConfigured && (
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 text-xs">
              ✅ APIs configuradas
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-auto pt-4 text-center">
        <span className="text-gray-500 text-xs">Built with AI · 2025</span>
      </div>
    </aside>
  );
}
