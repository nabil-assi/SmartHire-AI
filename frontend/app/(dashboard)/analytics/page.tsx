"use client";

import {
  Bar,
  BarChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n/language-context";

const skillGapData = [
  { skill: "Kubernetes", required: 85, available: 45 },
  { skill: "TypeScript", required: 90, available: 72 },
  { skill: "AWS", required: 80, available: 58 },
  { skill: "GraphQL", required: 70, available: 35 },
  { skill: "Python", required: 75, available: 68 },
  { skill: "Docker", required: 85, available: 62 },
];

const sourceData = [
  { name: "LinkedIn", value: 45, fill: "#3b82f6" },
  { name: "Direct", value: 28, fill: "#06b6d4" },
  { name: "Referrals", value: 18, fill: "#10b981" },
  { name: "Job Boards", value: 9, fill: "#8b5cf6" },
];

const timeToHireData = [
  { stage: "Application", days: 0 },
  { stage: "Screening", days: 3 },
  { stage: "Interview 1", days: 7 },
  { stage: "Interview 2", days: 12 },
  { stage: "Offer", days: 18 },
  { stage: "Hired", days: 21 },
];

export default function AnalyticsPage() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {t("analytics.title")}
          </h1>
          <p className="text-muted-foreground">
            {language === "en"
              ? "AI-powered insights for your recruitment process"
              : "رؤى مدعومة بالذكاء الاصطناعي لعملية التوظيف الخاصة بك"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t("analytics.filterByJob")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Jobs</SelectItem>
              <SelectItem value="1">Senior Software Engineer</SelectItem>
              <SelectItem value="2">Product Manager</SelectItem>
              <SelectItem value="3">UX Designer</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="30">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder={t("analytics.timeRange")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Skill Gap Analysis */}
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">
              {t("analytics.skillGap")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                required: {
                  label: "Required",
                  color: "#3b82f6",
                },
                available: {
                  label: "Available",
                  color: "#06b6d4",
                },
              }}
              className="h-[350px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={skillGapData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="skill"
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar
                    dataKey="required"
                    name="Required Level"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="available"
                    name="Candidate Average"
                    fill="#06b6d4"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Source of Applicants */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">
              {t("analytics.sourceOfApplicants")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                linkedin: { label: "LinkedIn", color: "#3b82f6" },
                direct: { label: "Direct", color: "#06b6d4" },
                referrals: { label: "Referrals", color: "#10b981" },
                jobBoards: { label: "Job Boards", color: "#8b5cf6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Time to Hire */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground">
              {t("analytics.timeToHire")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                days: {
                  label: "Days",
                  color: "#10b981",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={timeToHireData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 12 }} />
                  <YAxis
                    dataKey="stage"
                    type="category"
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    width={80}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="days"
                    fill="#10b981"
                    radius={[0, 4, 4, 0]}
                    maxBarSize={24}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
