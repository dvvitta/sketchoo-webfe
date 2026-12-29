// Tools milik agent. Tool baca langsung dijalankan; tool ubah HANYA menghasilkan
// PendingAction yang baru dieksekusi setelah guru menekan tombol konfirmasi.
import { retrieve } from "@/lib/rag/retriever";
import type {
  ClassroomItem,
  ClassroomListResponse,
  DashboardData,
  StudentHistoryResponse,
  StudentItem,
  StudentListResponse,
  StudentProgress,
} from "@/services/siswa.service";
import type { BackendGet } from "./backend";
import type { ToolDefinition } from "./llm";
import type { PendingAction } from "./types";

type Args = Record<string, unknown>;

export interface ToolContext {
  get: BackendGet;
  signal: AbortSignal;
}

interface AgentTool {
  label: string;
  description: string;
  properties: Record<string, { type: string; description: string }>;
  required?: string[];
  run?: (args: Args, ctx: ToolContext) => Promise<unknown>;
  propose?: (args: Args, ctx: ToolContext) => Promise<PendingAction>;
}

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const MAX_REKAP_STUDENTS = 100;

function text(args: Args, key: string, maxLength = 80): string {
  const value = args[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Parameter ${key} wajib diisi.`);
  }
  if (value.trim().length > maxLength) {
    throw new Error(`Parameter ${key} maksimal ${maxLength} karakter.`);
  }
  return value.trim();
}

function uuid(args: Args, key: string): string {
  const value = text(args, key);
  if (!UUID.test(value)) {
    throw new Error(
      `${key} harus ID dari hasil cari_siswa atau daftar_kelas, bukan nama.`
    );
  }
  return value;
}

function has(args: Args, key: string): boolean {
  return args[key] !== undefined && args[key] !== null && args[key] !== "";
}

async function listClassrooms(ctx: ToolContext): Promise<ClassroomItem[]> {
  const items: ClassroomItem[] = [];
  let cursor: string | null = null;
  do {
    const page: ClassroomListResponse = await ctx.get(
      `/admin/classrooms?limit=100${cursor ? `&cursor=${cursor}` : ""}`
    );
    items.push(...page.items);
    cursor = page.next_cursor;
  } while (cursor);
  return items;
}

async function findClassroom(id: string, ctx: ToolContext) {
  const classroom = (await listClassrooms(ctx)).find((c) => c.id === id);
  if (!classroom) throw new Error("Kelas tidak ditemukan.");
  return classroom;
}

async function listStudents(
  ctx: ToolContext,
  params: { q?: string; classroomId?: string; limit: number }
) {
  const query = new URLSearchParams({ limit: String(params.limit) });
  if (params.q) query.set("q", params.q);
  if (params.classroomId) query.set("classroom_id", params.classroomId);
  const [page, classrooms] = await Promise.all([
    ctx.get<StudentListResponse>(`/admin/students?${query}`),
    listClassrooms(ctx),
  ]);
  const names = new Map(classrooms.map((c) => [c.id, c.name]));
  return {
    siswa: page.items.map((s) => ({
      id: s.id,
      nama: s.name,
      kelas: (s.classroom_id && names.get(s.classroom_id)) || null,
      aktif: s.is_active,
    })),
    masih_ada_siswa_lain: Boolean(page.next_cursor),
  };
}

const TOOLS: Record<string, AgentTool> = {
  cari_panduan: {
    label: "Mencari di panduan (RAG)",
    description:
      "Cari pengetahuan resmi SKETCHOO: cara pakai dashboard, fitur aplikasi, cara siswa mendaftar, arsitektur, dataset, dan model AI. Bukan untuk data siswa.",
    properties: {
      pertanyaan: { type: "string", description: "Pertanyaan yang dicari" },
    },
    required: ["pertanyaan"],
    run: async (args, ctx) => {
      const chunks = await retrieve(text(args, "pertanyaan", 500), ctx.signal);
      return chunks.length
        ? chunks.map((c) => ({ topik: c.topic, isi: c.content }))
        : "Tidak ada di panduan.";
    },
  },
  lihat_ringkasan_sekolah: {
    label: "Membaca ringkasan sekolah",
    description: "Jumlah siswa aktif, jumlah kelas aktif, dan sesi terbaru.",
    properties: {},
    run: async (_args, ctx) => {
      const d = await ctx.get<DashboardData>("/admin/dashboard");
      return {
        siswa_aktif: d.active_students,
        kelas_aktif: d.active_classrooms,
        sesi_terbaru: d.recent_sessions.map((s) => ({
          status: s.status,
          mulai: s.started_at,
          selesai: s.ended_at,
        })),
      };
    },
  },
  daftar_kelas: {
    label: "Membaca daftar kelas",
    description: "Semua kelas di sekolah beserta ID-nya.",
    properties: {},
    run: async (_args, ctx) =>
      (await listClassrooms(ctx)).map((c) => ({
        id: c.id,
        nama: c.name,
        tingkat: c.grade_label ?? null,
        aktif: c.is_active,
      })),
  },
  lihat_kode_kelas: {
    label: "Membaca kode kelas",
    description: "Kode 6 karakter yang dipakai siswa untuk masuk ke kelas.",
    properties: {
      kelas_id: { type: "string", description: "ID kelas dari daftar_kelas" },
    },
    required: ["kelas_id"],
    run: async (args, ctx) => {
      const res = await ctx.get<{ short_code: string }>(
        `/admin/classrooms/${uuid(args, "kelas_id")}/code`
      );
      return { kode: res.short_code };
    },
  },
  cari_siswa: {
    label: "Mencari data siswa",
    description:
      "Cari siswa menurut nama dan/atau kelas. Mengembalikan ID siswa. Tanpa parameter: semua siswa (maksimal 50).",
    properties: {
      nama: { type: "string", description: "Sebagian nama siswa (opsional)" },
      kelas_id: { type: "string", description: "ID kelas (opsional)" },
    },
    run: (args, ctx) =>
      listStudents(ctx, {
        q: has(args, "nama") ? text(args, "nama") : undefined,
        classroomId: has(args, "kelas_id") ? uuid(args, "kelas_id") : undefined,
        limit: 50,
      }),
  },
  lihat_progres_siswa: {
    label: "Membaca progres siswa",
    description:
      "Progres satu siswa: total aktivitas, sketsa, cerita, poin, dan 10 catatan riwayat.",
    properties: {
      siswa_id: { type: "string", description: "ID siswa dari cari_siswa" },
    },
    required: ["siswa_id"],
    run: async (args, ctx) => {
      const id = uuid(args, "siswa_id");
      const [progress, history] = await Promise.all([
        ctx.get<StudentProgress>(`/admin/students/${id}/progress`),
        ctx.get<StudentHistoryResponse>(`/admin/students/${id}/history?limit=10`),
      ]);
      return {
        total_aktivitas: progress.completed_activities,
        sketsa: progress.submitted_sketches,
        cerita: progress.generated_stories,
        total_poin: progress.total_points,
        aktivitas_terakhir: progress.last_activity_at,
        riwayat: history.items.map((h) => ({
          jenis: h.activity_type,
          judul: h.title,
          skor: h.score,
          poin: h.points_awarded,
          waktu: h.created_at,
        })),
      };
    },
  },
  rekap_progres: {
    label: "Merekap progres semua siswa",
    description:
      "Bandingkan progres banyak siswa sekaligus (urut poin tertinggi). Pakai untuk peringkat, mencari siswa yang belum aktif, atau laporan kelas.",
    properties: {
      kelas_id: { type: "string", description: "ID kelas (opsional)" },
    },
    run: async (args, ctx) => {
      const { siswa, masih_ada_siswa_lain } = await listStudents(ctx, {
        classroomId: has(args, "kelas_id") ? uuid(args, "kelas_id") : undefined,
        limit: MAX_REKAP_STUDENTS,
      });
      const active = siswa.filter((s) => s.aktif);
      const rows: Record<string, unknown>[] = [];
      let failed = 0;
      for (let i = 0; i < active.length; i += 10) {
        const batch = active.slice(i, i + 10);
        const results = await Promise.allSettled(
          batch.map((s) =>
            ctx.get<StudentProgress>(`/admin/students/${s.id}/progress`)
          )
        );
        results.forEach((result, idx) => {
          if (result.status === "rejected") {
            failed += 1;
            return;
          }
          rows.push({
            nama: batch[idx].nama,
            kelas: batch[idx].kelas,
            poin: result.value.total_points,
            aktivitas: result.value.completed_activities,
            terakhir: result.value.last_activity_at,
          });
        });
      }
      rows.sort((a, b) => Number(b.poin) - Number(a.poin));
      return {
        siswa: rows,
        gagal_dibaca: failed,
        belum_semua_siswa: masih_ada_siswa_lain,
      };
    },
  },
  tambah_siswa: {
    label: "Menyiapkan penambahan siswa",
    description:
      "Usulkan menambah satu siswa. Untuk beberapa siswa, panggil beberapa kali sekaligus dalam satu giliran.",
    properties: {
      nama: { type: "string", description: "Nama siswa" },
      kelas_id: { type: "string", description: "ID kelas dari daftar_kelas" },
    },
    required: ["nama", "kelas_id"],
    propose: async (args, ctx) => {
      const name = text(args, "nama");
      const classroom = await findClassroom(uuid(args, "kelas_id"), ctx);
      return {
        type: "create_student",
        params: { name, classroom_id: classroom.id },
        summary: `Tambah siswa "${name}" ke ${classroom.name}`,
      };
    },
  },
  ubah_siswa: {
    label: "Menyiapkan perubahan siswa",
    description:
      "Usulkan mengganti nama, memindahkan kelas, atau mengaktifkan/menonaktifkan satu siswa.",
    properties: {
      siswa_id: { type: "string", description: "ID siswa dari cari_siswa" },
      nama_baru: { type: "string", description: "Nama baru (opsional)" },
      kelas_id_baru: { type: "string", description: "ID kelas baru (opsional)" },
      aktif: { type: "boolean", description: "Status aktif (opsional)" },
    },
    required: ["siswa_id"],
    propose: async (args, ctx) => {
      const id = uuid(args, "siswa_id");
      const student = await ctx.get<StudentItem>(`/admin/students/${id}`);
      const params: Extract<
        PendingAction,
        { type: "update_student" }
      >["params"] = { student_id: id };
      const changes: string[] = [];
      if (has(args, "nama_baru")) {
        params.name = text(args, "nama_baru");
        changes.push(`ganti nama menjadi "${params.name}"`);
      }
      if (has(args, "kelas_id_baru")) {
        const target = await findClassroom(uuid(args, "kelas_id_baru"), ctx);
        params.classroom_id = target.id;
        changes.push(`pindah ke ${target.name}`);
      }
      if (typeof args.aktif === "boolean") {
        params.is_active = args.aktif;
        changes.push(args.aktif ? "aktifkan akun" : "nonaktifkan akun");
      }
      if (!changes.length) throw new Error("Tidak ada perubahan yang diminta.");
      return {
        type: "update_student",
        params,
        summary: `Siswa "${student.name}": ${changes.join(", ")}`,
      };
    },
  },
  buat_kelas: {
    label: "Menyiapkan kelas baru",
    description: "Usulkan membuat kelas baru.",
    properties: {
      nama: { type: "string", description: "Nama kelas" },
      tingkat: { type: "string", description: "Label tingkat (opsional)" },
    },
    required: ["nama"],
    propose: async (args) => {
      const name = text(args, "nama");
      const grade = has(args, "tingkat") ? text(args, "tingkat", 40) : undefined;
      return {
        type: "create_classroom",
        params: { name, ...(grade ? { grade_label: grade } : {}) },
        summary: `Buat kelas "${name}"${grade ? ` (tingkat ${grade})` : ""}`,
      };
    },
  },
  ganti_kode_kelas: {
    label: "Menyiapkan kode kelas baru",
    description: "Usulkan mengganti kode kelas. Kode lama tidak berlaku lagi.",
    properties: {
      kelas_id: { type: "string", description: "ID kelas dari daftar_kelas" },
    },
    required: ["kelas_id"],
    propose: async (args, ctx) => {
      const classroom = await findClassroom(uuid(args, "kelas_id"), ctx);
      return {
        type: "regenerate_code",
        params: { classroom_id: classroom.id },
        summary: `Ganti kode ${classroom.name} (kode lama tidak berlaku lagi)`,
      };
    },
  },
};

export const TOOL_DEFINITIONS: ToolDefinition[] = Object.entries(TOOLS).map(
  ([name, tool]) => ({
    type: "function",
    function: {
      name,
      description: tool.description,
      parameters: {
        type: "object",
        properties: tool.properties,
        required: tool.required ?? [],
      },
    },
  })
);

export async function runTool(
  name: string,
  rawArgs: string,
  ctx: ToolContext
): Promise<{ label?: string; result: unknown; action?: PendingAction }> {
  const tool = Object.hasOwn(TOOLS, name) ? TOOLS[name] : undefined;
  if (!tool) return { result: { error: `Tool ${name} tidak ada.` } };
  try {
    const parsed: unknown = JSON.parse(rawArgs || "{}");
    const args = (parsed && typeof parsed === "object" ? parsed : {}) as Args;
    if (tool.propose) {
      const action = await tool.propose(args, ctx);
      return {
        label: tool.label,
        action,
        result: { status: "menunggu konfirmasi guru", usulan: action.summary },
      };
    }
    return { label: tool.label, result: await tool.run!(args, ctx) };
  } catch (err) {
    return {
      label: tool.label,
      result: { error: err instanceof Error ? err.message : "Tool gagal." },
    };
  }
}
