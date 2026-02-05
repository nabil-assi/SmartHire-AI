"use client";

import React from "react"

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header userRole="candidate" userName="Ahmed Hassan" />
      <main className="flex-1">
        <div className="container py-6">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
