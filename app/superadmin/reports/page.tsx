"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import SuperAdminHeader from "../dashboard/_components/SuperAdminHeader";
import ReportStatCards from "./_components/ReportStatCards";
import ActivityTrendChart from "./_components/ActivityTrendChart";
import UserDistributionCard from "./_components/UserDistributionCard";
import RecentActivityTable from "./_components/RecentActivityTable";
import ReportSummaryCard from "./_components/ReportSummaryCard";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function SuperAdminReportsPage() {
  return (
    <div className={`flex min-h-screen bg-[#F5F3FF] ${jakarta.className}`}>
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <SuperAdminHeader />

        {/* Baris 1: 4 Kartu Statistik */}
        <ReportStatCards />

        {/* Baris 2: Tren Aktivitas Pengguna (Kiri) & Distribusi Pengguna (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-8">
            <ActivityTrendChart />
          </div>
          <div className="lg:col-span-4">
            <UserDistributionCard />
          </div>
        </div>

        {/* Baris 3: Laporan Aktivitas Terbaru (Kiri) & Ringkasan Laporan (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <RecentActivityTable />
          </div>
          <div className="lg:col-span-4">
            <ReportSummaryCard />
          </div>
        </div>
      </main>
    </div>
  );
}