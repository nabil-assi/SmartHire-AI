"use client";

import {
  X,
  Users,
  Edit,
  XCircle,
  ExternalLink,
  CheckCircle,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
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
import { useState } from "react";
import router from "next/router";

interface Job {
  id: string;
  title: string;
  department: string;
  status: "active" | "closed";
  applicants: number;
  createdDate: string;
  description: string;
  skills: string;
}

interface JobDetailModalProps {
  job: Job;
  open: boolean;
  onClose: () => void;
}

export function JobDetailModal({ job, open, onClose }: JobDetailModalProps) {
  const { t } = useLanguage();
  const [isClosing, setIsClosing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [applicants, setApplicants] = useState<any[]>([]); // يجب أن تحدد نوع البيانات هنا بناءً على ما تتوقعه من API  
  const handleDeleteJob = async () => {
    if (!confirm("Are you sure you want to delete this job?")) return;

    setIsClosing(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/jobs/${job.id}/delete`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete job");
      }

      const result = await response.json();

      toast.success(result.message || "Job deleted successfully!");

      onClose();
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error(
        error instanceof Error ? error.message : "Error deleting job",
      );
    } finally {
      setIsClosing(false);
    }
  };

  const handleCloseJob = async () => {
    if (!confirm("Are you sure you want to change this job status?")) return;

    setIsClosing(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/jobs/${job.id}/change-status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update status");
      }

      const result = await response.json();

      toast.success(result.message || "Job status updated!");

      onClose();
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error(
        error instanceof Error ? error.message : "Error updating job",
      );
    } finally {
      setIsClosing(false);
    }
  };
  const handleViewApplicants = async () => {
    setIsLoading(true); 
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/jobs/${job.id}/applications`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        },
      );

      if (!response.ok) throw new Error("Failed to fetch applicants");

      const result = await response.json();

      // هنا يجب أن تضع البيانات في State لتعرضها في الواجهة
      setApplicants(result.data);

      toast.success("Applicants loaded!");

      router.push(`/dashboard/jobs/${job.id}/applicants`); // تأكد من أن هذا المسار موجود في تطبيقك
    } catch (error) {
      toast.error("Error fetching applicants");
    } finally {
      setIsLoading(false);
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
                {job.department} • Created{" "}
                {new Date(job.createdDate).toLocaleDateString()}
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

          {/* const skillsArray = job.skills 
          ? job.skills.split(',').map(s => s.trim().toLowerCase()) 
          : []; */}

          {/* Required Skills */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">
              {t("jobs.requiredSkills")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.split(",").map((skill: string) => (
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

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
            {/* <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Edit className="h-4 w-4" />
              {t("jobs.edit")}
            </Button> */}
            <Button
              variant="destructive" // هذا يعطيه اللون الأحمر الصريح فوراً
              className="gap-2 shadow-sm hover:shadow-destructive/20 transition-all"
              onClick={() => handleDeleteJob(job.id)}
            >
              <Trash2 className="h-4 w-4" />
              {t("jobs.deleteJob")}
            </Button>
            <Button
              variant="outline"
              disabled={isClosing} // تعطيل الزر أثناء التحميل لمنع نقرات متعددة
              className={`gap-2 bg-transparent ${
                job.status === "active"
                  ? "border-destructive/30 text-destructive hover:bg-destructive/10" // ستايل الإغلاق
                  : "border-primary/30 text-primary hover:bg-primary/10" // ستايل التنشيط
              }`}
              onClick={handleCloseJob}
            >
              {isClosing ? (
                <span className="animate-spin">🌀</span> // أيقونة تحميل بسيطة
              ) : job.status === "active" ? (
                <XCircle className="h-4 w-4" />
              ) : (
                <CheckCircle className="h-4 w-4" /> // أيقونة مختلفة للتنشيط
              )}

              {job.status === "active"
                ? t("jobs.closeJob")
                : t("jobs.activeJob")}
            </Button>
            <Button
              variant="outline"
              className="gap-2 shadow-sm hover:shadow-primary/20 transition-all border-primary/30 text-primary"
              onClick={() => handleViewApplicants(job.id)}
            >
              <Users className="h-4 w-4" />
              {t("jobs.viewApplicants")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
