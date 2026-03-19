export interface Category {
  _id: string;
  name: string;
  description?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'publisher';
}

export interface Notice {
  _id: string;
  title: string;
  content: string;
  category: Category;
  isPinned: boolean;
  publishDate: string;
  expiryDate: string;
  status: 'draft' | 'published' | 'expired';
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalNotices: number;
  activeNotices: number;
  pinnedNotices: number;
  totalCategories: number;
}
