import { useState } from 'react';
import { Lead } from '@/types';

interface LeadsPageProps {
  leads: Lead[];
}

const STATUSES = ['Todos', 'nuevo', 'contactado', 'en_negociacion', 'descartado'] as const;
const PLATFORMS = ['Todas', 'Reddit', 'X/Twitter', 'LinkedIn', 'Hacker News', 'IndieHackers'] as const;
const QUALITY_CLASSES = ['Todas', 'High Ticket', 'Mid', 'Low'] as const;
const PERIODS = [7, 14, 30, 60] as const;

export function LeadsPage({ leads }: LeadsPageProps) {
  const [filters, setFilters] = useState({
    platform: 'Todas' as typeof PLATFORMS[number],
    status: 'Todos' as typeof STATUSES[number],
    qualityClass: 'Todas' as typeof QUALITY_CLASSES[number],
    period: 7 as typeof PERIODS[number],
  });

  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredLeads = leads.filter((lead) => {
    if (filters.platform !== 'Todas' && lead.platform !== filters.platform) return false;
    if (filters.status !== 'Todos' && lead.status !== filters.status) return false;
    if (filters.qualityClass !== 'Todas' && lead.quality_class !== filters.qualityClass) return false;
    return true;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">✅ Leads Aprobados</h2>
        <p className="text-gray-400 mt-2">Solo leads verificados por el motor de seriedad.</p>
        <div className="tech-line"></div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <label className="text-gray-400 text-sm block mb-1">Plataforma</label>
          <select
            className="select-dark"
            value={filters.platform}
            onChange={(e) => setFilters({ ...filters, platform: e.target.value as typeof PLATFORMS[number] })}
          >
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-1">Estado</label>
          <select
            className="select-dark"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value as typeof STATUSES[number] })}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-1">Calidad</label>
          <select
            className="select-dark"
            value={filters.qualityClass}
            onChange={(e) => setFilters({ ...filters, qualityClass: e.target.value as typeof QUALITY_CLASSES[number] })}
          >
            {QUALITY_CLASSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-1">Período</label>
          <select
            className="select-dark"
            value={filters.period}
            onChange={(e) => setFilters({ ...filters, period: Number(e.target.value) as typeof PERIODS[number] })}
          >
            {PERIODS.map((p) => (
              <option key={p} value={p}>Últimos {p} días</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <p className="text-white font-semibold">
          <span className="text-cyan-400">{filteredLeads.length}</span> leads encontrados
        </p>
      </div>

      <div className="tech-line"></div>

      {/* Leads List */}
      {filteredLeads.length > 0 ? (
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <LeadDetail
              key={lead.id}
              lead={lead}
              isExpanded={expandedId === lead.id}
              onToggle={() => toggleExpand(lead.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-900/50 rounded-xl border border-gray-700">
          <span className="text-6xl">📭</span>
          <p className="text-gray-400 mt-4 font-semibold">No hay leads con estos filtros</p>
        </div>
      )}

      <div className="tech-line"></div>

      {/* Export Buttons */}
      <div className="flex gap-4">
        <button className="btn-primary">📄 EXPORTAR PDF</button>
        <button className="btn-secondary">📊 EXPORTAR CSV</button>
      </div>
    </div>
  );
}

interface LeadDetailProps {
  lead: Lead;
  isExpanded: boolean;
  onToggle: () => void;
}

function LeadDetail({ lead, isExpanded, onToggle }: LeadDetailProps) {
  const { quality_score, quality_class, estimated_value } = lead;
  
  const scoreEmoji = quality_score > 8 ? '💎' : quality_score >= 8 ? '🟢' : quality_score >= 5 ? '🟡' : '🔴';
  const classLabel = quality_class === 'High Ticket' && quality_score > 8 ? '💎 HIGH TICKET' : 
                     quality_class === 'High Ticket' ? '🏆 HIGH TICKET' : 
                     quality_class === 'Mid' ? '🟡 MID' : '🔴 LOW';

  return (
    <div className="lead-card">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{scoreEmoji}</span>
          <span className="text-white font-bold">[{quality_score}/10]</span>
          <span className="text-yellow-400 font-semibold">{classLabel}</span>
          <span className="text-gray-400">·</span>
          <span className="text-white truncate max-w-md">{lead.title.slice(0, 55)}</span>
          <span className="text-gray-400">·</span>
          <span className="text-gray-400">{lead.platform}</span>
        </div>
        <span className="text-gray-400">{isExpanded ? '−' : '+'}</span>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Info Column */}
            <div className="space-y-2">
              <p className="text-gray-300"><strong>📍 Plataforma:</strong> {lead.platform}</p>
              <p className="text-gray-300"><strong>💰 Budget:</strong> <span className="text-green-400">{lead.budget}</span></p>
              <p className="text-gray-300"><strong>💵 Estimated Value:</strong> <code className="text-cyan-400">{estimated_value}</code></p>
              <p className="text-gray-300"><strong>👤 Autor:</strong> {lead.author}</p>
              <p className="text-gray-300"><strong>📅 Fecha:</strong> {lead.found_date.slice(0, 10)}</p>
              <p className="text-gray-300"><strong>🔑 Keywords:</strong> {lead.keywords_matched}</p>
              {lead.url && (
                <p className="text-gray-300">
                  <strong>🔗 </strong>
                  <a href={lead.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    Abrir Lead
                  </a>
                </p>
              )}
            </div>

            {/* Score Column */}
            <div className="space-y-2">
              <h4 className="text-white font-semibold">🧠 ANÁLISIS IA</h4>
              <p className="text-gray-300"><strong>⭐ Score:</strong> <span className="text-cyan-400">{quality_score}/10</span></p>
              <p className="text-gray-300"><strong>📊 Clase:</strong> {quality_class}</p>
              {lead.quality_reason && (
                <p className="text-gray-400 text-sm">💡 {lead.quality_reason}</p>
              )}
              {lead.green_flags.length > 0 && (
                <div className="mt-2">
                  <p className="text-green-400 font-semibold">✅ Señales positivas:</p>
                  {lead.green_flags.map((flag, i) => (
                    <p key={i} className="text-gray-400 text-sm">  ✅ {flag}</p>
                  ))}
                </div>
              )}
              {lead.red_flags.length > 0 && (
                <div className="mt-2">
                  <p className="text-red-400 font-semibold">🚩 Red Flags:</p>
                  {lead.red_flags.map((flag, i) => (
                    <p key={i} className="text-gray-400 text-sm">  🚩 {flag}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Actions Column */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold">⚡ ACCIONES</h4>
              <div>
                <label className="text-gray-400 text-sm block mb-1">Estado</label>
                <select className="select-dark" defaultValue={lead.status}>
                  <option value="nuevo">nuevo</option>
                  <option value="contactado">contactado</option>
                  <option value="en_negociacion">en_negociacion</option>
                  <option value="descartado">descartado</option>
                </select>
              </div>
              <button className="btn-secondary w-full">💾 Guardar</button>
              <button className="btn-secondary w-full text-red-400 border-red-400 hover:border-red-500">
                🗑️ Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
