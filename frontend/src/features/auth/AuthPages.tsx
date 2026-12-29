import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { KeyRound, ShieldAlert } from "lucide-react";
import { useAuth, type DemoRole } from "@/context/AuthContext";
import { EyebrowChip } from "@/components/domain/EyebrowChip";
import { SplitCTA } from "@/components/domain/SplitCTA";

export function LoginPage() {
  const { role, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("customer.demo@example.com");
  const [password, setPassword] = useState("demo-password-only");
  const [selectedRole, setSelectedRole] = useState<Exclude<DemoRole, "visitor">>("customer");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    switchDemoRole(selectedRole, undefined, email);
    void navigate({
      to: selectedRole === "admin" || selectedRole === "staff" ? "/admin" : "/account",
    });
  };

  return (
    <div className="bg-[#F2F3F0] py-12">
      <div className="rr-container max-w-lg rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-8">
        <EyebrowChip label="DEMO MODE — No Real Auth" icon={<KeyRound className="h-3 w-3" />} />
        <h1 className="mt-3 text-2xl font-semibold text-[#0E1B1E]">Sign In (Preview Switcher)</h1>
        <p className="mt-1.5 text-xs text-[#4B585A]">
          Current mock role: <strong>{role}</strong>. Real Sanctum cookie auth is wired in Stage 6.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0E1B1E]">Select Demo Role</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as Exclude<DemoRole, "visitor">)}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
            >
              <option value="customer">Customer (Orders, Wishlist, Bookings)</option>
              <option value="staff">Staff Editor [DEMO]</option>
              <option value="admin">Owner Admin (Full CMS Preview)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0E1B1E]">Email (Demo)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0E1B1E]">
              Password (Mock Input Only)
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
            />
          </div>
          <SplitCTA type="submit" label="Enter Demo Session" variant="lime" className="w-full" />
        </form>

        <div className="mt-5 flex justify-between text-xs text-[#08505E]">
          <Link to="/register" className="hover:underline">
            Create demo account
          </Link>
          <Link to="/forgot-password" className="hover:underline">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    switchDemoRole("customer", name || "New Customer [DEMO]", email || "new.demo@example.com");
    void navigate({ to: "/account" });
  };

  return (
    <div className="bg-[#F2F3F0] py-12">
      <div className="rr-container max-w-lg rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-8">
        <EyebrowChip label="DEMO MODE — Customer Registration" />
        <h1 className="mt-3 text-2xl font-semibold text-[#0E1B1E]">Register Customer Account</h1>
        <p className="mt-1 text-xs text-[#4B585A]">
          Self-registration always creates a <code>customer</code> role (never admin).
        </p>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
          />
          <SplitCTA type="submit" label="Register (Demo)" variant="teal" className="w-full" />
        </form>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#F2F3F0] py-12">
      <div className="rr-container max-w-lg rounded-[24px] border border-[#DFE3E0] bg-white p-6 sm:p-8">
        <EyebrowChip
          label="DEMO MODE — Password Reset"
          icon={<ShieldAlert className="h-3 w-3" />}
        />
        <h1 className="mt-3 text-2xl font-semibold text-[#0E1B1E]">Reset Password</h1>
        {sent ? (
          <p className="mt-4 rounded-[12px] bg-[#F2F3F0] p-4 text-sm text-[#08505E]">
            If an account exists for that email, reset instructions would be sent (non-enumerating
            preview response).
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-5 space-y-4"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full rounded-[12px] border border-[#DFE3E0] bg-[#F2F3F0] px-3.5 py-2.5 text-sm"
            />
            <SplitCTA
              type="submit"
              label="Send Reset Link (Demo)"
              variant="teal"
              className="w-full"
            />
          </form>
        )}
      </div>
    </div>
  );
}
