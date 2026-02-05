"use client";

import { Briefcase, Users, UserCheck, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/language-context";

const stats = [
  {
    id: "activeJobs",
    value: 12,
    change: "+2",
    changeType: "positive" as const,
    icon: Briefcase,
  },
  {
    id: "newApplicants",
    value: 48,
    change: "+15",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    id: "shortlisted",
    value: 23,
    change: "+8",
    changeType: "positive" as const,
    icon: UserCheck,
  },
  {
    id: "pendingReview",
    value: 67,
    change: "-12",
    changeType: "negative" as const,
    icon: Clock,
  },
];

export function DashboardStats() {
  const { t } = useLanguage();

  const getLabel = (id: string) => {
    const labels: Record<string, string> = {
      activeJobs: t("dashboard.activeJobs"),
      newApplicants: t("dashboard.newApplicants"),
      shortlisted: t("dashboard.shortlisted"),
      pendingReview: t("dashboard.pendingReview"),
    };
    return labels[id] || id;
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.id} className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <span
                className={`text-sm font-medium ${
                  stat.changeType === "positive"
                    ? "text-accent"
                    : "text-destructive"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{getLabel(stat.id)}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
