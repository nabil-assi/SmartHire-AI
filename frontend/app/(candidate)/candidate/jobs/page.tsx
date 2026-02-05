"use client";

import { useState } from "react";
import { Search, MapPin, Briefcase, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/i18n/language-context";
import Link from "next/link";

const availableJobs = [
  {
    id: "1",
    title: "Senior Software Engineer",
    department: "Engineering",
    location: "Remote / Dubai",
    type: "Full-time",
    experience: "5+ years",
    description:
      "We are looking for a senior software engineer to join our team and help build scalable web applications using modern technologies.",
    skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL"],
    postedDate: "2026-01-15",
  },
  {
    id: "2",
    title: "Product Manager",
    department: "Product",
    location: "New York, USA",
    type: "Full-time",
    experience: "3+ years",
    description:
      "Lead product strategy and development for our flagship product. Work closely with engineering and design teams.",
    skills: ["Product Strategy", "Agile", "User Research", "Analytics"],
    postedDate: "2026-01-12",
  },
  {
    id: "3",
    title: "UX Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    experience: "2+ years",
    description:
      "Create beautiful and intuitive user experiences for our web and mobile applications.",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
    postedDate: "2026-01-10",
  },
  {
    id: "5",
    title: "DevOps Engineer",
    department: "Engineering",
    location: "London, UK",
    type: "Full-time",
    experience: "4+ years",
    description:
      "Build and maintain our cloud infrastructure. Implement CI/CD pipelines and ensure system reliability.",
    skills: ["Kubernetes", "Docker", "CI/CD", "Terraform", "AWS"],
    postedDate: "2026-01-08",
  },
  {
    id: "6",
    title: "Data Scientist",
    department: "Analytics",
    location: "Remote / Berlin",
    type: "Full-time",
    experience: "3+ years",
    description:
      "Apply machine learning and statistical techniques to solve complex business problems.",
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Statistics"],
    postedDate: "2026-01-20",
  },
  {
    id: "7",
    title: "Marketing Manager",
    department: "Marketing",
    location: "Dubai, UAE",
    type: "Full-time",
    experience: "4+ years",
    description:
      "Lead our marketing initiatives and drive growth through innovative campaigns.",
    skills: ["Digital Marketing", "SEO", "Content Strategy", "Analytics"],
    postedDate: "2026-01-18",
  },
];

export default function CandidateJobsPage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");

  const filteredJobs = availableJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesLocation =
      locationFilter === "all" ||
      job.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return language === "en" ? "1 day ago" : "منذ يوم واحد";
    if (diffDays < 7)
      return language === "en" ? `${diffDays} days ago` : `منذ ${diffDays} أيام`;
    if (diffDays < 30)
      return language === "en"
        ? `${Math.floor(diffDays / 7)} weeks ago`
        : `منذ ${Math.floor(diffDays / 7)} أسابيع`;
    return date.toLocaleDateString();
  };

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
                    : "ابحث حسب المسمى الوظيفي أو المهارات أو الكلمات المفتاحية..."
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
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="dubai">Dubai</SelectItem>
                  <SelectItem value="london">London</SelectItem>
                  <SelectItem value="new york">New York</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={experienceFilter}
                onValueChange={setExperienceFilter}
              >
                <SelectTrigger className="w-[160px]">
                  <Briefcase className="mr-2 h-4 w-4" />
                  <SelectValue
                    placeholder={language === "en" ? "Experience" : "الخبرة"}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {language === "en" ? "All Levels" : "جميع المستويات"}
                  </SelectItem>
                  <SelectItem value="entry">Entry Level</SelectItem>
                  <SelectItem value="mid">Mid Level</SelectItem>
                  <SelectItem value="senior">Senior</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Job Listings */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => (
          <Card
            key={job.id}
            className="border-border bg-card hover:shadow-lg transition-shadow"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {job.title}
                  </CardTitle>
                  <p className="text-sm text-primary">{job.department}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-3 space-y-3">
              <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5" />
                  {job.experience}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDate(job.postedDate)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {job.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {job.skills.slice(0, 4).map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-xs font-normal"
                  >
                    {skill}
                  </Badge>
                ))}
                {job.skills.length > 4 && (
                  <Badge variant="secondary" className="text-xs font-normal">
                    +{job.skills.length - 4}
                  </Badge>
                )}
              </div>
            </CardContent>
            <CardFooter className="pt-3 border-t border-border">
              <Link href={`/candidate/jobs/${job.id}/apply`} className="w-full">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {t("candidate.applyNow")}
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <Card className="border-border bg-card p-8 text-center">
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
