"use client";

import React from "react"

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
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

// Mock job data
const job = {
  id: "1",
  title: "Senior Software Engineer",
  department: "Engineering",
  location: "Remote / Dubai",
  skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL"],
};

export default function ApplyJobPage() {
  const { t, language } = useLanguage();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setFileError("");

    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        setUploadedFile(file);
      } else {
        setFileError(
          language === "en"
            ? "Please upload a PDF file only"
            : "يرجى تحميل ملف PDF فقط"
        );
      }
    }
  }, [language]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/pdf") {
        setUploadedFile(file);
      } else {
        setFileError(
          language === "en"
            ? "Please upload a PDF file only"
            : "يرجى تحميل ملف PDF فقط"
        );
      }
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
          : "يرجى تحميل سيرتك الذاتية"
      );
      return;
    }

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsSuccess(true);
  };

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
            <p className="text-muted-foreground max-w-sm mx-auto">
              {language === "en"
                ? `Your application for ${job.title} has been submitted. We will review your profile and get back to you soon.`
                : `تم إرسال طلبك لوظيفة ${job.title}. سنراجع ملفك الشخصي ونتواصل معك قريباً.`}
            </p>
            <div className="flex flex-col gap-2 pt-4">
              <Link href="/candidate/applications">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {t("candidate.viewMyApplications")}
                </Button>
              </Link>
              <Link href="/candidate/jobs">
                <Button variant="outline" className="w-full bg-transparent">
                  {language === "en" ? "Browse More Jobs" : "تصفح المزيد من الوظائف"}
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
          <p className="text-muted-foreground">{job.title}</p>
        </div>
      </div>

      {/* Job Summary */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">{job.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {job.department} • {job.location}
          </p>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Application Form */}
      <form onSubmit={handleSubmit}>
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">
              {language === "en" ? "Your Information" : "معلوماتك"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">{t("auth.fullName")}</Label>
              <Input
                id="fullName"
                placeholder={language === "en" ? "John Doe" : "محمد أحمد"}
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                required
              />
            </div>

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
                required
              />
            </div>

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
                required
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
              {isLoading ? t("common.loading") : t("candidate.submitApplication")}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
