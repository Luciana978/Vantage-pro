import { useState } from 'react';
import { Statistics } from '@/types';
import ApiConfig from './ApiConfig';

interface SettingsPageProps {
  stats: Statistics;
}

export function SettingsPage({ stats }: SettingsPageProps) {
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [apiStatus, setApiStatus] = useState({ openai: false, tavily: false });

  // Check API configuration on mount
  useState(() => {
    const openaiKey = localStorage.getItem('openai_api_key');
    const tavilyKey = localStorage.getItem('tavily_api_key');
    setApiStatus({
      openai: !!openaiKey,
      tavily: !!tavilyKey
    });
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">⚙️ Configuración</h2>
        <div className="tech-line"></div>
      </div>

      {/* API Configuration Section */}
      <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-6 border border-gray-700">
        <h3 className="text-xl font-bold text-white mb-4">🔑 Configuración de APIs</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className={`p-4 rounded-lg border ${apiStatus.openai ? 'bg-green-900/20 border-green-700' : 'bg-gray-800/50 border-gray-600'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">🧠 OpenAI API</span>
              {apiStatus.openai ? (
                <span className="text-green-400 text-sm">✅ Configurada</span>
              ) : (
                <span className="text-gray-400 text-sm">❌ No configurada</span>
              )}
            </div>
            <p className="text-sm text-gray-400">
              Para scoring inteligente con IA
            </p>
          </div>

          <div className={`p-4 rounded-lg border ${apiStatus.tavily ? 'bg-green-900/20 border-green-700' : 'bg-gray-800/50 border-gray-600'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold">🔍 Tavily API</span>
              {apiStatus.tavily ? (
                <span className="text-green-400 text-sm">✅ Configurada</span>
              ) : (
                <span className="text-gray-400 text-sm">❌ No configurada</span>
              )}
            </div>
            <p className="text-sm text-gray-400">
              Para búsqueda web (1,000/mes gratis)
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowApiConfig(true)}
          className="btn-primary"
        >
          🔧 Configurar APIs
        </button>

        {!apiStatus.openai && !apiStatus.tavily && (
          <div className="mt-4 p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
            <p className="text-yellow-400 text-sm">
              ⚠️ <strong>Modo Demo activo:</strong> Configurá tus API keys para usar búsqueda real de leads.
            </p>
          </div>
        )}
      </div>

      {/* Scoring Engine Info */}
      <div className="metric-card">
        <h3 className="text-white font-semibold mb-4">🧠 Motor de Scoring</h3>
              {showApiConfig && (
        <ApiConfig onClose={() => {
          setShowApiConfig(false);
          // Refresh API status
          const openaiKey = localStorage.getItem('openai_api_key');
          const tavilyKey = localStorage.getItem('tavily_api_key');
          setApiStatus({
            openai: !!openaiKey,
            tavily: !!tavilyKey
          });
        }} />
      )}

      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
              <tr>
              <th>Modo</th>
              <th>Costo</th>
              <th>Precisión</th>
              <th>Velocidad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>🤖 Local</td>
                <td>Gratis</td>
                <td>Buena</td>
                <td>Instantáneo</td>
              </tr>
              <tr>
                <td>🧠 OpenAI</td>
                <td>~$0.001/lead</td>
                <td>Excelente</td>
                <td>1-2 seg</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* API Keys Info */}
      <div className="metric-card">
        <h3 className="text-white font-semibold mb-4">🔑 API Keys</h3>
        <div className="code-block">
{`# Archivo .env
OPENAI_API_KEY=sk-tu_key_aqui
SCORING_MODE=openai
TAVILY_API_KEY=tvly-tu_key_aqui
DEMO_MODE=true`}
        </div>
      </div>

      {/* OpenAI Key Guide */}
      <div className="metric-card">
        <div 
          className="expander-header cursor-pointer"
          onClick={() => {}}
        >
          <span>🧠 Obtener key de OpenAI</span>
          <span>+</span>
        </div>
        <div className="expander-content">
          <p className="text-gray-300 space-y-2">
            <p>1. Ir a <a href="https://platform.openai.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">platform.openai.com</a></p>
            <p>2. Crear API Key</p>
            <p>3. GPT-4o-mini: ~$0.15/millón de tokens</p>
            <p>4. <strong className="text-white">1 lead ≈ $0.001</strong></p>
          </p>
        </div>
      </div>

      {/* Tavily Key Guide */}
      <div className="metric-card">
        <div 
          className="expander-header cursor-pointer"
          onClick={() => {}}
        >
          <span>🔍 Obtener key de Tavily</span>
          <span>+</span>
        </div>
        <div className="expander-content">
          <p className="text-gray-300 space-y-2">
            <p>1. Ir a <a href="https://tavily.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">tavily.com</a></p>
            <p>2. Crear cuenta gratis</p>
            <p>3. <strong className="text-white">1,000 búsquedas/mes gratis</strong></p>
          </p>
        </div>
      </div>

      <div className="tech-line"></div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">📦 Leads aprobados</p>
          <p className="text-2xl font-bold text-white">{stats.total_leads}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">🗄️ Leads archivados</p>
          <p className="text-2xl font-bold text-white">{stats.total_archived}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">🔍 Búsquedas</p>
          <p className="text-2xl font-bold text-white">{stats.total_searches}</p>
        </div>
      </div>
    </div>
  );
}
