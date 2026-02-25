"use client";

import { useEffect, useState } from "react";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { QuickActions } from "@/components/dashboard/quick-actions";
 
export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalActiveJobs: 0,
    newApplicationsLastWeek: 0,
    shortlisted: 0,
    pending: 0,
  });

  useEffect(() => {
    // تعريف الدالة داخل الـ Effect
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (data.success) {
          setDashboardData(data.data);
        }
      } catch (error) {
        console.error("خطأ كارثي في الجلب:", error);
      } finally {
        setIsLoading(false); // هنا المكان الصحيح، بعد انتهاء الـ await
      }
    };

    fetchData();
  }, []);

  if (isLoading) return <p>جاري تحميل البيانات...</p>;

  return (
    <div className="space-y-6">
      <DashboardStats stats={dashboardData} />
      <QuickActions />
      <DashboardCharts data={dashboardData} />
    </div>
  );
}