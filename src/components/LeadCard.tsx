import { Lead } from '@/types';

interface LeadCardProps {
  lead: Lead;
}

export function LeadCard({ lead }: LeadCardProps) {
  const { quality_score, quality_class, estimated_value } = lead;
  
  const scoreColor = quality_score >= 8 ? 'score-high' : quality_score >= 5 ? 'score-mid' : 'score-low';
  const classStyle = quality_class === 'High Ticket' ? 'high-ticket' : quality_class === 'Mid' ? 'mid-ticket' : 'low-ticket';

  return (
    <div className="lead-card">
      <div className="flex items-start gap-4">
        {/* Score Badge */}
        <div className="flex-shrink-0">
          <span className={`score-badge ${scoreColor}`}>{quality_score}</span>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {quality_class === 'High Ticket' && quality_score > 8 && (
              <span className={classStyle}>HIGH TICKET</span>
            )}
            <h3 className="text-white font-semibold truncate">
              {lead.title.slice(0, 55)}
            </h3>
          </div>
          <p className="text-gray-400 text-sm mt-1">
            📍 {lead.platform} · 📅 {lead.found_date.slice(0, 10)}
          </p>
        </div>

        {/* Quality Class / Value */}
        <div className="flex-shrink-0 text-right">
          {quality_class === 'High Ticket' && quality_score > 8 ? (
            <span className="text-yellow-400 font-bold">💰 {estimated_value.replace('USD ', '')}</span>
          ) : (
            <span className={classStyle}>{quality_class}</span>
          )}
        </div>

        {/* Budget */}
        <div className="flex-shrink-0 text-right">
          <span className="text-green-500 font-semibold">{lead.budget}</span>
        </div>
      </div>

      {/* Reason */}
      {lead.quality_reason && (
        <p className="text-gray-400 text-sm mt-3 pl-14">
          🧠 {lead.quality_reason.slice(0, 100)}
        </p>
      )}
    </div>
  );
}
