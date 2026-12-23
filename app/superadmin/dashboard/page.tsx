"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SuperAdminSidebar from "./_components/SuperAdminSidebar";
import SuperAdminHeader from "./_components/SuperAdminHeader";
import SuperAdminStatCards from "./_components/SuperAdminStatCards";
import UserGrowthChart from "./_components/UserGrowthChart";
import PlatformActivities from "./_components/PlatformActivities";
import QuickManagement from "./_components/QuickManagement";
import LatestAnnouncements from "./_components/LatestAnnouncements";
import {
  SuperadminDashboardData,
  superadminService,
} from "@/services/superadmin.service";

export default function SuperAdminDashboardPage() {
  const router = useRouter();
  const [dashboard, setDashboard] = useState<SuperadminDashboardData | null>(null);
  const [totalSchools, setTotalSchools] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
      if (!token) {
        router.replace("/auth/login");
        return;
      }

      try {
        const [dashRes, schoolsRes] = await Promise.allSettled([
          superadminService.getDashboard(),
          superadminService.getSchools({ limit: 100 }),
        ]);
        if (!active) return;

        if (dashRes.status === "fulfilled") {
          setDashboard(dashRes.value);
        }
        if (schoolsRes.status === "fulfilled") {
          setTotalSchools(schoolsRes.value.items.length);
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
  }, [router]);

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
            <UserGrowthChart />
          </div>
          <div className="lg:col-span-5">
            <PlatformActivities />
          </div>
        </div>

        {/* Baris 3: Manajemen Cepat (Kiri) & Pengumuman Terbaru (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <QuickManagement />
          </div>
          <div className="lg:col-span-6">
            <LatestAnnouncements />
          </div>
        </div>
      </main>
    </div>
  );
}
