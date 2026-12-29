import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type DemoRole = "visitor" | "customer" | "staff" | "admin";

export interface DemoUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: DemoRole;
  district: string;
}

interface AuthContextValue {
  user: DemoUser | null;
  role: DemoRole;
  isDemoMode: true;
  switchDemoRole: (role: DemoRole, customName?: string, customEmail?: string) => void;
  logoutDemo: () => void;
}

const STORAGE_KEY = "rrlb_demo_auth_v1";

const DEMO_USERS: Record<Exclude<DemoRole, "visitor">, DemoUser> = {
  customer: {
    id: 101,
    name: "Tariqul Islam [DEMO]",
    email: "customer.demo@example.com",
    phone: "01711-000001",
    role: "customer",
    district: "Khulna",
  },
  staff: {
    id: 102,
    name: "Support Editor [DEMO]",
    email: "staff.demo@rrlithium.local",
    phone: "01615-920367",
    role: "staff",
    district: "Khulna",
  },
  admin: {
    id: 1,
    name: "Owner Admin [DEMO]",
    email: "rrlithiumbattery@gmail.com",
    phone: "01615-920367",
    role: "admin",
    district: "Khulna",
  },
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(DEMO_USERS.customer);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoUser | null;
        setUser(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const switchDemoRole = (role: DemoRole, customName?: string, customEmail?: string) => {
    if (role === "visitor") {
      setUser(null);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(null));
      } catch {
        // ignore
      }
      return;
    }
    const base = DEMO_USERS[role];
    const next: DemoUser = {
      ...base,
      name: customName?.trim() || base.name,
      email: customEmail?.trim() || base.email,
    };
    setUser(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const logoutDemo = () => switchDemoRole("visitor");

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? "visitor",
        isDemoMode: true,
        switchDemoRole,
        logoutDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
