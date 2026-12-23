import { apiFetch } from "@/lib/api";

export interface SuperadminDashboardData {
  active_schools: number;
  active_school_memberships: number;
  active_sessions: number;
}

export interface SchoolItem {
  id: string;
  name: string;
  code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SchoolListResponse {
  items: SchoolItem[];
  next_cursor: string | null;
}

export interface AdminMembershipItem {
  id: string;
  school_id: string;
  user_id: string;
  membership_role: "admin" | "teacher";
  is_active: boolean;
  created_at: string;
  email?: string | null;
  name?: string | null;
}

export interface AdminListResponse {
  items: AdminMembershipItem[];
  next_cursor: string | null;
}

export interface AuditLogItem {
  id: string;
  actor_user_id: string | null;
  action: string;
  target_type: string;
  target_id: string | null;
  created_at: string;
}

export interface AuditLogListResponse {
  items: AuditLogItem[];
  next_cursor: string | null;
}

export const superadminService = {
  getDashboard: () => {
    return apiFetch<SuperadminDashboardData>("/superadmin/dashboard");
  },
  getSchools: (params?: { cursor?: string; limit?: number; q?: string }) => {
    const query = new URLSearchParams();
    if (params?.cursor) query.set("cursor", params.cursor);
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.q) query.set("q", params.q);
    const qs = query.toString();
    return apiFetch<SchoolListResponse>(
      `/superadmin/schools${qs ? `?${qs}` : ""}`
    );
  },
  createSchool: (payload: { name: string; code: string }) => {
    return apiFetch<SchoolItem>("/superadmin/schools", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  updateSchool: (schoolId: string, payload: { name?: string; is_active?: boolean }) => {
    return apiFetch<SchoolItem>(`/superadmin/schools/${schoolId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  getAdmins: (params?: { cursor?: string; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.cursor) query.set("cursor", params.cursor);
    if (params?.limit) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<AdminListResponse>(
      `/superadmin/admins${qs ? `?${qs}` : ""}`
    );
  },
  createAdmin: (payload: {
    email: string;
    school_id: string;
    membership_role: "admin" | "teacher";
  }) => {
    return apiFetch<AdminMembershipItem>("/superadmin/admins", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  updateAdmin: (
    adminId: string,
    payload: { is_active?: boolean; membership_role?: "admin" | "teacher" }
  ) => {
    return apiFetch<AdminMembershipItem>(`/superadmin/admins/${adminId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  getAuditLogs: (params?: { cursor?: string; limit?: number }) => {
    const query = new URLSearchParams();
    if (params?.cursor) query.set("cursor", params.cursor);
    if (params?.limit) query.set("limit", String(params.limit));
    const qs = query.toString();
    return apiFetch<AuditLogListResponse>(
      `/superadmin/audit-logs${qs ? `?${qs}` : ""}`
    );
  },
};
