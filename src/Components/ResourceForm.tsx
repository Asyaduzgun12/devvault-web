import React, { useState, useEffect } from 'react';
import type {
  Resource,
  ResourceCategory,
  ResourcePriority,
  ResourceStatus,
} from '../Interfaces/Resource';

interface ResourceFormProps {
  onSave: (resourceData: Omit<Resource, 'id' | 'createdAt'>, editId?: string) => void;
  editingResource: Resource | null;
  onCancelEdit: () => void;
}

const CATEGORIES: ResourceCategory[] = [
  'Siber Güvenlik',
  'Backend',
  'Frontend',
  'Yapay Zeka',
  'Algoritma & Veri Yapıları',
];

const STATUSES: ResourceStatus[] = ['Okunacak', 'İnceleniyor', 'Tamamlandı'];
const PRIORITIES: ResourcePriority[] = ['Düşük', 'Orta', 'Yüksek'];

export const ResourceForm: React.FC<ResourceFormProps> = ({
  onSave,
  editingResource,
  onCancelEdit,
}) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('Siber Güvenlik');
  const [status, setStatus] = useState<ResourceStatus>('Okunacak');
  const [priority, setPriority] = useState<ResourcePriority>('Orta');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingResource) {
      setTitle(editingResource.title);
      setUrl(editingResource.url);
      setCategory(editingResource.category);
      setStatus(editingResource.status);
      setPriority(editingResource.priority);
      setNotes(editingResource.notes);
      setError('');
    } else {
      resetForm();
    }
  }, [editingResource]);

  const resetForm = () => {
    setTitle('');
    setUrl('');
    setCategory('Siber Güvenlik');
    setStatus('Okunacak');
    setPriority('Orta');
    setNotes('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (title.trim().length < 3) {
      setError('Kaynak başlığı en az 3 karakter olmalıdır.');
      return;
    }

    onSave(
      {
        title: title.trim(),
        url: url.trim(),
        category,
        status,
        priority,
        notes: notes.trim(),
      },
      editingResource?.id
    );

    if (!editingResource) {
      resetForm();
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          {editingResource ? 'Kaynağı Güncelle' : 'Yeni Kaynak Ekle'}
        </h2>
        {editingResource && (
          <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
            Düzenleme Modu
          </span>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Kaynak / Konu Başlığı *
          </label>
          <input
            type="text"
            placeholder="Örn: OWASP Top 10 Zafiyet Analizi"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Bağlantı (URL)
          </label>
          <input
            type="url"
            placeholder="https://owasp.org/..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Kategori
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ResourceCategory)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Öncelik
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as ResourcePriority)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {PRIORITIES.map((prio) => (
                <option key={prio} value={prio}>
                  {prio}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Çalışma Durumu
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ResourceStatus)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Teknik Notlar
          </label>
          <textarea
            rows={3}
            placeholder="Önemli çıkarımlar, komutlar veya çalışma notları..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors shadow-sm"
          >
            {editingResource ? 'Değişiklikleri Kaydet' : '+ Kaynağı Ekle'}
          </button>

          {editingResource && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors"
            >
              İptal
            </button>
          )}
        </div>
      </form>
    </div>
  );
};