import { useState } from 'react';
import { Lead } from '@/types';

interface ArchivePageProps {
  archivedLeads: Lead[];
  onPromote: (id: string) => void;
}

export function ArchivePage({ archivedLeads, onPromote }: ArchivePageProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">🗄️ Archivo</h2>
        <p className="text-gray-400 mt-2">
          Leads que no superaron el filtro de seriedad. Podés rescatar alguno manualmente.
        </p>
        <div className="tech-line"></div>
      </div>

      {archivedLeads.length > 0 ? (
        <>
          <p className="text-white font-semibold">
            <span className="text-cyan-400">{archivedLeads.length}</span> leads archivados
          </p>
          <div className="tech-line"></div>

          <div className="space-y-4">
            {archivedLeads.map((lead) => (
              <ArchivedLeadCard
                key={lead.id}
                lead={lead}
                isExpanded={expandedId === lead.id}
                onToggle={() => toggleExpand(lead.id)}
                onPromote={() => onPromote(lead.id)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-16 bg-gray-900/50 rounded-xl border border-gray-700">
          <span className="text-6xl">📭</span>
          <p className="text-gray-400 mt-4 font-semibold">Archivo vacío</p>
          <p className="text-gray-500 mt-2">Los leads descartados aparecerán acá</p>
        </div>
      )}
    </div>
  );
}

interface ArchivedLeadCardProps {
  lead: Lead;
  isExpanded: boolean;
  onToggle: () => void;
  onPromote: () => void;
}

function ArchivedLeadCard({ lead, isExpanded, onToggle, onPromote }: ArchivedLeadCardProps) {
  const scoreEmoji = lead.quality_score >= 8 ? '🟢' : lead.quality_score >= 5 ? '🟡' : '🔴';

  return (
    <div className="lead-card opacity-75">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{scoreEmoji}</span>
          <span className="text-gray-300 font-bold">[{lead.quality_score}/10]</span>
          <span className="text-white truncate max-w-md">{lead.title.slice(0, 55)}</span>
          <span className="text-gray-500">·</span>
          <span className="text-gray-400">{lead.platform}</span>
        </div>
        <span className="text-gray-400">{isExpanded ? '−' : '+'}</span>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Info Column */}
            <div className="space-y-2">
              <p className="text-gray-300">
                <strong>Razón:</strong> {lead.quality_reason || 'N/A'}
              </p>
              <p className="text-gray-300">
                <strong>Budget:</strong> <span className="text-yellow-400">{lead.budget}</span>
              </p>
              <p className="text-gray-300">
                <strong>Plataforma:</strong> {lead.platform}
              </p>
              {lead.url && (
                <p className="text-gray-300">
                  <strong>🔗 </strong>
                  <a href={lead.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    Ver post
                  </a>
                </p>
              )}
              {lead.red_flags.length > 0 && (
                <div className="mt-2">
                  {lead.red_flags.map((flag, i) => (
                    <p key={i} className="text-red-400 text-sm">🚩 {flag}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Actions Column */}
            <div className="flex items-center justify-center md:justify-end">
              <button
                className="btn-secondary px-8"
                onClick={(e) => {
                  e.stopPropagation();
                  onPromote();
                }}
              >
                ⬆️ Rescatar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
