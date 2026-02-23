// app/candidate/layout.tsx
import React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { cookies } from "next/headers"; // استيراد الكوكيز

export default async function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // إضافة await هنا هي مفتاح الحل في Next.js 15
  const cookieStore = await cookies(); 
  const userCookie = cookieStore.get("user");
  
  let userData = { fullName: "Guest", role: "candidate" };

  if (userCookie) {
    try {
      userData = JSON.parse(userCookie.value);
    } catch (error) {
      console.error("Error parsing user cookie:", error);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header 
        userRole={userData.role as "recruiter" | "candidate"} 
        userName={userData.fullName} 
      />
      
      <main className="flex-1">
        <div className="container py-6">
          {children}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}