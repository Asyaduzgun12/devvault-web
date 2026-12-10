export type ResourceCategory =
  | 'Siber Güvenlik'
  | 'Backend'
  | 'Frontend'
  | 'Yapay Zeka'
  | 'Algoritma & Veri Yapıları';

export type ResourceStatus = 'Okunacak' | 'İnceleniyor' | 'Tamamlandı';

export type ResourcePriority = 'Düşük' | 'Orta' | 'Yüksek';

export interface Resource {
  id: string;
  title: string;
  url: string;
  category: ResourceCategory;
  status: ResourceStatus;
  priority: ResourcePriority;
  notes: string;
  createdAt: string;
}