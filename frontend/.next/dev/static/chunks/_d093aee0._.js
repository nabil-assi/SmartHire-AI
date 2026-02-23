(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/i18n/language-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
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
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function LanguageProvider({ children }) {
    _s();
    const [language, setLanguageState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("en");
    const direction = language === "ar" ? "rtl" : "ltr";
    const setLanguage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[setLanguage]": (lang)=>{
            setLanguageState(lang);
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        }
    }["LanguageProvider.useCallback[setLanguage]"], []);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LanguageProvider.useCallback[t]": (key)=>{
            return translations[language][key] || key;
        }
    }["LanguageProvider.useCallback[t]"], [
        language
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            language,
            direction,
            setLanguage,
            t
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
_s(LanguageProvider, "utI7XboPE1NNeSH3NCDQqNH246k=");
_c = LanguageProvider;
function useLanguage() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
_s1(useLanguage, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
"[project]/node_modules/@vercel/analytics/dist/next/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Analytics",
    ()=>Analytics2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// src/nextjs/index.tsx
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// src/nextjs/utils.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
"use client";
;
;
// package.json
var name = "@vercel/analytics";
var version = "1.3.1";
// src/queue.ts
var initQueue = ()=>{
    if (window.va) return;
    window.va = function a(...params) {
        (window.vaq = window.vaq || []).push(params);
    };
};
// src/utils.ts
function isBrowser() {
    return typeof window !== "undefined";
}
function detectEnvironment() {
    try {
        const env = ("TURBOPACK compile-time value", "development");
        if ("TURBOPACK compile-time truthy", 1) {
            return "development";
        }
    } catch (e) {}
    return "production";
}
function setMode(mode = "auto") {
    if (mode === "auto") {
        window.vam = detectEnvironment();
        return;
    }
    window.vam = mode;
}
function getMode() {
    const mode = isBrowser() ? window.vam : detectEnvironment();
    return mode || "production";
}
function isDevelopment() {
    return getMode() === "development";
}
function computeRoute(pathname, pathParams) {
    if (!pathname || !pathParams) {
        return pathname;
    }
    let result = pathname;
    try {
        const entries = Object.entries(pathParams);
        for (const [key, value] of entries){
            if (!Array.isArray(value)) {
                const matcher = turnValueToRegExp(value);
                if (matcher.test(result)) {
                    result = result.replace(matcher, `/[${key}]`);
                }
            }
        }
        for (const [key, value] of entries){
            if (Array.isArray(value)) {
                const matcher = turnValueToRegExp(value.join("/"));
                if (matcher.test(result)) {
                    result = result.replace(matcher, `/[...${key}]`);
                }
            }
        }
        return result;
    } catch (e) {
        return pathname;
    }
}
function turnValueToRegExp(value) {
    return new RegExp(`/${escapeRegExp(value)}(?=[/?#]|$)`);
}
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// src/generic.ts
var DEV_SCRIPT_URL = "https://va.vercel-scripts.com/v1/script.debug.js";
var PROD_SCRIPT_URL = "/_vercel/insights/script.js";
function inject(props = {
    debug: true
}) {
    var _a;
    if (!isBrowser()) return;
    setMode(props.mode);
    initQueue();
    if (props.beforeSend) {
        (_a = window.va) == null ? void 0 : _a.call(window, "beforeSend", props.beforeSend);
    }
    const src = props.scriptSrc || (isDevelopment() ? DEV_SCRIPT_URL : PROD_SCRIPT_URL);
    if (document.head.querySelector(`script[src*="${src}"]`)) return;
    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.dataset.sdkn = name + (props.framework ? `/${props.framework}` : "");
    script.dataset.sdkv = version;
    if (props.disableAutoTrack) {
        script.dataset.disableAutoTrack = "1";
    }
    if (props.endpoint) {
        script.dataset.endpoint = props.endpoint;
    }
    if (props.dsn) {
        script.dataset.dsn = props.dsn;
    }
    script.onerror = ()=>{
        const errorMessage = isDevelopment() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
        console.log(`[Vercel Web Analytics] Failed to load script from ${src}. ${errorMessage}`);
    };
    if (isDevelopment() && props.debug === false) {
        script.dataset.debug = "false";
    }
    document.head.appendChild(script);
}
function pageview({ route, path }) {
    var _a;
    (_a = window.va) == null ? void 0 : _a.call(window, "pageview", {
        route,
        path
    });
}
// src/react.tsx
function Analytics(props) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            inject({
                framework: props.framework || "react",
                ...props.route !== void 0 && {
                    disableAutoTrack: true
                },
                ...props
            });
        }
    }["Analytics.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Analytics.useEffect": ()=>{
            if (props.route && props.path) {
                pageview({
                    route: props.route,
                    path: props.path
                });
            }
        }
    }["Analytics.useEffect"], [
        props.route,
        props.path
    ]);
    return null;
}
;
var useRoute = ()=>{
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const finalParams = {
        ...Object.fromEntries(searchParams.entries()),
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- can be empty in pages router
        ...params || {}
    };
    return {
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- can be empty in pages router
        route: params ? computeRoute(path, finalParams) : null,
        path
    };
};
// src/nextjs/index.tsx
function AnalyticsComponent(props) {
    const { route, path } = useRoute();
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(Analytics, {
        path,
        route,
        ...props,
        framework: "next"
    });
}
function Analytics2(props) {
    return /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: null
    }, /* @__PURE__ */ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createElement(AnalyticsComponent, {
        ...props
    }));
}
;
 //# sourceMappingURL=index.mjs.map
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=_d093aee0._.js.map