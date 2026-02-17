import { Statistics, SearchHistory } from '@/types';

interface AnalyticsPageProps {
  stats: Statistics;
  searchHistory: SearchHistory[];
}

export function AnalyticsPage({ stats, searchHistory }: AnalyticsPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">📊 Analytics</h2>
        <div className="tech-line"></div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">✅ APROBADOS</p>
          <p className="text-2xl font-bold text-white">{stats.total_leads}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">🗄️ ARCHIVADOS</p>
          <p className="text-2xl font-bold text-white">{stats.total_archived}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">🏆 HIGH TICKET</p>
          <p className="text-2xl font-bold text-white">{stats.high_tickets}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">⭐ SCORE PROM</p>
          <p className="text-2xl font-bold text-white">{stats.avg_quality_score}/10</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs uppercase">📊 APROBACIÓN</p>
          <p className="text-2xl font-bold text-white">{stats.approval_rate}%</p>
        </div>
      </div>

      <div className="tech-line"></div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Daily Leads */}
        <div className="metric-card">
          <h3 className="text-white font-semibold mb-4">📈 Leads por Día</h3>
          {Object.keys(stats.daily_leads).length > 0 ? (
            <div className="h-48">
              <div className="flex items-end justify-between h-full gap-1">
                {Object.entries(stats.daily_leads).map(([date, count]) => {
                  const maxCount = Math.max(...Object.values(stats.daily_leads));
                  const height = (count / maxCount) * 100;
                  return (
                    <div key={date} className="flex flex-col items-center gap-1 flex-1">
                      <div
                        className="w-full bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-t"
                        style={{ height: `${height}%` }}
                      ></div>
                      <span className="text-gray-400 text-xs">{date.slice(-2)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-gray-500">Sin datos suficientes</p>
          )}
        </div>

        {/* Quality Distribution */}
        <div className="metric-card">
          <h3 className="text-white font-semibold mb-4">🏆 Distribución por Calidad</h3>
          {Object.keys(stats.by_quality_class).length > 0 ? (
            <div className="space-y-3">
              {Object.entries(stats.by_quality_class).map(([cls, count]) => {
                const maxCount = Math.max(...Object.values(stats.by_quality_class));
                const width = (count / maxCount) * 100;
                const color = cls === 'High Ticket' 
                  ? 'from-yellow-500 to-yellow-400' 
                  : cls === 'Mid' 
                    ? 'from-gray-500 to-gray-400' 
                    : 'from-red-500 to-red-400';
                return (
                  <div key={cls}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{cls}</span>
                      <span className="text-white font-medium">{count}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div
                        className={`bg-gradient-to-r ${color} h-3 rounded-full transition-all`}
                        style={{ width: `${width}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500">Sin datos</p>
          )}
        </div>
      </div>

      <div className="tech-line"></div>

      {/* Search History */}
      <div className="metric-card">
        <h3 className="text-white font-semibold mb-4">🕐 Historial de Búsquedas</h3>
        {searchHistory.length === 0 ? (
          <p className="text-gray-500">Sin búsquedas registradas</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Keywords</th>
                  <th>Plataformas</th>
                  <th>Encontrados</th>
                  <th>Aprobados</th>
                  <th>Archivados</th>
                </tr>
              </thead>
              <tbody>
                {searchHistory.map((search, index) => (
                  <tr key={index}>
                    <td className="text-gray-300">{search.search_date}</td>
                    <td className="text-gray-300">{search.keywords}</td>
                    <td className="text-gray-300">{search.platforms}</td>
                    <td className="text-cyan-400">{search.leads_found}</td>
                    <td className="text-green-400">{search.leads_approved}</td>
                    <td className="text-yellow-400">{search.leads_archived}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
