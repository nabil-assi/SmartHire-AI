"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowLeft,
  Upload,
  FileText,
  CheckCircle,
  X,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";
import Cookies from "js-cookie";

interface Job {
  id: string;
  title: string;
  description: string;
  requirements?: string;
  skills?: string | string[];
  location: string;
  department?: string;
  type: string;
  experience?: string;
  createdAt: string;
}
// id
// email
// password
// fullName
// phone
// role
interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
}
export default function ApplyJobPage() {
  const { t, language } = useLanguage();
  const params = useParams();
  const jobId = params.id;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (!apiUrl || !jobId) return;
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const jobRes = await fetch(`${apiUrl}/api/jobs/${jobId}`, {
          credentials: "include",
        });

        if (!jobRes.ok) throw new Error(`Job API Error: ${jobRes.status}`);

        const jobResult = await jobRes.json();
        setJob(jobResult.data || null);

        const userCookie = Cookies.get("user");

        if (userCookie) {
          let userData;
          try {
            userData = JSON.parse(userCookie);
          } catch (e) {
            console.error("Malformed user cookie:", e);
            return;
          }

          if (userData && userData.id) {
            const userRes = await fetch(`${apiUrl}/api/users/${userData.id}`, {
              credentials: "include",
            });

            if (userRes.ok) {
              const userResult = await userRes.json();
              if (userResult.data) {
                setUser(userResult.data);

                setFormData({
                  fullName: userResult.data.fullName || "",
                  email: userResult.data.email || "",
                  phone: userResult.data.phone || "",
                });
              }
            } else {
              console.error("User API Error:", userRes);
            }
          }
        }
      } catch (error) {
        console.error("Critical Fetch Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [jobId, apiUrl]); // تمت إضافة التبعيات الصحيحة
  // Drag & Drop handlers
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    if (e.type === "dragleave") setDragActive(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      setFileError("");

      const file = e.dataTransfer.files?.[0];
      if (file) {
        if (file.type === "application/pdf") setUploadedFile(file);
        else
          setFileError(
            language === "en"
              ? "Please upload a PDF file only"
              : "يرجى تحميل ملف PDF فقط",
          );
      }
    },
    [language],
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") setUploadedFile(file);
      else
        setFileError(
          language === "en"
            ? "Please upload a PDF file only"
            : "يرجى تحميل ملف PDF فقط",
        );
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setFileError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFile) {
      setFileError(
        language === "en"
          ? "Please upload your CV"
          : "يرجى تحميل سيرتك الذاتية",
      );
      return;
    }
    setIsLoading(true);
    try {
      console.log(jobId);
      if (!jobId || typeof jobId !== "string") {
        console.error("Job ID is missing!");
        return;
      }
      const data = new FormData();
      data.append("cv", uploadedFile);
      data.append("jobId", jobId);

      // الاتصال الفعلي بالباك إند
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/jobs/${jobId}/apply`,
        {
          method: "POST",
          body: data,
          credentials: "include",
        },
      );

      if (!response.ok) throw new Error("Failed to submit");
      setIsSuccess(true);
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setIsLoading(false);
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsSuccess(true);
  };

  // تحويل skills لأي صيغة Array قبل map
  const skillsArray =
    job?.skills && Array.isArray(job.skills)
      ? job.skills
      : job?.skills
        ? job.skills.split(",").map((s) => s.trim())
        : [];

  if (isSuccess) {
    return (
      <div className="max-w-lg mx-auto py-12">
        <Card className="border-border bg-card text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-accent/20">
              <CheckCircle className="h-8 w-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">
              {t("candidate.applicationSuccess")}
            </h2>
            <div className="flex flex-col gap-2 pt-4">
              <Link href="/candidate/applications">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {t("candidate.viewMyApplications")}
                </Button>
              </Link>
              <Link href="/candidate/jobs">
                <Button variant="outline" className="w-full bg-transparent">
                  {language === "en"
                    ? "Browse More Jobs"
                    : "تصفح المزيد من الوظائف"}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button & Title */}
      <div className="flex items-center gap-4">
        <Link href="/candidate/jobs">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {language === "en" ? "Apply for Position" : "التقدم للوظيفة"}
          </h1>
        </div>
      </div>

      {/* Job Summary */}
      {job && (
        <Card className="border-border bg-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">{job.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {job.department} • {job.location}
            </p>
            <div className="flex flex-wrap gap-2">
              {skillsArray.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Application Form */}
      <form onSubmit={handleSubmit}>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">
              {language === "en" ? "Your Information" : "معلوماتك"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName">{t("auth.fullName")}</Label>
              <Input
                id="fullName"
                placeholder={language === "en" ? "John Doe" : "محمد أحمد"}
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                disabled
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">{t("auth.email")}</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                disabled
                required
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">{t("candidate.phone")}</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+971 50 123 4567"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                disabled
              />
            </div>

            {/* CV Upload */}
            <div className="space-y-2">
              <Label>{t("candidate.uploadCV")}</Label>
              <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive
                    ? "border-primary bg-primary/5"
                    : uploadedFile
                      ? "border-accent bg-accent/5"
                      : fileError
                        ? "border-destructive bg-destructive/5"
                        : "border-border hover:border-primary/50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {uploadedFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText className="h-8 w-8 text-accent" />
                    <div className="text-left">
                      <p className="font-medium text-foreground">
                        {uploadedFile.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="ml-2"
                      onClick={removeFile}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                    <p className="text-foreground font-medium">
                      {t("candidate.dragDrop")}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {t("candidate.pdfOnly")}
                    </p>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </>
                )}
              </div>
              {fileError && (
                <div className="flex items-center gap-2 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  {fileError}
                </div>
              )}
            </div>

            {/* Privacy Note */}
            <p className="text-xs text-muted-foreground">
              {t("candidate.privacyNote")}
            </p>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading
                ? t("common.loading")
                : t("candidate.submitApplication")}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
