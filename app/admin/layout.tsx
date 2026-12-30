"use client";

import { Fragment, useEffect, useState } from "react";
import ChatbotWidget from "@/components/chatbotWidget";
import { usePortalAuthGuard } from "@/lib/auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthorized } = usePortalAuthGuard("admin");
  // Halaman dimuat ulang datanya setelah chatbot mengubah siswa atau kelas.
  const [dataVersion, setDataVersion] = useState(0);

  useEffect(() => {
    const savedTheme = localStorage.getItem("sketchoo_theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <>
      <Fragment key={dataVersion}>{children}</Fragment>
      {isAuthorized && (
        <ChatbotWidget onDataChanged={() => setDataVersion((v) => v + 1)} />
      )}
    </>
  );
}
