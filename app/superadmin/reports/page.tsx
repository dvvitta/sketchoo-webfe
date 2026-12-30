"use client";

import { useEffect, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { usePortalAuthGuard } from "@/lib/auth";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import SuperAdminHeader from "../dashboard/_components/SuperAdminHeader";
import ReportStatCards from "./_components/ReportStatCards";
import ActivityTrendChart from "./_components/ActivityTrendChart";
import UserDistributionCard from "./_components/UserDistributionCard";
import RecentActivityTable from "./_components/RecentActivityTable";
import ReportSummaryCard from "./_components/ReportSummaryCard";
import {
  AuditLogItem,
  SuperadminDashboardData,
  superadminService,
} from "@/services/superadmin.service";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function SuperAdminReportsPage() {
  const { isAuthorized } = usePortalAuthGuard("superadmin");
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[] | undefined>(
    undefined
  );
  const [dashboard, setDashboard] = useState<SuperadminDashboardData | null>(
    null
  );

  useEffect(() => {
    if (!isAuthorized) return;
    let active = true;
    (async () => {
      try {
        const [logsRes, dashRes] = await Promise.allSettled([
          superadminService.getAuditLogs({ limit: 10 }),
          superadminService.getDashboard(),
        ]);
        if (!active) return;
        if (logsRes.status === "fulfilled") {
          setAuditLogs(logsRes.value.items ?? []);
        }
        if (dashRes.status === "fulfilled") {
          setDashboard(dashRes.value);
        }
      } catch (err) {
        console.error("Gagal memuat laporan superadmin:", err);
      }
    })();
    return () => {
      active = false;
    };
  }, [isAuthorized]);

  if (!isAuthorized) {
    return null;
  }
  return (
    <div className={`flex min-h-screen bg-[#F5F3FF] ${jakarta.className}`}>
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <SuperAdminHeader />

        {/* Baris 1: 4 Kartu Statistik */}
        <ReportStatCards
          totalUsers={dashboard?.active_school_memberships ?? 0}
          totalTeachers={dashboard?.active_school_memberships ?? 0}
          totalSchools={dashboard?.active_schools ?? 0}
        />

        {/* Baris 2: Tren Aktivitas Pengguna (Kiri) & Distribusi Pengguna (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-8">
            <ActivityTrendChart auditLogs={auditLogs} />
          </div>
          <div className="lg:col-span-4">
            <UserDistributionCard
              activeSchools={dashboard?.active_schools ?? 0}
              activeMemberships={dashboard?.active_school_memberships ?? 0}
              activeSessions={dashboard?.active_sessions ?? 0}
            />
          </div>
        </div>

        {/* Baris 3: Laporan Aktivitas Terbaru (Kiri) & Ringkasan Laporan (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <RecentActivityTable auditLogs={auditLogs} />
          </div>
          <div className="lg:col-span-4">
            <ReportSummaryCard />
          </div>
        </div>
      </main>
    </div>
  );
}