"use client";

import { Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";

export function QuickActions() {
  const { t } = useLanguage();

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          {t("dashboard.quickActions")}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Link href="/jobs/new">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            {t("dashboard.newJobPost")}
          </Button>
        </Link>
        <Link href="/applicants?status=pending">
          <Button variant="outline" className="gap-2 border-border text-foreground hover:bg-secondary bg-transparent">
            <Users className="h-4 w-4" />
            {t("dashboard.reviewApplicants")}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
