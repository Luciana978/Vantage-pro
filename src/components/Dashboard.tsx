import { useState, useEffect } from 'react';
import { Lead, Statistics } from '@/types';
import { LeadCard } from './LeadCard';
import { getStoredLeads, calculateStatistics } from '@/services/api';

interface DashboardProps {
  stats: Statistics;
  recentLeads: Lead[];
}

export function Dashboard({ stats, recentLeads }: DashboardProps) {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div>
        <h1 className="hero-title">🎯 Lead Sniper Pro</h1>
        <p className="hero-subtitle">
          Motor de búsqueda inteligente que encuentra clientes serios mientras tomás un café ☕
        </p>
        <div className="tech-line"></div>
      </div>

      {/* Business Intelligence Metrics */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">📊 Business Intelligence</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="metric-card">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">🔍 TOTAL LEADS BUSCADOS</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.total_processed}</p>
          </div>
          <div className="metric-card">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">💎 ALTA CALIDAD (&gt;8)</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.high_tickets}</p>
          </div>
          <div className="metric-card">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">🗑️ LEADS DESCARTADOS</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.total_archived}</p>
          </div>
        </div>
        <div className="tech-line"></div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="metric-card">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">✅ APROBADOS</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.total_leads}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">🆕 HOY</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.leads_today}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">🏆 HIGH TICKET</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.high_tickets}</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">⭐ SCORE PROM</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.avg_quality_score}/10</p>
        </div>
        <div className="metric-card">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">📊 APROBACIÓN</p>
          <p className="text-2xl font-bold text-white mt-1">{stats.approval_rate}%</p>
        </div>
      </div>

      <div className="tech-line"></div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent High Tickets */}
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold text-white mb-4">🏆 Últimos High Tickets</h2>
          {recentLeads.length > 0 ? (
            <div className="space-y-4">
              {recentLeads.map((lead) => (
                <LeadCard key={lead.id} lead={lead} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-900/50 rounded-xl border border-gray-700">
              <span className="text-6xl">🔍</span>
              <p className="text-gray-400 mt-4 font-semibold">No hay High Tickets aún</p>
              <p className="text-gray-500 mt-2">Hacé tu primera búsqueda desde el panel lateral</p>
            </div>
          )}
        </div>

        {/* Side Stats */}
        <div className="space-y-6">
          {/* By Quality */}
          <div>
            <h3 className="text-white font-semibold mb-4">📊 Por Calidad</h3>
            <div className="space-y-3">
              {Object.entries(stats.by_quality_class).map(([cls, count]) => {
                const emoji = cls === 'High Ticket' ? '🏆' : cls === 'Mid' ? '🟡' : '🔴';
                const color = cls === 'High Ticket' ? 'text-yellow-400' : cls === 'Mid' ? 'text-yellow-500' : 'text-red-400';
                return (
                  <div key={cls} className="flex justify-between items-center bg-gray-800/50 p-3 rounded-lg">
                    <span className="text-white">{emoji} {cls}</span>
                    <span className={`font-bold ${color}`}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* By Platform */}
          <div>
            <h3 className="text-white font-semibold mb-4">🌐 Por Plataforma</h3>
            <div className="space-y-2">
              {Object.entries(stats.by_platform).map(([platform, count]) => (
                <div key={platform} className="bg-gray-800/50 p-2 rounded-lg">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{platform}</span>
                    <span className="text-cyan-400 font-medium">{count}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all"
                      style={{ width: `${(count / Math.max(...Object.values(stats.by_platform))) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
