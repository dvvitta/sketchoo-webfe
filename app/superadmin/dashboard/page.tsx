import SuperAdminSidebar from "./_components/SuperAdminSidebar";
import SuperAdminHeader from "./_components/SuperAdminHeader";
import SuperAdminStatCards from "./_components/SuperAdminStatCards";
import UserGrowthChart from "./_components/UserGrowthChart";
import PlatformActivities from "./_components/PlatformActivities";
import QuickManagement from "./_components/QuickManagement";
import LatestAnnouncements from "./_components/LatestAnnouncements";

export default function SuperAdminDashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#F5F3FF]">
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama Kanan */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <SuperAdminHeader />

        {/* Baris 1: 4 Kartu Statistik */}
        <SuperAdminStatCards />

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