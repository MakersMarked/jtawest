export type Badge = 'none' | 'hot' | 'new';

export interface Property {
  _id: string;
  addr: string;
  city: string;
  ask: string;
  arv: string;
  repair: string;
  equity: string;
  meta: string;
  badge: Badge;
  notes: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface NewProperty {
  addr: string;
  city: string;
  ask: string;
  arv: string;
  repair: string;
  equity: string;
  meta: string;
  badge: Badge;
  notes: string;
  imageFile?: File | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
