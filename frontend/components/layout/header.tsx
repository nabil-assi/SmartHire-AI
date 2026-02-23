"use client";

import { Bell, Globe, Search, User, ChevronDown, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";
import Cookies from "js-cookie"; // تأكد من تثبيتها: npm i js-cookie @types/js-cookie
import { useRouter } from "next/navigation";

interface HeaderProps {
  userRole?: "recruiter" | "candidate";
  userName?: string;
}

export function Header({ userRole = "candidate", userName = "Guest" }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();

  const handleLogout = () => {
    // 1. مسح الكوكيز (التوكن وبيانات المستخدم)
    Cookies.remove("token", { path: '/' });
    Cookies.remove("user", { path: '/' });

    // 2. تحديث السيرفر ليتم إعادة تشغيل الـ Layout وتختفي البيانات
    router.refresh();
    
    // 3. التوجه لصفحة تسجيل الدخول
    router.push("/login");
  };

  const recruiterNav = [
    { href: "/dashboard", label: t("nav.dashboard") },
    { href: "/jobs", label: t("nav.jobs") },
    { href: "/applicants", label: t("nav.applicants") },
  ];

  const candidateNav = [
    { href: "/candidate/jobs", label: t("nav.availableJobs") },
    { href: "/candidate/applications", label: t("nav.myApplications") },
  ];

  const navItems = userRole === "recruiter" ? recruiterNav : candidateNav;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">H</span>
          </div>
          <span className="hidden text-lg font-semibold text-foreground sm:inline-block">HireAI</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
          >
            <Globe className="h-4 w-4" />
          </Button>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 px-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <User className="h-4 w-4" />
                </div>
                <div className="hidden flex-col items-start text-left md:flex">
                  <span className="text-sm font-medium">{userName}</span>
                  <span className="text-xs text-muted-foreground capitalize">{userRole}</span>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link href="/profile" className="flex items-center w-full">
                  <User className="mr-2 h-4 w-4" /> {t("common.profile")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center w-full">
                  <Settings className="mr-2 h-4 w-4" /> {t("common.settings")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-destructive focus:bg-destructive focus:text-destructive-foreground" 
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                {t("common.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}