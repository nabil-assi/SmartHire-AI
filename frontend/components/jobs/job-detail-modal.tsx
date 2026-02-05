"use client";

import { X, Users, Edit, XCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";

interface Job {
  id: string;
  title: string;
  department: string;
  status: "active" | "closed";
  applicants: number;
  createdDate: string;
  description: string;
  skills: string[];
}

interface JobDetailModalProps {
  job: Job;
  open: boolean;
  onClose: () => void;
}

// Sample applicants for this job
const jobApplicants = [
  { id: "1", name: "Ahmed Hassan", matchScore: 92, status: "shortlisted" },
  { id: "2", name: "Sarah Miller", matchScore: 87, status: "reviewed" },
  { id: "3", name: "John Smith", matchScore: 85, status: "pending" },
  { id: "4", name: "Maria Garcia", matchScore: 78, status: "pending" },
  { id: "5", name: "David Lee", matchScore: 72, status: "rejected" },
];

export function JobDetailModal({ job, open, onClose }: JobDetailModalProps) {
  const { t } = useLanguage();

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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-xl font-bold text-foreground">
                {job.title}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {job.department} • Created {new Date(job.createdDate).toLocaleDateString()}
              </p>
            </div>
            <Badge
              className={
                job.status === "active"
                  ? "bg-accent/20 text-accent"
                  : "bg-secondary text-muted-foreground"
              }
            >
              {job.status === "active" ? t("jobs.active") : t("jobs.closed")}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Job Description */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">
              {t("jobs.description")}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {job.description}
            </p>
          </div>

          {/* Required Skills */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">
              {t("jobs.requiredSkills")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Applicants Table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">
                {t("jobs.applicants")} ({jobApplicants.length})
              </h3>
              <Link href={`/applicants?job=${job.id}`}>
                <Button variant="ghost" size="sm" className="gap-1 text-primary">
                  {t("jobs.viewApplicants")}
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </Link>
            </div>
            <div className="border border-border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/50 hover:bg-secondary/50">
                    <TableHead className="text-muted-foreground font-medium">Name</TableHead>
                    <TableHead className="text-muted-foreground font-medium">
                      {t("applicants.matchScore")}
                    </TableHead>
                    <TableHead className="text-muted-foreground font-medium">
                      {t("jobs.status")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobApplicants.map((applicant) => (
                    <TableRow key={applicant.id} className="border-border">
                      <TableCell className="font-medium text-foreground">
                        {applicant.name}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={applicant.matchScore}
                            className="h-2 w-16"
                          />
                          <span className="text-sm text-foreground font-medium">
                            {applicant.matchScore}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusBadgeClass(applicant.status)}>
                          {applicant.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
            <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Edit className="h-4 w-4" />
              {t("jobs.edit")}
            </Button>
            <Button
              variant="outline"
              className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <XCircle className="h-4 w-4" />
              {t("jobs.closeJob")}
            </Button>
            <Link href={`/applicants?job=${job.id}`}>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Users className="h-4 w-4" />
                {t("jobs.viewApplicants")}
              </Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
