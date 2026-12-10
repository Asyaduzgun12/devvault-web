import React, { useState, useEffect, useMemo, useRef } from 'react';
import type {
  Resource,
  ResourceCategory,
  ResourcePriority,
  ResourceStatus,
} from '../Interfaces/Resource';
import { StatsPanel } from '../Components/StatsPanel';
import { ResourceForm } from '../Components/ResourceForm';
import { ResourceCard } from '../Components/ResourceCard';

const STORAGE_KEY = 'devvault_resources_v1';

const INITIAL_RESOURCES: Resource[] = [
  {
    id: '1',
    title: 'OWASP Top 10 Web Uygulama Güvenlik Riskleri',
    url: 'https://owasp.org/www-project-top-ten/',
    category: 'Siber Güvenlik',
    status: 'Tamamlandı',
    priority: 'Yüksek',
    notes: 'Broken Access Control, Injection ve Authentication zafiyetleri için savunma yöntemleri incelendi.',
    createdAt: '2026-12-09T14:30:00.000Z',
  },
  {
    id: '2',
    title: 'React + TypeScript Mimari Tasarım Desenleri',
    url: 'https://react.dev/learn/typescript',
    category: 'Frontend',
    status: 'İnceleniyor',
    priority: 'Yüksek',
    notes: 'Component props tipleri, Generic yapılar ve custom hook soyutlamaları uygulanıyor.',
    createdAt: '2026-12-10T10:15:00.000Z',
  },
  {
    id: '3',
    title: 'RESTful API Güvenliği ve JWT Doğrulama Akışı',
    url: 'https://jwt.io/introduction',
    category: 'Backend',
    status: 'Okunacak',
    priority: 'Orta',
    notes: 'Access Token ve Refresh Token rotasyonu ile middleware yetkilendirme senaryoları.',
    createdAt: '2026-12-11T09:00:00.000Z',
  },
];

const PRIORITY_WEIGHT: Record<ResourcePriority, number> = {
  Yüksek: 3,
  Orta: 2,
  Düşük: 1,
};

export const DashboardPage: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_RESOURCES;
      }
    }
    return INITIAL_RESOURCES;
  });

  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [selectedStatus, setSelectedStatus] = useState<string>('Tümü');
  const [sortBy, setSortBy] = useState<'newest' | 'priority'>('newest');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resources));
  }, [resources]);

  const handleSaveResource = (
    resourceData: Omit<Resource, 'id' | 'createdAt'>,
    editId?: string
  ) => {
    if (editId) {
      setResources((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, ...resourceData } : item
        )
      );
      setEditingResource(null);
    } else {
      const newResource: Resource = {
        ...resourceData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setResources((prev) => [newResource, ...prev]);
    }
  };

  const handleDeleteResource = (id: string) => {
    setResources((prev) => prev.filter((item) => item.id !== id));
    if (editingResource?.id === id) {
      setEditingResource(null);
    }
  };

  const handleCycleStatus = (id: string) => {
    const order: ResourceStatus[] = ['Okunacak', 'İnceleniyor', 'Tamamlandı'];
    setResources((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextIndex = (order.indexOf(item.status) + 1) % order.length;
        return { ...item, status: order[nextIndex] };
      })
    );
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(resources, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'devvault-kaynaklar.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (!Array.isArray(parsed)) {
          throw new Error('Geçersiz format');
        }

        const validItems: Resource[] = parsed
          .filter((item) => item && typeof item.title === 'string')
          .map((item, idx) => ({
            id: `${Date.now()}-${idx}`,
            title: String(item.title),
            url: typeof item.url === 'string' ? item.url : '',
            category: item.category || 'Siber Güvenlik',
            status: item.status || 'Okunacak',
            priority: item.priority || 'Orta',
            notes: typeof item.notes === 'string' ? item.notes : '',
            createdAt: item.createdAt || new Date().toISOString(),
          }));

        if (validItems.length === 0) {
          setImportFeedback('Dosyada geçerli kaynak kaydı bulunamadı.');
          return;
        }

        setResources((prev) => [...validItems, ...prev]);
        setImportFeedback(`${validItems.length} adet kaynak başarıyla içe aktarıldı.`);
      } catch {
        setImportFeedback('Hatalı JSON dosyası. Lütfen geçerli bir DevVault yedeği seçin.');
      } finally {
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        setTimeout(() => setImportFeedback(null), 4000);
      }
    };
    reader.readAsText(file);
  };

  const filteredAndSortedResources = useMemo(() => {
    const filtered = resources.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.notes.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchesStatus =
        selectedStatus === 'Tümü' || item.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });

    if (sortBy === 'priority') {
      return [...filtered].sort(
        (a, b) => PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority]
      );
    }

    return filtered;
  }, [resources, searchQuery, selectedCategory, selectedStatus, sortBy]);

  const categories: ('Tümü' | ResourceCategory)[] = [
    'Tümü',
    'Siber Güvenlik',
    'Backend',
    'Frontend',
    'Yapay Zeka',
    'Algoritma & Veri Yapıları',
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 font-bold text-sm">
                DV
              </span>
              <h1 className="text-xl font-extrabold tracking-tight">
                DevVault <span className="text-indigo-400 font-medium text-sm">| Teknik Kaynak Kasası</span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Yazılım geliştirme, siber güvenlik ve araştırma kaynakları kişisel takip platformu
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 rounded-lg transition-colors"
            >
              JSON İçe Aktar ↑
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-lg transition-colors"
            >
              JSON Olarak Dışa Aktar ↓
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {importFeedback && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-800">
            {importFeedback}
          </div>
        )}

        <StatsPanel resources={resources} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <ResourceForm
              onSave={handleSaveResource}
              editingResource={editingResource}
              onCancelEdit={() => setEditingResource(null)}
            />
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white border border-slate-200 rounded-xl p-4 mb-5 shadow-sm flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Başlık veya teknik notlarda ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'Tümü' ? 'Tüm Kategoriler' : cat}
                  </option>
                ))}
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Tümü">Tüm Durumlar</option>
                <option value="Okunacak">Okunacak</option>
                <option value="İnceleniyor">İnceleniyor</option>
                <option value="Tamamlandı">Tamamlandı</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'priority')}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="newest">Sırala: En Yeni</option>
                <option value="priority">Sırala: Öncelik</option>
              </select>
            </div>

            {filteredAndSortedResources.length === 0 ? (
              <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                <p className="text-slate-600 font-semibold">Gösterilecek kaynak bulunamadı.</p>
                <p className="text-xs text-slate-400 mt-1">
                  Arama kriterlerini temizleyebilir veya sol panelden yeni bir kaynak ekleyebilirsiniz.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredAndSortedResources.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    onEdit={(res) => setEditingResource(res)}
                    onDelete={handleDeleteResource}
                    onCycleStatus={handleCycleStatus}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};