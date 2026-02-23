"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  UserCheck,
  UserX,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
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
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";
import { ApplicantDetailModal } from "@/components/applicants/applicant-detail-modal";

interface applicants {
  id: string;
  name: string;
  email: string;
  phone: string;
  linkedIn: string;
  job: string;
  jobId: string;
  matchScore: number;
  status: "pending" | "reviewed" | "shortlisted" | "rejected";
  appliedDate: string;
  lastUpdated: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    period: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
  aiSummary: string;
  notes: string;
}
// const applicants = [
//   {
//     id: "1",
//     name: "Ahmed Hassan",
//     email: "ahmed.hassan@email.com",
//     phone: "+971 50 123 4567",
//     linkedIn: "linkedin.com/in/ahmedhassan",
//     job: "Senior Software Engineer",
//     jobId: "1",
//     matchScore: 92,
//     status: "shortlisted" as const,
//     appliedDate: "2026-01-28",
//     lastUpdated: "2026-01-30",
//     skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL", "MongoDB"],
//     experience: [
//       {
//         title: "Senior Developer",
//         company: "Tech Corp",
//         period: "2022 - Present",
//         description: "Led development of enterprise React applications",
//       },
//       {
//         title: "Full Stack Developer",
//         company: "StartupXYZ",
//         period: "2019 - 2022",
//         description: "Built scalable web applications using Node.js and React",
//       },
//     ],
//     education: [
//       {
//         degree: "MSc Computer Science",
//         institution: "MIT",
//         year: "2019",
//       },
//     ],
//     aiSummary:
//       "Strong senior developer with 5+ years experience in React ecosystem. Excellent match for the role with proven leadership skills and AWS expertise. Recommended for technical interview.",
//     notes: "",
//   },
//   // {
//   //   id: "2",
//   //   name: "Sarah Miller",
//   //   email: "sarah.miller@email.com",
//   //   phone: "+1 555 234 5678",
//   //   linkedIn: "linkedin.com/in/sarahmiller",
//   //   job: "Senior Software Engineer",
//   //   jobId: "1",
//   //   matchScore: 87,
//   //   status: "reviewed" as const,
//   //   appliedDate: "2026-01-25",
//   //   lastUpdated: "2026-01-29",
//   //   skills: ["React", "JavaScript", "Python", "Docker", "PostgreSQL"],
//   //   experience: [
//   //     {
//   //       title: "Software Engineer",
//   //       company: "BigTech Inc",
//   //       period: "2021 - Present",
//   //       description: "Developing microservices architecture",
//   //     },
//   //   ],
//   //   education: [
//   //     {
//   //       degree: "BSc Software Engineering",
//   //       institution: "Stanford University",
//   //       year: "2021",
//   //     },
//   //   ],
//   //   aiSummary:
//   //     "Solid mid-level developer with good React skills. Missing some required AWS experience but shows strong learning potential.",
//   //   notes: "Scheduled for first interview on Feb 5",
//   // },
//   // {
//   //   id: "3",
//   //   name: "John Smith",
//   //   email: "john.smith@email.com",
//   //   phone: "+44 20 7946 0958",
//   //   linkedIn: "",
//   //   job: "Product Manager",
//   //   jobId: "2",
//   //   matchScore: 85,
//   //   status: "pending" as const,
//   //   appliedDate: "2026-01-30",
//   //   lastUpdated: "2026-01-30",
//   //   skills: ["Product Strategy", "Agile", "Jira", "User Research", "SQL"],
//   //   experience: [
//   //     {
//   //       title: "Product Manager",
//   //       company: "SaaS Company",
//   //       period: "2020 - Present",
//   //       description: "Managing B2B product roadmap",
//   //     },
//   //   ],
//   //   education: [
//   //     {
//   //       degree: "MBA",
//   //       institution: "London Business School",
//   //       year: "2020",
//   //     },
//   //   ],
//   //   aiSummary:
//   //     "Experienced PM with strong B2B background. Good fit for the product management role.",
//   //   notes: "",
//   // },
//   // {
//   //   id: "4",
//   //   name: "Maria Garcia",
//   //   email: "maria.garcia@email.com",
//   //   phone: "+34 612 345 678",
//   //   linkedIn: "linkedin.com/in/mariagarcia",
//   //   job: "UX Designer",
//   //   jobId: "3",
//   //   matchScore: 78,
//   //   status: "pending" as const,
//   //   appliedDate: "2026-01-29",
//   //   lastUpdated: "2026-01-29",
//   //   skills: ["Figma", "Adobe XD", "User Research", "Prototyping", "CSS"],
//   //   experience: [
//   //     {
//   //       title: "UI/UX Designer",
//   //       company: "Design Studio",
//   //       period: "2019 - Present",
//   //       description: "Creating user-centered designs for mobile apps",
//   //     },
//   //   ],
//   //   education: [
//   //     {
//   //       degree: "BFA Graphic Design",
//   //       institution: "Parsons School of Design",
//   //       year: "2019",
//   //     },
//   //   ],
//   //   aiSummary:
//   //     "Creative designer with solid mobile design experience. Could benefit from more enterprise product experience.",
//   //   notes: "",
//   // },
//   // {
//   //   id: "5",
//   //   name: "David Lee",
//   //   email: "david.lee@email.com",
//   //   phone: "+65 9123 4567",
//   //   linkedIn: "linkedin.com/in/davidlee",
//   //   job: "Senior Software Engineer",
//   //   jobId: "1",
//   //   matchScore: 72,
//   //   status: "rejected" as const,
//   //   appliedDate: "2026-01-20",
//   //   lastUpdated: "2026-01-26",
//   //   skills: ["Java", "Spring Boot", "MySQL", "Jenkins"],
//   //   experience: [
//   //     {
//   //       title: "Backend Developer",
//   //       company: "Enterprise Corp",
//   //       period: "2018 - Present",
//   //       description: "Building Java-based enterprise systems",
//   //     },
//   //   ],
//   //   education: [
//   //     {
//   //       degree: "BSc Computer Science",
//   //       institution: "NUS",
//   //       year: "2018",
//   //     },
//   //   ],
//   //   aiSummary:
//   //     "Strong Java backend developer but lacks required React/frontend experience for this role.",
//   //   notes: "Rejected - does not match frontend requirements",
//   // },
//   // {
//   //   id: "6",
//   //   name: "Fatima Al-Rashid",
//   //   email: "fatima.alrashid@email.com",
//   //   phone: "+966 50 987 6543",
//   //   linkedIn: "linkedin.com/in/fatimaalrashid",
//   //   job: "DevOps Engineer",
//   //   jobId: "5",
//   //   matchScore: 89,
//   //   status: "shortlisted" as const,
//   //   appliedDate: "2026-01-27",
//   //   lastUpdated: "2026-01-31",
//   //   skills: ["Kubernetes", "Docker", "AWS", "Terraform", "Python", "CI/CD"],
//   //   experience: [
//   //     {
//   //       title: "DevOps Engineer",
//   //       company: "Cloud Solutions Ltd",
//   //       period: "2020 - Present",
//   //       description: "Managing cloud infrastructure on AWS",
//   //     },
//   //   ],
//   //   education: [
//   //     {
//   //       degree: "BSc Information Technology",
//   //       institution: "King Saud University",
//   //       year: "2020",
//   //     },
//   //   ],
//   //   aiSummary:
//   //     "Excellent DevOps candidate with strong AWS and Kubernetes experience. Highly recommended for this position.",
//   //   notes: "Top candidate - schedule final interview",
//   // },

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "pending", label: "Pending" },
  { value: "reviewed", label: "Reviewed" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "rejected", label: "Rejected" },
];

const jobOptions = [
  { value: "all", label: "All Jobs" },
  { value: "1", label: "Senior Software Engineer" },
  { value: "2", label: "Product Manager" },
  { value: "3", label: "UX Designer" },
  { value: "5", label: "DevOps Engineer" },
];

export default function ApplicantsPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");

  const [isLoading, setIsLoading] = useState(true);
  const [applicants, setApplicants] = useState<applicants[]>([]);
  const [selectedApplicants, setSelectedApplicants] = useState<string[]>([]);
  const [selectedApplicant, setSelectedApplicant] = useState<applicants | null>(
    null,
  );

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/applications`,
          {
            credentials: "include",
          },
        );
        const result = await res.json();
        setApplicants(result.data || []);
      } catch (error) {
        console.error(`Fetch Error: ${error}`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // السطر 321 وما حوله في ملف الفرونت إند
  const filteredApplicants = applicants.filter((applicant) => {
    // تأمين القيم قبل معالجتها بـ toLowerCase
    const name = (applicant?.name || "").toLowerCase();
    const email = (applicant?.email || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();

    const matchesSearch =
      name.includes(query) ||
      email.includes(query) ||
      (applicant?.skills || []).some((s) => s?.toLowerCase().includes(query));

    const matchesStatus =
      statusFilter === "all" || applicant.status === statusFilter;
    const matchesJob = jobFilter === "all" || applicant.jobId === jobFilter;

    return matchesSearch && matchesStatus && matchesJob;
  });

  const toggleSelectAll = () => {
    if (selectedApplicants.length === filteredApplicants.length) {
      setSelectedApplicants([]);
    } else {
      setSelectedApplicants(filteredApplicants.map((a) => a.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedApplicants((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "shortlisted":
        return "bg-accent/20 text-accent";
      case "reviewed":
        return "bg-primary/20 text-primary";
      case "pending":
        return "bg-secondary text-muted-foreground";
      case "rejected":
        return "bg-destructive/20 text-destructive";
      default:
        return "bg-secondary text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "shortlisted":
        return t("applicants.shortlisted");
      case "reviewed":
        return t("applicants.reviewed");
      case "pending":
        return t("applicants.pending");
      case "rejected":
        return t("applicants.rejected");
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {t("applicants.title")}
          </h1>
          <p className="text-muted-foreground">
            {filteredApplicants.length} {t("nav.applicants").toLowerCase()}
          </p>
        </div>
        {selectedApplicants.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                {t("applicants.bulkActions")} ({selectedApplicants.length})
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <UserCheck className="mr-2 h-4 w-4 text-accent" />
                {t("applicants.shortlistSelected")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <UserX className="mr-2 h-4 w-4 text-destructive" />
                {t("applicants.rejectSelected")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <Card className="border-border bg-card">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("applicants.search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Select value={jobFilter} onValueChange={setJobFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by job" />
                </SelectTrigger>
                <SelectContent>
                  {jobOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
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
                  <TableHead className="w-12">
                    <Checkbox
                      checked={
                        selectedApplicants.length ===
                          filteredApplicants.length &&
                        filteredApplicants.length > 0
                      }
                      onCheckedChange={toggleSelectAll}
                    />
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Candidate
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Applied Job
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    {t("applicants.matchScore")}
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Status
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    {t("applicants.appliedDate")}
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplicants.map((applicant) => (
                  <TableRow
                    key={applicant.id}
                    className="border-border hover:bg-secondary/50 cursor-pointer"
                    onClick={() => setSelectedApplicant(applicant)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedApplicants.includes(applicant.id)}
                        onCheckedChange={() => toggleSelect(applicant.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">
                          {applicant.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {applicant.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/jobs?id=${applicant.jobId}`}
                        className="text-primary hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {applicant.job}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 min-w-[120px]">
                        <Progress
                          value={applicant.matchScore}
                          className="h-2 w-16"
                        />
                        <span
                          className={`text-sm font-medium ${
                            applicant.matchScore >= 85
                              ? "text-accent"
                              : applicant.matchScore >= 70
                                ? "text-primary"
                                : "text-muted-foreground"
                          }`}
                        >
                          {applicant.matchScore}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusBadgeClass(applicant.status)}>
                        {getStatusLabel(applicant.status)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(applicant.appliedDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          asChild
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => setSelectedApplicant(applicant)}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <UserCheck className="mr-2 h-4 w-4 text-accent" />
                            {t("applicants.shortlist")}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <UserX className="mr-2 h-4 w-4" />
                            {t("applicants.reject")}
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

      {selectedApplicant && (
        <ApplicantDetailModal
          applicant={selectedApplicant}
          open={!!selectedApplicant}
          onClose={() => setSelectedApplicant(null)}
        />
      )}
    </div>
  );
}
