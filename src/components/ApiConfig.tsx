import { useState, useEffect } from 'react';

interface ApiConfigProps {
  onClose: () => void;
}

export default function ApiConfig({ onClose }: ApiConfigProps) {
  const [openaiKey, setOpenaiKey] = useState('');
  const [tavilyKey, setTavilyKey] = useState('');
  const [showOpenaiKey, setShowOpenaiKey] = useState(false);
  const [showTavilyKey, setShowTavilyKey] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load existing keys
    const existingOpenai = localStorage.getItem('openai_api_key') || '';
    const existingTavily = localStorage.getItem('tavily_api_key') || '';
    
    setOpenaiKey(existingOpenai);
    setTavilyKey(existingTavily);
  }, []);

  const handleSave = () => {
    localStorage.setItem('openai_api_key', openaiKey);
    localStorage.setItem('tavily_api_key', tavilyKey);
    setSaved(true);
    
    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handleClear = () => {
    localStorage.removeItem('openai_api_key');
    localStorage.removeItem('tavily_api_key');
    setOpenaiKey('');
    setTavilyKey('');
  };

  const isConfigured = openaiKey && tavilyKey;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1f2e] border border-[#2d3748] rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">🔑 Configuración de APIs</h2>
            <p className="text-sm text-gray-400">
              Conectá tus claves para usar búsqueda real de leads
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Status */}
        {isConfigured && (
          <div className="mb-6 p-4 bg-green-900 bg-opacity-20 border border-green-700 rounded-lg">
            <div className="flex items-center gap-2 text-green-400">
              <span className="text-xl">✅</span>
              <span className="font-semibold">APIs configuradas correctamente</span>
            </div>
          </div>
        )}

        {saved && (
          <div className="mb-6 p-4 bg-blue-900 bg-opacity-20 border border-blue-700 rounded-lg">
            <div className="flex items-center gap-2 text-blue-400">
              <span className="text-xl">💾</span>
              <span className="font-semibold">Cambios guardados exitosamente</span>
            </div>
          </div>
        )}

        {/* OpenAI API Key */}
        <div className="mb-6">
          <label className="block text-white font-semibold mb-2">
            🧠 OpenAI API Key
          </label>
          <p className="text-sm text-gray-400 mb-3">
            Para scoring inteligente de leads. Costo: ~$0.001 por lead.
          </p>
          <div className="relative">
            <input
              type={showOpenaiKey ? 'text' : 'password'}
              value={openaiKey}
              onChange={(e) => setOpenaiKey(e.target.value)}
              placeholder="sk-proj-..."
              className="w-full bg-[#1f2937] border border-[#374151] rounded-lg px-4 py-3 text-white font-mono text-sm focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-opacity-30 pr-12"
            />
            <button
              onClick={() => setShowOpenaiKey(!showOpenaiKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showOpenaiKey ? '👁️' : '🔒'}
            </button>
          </div>
          <div className="mt-2">
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3b82f6] hover:text-[#06b6d4] text-sm inline-flex items-center gap-1"
            >
              🔗 Obtener API Key de OpenAI →
            </a>
          </div>
        </div>

        {/* Tavily API Key */}
        <div className="mb-6">
          <label className="block text-white font-semibold mb-2">
            🔍 Tavily API Key
          </label>
          <p className="text-sm text-gray-400 mb-3">
            Para búsqueda web. 1,000 búsquedas/mes gratis.
          </p>
          <div className="relative">
            <input
              type={showTavilyKey ? 'text' : 'password'}
              value={tavilyKey}
              onChange={(e) => setTavilyKey(e.target.value)}
              placeholder="tvly-..."
              className="w-full bg-[#1f2937] border border-[#374151] rounded-lg px-4 py-3 text-white font-mono text-sm focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-opacity-30 pr-12"
            />
            <button
              onClick={() => setShowTavilyKey(!showTavilyKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showTavilyKey ? '👁️' : '🔒'}
            </button>
          </div>
          <div className="mt-2">
            <a
              href="https://app.tavily.com/home"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3b82f6] hover:text-[#06b6d4] text-sm inline-flex items-center gap-1"
            >
              🔗 Obtener API Key de Tavily (Gratis) →
            </a>
          </div>
        </div>

        {/* Info */}
        <div className="mb-6 p-4 bg-[#1f2937] border border-[#374151] rounded-lg">
          <h3 className="text-white font-semibold mb-2">ℹ️ Información importante</h3>
          <ul className="text-sm text-gray-400 space-y-1">
            <li>• Las claves se guardan solo en tu navegador (localStorage)</li>
            <li>• No se envían a ningún servidor externo</li>
            <li>• OpenAI: Scoring preciso con IA (~$0.001/lead)</li>
            <li>• Tavily: 1,000 búsquedas gratis/mes, luego $0.005/búsqueda</li>
            <li>• Sin APIs: Solo funciona en modo demo</li>
          </ul>
        </div>

        {/* Pricing Comparison */}
        <div className="mb-6 overflow-hidden rounded-lg border border-[#374151]">
          <table className="w-full text-sm">
            <thead className="bg-[#111827]">
              <tr>
                <th className="text-left text-gray-400 font-semibold p-3">Modo</th>
                <th className="text-left text-gray-400 font-semibold p-3">Costo</th>
                <th className="text-left text-gray-400 font-semibold p-3">Precisión</th>
                <th className="text-left text-gray-400 font-semibold p-3">Velocidad</th>
              </tr>
            </thead>
            <tbody className="bg-[#1a1f2e]">
              <tr className="border-t border-[#374151]">
                <td className="p-3 text-white">🎮 Demo</td>
                <td className="p-3 text-green-400">Gratis</td>
                <td className="p-3 text-yellow-400">Mock data</td>
                <td className="p-3 text-green-400">Instantáneo</td>
              </tr>
              <tr className="border-t border-[#374151]">
                <td className="p-3 text-white">🤖 Local Scoring</td>
                <td className="p-3 text-green-400">Gratis</td>
                <td className="p-3 text-yellow-400">Buena</td>
                <td className="p-3 text-green-400">Rápido</td>
              </tr>
              <tr className="border-t border-[#374151]">
                <td className="p-3 text-white">🧠 OpenAI Scoring</td>
                <td className="p-3 text-blue-400">~$0.001/lead</td>
                <td className="p-3 text-green-400">Excelente</td>
                <td className="p-3 text-yellow-400">1-2 seg</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            disabled={!openaiKey && !tavilyKey}
            className="flex-1 bg-gradient-to-r from-[#28A745] to-[#34ce57] text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            💾 Guardar Configuración
          </button>
          <button
            onClick={handleClear}
            className="bg-[#1f2937] text-gray-300 font-semibold py-3 px-6 rounded-lg border border-[#374151] hover:border-[#ef4444] hover:text-[#ef4444] transition-all"
          >
            🗑️ Limpiar
          </button>
          <button
            onClick={onClose}
            className="bg-[#1f2937] text-gray-300 font-semibold py-3 px-6 rounded-lg border border-[#374151] hover:border-[#D4AF37] hover:text-white transition-all"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
