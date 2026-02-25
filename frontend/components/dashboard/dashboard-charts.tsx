"use client";

import {
  Bar,
  BarChart,
  Line,
  LineChart,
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
import { useLanguage } from "@/lib/i18n/language-context";


const applicationsPerJob = [
  { job: "Sr. Engineer", applications: 45 },
  { job: "Product Mgr", applications: 38 },
  { job: "UX Designer", applications: 32 },
  { job: "Data Analyst", applications: 28 },
  { job: "DevOps", applications: 22 },
];

const applicantStatusData = [
  { name: "Pending", value: 67, fill: "#3b82f6" },
  { name: "Reviewed", value: 45, fill: "#06b6d4" },
  { name: "Shortlisted", value: 23, fill: "#10b981" },
  { name: "Rejected", value: 15, fill: "#6b7280" },
];

const matchScoreTrend = [
  { month: "Jan", score: 72 },
  { month: "Feb", score: 75 },
  { month: "Mar", score: 71 },
  { month: "Apr", score: 78 },
  { month: "May", score: 82 },
  { month: "Jun", score: 85 },
];
interface DashboardChartsProps {
  data: {
    jobs: {
      title: string;
      applications: number;
    }[];
  };
}

export function DashboardCharts({ data }: DashboardChartsProps) {
  const { t } = useLanguage();

  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {/* Applications per Job */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground">
            {t("dashboard.applicationsPerJob")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              applications: {
                label: "Applications",
                color: "#3b82f6",
              },
            }}
            className="h-[280px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={applicationsPerJob}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis
                  dataKey="job"
                  type="category"
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  width={90}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="applications"
                  fill="#3b82f6"
                  radius={[0, 4, 4, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Applicant Status Distribution */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground">
            {t("dashboard.applicantStatus")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              pending: { label: "Pending", color: "#3b82f6" },
              reviewed: { label: "Reviewed", color: "#06b6d4" },
              shortlisted: { label: "Shortlisted", color: "#10b981" },
              rejected: { label: "Rejected", color: "#6b7280" },
            }}
            className="h-[280px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={applicantStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {applicantStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => (
                    <span className="text-sm text-muted-foreground">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Match Score Trend */}
      <Card className="border-border bg-card lg:col-span-2 xl:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground">
            {t("dashboard.matchScoreTrend")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              score: {
                label: "Match Score",
                color: "#06b6d4",
              },
            }}
            className="h-[280px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={matchScoreTrend}
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis
                  domain={[60, 100]}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  dot={{ fill: "#06b6d4", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#06b6d4" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
