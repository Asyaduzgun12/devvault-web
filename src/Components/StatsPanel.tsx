import React from 'react';
import type { Resource } from '../Interfaces/Resource';

interface StatsPanelProps {
  resources: Resource[];
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ resources }) => {
  const total = resources.length;
  const completed = resources.filter((r) => r.status === 'Tamamlandı').length;
  const inProgress = resources.filter((r) => r.status === 'İnceleniyor').length;
  const toRead = resources.filter((r) => r.status === 'Okunacak').length;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Toplam Kaynak</p>
        <p className="text-2xl font-bold text-slate-800 mt-1">{total}</p>
        <p className="text-xs text-slate-400 mt-1">Kayıtlı teknik içerik</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <p className="text-xs font-medium text-amber-600 uppercase tracking-wider">Okunacak</p>
        <p className="text-2xl font-bold text-amber-600 mt-1">{toRead}</p>
        <p className="text-xs text-slate-400 mt-1">Sıradaki çalışmalar</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">İnceleniyor</p>
        <p className="text-2xl font-bold text-blue-600 mt-1">{inProgress}</p>
        <p className="text-xs text-slate-400 mt-1">Aktif devam edenler</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Tamamlandı</p>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            %{progressPercent}
          </span>
        </div>
        <p className="text-2xl font-bold text-emerald-600 mt-1">{completed}</p>
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
          <div
            className="bg-emerald-500 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};