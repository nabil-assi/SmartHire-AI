"use client";

import { Clock, CheckCircle, XCircle, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/lib/i18n/language-context";
import { useEffect, useState } from "react";

// const myApplications = [
//   {
//     id: "1",
//     jobTitle: "Senior Software Engineer",
//     company: "HireAI Corp",
//     department: "Engineering",
//     appliedDate: "2026-01-28",
//     status: "shortlisted" as const,
//     statusMessage: "Your profile has been shortlisted! Expect a call soon.",
//   },
//   {
//     id: "2",
//     jobTitle: "Product Manager",
//     company: "HireAI Corp",
//     department: "Product",
//     appliedDate: "2026-01-20",
//     status: "reviewed" as const,
//     statusMessage: "Your application is being reviewed by our team.",
//   },
//   {
//     id: "3",
//     jobTitle: "UX Designer",
//     company: "HireAI Corp",
//     department: "Design",
//     appliedDate: "2026-01-15",
//     status: "pending" as const,
//     statusMessage: "Your application has been received and is in queue.",
//   },
//   {
//     id: "4",
//     jobTitle: "Data Analyst",
//     company: "HireAI Corp",
//     department: "Analytics",
//     appliedDate: "2025-12-10",
//     status: "rejected" as const,
//     statusMessage:
//       "We appreciate your interest but have decided to move forward with other candidates.",
//   },
// ];

export default function MyApplicationsPage() {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [myApplications, setMyApplications] = useState<any[]>([]);
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/applications/my`,
          {
            credentials: "include",
            headers: {
              "Content-type": "application/json",
            },
          },
        );
        if (!res.ok) throw new Error(`Error: ${res.status}`);
        const result = await res.json();
        setMyApplications(result.data);
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "shortlisted":
        return <CheckCircle className="h-4 w-4 text-accent" />;
      case "reviewed":
        return <Eye className="h-4 w-4 text-primary" />;
      case "pending":
        return <Clock className="h-4 w-4 text-muted-foreground" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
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
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {t("candidate.myApplications")}
        </h1>
        <p className="text-muted-foreground">
          {language === "en"
            ? `You have ${myApplications.length} applications`
            : `لديك ${myApplications.length} طلبات`}
        </p>
      </div>

      {/* Desktop Table */}
      <Card className="border-border bg-card hidden md:block">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">
                  {language === "en" ? "Job Title" : "المسمى الوظيفي"}
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  {language === "en" ? "Department" : "القسم"}
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  {t("candidate.applicationDate")}
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  {t("candidate.currentStatus")}
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  {language === "en" ? "Message" : "الرسالة"}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myApplications.map((application) => (
                <TableRow key={application.id} className="border-border">
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">
                        {application.jobTitle}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {application.company}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {application.department}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(application.appliedDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusBadgeClass(application.status)}>
                      <span className="flex items-center gap-1.5">
                        {getStatusIcon(application.status)}
                        {getStatusLabel(application.status)}
                      </span>
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm text-muted-foreground truncate">
                      {application.statusMessage}
                    </p>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Mobile Cards */}
      <div className="space-y-4 md:hidden">
        {myApplications.map((application) => (
          <Card key={application.id} className="border-border bg-card">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base font-semibold text-foreground">
                    {application.jobTitle}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {application.department}
                  </p>
                </div>
                <Badge className={getStatusBadgeClass(application.status)}>
                  <span className="flex items-center gap-1.5">
                    {getStatusIcon(application.status)}
                    {getStatusLabel(application.status)}
                  </span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t("candidate.applicationDate")}:{" "}
                {new Date(application.appliedDate).toLocaleDateString()}
              </p>
              <p className="text-sm text-muted-foreground">
                {application.statusMessage}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {myApplications.length === 0 && (
        <Card className="border-border bg-card p-8 text-center">
          <p className="text-muted-foreground mb-4">
            {language === "en"
              ? "You haven't applied to any jobs yet"
              : "لم تتقدم لأي وظائف بعد"}
          </p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            {language === "en" ? "Browse Jobs" : "تصفح الوظائف"}
          </Button>
        </Card>
      )}
    </div>
  );
}
