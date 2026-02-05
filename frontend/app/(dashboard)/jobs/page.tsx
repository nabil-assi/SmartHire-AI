"use client";

import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Archive, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";
import { JobDetailModal } from "@/components/jobs/job-detail-modal";

const jobs = [
  {
    id: "1",
    title: "Senior Software Engineer",
    department: "Engineering",
    status: "active" as const,
    applicants: 45,
    createdDate: "2026-01-15",
    description: "We are looking for a senior software engineer to join our team...",
    skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL"],
  },
  {
    id: "2",
    title: "Product Manager",
    department: "Product",
    status: "active" as const,
    applicants: 38,
    createdDate: "2026-01-12",
    description: "Lead product strategy and development for our flagship product...",
    skills: ["Product Strategy", "Agile", "User Research", "Analytics"],
  },
  {
    id: "3",
    title: "UX Designer",
    department: "Design",
    status: "active" as const,
    applicants: 32,
    createdDate: "2026-01-10",
    description: "Create beautiful and intuitive user experiences...",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
  },
  {
    id: "4",
    title: "Data Analyst",
    department: "Analytics",
    status: "closed" as const,
    applicants: 28,
    createdDate: "2025-12-20",
    description: "Analyze data to drive business decisions...",
    skills: ["SQL", "Python", "Tableau", "Statistics"],
  },
  {
    id: "5",
    title: "DevOps Engineer",
    department: "Engineering",
    status: "active" as const,
    applicants: 22,
    createdDate: "2026-01-08",
    description: "Build and maintain our cloud infrastructure...",
    skills: ["Kubernetes", "Docker", "CI/CD", "Terraform", "AWS"],
  },
];

export default function JobsPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedJob, setSelectedJob] = useState<(typeof jobs)[0] | null>(null);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t("jobs.title")}</h1>
          <p className="text-muted-foreground">
            {filteredJobs.length} {t("nav.jobs").toLowerCase()}
          </p>
        </div>
        <Link href="/jobs/new">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            {t("jobs.createNew")}
          </Button>
        </Link>
      </div>

      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("jobs.search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder={t("jobs.filter")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">{t("jobs.active")}</SelectItem>
                  <SelectItem value="closed">{t("jobs.closed")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-medium">
                    Job Title
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Department
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    {t("jobs.status")}
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium text-center">
                    {t("jobs.applicants")}
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    {t("jobs.createdDate")}
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium text-right">
                    {t("jobs.actions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobs.map((job) => (
                  <TableRow
                    key={job.id}
                    className="border-border hover:bg-secondary/50 cursor-pointer"
                    onClick={() => setSelectedJob(job)}
                  >
                    <TableCell className="font-medium text-foreground">
                      {job.title}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {job.department}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={job.status === "active" ? "default" : "secondary"}
                        className={
                          job.status === "active"
                            ? "bg-accent/20 text-accent hover:bg-accent/30"
                            : "bg-secondary text-muted-foreground"
                        }
                      >
                        {job.status === "active" ? t("jobs.active") : t("jobs.closed")}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center text-foreground">
                      {job.applicants}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(job.createdDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setSelectedJob(job)}>
                            <Eye className="mr-2 h-4 w-4" />
                            {t("jobs.view")}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            {t("jobs.edit")}
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Archive className="mr-2 h-4 w-4" />
                            {t("jobs.archive")}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            {t("jobs.delete")}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          open={!!selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}
    </div>
  );
}
