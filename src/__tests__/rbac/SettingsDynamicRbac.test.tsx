import React from "react";
import { render, screen, waitFor } from "@testing-library/react";

const mockPush = jest.fn();
const mockGetAdminSettings = jest.fn();
const mockUpdateAdminSettings = jest.fn();

let mockAuthState = {
  user: { id: "staff-1", role: "staff", email: "staff@iuh.edu.vn" },
  isLoading: false,
  isAuthenticated: true,
};

let mockPermState: {
  loading: boolean;
  canAccessPage: (page: string) => boolean;
  can: (res: string, action: string) => boolean;
} = {
  loading: false,
  canAccessPage: jest.fn(() => false),
  can: jest.fn(() => false),
};

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => "/settings",
}));

jest.mock("@/lib/auth-context", () => ({
  useAuth: () => mockAuthState,
}));

jest.mock("@/lib/permission-context", () => ({
  usePermission: () => mockPermState,
}));

jest.mock("@/lib/toast-context", () => ({
  useToast: () => ({ toast: jest.fn() }),
}));

jest.mock("@/lib/api-client", () => ({
  __esModule: true,
  default: {
    getAdminSettings: (...args: any[]) => mockGetAdminSettings(...args),
    updateAdminSettings: (...args: any[]) => mockUpdateAdminSettings(...args),
  },
  getErrorMessage: (e: any) => e?.message || "error",
}));

import SettingsPage from "@/app/(dashboard)/settings/page";

const sampleSettings = {
  borrow: [
    {
      id: "cfg-1",
      category: "borrow",
      config_key: "max_borrow_days",
      config_value: 14,
      label: "Số ngày mượn tối đa",
      description: "Thời hạn mượn",
      is_encrypted: false,
      updated_at: "2026-12-01T00:00:00Z",
    },
  ],
  fine: [],
  smtp: [],
  automation: [],
  access: [],
};

describe("SettingsPage Dynamic RBAC", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAuthState = {
      user: { id: "staff-1", role: "staff", email: "staff@iuh.edu.vn" },
      isLoading: false,
      isAuthenticated: true,
    };
    mockGetAdminSettings.mockResolvedValue(sampleSettings);
  });

  it("blocks staff without dynamic /settings + settings:read permission", () => {
    mockPermState = {
      loading: false,
      canAccessPage: jest.fn(() => false),
      can: jest.fn(() => false),
    };

    render(<SettingsPage />);

    expect(screen.getByText("Giới hạn quyền quản trị")).toBeInTheDocument();
    expect(mockGetAdminSettings).not.toHaveBeenCalled();
  });

  it("allows staff with /settings + settings:read in read-only mode (no save button)", async () => {
    mockPermState = {
      loading: false,
      canAccessPage: jest.fn((p) => p === "/settings"),
      can: jest.fn((res, act) => res === "settings" && act === "read"),
    };

    render(<SettingsPage />);

    await waitFor(() => expect(mockGetAdminSettings).toHaveBeenCalledTimes(1));
    expect(await screen.findByText(/Bạn đang ở chế độ chỉ xem/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Lưu thay đổi/i })).not.toBeInTheDocument();
  });

  it("allows staff with /settings + settings:read + settings:update to edit and save", async () => {
    mockPermState = {
      loading: false,
      canAccessPage: jest.fn((p) => p === "/settings"),
      can: jest.fn((res, act) => res === "settings" && (act === "read" || act === "update")),
    };

    render(<SettingsPage />);

    await waitFor(() => expect(mockGetAdminSettings).toHaveBeenCalledTimes(1));
    expect(screen.queryByText(/Bạn đang ở chế độ chỉ xem/i)).not.toBeInTheDocument();
    expect(await screen.findByRole("button", { name: /Lưu thay đổi/i })).toBeInTheDocument();
  });
});
