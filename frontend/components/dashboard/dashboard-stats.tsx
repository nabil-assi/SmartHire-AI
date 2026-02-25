"use client";

import { Briefcase, Users, UserCheck, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/language-context";

// 1. تعريف نوع البيانات القادمة من الـ API
interface DashboardStatsProps {
  stats: {
    totalActiveJobs: number;
    newApplicationsLastWeek: number;
    shortlisted: number;
    pending: number;
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const { t } = useLanguage();

  // 2. تحويل البيانات القادمة إلى مصفوفة لعرضها بسهولة
  const statsConfig = [
    {
      id: "activeJobs",
      value: stats.totalActiveJobs, // القيمة الحقيقية
      icon: Briefcase,
    },
    {
      id: "newApplicants",
      value: stats.newApplicationsLastWeek, // القيمة الحقيقية
      icon: Users,
    },
    {
      id: "shortlisted",
      value: stats.shortlisted, // القيمة الحقيقية
      icon: UserCheck,
    },
    {
      id: "pendingReview",
      value: stats.pending, // القيمة الحقيقية
      icon: Clock,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statsConfig.map((stat) => (
        <Card key={stat.id} className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">
                {t(`dashboard.${stat.id}`)}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
