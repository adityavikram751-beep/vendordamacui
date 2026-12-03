"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Building2, ShieldCheck, Sparkles, Activity, ArrowRight } from "lucide-react";

const FEATURES = [
  { icon: Sparkles, title: "AI-Powered", desc: "Document verification" },
  { icon: ShieldCheck, title: "Guided", desc: "Step-by-step registration" },
  { icon: Activity, title: "Transparent", desc: "Live application status" },
];

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("lokesh.singh@sustaininsight.com");
  const [password, setPassword] = useState("••••••••••");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/company-profile");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-ios-bg">
      {/* Brand / hero panel */}
      <div className="relative lg:w-[52%] lg:m-3 lg:rounded-[32px] bg-gradient-to-br from-[#233763] via-[#0f1d3a] to-[#0a1430] shadow-[0_20px_50px_rgba(15,29,58,0.3)] text-white p-7 sm:p-10 lg:p-14 flex flex-col justify-between overflow-hidden">

        <div className="relative z-10 flex items-center justify-between">
          <div className="bg-white px-4 py-2.5 rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.25)] inline-flex items-center">
            <img src="/logos/sustaininsight.png" alt="SustainInsight" className="h-8 sm:h-10 w-auto object-contain" />
          </div>
          <div className="lg:hidden bg-white px-3.5 py-2 rounded-[12px]">
            <img src="/logos/damac.png" alt="DAMAC" className="h-4 w-auto object-contain" />
          </div>
        </div>

        <div className="relative z-10 my-10 lg:my-auto py-4 animate-fade-up">
          <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.2em] text-accent-light uppercase mb-5">
            <span className="w-8 h-px bg-accent/70" />
            Vendor Pre-Qualification Portal
          </p>
          <h1 className="text-[34px] sm:text-[44px] xl:text-[52px] font-bold leading-[1.05] tracking-[-0.03em] mb-5">
            AI-Powered <span className="sheen-text">Supplier Intelligence</span> Platform
          </h1>
          <p className="text-[16px] text-white/60 mb-10">Discover · Qualify · Connect · Grow</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-[18px] bg-white/[0.06] ring-[0.5px] ring-white/15 backdrop-blur-md p-4 transition-transform hover:-translate-y-0.5"
              >
                <span className="w-8 h-8 rounded-[9px] bg-accent/20 text-accent-light flex items-center justify-center mb-3">
                  <Icon size={16} />
                </span>
                <p className="text-[14px] font-semibold">{title}</p>
                <p className="text-[13px] text-white/55 mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 hidden lg:block text-[12px] text-white/35">© 2026 SustainInsight</p>
      </div>

      {/* Sign-in panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 lg:p-14">
        <img src="/logos/damac.png" alt="DAMAC" className="hidden lg:block h-7 w-auto object-contain mb-10" />

        <div className="w-full max-w-[420px] ios-card !rounded-[28px] p-7 sm:p-9 animate-fade-up" style={{ animationDelay: "80ms" }}>
          <h2 className="text-[28px] font-bold tracking-tight text-ios-label">Sign in</h2>
          <p className="text-[15px] text-ios-secondary mt-1 mb-7">Use your company email account.</p>

          <form onSubmit={handleSignIn} className="space-y-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-ios-label-2 mb-1.5 pl-0.5">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@company.com"
                className="ios-input"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-medium text-ios-label-2 mb-1.5 pl-0.5">Password</span>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className="ios-input pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ios-secondary hover:text-ios-label cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <div className="flex justify-end">
              <button type="button" className="text-[13px] font-medium text-accent-deep hover:text-primary transition-colors cursor-pointer">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="ios-btn-primary w-full inline-flex items-center justify-center gap-2 text-[16px] font-semibold py-3.5 rounded-full cursor-pointer"
            >
              Sign in
              <ArrowRight size={17} className="text-accent-light" />
            </button>
          </form>

          <div className="flex items-center gap-3 my-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-ios-tertiary">
            <span className="flex-1 h-px bg-ios-separator" />
            New supplier
            <span className="flex-1 h-px bg-ios-separator" />
          </div>

          <button
            type="button"
            onClick={() => router.push("/company-profile")}
            className="ios-press w-full flex items-center justify-center gap-2 bg-ios-fill hover:bg-ios-bg-2 text-ios-label font-semibold text-[15px] py-3.5 rounded-full cursor-pointer"
          >
            <Building2 size={17} />
            Register your company
          </button>

          <p className="text-[12px] text-center text-ios-tertiary mt-6 leading-relaxed">
            By signing in you agree to our{" "}
            <span className="text-ios-label-2 underline underline-offset-2 cursor-pointer">Terms of Service</span> and{" "}
            <span className="text-ios-label-2 underline underline-offset-2 cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
