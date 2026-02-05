"use client";

import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { useLanguage } from "@/lib/i18n/language-context";

export default function DashboardPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t("dashboard.title")}</h1>
        <p className="text-muted-foreground">
          {t("dashboard.welcome")}, Sarah
        </p>
      </div>

      <DashboardStats />
      
      <QuickActions />
      
      <DashboardCharts />
    </div>
  );
}
