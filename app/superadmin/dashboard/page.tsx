"use client";

import { useEffect, useState } from "react";
import { usePortalAuthGuard } from "@/lib/auth";
import SuperAdminSidebar from "./_components/SuperAdminSidebar";
import SuperAdminHeader from "./_components/SuperAdminHeader";
import SuperAdminStatCards from "./_components/SuperAdminStatCards";
import UserGrowthChart from "./_components/UserGrowthChart";
import PlatformActivities from "./_components/PlatformActivities";
import QuickManagement from "./_components/QuickManagement";
import LatestAnnouncements from "./_components/LatestAnnouncements";
import {
  AuditLogItem,
  SuperadminDashboardData,
  superadminService,
} from "@/services/superadmin.service";

export default function SuperAdminDashboardPage() {
  const { isAuthorized } = usePortalAuthGuard("superadmin");
  const [dashboard, setDashboard] = useState<SuperadminDashboardData | null>(null);
  const [totalSchools, setTotalSchools] = useState<number | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthorized) return;
    let active = true;
    (async () => {
      try {
        const [dashRes, schoolsRes, logsRes] = await Promise.allSettled([
          superadminService.getDashboard(),
          superadminService.getSchools({ limit: 100 }),
          superadminService.getAuditLogs({ limit: 10 }),
        ]);
        if (!active) return;

        if (dashRes.status === "fulfilled") {
          setDashboard(dashRes.value);
        }
        if (schoolsRes.status === "fulfilled") {
          setTotalSchools(schoolsRes.value.items.length);
        }
        if (logsRes.status === "fulfilled") {
          setAuditLogs(logsRes.value.items);
        }
      } catch (err) {
        console.error("Gagal memuat dashboard superadmin:", err);
      } finally {
        if (active) setIsLoading(false);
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
    <div className="flex min-h-screen bg-[#F5F3FF]">
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama Kanan */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <SuperAdminHeader />

        {/* Baris 1: 4 Kartu Statistik */}
        <SuperAdminStatCards
          dashboard={dashboard}
          totalSchools={totalSchools}
          isLoading={isLoading}
        />

        {/* Baris 2: Grafik Pertumbuhan Pengguna (Kiri) & Aktivitas Platform (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-7">
            <UserGrowthChart
              dashboard={dashboard}
              auditLogs={auditLogs}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:col-span-5">
            <PlatformActivities auditLogs={auditLogs} isLoading={isLoading} />
          </div>
        </div>

        {/* Baris 3: Manajemen Cepat (Kiri) & Pengumuman Terbaru (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <QuickManagement />
          </div>
          <div className="lg:col-span-6">
            <LatestAnnouncements auditLogs={auditLogs} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}
