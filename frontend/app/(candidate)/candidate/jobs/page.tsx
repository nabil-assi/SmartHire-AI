"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, MapPin, Briefcase, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";

interface Job {
  id: string;
  title: string;
  description: string;
  requirements?: string;
  skills?: string;
  location: string;
  department?: string;
  type: string;
  experience?: string;
  createdAt: string;
}

export default function CandidateJobsPage() {
  const { t, language } = useLanguage();

  const [user, setUser] = useState<any>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/jobs`,{
          credentials: "include"
        });
        const result = await res.json();
        setJobs(result.data || []);
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const searchLower = searchQuery.toLowerCase();

      const skillsArray = job.skills
        ? job.skills.split(",").map((s) => s.trim().toLowerCase())
        : [];

      const matchesSearch =
        job.title.toLowerCase().includes(searchLower) ||
        job.description.toLowerCase().includes(searchLower) ||
        skillsArray.some((skill) => skill.includes(searchLower));

      const matchesLocation =
        locationFilter === "all" ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase());

      return matchesSearch && matchesLocation;
    });
  }, [jobs, searchQuery, locationFilter]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.ceil(
      Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays <= 1) return language === "en" ? "Today" : "اليوم";
    if (diffDays < 7)
      return language === "en"
        ? `${diffDays} days ago`
        : `منذ ${diffDays} أيام`;
    if (diffDays < 30)
      return language === "en"
        ? `${Math.floor(diffDays / 7)} weeks ago`
        : `منذ ${Math.floor(diffDays / 7)} أسابيع`;

    return date.toLocaleDateString(language === "en" ? "en-US" : "ar-EG");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span className="ml-3 text-muted-foreground">
          جاري تحميل الوظائف...
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          {t("candidate.availableJobs")}
        </h1>
        <p className="text-muted-foreground">
          {language === "en"
            ? `${filteredJobs.length} open positions`
            : `${filteredJobs.length} وظيفة متاحة`}
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="border-border bg-card">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={
                  language === "en"
                    ? "Search by job title, skills, or keywords..."
                    : "ابحث حسب المسمى الوظيفي أو المهارات..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-[160px]">
                  <MapPin className="mr-2 h-4 w-4" />
                  <SelectValue
                    placeholder={language === "en" ? "Location" : "الموقع"}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {language === "en" ? "All Locations" : "جميع المواقع"}
                  </SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  <SelectItem value="Dubai">Dubai</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Job Listings */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => {
          // تحويل النص إلى مصفوفة للعرض في الـ Badges
          const skillsList = job.skills
            ? job.skills.split(",").filter((s) => s.trim() !== "")
            : [];

          return (
            <Card
              key={job.id}
              className="border-border bg-card hover:shadow-lg transition-shadow flex flex-col"
            >
              <CardHeader className="pb-3">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {job.title}
                  </CardTitle>
                  <p className="text-sm text-primary font-medium">
                    {job.department || "General"}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="pb-3 space-y-4 flex-grow">
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    {job.experience || "No experience required"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDate(job.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {job.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skillsList.slice(0, 4).map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-[10px] font-normal"
                    >
                      {skill.trim()}
                    </Badge>
                  ))}
                  {skillsList.length > 4 && (
                    <Badge
                      variant="outline"
                      className="text-[10px] font-normal"
                    >
                      +{skillsList.length - 4}
                    </Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="pt-3 border-t border-border">
                <Link
                  href={`/candidate/jobs/${job.id}/apply`}
                  className="w-full"
                >
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    {t("candidate.applyNow")}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {filteredJobs.length === 0 && (
        <Card className="border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">
            {language === "en"
              ? "No jobs found matching your criteria"
              : "لم يتم العثور على وظائف تطابق معاييرك"}
          </p>
        </Card>
      )}
    </div>
  );
}
