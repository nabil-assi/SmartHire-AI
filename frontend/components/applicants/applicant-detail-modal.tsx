"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Download,
  UserCheck,
  UserX,
  MessageSquare,
  FileText,
  Briefcase,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n/language-context";

interface Applicant {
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

interface ApplicantDetailModalProps {
  applicant: Applicant;
  open: boolean;
  onClose: () => void;
}

export function ApplicantDetailModal({
  applicant,
  open,
  onClose,
}: ApplicantDetailModalProps) {
  const { t, language } = useLanguage();
  const [notes, setNotes] = useState(applicant.notes);
  const [status, setStatus] = useState(applicant.status);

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
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold">
                {applicant.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-foreground">
                  {applicant.name}
                </DialogTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {applicant.job}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-2">
                    <Progress value={applicant.matchScore} className="h-2 w-20" />
                    <span
                      className={`text-sm font-bold ${
                        applicant.matchScore >= 85
                          ? "text-accent"
                          : applicant.matchScore >= 70
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    >
                      {applicant.matchScore}% Match
                    </span>
                  </div>
                  <Badge className={getStatusBadgeClass(status)}>{status}</Badge>
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        {/* Contact Info */}
        <div className="flex flex-wrap gap-4 py-4 border-b border-border">
          <a
            href={`mailto:${applicant.email}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-4 w-4" />
            {applicant.email}
          </a>
          <a
            href={`tel:${applicant.phone}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            {applicant.phone}
          </a>
          {applicant.linkedIn && (
            <a
              href={`https://${applicant.linkedIn}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview">{t("applicants.overview")}</TabsTrigger>
            <TabsTrigger value="cv">{t("applicants.originalCV")}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-4">
            {/* AI Summary */}
            <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">
                  {t("applicants.aiSummary")}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {applicant.aiSummary}
              </p>
            </div>

            {/* Key Skills */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                {t("applicants.keySkills")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {applicant.skills.map((skill) => (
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

            {/* Work Experience */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                {t("applicants.experience")}
              </h3>
              <div className="space-y-4">
                {applicant.experience.map((exp, index) => (
                  <div
                    key={index}
                    className="border-l-2 border-primary/30 pl-4 py-1"
                  >
                    <p className="font-medium text-foreground">{exp.title}</p>
                    <p className="text-sm text-primary">{exp.company}</p>
                    <p className="text-xs text-muted-foreground mb-1">
                      {exp.period}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                {t("applicants.education")}
              </h3>
              <div className="space-y-3">
                {applicant.education.map((edu, index) => (
                  <div
                    key={index}
                    className="border-l-2 border-accent/30 pl-4 py-1"
                  >
                    <p className="font-medium text-foreground">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution} • {edu.year}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recruiter Notes */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                {t("applicants.recruiterNotes")}
              </h3>
              <Textarea
                placeholder={
                  language === "en"
                    ? "Add notes about this candidate..."
                    : "أضف ملاحظات حول هذا المرشح..."
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </TabsContent>

          <TabsContent value="cv" className="mt-4">
            <div className="rounded-lg border border-border bg-secondary/30 p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">
                {language === "en"
                  ? "CV Preview would be displayed here"
                  : "سيتم عرض معاينة السيرة الذاتية هنا"}
              </p>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                {t("applicants.downloadCV")}
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border mt-6">
          <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Change status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">{t("applicants.pending")}</SelectItem>
              <SelectItem value="reviewed">{t("applicants.reviewed")}</SelectItem>
              <SelectItem value="shortlisted">
                {t("applicants.shortlisted")}
              </SelectItem>
              <SelectItem value="rejected">{t("applicants.rejected")}</SelectItem>
            </SelectContent>
          </Select>

          <Button className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
            <UserCheck className="h-4 w-4" />
            {t("applicants.shortlist")}
          </Button>

          <Button
            variant="outline"
            className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 bg-transparent"
          >
            <UserX className="h-4 w-4" />
            {t("applicants.reject")}
          </Button>

          <Button variant="outline" className="gap-2 ml-auto bg-transparent">
            <Download className="h-4 w-4" />
            {t("applicants.downloadCV")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
