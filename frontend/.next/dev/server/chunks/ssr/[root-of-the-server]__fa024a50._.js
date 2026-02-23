module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/i18n/language-context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const translations = {
    en: {
        // Navigation
        "nav.dashboard": "Dashboard",
        "nav.jobs": "Jobs",
        "nav.applicants": "Applicants",
        "nav.analytics": "AI Analytics",
        "nav.settings": "Settings",
        "nav.myApplications": "My Applications",
        "nav.availableJobs": "Available Jobs",
        // Auth
        "auth.login": "Login",
        "auth.register": "Register",
        "auth.email": "Email",
        "auth.password": "Password",
        "auth.confirmPassword": "Confirm Password",
        "auth.fullName": "Full Name",
        "auth.forgotPassword": "Forgot Password?",
        "auth.continueWithGoogle": "Continue with Google",
        "auth.noAccount": "Don't have an account?",
        "auth.hasAccount": "Already have an account?",
        "auth.selectRole": "Select Role",
        "auth.recruiter": "Recruiter",
        "auth.candidate": "Candidate",
        "auth.termsAgree": "I agree to the Terms & Conditions",
        "auth.signUp": "Sign Up",
        "auth.signIn": "Sign In",
        // Dashboard
        "dashboard.title": "Dashboard Overview",
        "dashboard.welcome": "Welcome back",
        "dashboard.activeJobs": "Active Jobs",
        "dashboard.newApplicants": "New Applicants",
        "dashboard.shortlisted": "Shortlisted",
        "dashboard.pendingReview": "Pending Review",
        "dashboard.quickActions": "Quick Actions",
        "dashboard.newJobPost": "New Job Post",
        "dashboard.reviewApplicants": "Review New Applicants",
        "dashboard.applicationsPerJob": "Applications per Job",
        "dashboard.applicantStatus": "Applicant Status Distribution",
        "dashboard.matchScoreTrend": "Match Score Trend",
        "dashboard.today": "Today",
        "dashboard.thisWeek": "This Week",
        // Jobs
        "jobs.title": "Jobs Management",
        "jobs.createNew": "Create New Job",
        "jobs.search": "Search jobs...",
        "jobs.filter": "Filter",
        "jobs.status": "Status",
        "jobs.active": "Active",
        "jobs.closed": "Closed",
        "jobs.applicants": "Applicants",
        "jobs.createdDate": "Created Date",
        "jobs.actions": "Actions",
        "jobs.view": "View Details",
        "jobs.edit": "Edit",
        "jobs.archive": "Archive",
        "jobs.delete": "Delete",
        "jobs.requiredSkills": "Required Skills",
        "jobs.description": "Job Description",
        "jobs.closeJob": "Close Job",
        "jobs.activeJob": "Activate Job",
        "jobs.deleteJob": "Delete Job",
        "jobs.viewApplicants": "View All Applicants",
        // Applicants
        "applicants.title": "Applicants Management",
        "applicants.search": "Search by name, email, keywords...",
        "applicants.matchScore": "Match Score",
        "applicants.appliedDate": "Applied Date",
        "applicants.lastUpdated": "Last Updated",
        "applicants.bulkActions": "Bulk Actions",
        "applicants.shortlistSelected": "Shortlist Selected",
        "applicants.rejectSelected": "Reject Selected",
        "applicants.pending": "Pending",
        "applicants.reviewed": "Reviewed",
        "applicants.shortlisted": "Shortlisted",
        "applicants.rejected": "Rejected",
        "applicants.aiSummary": "AI Generated Summary",
        "applicants.keySkills": "Key Skills",
        "applicants.experience": "Work Experience",
        "applicants.education": "Education",
        "applicants.recruiterNotes": "Recruiter Notes",
        "applicants.originalCV": "Original CV",
        "applicants.downloadCV": "Download CV",
        "applicants.shortlist": "Shortlist",
        "applicants.reject": "Reject",
        "applicants.changeStatus": "Change Status",
        "applicants.addNote": "Add Note",
        "applicants.overview": "Overview",
        // Analytics
        "analytics.title": "AI Analytics",
        "analytics.skillGap": "Skill Gap Analysis",
        "analytics.timeToHire": "Time-to-Hire Prediction",
        "analytics.sourceOfApplicants": "Source of Applicants",
        "analytics.filterByJob": "Filter by Job",
        "analytics.timeRange": "Time Range",
        // Candidate Portal
        "candidate.availableJobs": "Available Jobs",
        "candidate.applyNow": "Apply Now",
        "candidate.myApplications": "My Applications",
        "candidate.applicationDate": "Application Date",
        "candidate.currentStatus": "Current Status",
        "candidate.viewDetails": "View Details",
        "candidate.uploadCV": "Upload CV",
        "candidate.dragDrop": "Drag and drop your CV here",
        "candidate.pdfOnly": "PDF files only",
        "candidate.phone": "Phone Number",
        "candidate.privacyNote": "Your data will be processed according to our privacy policy",
        "candidate.submitApplication": "Submit Application",
        "candidate.applicationSuccess": "Application Submitted Successfully!",
        "candidate.viewMyApplications": "View My Applications",
        // Common
        "common.search": "Search",
        "common.filter": "Filter",
        "common.save": "Save",
        "common.cancel": "Cancel",
        "common.submit": "Submit",
        "common.loading": "Loading...",
        "common.noData": "No data available",
        "common.viewAll": "View All",
        "common.profile": "Profile",
        "common.settings": "Settings",
        "common.logout": "Logout",
        "common.notifications": "Notifications",
        "common.help": "Help & Support",
        "common.version": "Version"
    },
    ar: {
        // Navigation
        "nav.dashboard": "لوحة التحكم",
        "nav.jobs": "الوظائف",
        "nav.applicants": "المتقدمون",
        "nav.analytics": "تحليلات الذكاء الاصطناعي",
        "nav.settings": "الإعدادات",
        "nav.myApplications": "طلباتي",
        "nav.availableJobs": "الوظائف المتاحة",
        // Auth
        "auth.login": "تسجيل الدخول",
        "auth.register": "إنشاء حساب",
        "auth.email": "البريد الإلكتروني",
        "auth.password": "كلمة المرور",
        "auth.confirmPassword": "تأكيد كلمة المرور",
        "auth.fullName": "الاسم الكامل",
        "auth.forgotPassword": "نسيت كلمة المرور؟",
        "auth.continueWithGoogle": "المتابعة مع Google",
        "auth.noAccount": "ليس لديك حساب؟",
        "auth.hasAccount": "لديك حساب بالفعل؟",
        "auth.selectRole": "اختر الدور",
        "auth.recruiter": "مسؤول التوظيف",
        "auth.candidate": "مرشح",
        "auth.termsAgree": "أوافق على الشروط والأحكام",
        "auth.signUp": "إنشاء حساب",
        "auth.signIn": "تسجيل الدخول",
        // Dashboard
        "dashboard.title": "نظرة عامة على لوحة التحكم",
        "dashboard.welcome": "مرحباً بعودتك",
        "dashboard.activeJobs": "الوظائف النشطة",
        "dashboard.newApplicants": "المتقدمون الجدد",
        "dashboard.shortlisted": "القائمة المختصرة",
        "dashboard.pendingReview": "بانتظار المراجعة",
        "dashboard.quickActions": "إجراءات سريعة",
        "dashboard.newJobPost": "نشر وظيفة جديدة",
        "dashboard.reviewApplicants": "مراجعة المتقدمين الجدد",
        "dashboard.applicationsPerJob": "الطلبات لكل وظيفة",
        "dashboard.applicantStatus": "توزيع حالة المتقدمين",
        "dashboard.matchScoreTrend": "اتجاه نقاط التطابق",
        "dashboard.today": "اليوم",
        "dashboard.thisWeek": "هذا الأسبوع",
        // Jobs
        "jobs.title": "إدارة الوظائف",
        "jobs.createNew": "إنشاء وظيفة جديدة",
        "jobs.search": "البحث عن الوظائف...",
        "jobs.filter": "تصفية",
        "jobs.status": "الحالة",
        "jobs.active": "نشط",
        "jobs.closed": "مغلق",
        "jobs.applicants": "المتقدمون",
        "jobs.createdDate": "تاريخ الإنشاء",
        "jobs.actions": "الإجراءات",
        "jobs.view": "عرض التفاصيل",
        "jobs.edit": "تعديل",
        "jobs.archive": "أرشفة",
        "jobs.delete": "حذف",
        "jobs.requiredSkills": "المهارات المطلوبة",
        "jobs.description": "وصف الوظيفة",
        "jobs.closeJob": "إغلاق الوظيفة",
        "jobs.viewApplicants": "عرض جميع المتقدمين",
        // Applicants
        "applicants.title": "إدارة المتقدمين",
        "applicants.search": "البحث بالاسم، البريد الإلكتروني، الكلمات المفتاحية...",
        "applicants.matchScore": "نقاط التطابق",
        "applicants.appliedDate": "تاريخ التقديم",
        "applicants.lastUpdated": "آخر تحديث",
        "applicants.bulkActions": "إجراءات جماعية",
        "applicants.shortlistSelected": "إضافة المحددين للقائمة المختصرة",
        "applicants.rejectSelected": "رفض المحددين",
        "applicants.pending": "قيد الانتظار",
        "applicants.reviewed": "تمت المراجعة",
        "applicants.shortlisted": "في القائمة المختصرة",
        "applicants.rejected": "مرفوض",
        "applicants.aiSummary": "ملخص الذكاء الاصطناعي",
        "applicants.keySkills": "المهارات الرئيسية",
        "applicants.experience": "الخبرة العملية",
        "applicants.education": "التعليم",
        "applicants.recruiterNotes": "ملاحظات المسؤول",
        "applicants.originalCV": "السيرة الذاتية الأصلية",
        "applicants.downloadCV": "تحميل السيرة الذاتية",
        "applicants.shortlist": "إضافة للقائمة المختصرة",
        "applicants.reject": "رفض",
        "applicants.changeStatus": "تغيير الحالة",
        "applicants.addNote": "إضافة ملاحظة",
        "applicants.overview": "نظرة عامة",
        // Analytics
        "analytics.title": "تحليلات الذكاء الاصطناعي",
        "analytics.skillGap": "تحليل فجوة المهارات",
        "analytics.timeToHire": "توقع وقت التوظيف",
        "analytics.sourceOfApplicants": "مصدر المتقدمين",
        "analytics.filterByJob": "تصفية حسب الوظيفة",
        "analytics.timeRange": "النطاق الزمني",
        // Candidate Portal
        "candidate.availableJobs": "الوظائف المتاحة",
        "candidate.applyNow": "تقدم الآن",
        "candidate.myApplications": "طلباتي",
        "candidate.applicationDate": "تاريخ التقديم",
        "candidate.currentStatus": "الحالة الحالية",
        "candidate.viewDetails": "عرض التفاصيل",
        "candidate.uploadCV": "رفع السيرة الذاتية",
        "candidate.dragDrop": "اسحب وأفلت سيرتك الذاتية هنا",
        "candidate.pdfOnly": "ملفات PDF فقط",
        "candidate.phone": "رقم الهاتف",
        "candidate.privacyNote": "سيتم معالجة بياناتك وفقاً لسياسة الخصوصية الخاصة بنا",
        "candidate.submitApplication": "إرسال الطلب",
        "candidate.applicationSuccess": "تم إرسال الطلب بنجاح!",
        "candidate.viewMyApplications": "عرض طلباتي",
        // Common
        "common.search": "بحث",
        "common.filter": "تصفية",
        "common.save": "حفظ",
        "common.cancel": "إلغاء",
        "common.submit": "إرسال",
        "common.loading": "جاري التحميل...",
        "common.noData": "لا توجد بيانات",
        "common.viewAll": "عرض الكل",
        "common.profile": "الملف الشخصي",
        "common.settings": "الإعدادات",
        "common.logout": "تسجيل الخروج",
        "common.notifications": "الإشعارات",
        "common.help": "المساعدة والدعم",
        "common.version": "الإصدار"
    }
};
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function LanguageProvider({ children }) {
    const [language, setLanguageState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("en");
    const direction = language === "ar" ? "rtl" : "ltr";
    const setLanguage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((lang)=>{
        setLanguageState(lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }, []);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((key)=>{
        return translations[language][key] || key;
    }, [
        language
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            language,
            direction,
            setLanguage,
            t
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            dir: direction,
            className: direction === "rtl" ? "font-sans" : "",
            children: children
        }, void 0, false, {
            fileName: "[project]/lib/i18n/language-context.tsx",
            lineNumber: 314,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/lib/i18n/language-context.tsx",
        lineNumber: 313,
        columnNumber: 5
    }, this);
}
function useLanguage() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__fa024a50._.js.map