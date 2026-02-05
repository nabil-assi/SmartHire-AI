"use client";

import { ArrowRight, Sparkles, Users, Briefcase, BarChart3, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";

const features = [
  {
    icon: Sparkles,
    titleEn: "AI-Powered Screening",
    titleAr: "فحص مدعوم بالذكاء الاصطناعي",
    descEn: "Automatically analyze CVs and match candidates to job requirements with intelligent scoring.",
    descAr: "تحليل السير الذاتية تلقائياً ومطابقة المرشحين مع متطلبات الوظيفة بتقييم ذكي.",
  },
  {
    icon: Users,
    titleEn: "Candidate Management",
    titleAr: "إدارة المرشحين",
    descEn: "Track applicants through every stage of your hiring pipeline with ease.",
    descAr: "تتبع المتقدمين خلال كل مرحلة من مراحل التوظيف بسهولة.",
  },
  {
    icon: Briefcase,
    titleEn: "Job Portal",
    titleAr: "بوابة الوظائف",
    descEn: "Publish job listings and receive applications in a beautiful, branded portal.",
    descAr: "نشر إعلانات الوظائف واستقبال الطلبات في بوابة جميلة ومميزة.",
  },
  {
    icon: BarChart3,
    titleEn: "Analytics Dashboard",
    titleAr: "لوحة التحليلات",
    descEn: "Gain insights into your recruitment process with powerful analytics and reports.",
    descAr: "احصل على رؤى حول عملية التوظيف الخاصة بك من خلال تحليلات وتقارير قوية.",
  },
];

export default function HomePage() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">H</span>
            </div>
            <span className="text-lg font-semibold text-foreground">HireAI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="gap-2"
            >
              <Globe className="h-4 w-4" />
              {language === "en" ? "عربي" : "EN"}
            </Button>
            <Link href="/login">
              <Button variant="ghost">
                {language === "en" ? "Login" : "تسجيل الدخول"}
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                {language === "en" ? "Get Started" : "ابدأ الآن"}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Sparkles className="mr-2 h-4 w-4" />
              {language === "en"
                ? "AI-Powered Recruitment Platform"
                : "منصة توظيف مدعومة بالذكاء الاصطناعي"}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl text-balance">
              {language === "en" ? (
                <>
                  Hire Smarter with{" "}
                  <span className="text-primary">AI-Powered</span> CV Screening
                </>
              ) : (
                <>
                  وظّف بذكاء مع فحص السير الذاتية{" "}
                  <span className="text-primary">بالذكاء الاصطناعي</span>
                </>
              )}
            </h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              {language === "en"
                ? "Transform your recruitment process with intelligent CV analysis, automated candidate matching, and comprehensive analytics. Find the best talent faster."
                : "حوّل عملية التوظيف الخاصة بك من خلال تحليل السير الذاتية الذكي، ومطابقة المرشحين الآلية، والتحليلات الشاملة. اعثر على أفضل المواهب بشكل أسرع."}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {language === "en" ? "Start Free Trial" : "ابدأ التجربة المجانية"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/candidate/jobs">
                <Button size="lg" variant="outline">
                  {language === "en" ? "Browse Jobs" : "تصفح الوظائف"}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-card py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {language === "en"
                ? "Everything you need to hire the best"
                : "كل ما تحتاجه لتوظيف الأفضل"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === "en"
                ? "Our comprehensive platform streamlines your entire recruitment workflow from job posting to hiring."
                : "منصتنا الشاملة تبسط سير عمل التوظيف بالكامل من نشر الوظائف إلى التعيين."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {language === "en" ? feature.titleEn : feature.titleAr}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === "en" ? feature.descEn : feature.descAr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-2xl bg-primary/10 border border-primary/20 p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {language === "en"
                ? "Ready to transform your hiring process?"
                : "هل أنت مستعد لتحويل عملية التوظيف الخاصة بك؟"}
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              {language === "en"
                ? "Join thousands of companies using HireAI to find and hire the best talent faster than ever."
                : "انضم إلى آلاف الشركات التي تستخدم HireAI للعثور على أفضل المواهب وتوظيفها بشكل أسرع من أي وقت مضى."}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {language === "en" ? "Get Started for Free" : "ابدأ مجاناً"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  {language === "en" ? "Sign In" : "تسجيل الدخول"}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <span className="text-xs font-bold text-primary-foreground">H</span>
            </div>
            <span className="text-sm text-muted-foreground">
              2026 HireAI. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {language === "en" ? "Privacy Policy" : "سياسة الخصوصية"}
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              {language === "en" ? "Terms of Service" : "شروط الخدمة"}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
