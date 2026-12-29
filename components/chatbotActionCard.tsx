"use client";

import { useState } from "react";
import type { PendingAction } from "@/lib/agent/types";
import { siswaService } from "@/services/siswa.service";

/** Menjalankan satu aksi dengan token guru; mengembalikan keterangan hasil. */
async function executeAction(action: PendingAction): Promise<string> {
  switch (action.type) {
    case "create_student":
      await siswaService.createStudent(action.params);
      return "berhasil";
    case "update_student": {
      const { student_id, ...changes } = action.params;
      await siswaService.updateStudent(student_id, changes);
      return "berhasil";
    }
    case "create_classroom":
      await siswaService.createClassroom(
        action.params.name,
        action.params.grade_label
      );
      return "berhasil";
    case "regenerate_code": {
      const res = await siswaService.regenerateClassroomCode(
        action.params.classroom_id
      );
      return `berhasil, kode baru: **${res.short_code}**`;
    }
  }
}

interface Props {
  actions: PendingAction[];
  onDone: (report: string, dataChanged: boolean) => void;
}

export default function ChatbotActionCard({ actions, onDone }: Props) {
  const [status, setStatus] = useState<"pending" | "running" | "done">(
    "pending"
  );

  const handleConfirm = async () => {
    setStatus("running");
    const lines: string[] = [];
    let succeeded = 0;
    for (const action of actions) {
      try {
        lines.push(`• ${action.summary}: ${await executeAction(action)}`);
        succeeded += 1;
      } catch (err) {
        const reason = err instanceof Error ? err.message : "kesalahan server";
        lines.push(`• ${action.summary}: **gagal** (${reason})`);
      }
    }
    setStatus("done");
    onDone(
      `**${succeeded} dari ${actions.length} perubahan berhasil.**\n${lines.join("\n")}`,
      succeeded > 0
    );
  };

  const handleCancel = () => {
    setStatus("done");
    onDone("Perubahan dibatalkan. Tidak ada data yang diubah.", false);
  };

  return (
    <div className="max-w-[85%] rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-slate-700">
      <p className="font-bold text-amber-800">Menunggu konfirmasi</p>
      <ul className="mt-1.5 space-y-1 list-disc pl-4 break-words">
        {actions.map((action, idx) => (
          <li key={idx}>{action.summary}</li>
        ))}
      </ul>
      {status !== "done" && (
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={handleConfirm}
            disabled={status === "running"}
            className="rounded-full bg-[#6C47FF] hover:bg-[#5734E8] px-3.5 py-1.5 font-bold text-white transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
          >
            {status === "running" ? "Menjalankan..." : "Konfirmasi"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={status === "running"}
            className="rounded-full border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-1.5 font-bold text-slate-600 transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
          >
            Batal
          </button>
        </div>
      )}
    </div>
  );
}
