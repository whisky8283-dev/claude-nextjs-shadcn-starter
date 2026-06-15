export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: "admin" | "user";
};

export type NavItem = {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
