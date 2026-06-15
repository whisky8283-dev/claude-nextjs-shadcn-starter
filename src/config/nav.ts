import { LayoutDashboard, BarChart3, Users, Settings, type LucideIcon } from "lucide-react";

export const NAV_LINKS = [
  { label: "기능", href: "/#features" },
  { label: "가격", href: "/#pricing" },
  { label: "문서", href: "/docs" },
];

export type NavItem = { label: string; href: string; icon?: LucideIcon };

export const SIDEBAR_NAV: NavItem[] = [
  { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { label: "분석", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "사용자", href: "/dashboard/users", icon: Users },
  { label: "설정", href: "/dashboard/settings", icon: Settings },
];
