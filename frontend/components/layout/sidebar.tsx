"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/language-context";

const navigation = [
  { id: "dashboard", href: "/dashboard", icon: LayoutDashboard },
  { id: "jobs", href: "/jobs", icon: Briefcase },
  { id: "applicants", href: "/applicants", icon: Users },
  { id: "analytics", href: "/analytics", icon: BarChart3 },
  { id: "settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { t, direction } = useLanguage();

  const getLabel = (id: string) => {
    const labels: Record<string, string> = {
      dashboard: t("nav.dashboard"),
      jobs: t("nav.jobs"),
      applicants: t("nav.applicants"),
      analytics: t("nav.analytics"),
      settings: t("nav.settings"),
    };
    return labels[id] || id;
  };

  return (
    <aside
      className={cn(
        "flex h-[calc(100vh-4rem)] flex-col border-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        direction === "rtl" ? "border-l" : "border-r",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <nav className="flex-1 space-y-1 p-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5 shrink-0", isActive && "text-sidebar-primary")} />
              {!collapsed && <span>{getLabel(item.id)}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/help"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-all hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
        >
          <HelpCircle className="h-5 w-5 shrink-0" />
          {!collapsed && <span>{t("common.help")}</span>}
        </Link>
        {!collapsed && (
          <p className="mt-2 px-3 text-xs text-sidebar-foreground/50">
            {t("common.version")} 1.0.0
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "absolute top-20 h-6 w-6 rounded-full border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-sm",
          direction === "rtl" ? "-left-3" : "-right-3"
        )}
      >
        {direction === "rtl" ? (
          collapsed ? <ChevronLeft className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />
        ) : (
          collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />
        )}
      </Button>
    </aside>
  );
}
