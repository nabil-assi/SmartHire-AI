(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/(candidate)/candidate/jobs/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
"use client";
const availableJobs = [
    {
        id: "7",
        title: "Marketing Manager",
        department: "Marketing",
        location: "Dubai, UAE",
        type: "Full-time",
        experience: "4+ years",
        description: "Lead our marketing initiatives and drive growth through innovative campaigns.",
        skills: [
            "Digital Marketing",
            "SEO",
            "Content Strategy",
            "Analytics"
        ],
        postedDate: "2026-01-18"
    }
]; // export default function CandidateJobsPage() {
 //   const { t, language } = useLanguage();
 //   // 1. استبدل المصفوفة الثابتة بـ State
 //   const [jobs, setJobs] = useState<any[]>([]); 
 //   const [isLoading, setIsLoading] = useState(true);
 //   const [error, setError] = useState("");
 //   // 2. دالة جلب البيانات من الباك-إند
 //   useEffect(() => {
 //     const fetchJobs = async () => {
 //       try {
 //         setIsLoading(true);
 //         // نطلب البيانات من الـ Route اللي عملناه في Node.js
 //         const data = await apiClient("/api/jobs"); 
 //         setJobs(data);
 //       } catch (err: any) {
 //         console.error("Fetch Error:", err);
 //         setError(language === "en" ? "Failed to load jobs" : "فشل في تحميل الوظائف");
 //       } finally {
 //         setIsLoading(false);
 //       }
 //     };
 //     fetchJobs();
 //   }, [language]);
 //   // 3. الفلترة الآن تعمل على الـ jobs القادمة من الباك-إند
 //   const filteredJobs = jobs.filter((job) => {
 //     const query = searchQuery.toLowerCase();
 //     return (
 //       job.title.toLowerCase().includes(query) ||
 //       job.skills.some((s: string) => s.toLowerCase().includes(query))
 //     );
 //   });
 //   if (isLoading) return <div className="text-center py-20">جاري البحث عن وظائف...</div>;
 //   if (error) return <div className="text-center py-20 text-destructive">{error}</div>;
 //   return (
 //     // هنا يكمل الـ JSX الخاص بك كما هو، لكنه يستخدم filteredJobs الجديدة
 //   );
 // }
 /**
 * 
 * 
 * 
 */  // export default function CandidateJobsPage() {
 //   const [message, setMessage] = useState("Loading jobs...");
 //   useEffect(()=>{
 // fetch("http://localhost:5000/api/jobs").then(response => response.json()).then(data => {
 //   console.log("Received data:", data);
 //   setMessage(`Loaded ${data.length} jobs`);
 // })
 //   },[]);
 // }
 // export default function CandidateJobsPage() {
 //   const { t, language } = useLanguage();
 //   const [searchQuery, setSearchQuery] = useState("");
 //   const [locationFilter, setLocationFilter] = useState("all");
 //   const [experienceFilter, setExperienceFilter] = useState("all");
 //   const filteredJobs = availableJobs.filter((job) => {
 //     const matchesSearch =
 //       job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
 //       job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
 //       job.skills.some((skill) =>
 //         skill.toLowerCase().includes(searchQuery.toLowerCase())
 //       );
 //     const matchesLocation =
 //       locationFilter === "all" ||
 //       job.location.toLowerCase().includes(locationFilter.toLowerCase());
 //     return matchesSearch && matchesLocation;
 //   });
 //   const formatDate = (dateString: string) => {
 //     const date = new Date(dateString);
 //     const now = new Date();
 //     const diffTime = Math.abs(now.getTime() - date.getTime());
 //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
 //     if (diffDays === 1) return language === "en" ? "1 day ago" : "منذ يوم واحد";
 //     if (diffDays < 7)
 //       return language === "en" ? `${diffDays} days ago` : `منذ ${diffDays} أيام`;
 //     if (diffDays < 30)
 //       return language === "en"
 //         ? `${Math.floor(diffDays / 7)} weeks ago`
 //         : `منذ ${Math.floor(diffDays / 7)} أسابيع`;
 //     return date.toLocaleDateString();
 //   };
 //   return (
 //     <div className="space-y-6">
 //       <div>
 //         <h1 className="text-2xl font-bold text-foreground">
 //           {t("candidate.availableJobs")}
 //         </h1>
 //         <p className="text-muted-foreground">
 //           {language === "en"
 //             ? `${filteredJobs.length} open positions`
 //             : `${filteredJobs.length} وظيفة متاحة`}
 //         </p>
 //       </div>
 //       {/* Search and Filters */}
 //       <Card className="border-border bg-card">
 //         <CardContent className="pt-6">
 //           <div className="flex flex-col gap-4 md:flex-row md:items-center">
 //             <div className="relative flex-1">
 //               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
 //               <Input
 //                 placeholder={
 //                   language === "en"
 //                     ? "Search by job title, skills, or keywords..."
 //                     : "ابحث حسب المسمى الوظيفي أو المهارات أو الكلمات المفتاحية..."
 //                 }
 //                 value={searchQuery}
 //                 onChange={(e) => setSearchQuery(e.target.value)}
 //                 className="pl-10"
 //               />
 //             </div>
 //             <div className="flex gap-2">
 //               <Select value={locationFilter} onValueChange={setLocationFilter}>
 //                 <SelectTrigger className="w-[160px]">
 //                   <MapPin className="mr-2 h-4 w-4" />
 //                   <SelectValue
 //                     placeholder={language === "en" ? "Location" : "الموقع"}
 //                   />
 //                 </SelectTrigger>
 //                 <SelectContent>
 //                   <SelectItem value="all">
 //                     {language === "en" ? "All Locations" : "جميع المواقع"}
 //                   </SelectItem>
 //                   <SelectItem value="remote">Remote</SelectItem>
 //                   <SelectItem value="dubai">Dubai</SelectItem>
 //                   <SelectItem value="london">London</SelectItem>
 //                   <SelectItem value="new york">New York</SelectItem>
 //                 </SelectContent>
 //               </Select>
 //               <Select
 //                 value={experienceFilter}
 //                 onValueChange={setExperienceFilter}
 //               >
 //                 <SelectTrigger className="w-[160px]">
 //                   <Briefcase className="mr-2 h-4 w-4" />
 //                   <SelectValue
 //                     placeholder={language === "en" ? "Experience" : "الخبرة"}
 //                   />
 //                 </SelectTrigger>
 //                 <SelectContent>
 //                   <SelectItem value="all">
 //                     {language === "en" ? "All Levels" : "جميع المستويات"}
 //                   </SelectItem>
 //                   <SelectItem value="entry">Entry Level</SelectItem>
 //                   <SelectItem value="mid">Mid Level</SelectItem>
 //                   <SelectItem value="senior">Senior</SelectItem>
 //                 </SelectContent>
 //               </Select>
 //             </div>
 //           </div>
 //         </CardContent>
 //       </Card>
 //       {/* Job Listings */}
 //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
 //         {filteredJobs.map((job) => (
 //           <Card
 //             key={job.id}
 //             className="border-border bg-card hover:shadow-lg transition-shadow"
 //           >
 //             <CardHeader className="pb-3">
 //               <div className="flex items-start justify-between">
 //                 <div>
 //                   <CardTitle className="text-lg font-semibold text-foreground">
 //                     {job.title}
 //                   </CardTitle>
 //                   <p className="text-sm text-primary">{job.department}</p>
 //                 </div>
 //               </div>
 //             </CardHeader>
 //             <CardContent className="pb-3 space-y-3">
 //               <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
 //                 <span className="flex items-center gap-1">
 //                   <MapPin className="h-3.5 w-3.5" />
 //                   {job.location}
 //                 </span>
 //                 <span className="flex items-center gap-1">
 //                   <Briefcase className="h-3.5 w-3.5" />
 //                   {job.experience}
 //                 </span>
 //                 <span className="flex items-center gap-1">
 //                   <Clock className="h-3.5 w-3.5" />
 //                   {formatDate(job.postedDate)}
 //                 </span>
 //               </div>
 //               <p className="text-sm text-muted-foreground line-clamp-2">
 //                 {job.description}
 //               </p>
 //               <div className="flex flex-wrap gap-1.5">
 //                 {job.skills.slice(0, 4).map((skill) => (
 //                   <Badge
 //                     key={skill}
 //                     variant="secondary"
 //                     className="text-xs font-normal"
 //                   >
 //                     {skill}
 //                   </Badge>
 //                 ))}
 //                 {job.skills.length > 4 && (
 //                   <Badge variant="secondary" className="text-xs font-normal">
 //                     +{job.skills.length - 4}
 //                   </Badge>
 //                 )}
 //               </div>
 //             </CardContent>
 //             <CardFooter className="pt-3 border-t border-border">
 //               <Link href={`/candidate/jobs/${job.id}/apply`} className="w-full">
 //                 <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
 //                   {t("candidate.applyNow")}
 //                 </Button>
 //               </Link>
 //             </CardFooter>
 //           </Card>
 //         ))}
 //       </div>
 //       {filteredJobs.length === 0 && (
 //         <Card className="border-border bg-card p-8 text-center">
 //           <p className="text-muted-foreground">
 //             {language === "en"
 //               ? "No jobs found matching your criteria"
 //               : "لم يتم العثور على وظائف تطابق معاييرك"}
 //           </p>
 //         </Card>
 //       )}
 //     </div>
 //   );
 // }
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_%28candidate%29_candidate_jobs_page_tsx_98e423e1._.js.map