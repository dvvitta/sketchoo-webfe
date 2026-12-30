export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface NotificationSettings {
  studentActivity: boolean;
  weeklyReport: boolean;
  systemInfo: boolean;
}

export interface AppearanceSettings {
  language: "id" | "en";
  theme: "light" | "dark";
}

export interface UserPreferences {
  notifications: NotificationSettings;
  appearance: AppearanceSettings;
}

export interface LoginSessionItem {
  id: string;
  device: string;
  browser: string;
  location?: string;
  lastActive: string;
  isCurrent?: boolean;
}