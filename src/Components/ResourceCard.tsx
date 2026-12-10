import React from 'react';
import type { Resource, ResourcePriority, ResourceStatus } from '../Interfaces/Resource';

interface ResourceCardProps {
  resource: Resource;
  onEdit: (resource: Resource) => void;
  onDelete: (id: string) => void;
  onCycleStatus: (id: string) => void;
}

const statusStyles: Record<ResourceStatus, string> = {
  Okunacak: 'bg-amber-50 text-amber-700 border-amber-200',
  İnceleniyor: 'bg-blue-50 text-blue-700 border-blue-200',
  Tamamlandı: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const priorityStyles: Record<ResourcePriority, string> = {
  Düşük: 'bg-slate-100 text-slate-600',
  Orta: 'bg-indigo-50 text-indigo-700',
  Yüksek: 'bg-rose-50 text-rose-700',
};

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  onEdit,
  onDelete,
  onCycleStatus,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-white">
              {resource.category}
            </span>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-md ${
                priorityStyles[resource.priority]
              }`}
            >
              {resource.priority} Öncelik
            </span>
          </div>

          <button
            type="button"
            onClick={() => onCycleStatus(resource.id)}
            title="Durumu değiştirmek için tıklayın"
            className={`text-xs font-semibold px-3 py-1 rounded-full border cursor-pointer transition-transform active:scale-95 ${
              statusStyles[resource.status]
            }`}
          >
            {resource.status} ↻
          </button>
        </div>

        <h3 className="text-base font-bold text-slate-900 mb-1.5">{resource.title}</h3>

        {resource.notes && (
          <p className="text-sm text-slate-600 leading-relaxed mb-3">{resource.notes}</p>
        )}

        {resource.url && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2 mb-4 break-all"
          >
            Kaynağa Git ↗
          </a>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
        <span>Eklenme: {new Date(resource.createdAt).toLocaleDateString('tr-TR')}</span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(resource)}
            className="px-3 py-1.5 rounded-lg font-semibold text-slate-700 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={() => onDelete(resource.id)}
            className="px-3 py-1.5 rounded-lg font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  );
};