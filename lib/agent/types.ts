// Dipakai bersama oleh server (agent) dan client (widget).

export type PendingAction = { summary: string } & (
  | { type: "create_student"; params: { name: string; classroom_id: string } }
  | {
      type: "update_student";
      params: {
        student_id: string;
        name?: string;
        classroom_id?: string;
        is_active?: boolean;
      };
    }
  | { type: "create_classroom"; params: { name: string; grade_label?: string } }
  | { type: "regenerate_code"; params: { classroom_id: string } }
);

export interface ChatResponse {
  reply: string;
  suggestions: string[];
  /** Langkah yang dijalankan agent, ditampilkan di widget. */
  steps: string[];
  /** Perubahan data yang menunggu konfirmasi guru. */
  actions: PendingAction[];
  /** "gemini", "panduan-lokal" jika Gemini gagal, atau "batas-langkah". */
  source: string;
}
