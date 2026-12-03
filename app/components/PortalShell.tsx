"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Users,
  ClipboardCheck,
  Home,
  FileCheck2,
  Send,
  Award,
  MessageSquare,
  HelpCircle,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { IconTile, Segmented, ProgressBar } from "./ui";
import { ToastProvider } from "./toast";

const NAV_TILE = "bg-primary/[0.06] text-primary ring-[0.5px] ring-primary/10";
const NAV_TILE_ACTIVE = "bg-white/90 text-slate-950 shadow-2xs";

type NavLeaf = { href: string; label: string; icon: LucideIcon; tint: string };

const TOP_NAV: NavLeaf[] = [
  { href: "/company-profile", label: "Company profile", icon: Building2, tint: NAV_TILE },
  { href: "/user-management", label: "User management", icon: Users, tint: NAV_TILE },
];

const PREQUAL_NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/pre-qualification", label: "Overview", icon: Home },
  { href: "/pre-qualification/required-documents", label: "Required documents", icon: FileCheck2 },
  { href: "/pre-qualification/submission", label: "Submission", icon: Send },
  { href: "/pre-qualification/grading-certificate", label: "Grading certificate", icon: Award },
];

const BOTTOM_NAV: NavLeaf[] = [
  { href: "/communication-hub", label: "Communication Hub", icon: MessageSquare, tint: NAV_TILE },
  { href: "/help", label: "Help", icon: HelpCircle, tint: NAV_TILE },
];

const ALL_TITLES: Record<string, { section?: string; title: string }> = {
  "/company-profile": { title: "Company profile" },
  "/user-management": { title: "User management" },
  "/pre-qualification": { section: "Pre-qualification", title: "Overview" },
  "/pre-qualification/required-documents": { section: "Pre-qualification", title: "Required documents" },
  "/pre-qualification/submission": { section: "Pre-qualification", title: "Submission" },
  "/pre-qualification/grading-certificate": { section: "Pre-qualification", title: "Grading certificate" },
  "/communication-hub": { title: "Communication Hub" },
  "/help": { title: "Help & FAQ" },
};

const NOTIFICATIONS = [
  { title: "Audited Financials: 2 Years Ago (PDF)", time: "22h ago" },
  { title: "Audited Financials: Last Year (PDF)", time: "2d ago" },
  { title: "Organisation Structure", time: "2d ago" },
  { title: "QMS Policies, Procedures and User Manuals", time: "2d ago" },
  { title: "Equipment Mulkiya", time: "3d ago" },
];

const EASE = "ease-[cubic-bezier(0.32,0.72,0,1)]";

export default function PortalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [preQualOpen, setPreQualOpen] = useState(true);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "AR">("EN");

  const inPrequal = pathname.startsWith("/pre-qualification");
  const crumb = ALL_TITLES[pathname] ?? { title: "" };
  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";

  const navClass = (active: boolean) =>
    `ios-press w-full flex items-center rounded-[12px] text-[15px] transition-colors cursor-pointer gap-3 px-2.5 py-2 ${
      collapsed ? "lg:justify-center lg:px-0" : ""
    } ${
      active
        ? "bg-primary text-slate-950 font-semibold shadow-[0_8px_20px_rgba(210,174,54,0.28)]"
        : "text-ios-label hover:bg-black/[0.04]"
    }`;

  const renderLeaf = (item: NavLeaf) => (
    <Link
      key={item.href}
      href={item.href}
      title={item.label}
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={() => setSidebarOpen(false)}
      className={navClass(pathname === item.href)}
    >
      <IconTile icon={item.icon} tint={pathname === item.href ? NAV_TILE_ACTIVE : item.tint} />
      <span className={hideWhenCollapsed}>{item.label}</span>
    </Link>
  );

  const closeMenus = () => {
    setNotifOpen(false);
    setProfileMenuOpen(false);
  };

  return (
    <ToastProvider>
      <div className="min-h-screen flex bg-ios-bg text-ios-label">
        {(notifOpen || profileMenuOpen) && <div className="fixed inset-0 z-40" onClick={closeMenus} />}

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/25 backdrop-blur-[2px] z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ============================ Sidebar ============================ */}
        <aside
          className={`fixed top-0 left-0 z-50 h-screen ios-bar shadow-[inset_-0.5px_0_0_rgba(60,52,38,0.12)] flex flex-col transition-all duration-300 ${EASE} w-[280px] ${
            collapsed ? "lg:w-[84px]" : "lg:w-[280px]"
          } ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        >
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex absolute -right-3 top-[26px] w-6 h-6 rounded-full bg-white items-center justify-center text-ios-secondary hover:text-ios-label shadow-[0_2px_8px_rgba(0,0,0,0.12),0_0_0_0.5px_rgba(0,0,0,0.08)] cursor-pointer z-10"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft size={14} className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
          </button>

          <div className="flex-1 overflow-y-auto ios-scroll px-3.5 pt-5 pb-4">
            {/* Account card */}
            <div className={`ios-card !rounded-[16px] mb-4 flex items-center gap-3 p-3 ${collapsed ? "lg:p-1.5 lg:justify-center" : "lg:mr-4"}`}>
              <div className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-primary-2 to-primary text-accent-light font-semibold text-[15px] flex items-center justify-center ring-2 ring-accent/40">
                AS
              </div>
              <div className={`min-w-0 flex-1 ${hideWhenCollapsed}`}>
                <p className="text-[15px] font-semibold text-ios-label leading-tight truncate">aditya singh</p>
                <p className="text-[12px] text-ios-secondary truncate">Main / General Contracting</p>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden w-8 h-8 shrink-0 rounded-full bg-ios-fill flex items-center justify-center text-ios-label-2"
                aria-label="Close sidebar"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="space-y-0.5">
              {TOP_NAV.map(renderLeaf)}

              <button
                type="button"
                title="Pre-qualification"
                onClick={() => (collapsed ? setCollapsed(false) : setPreQualOpen(!preQualOpen))}
                className={`${navClass(false)} ${inPrequal ? "!font-semibold" : ""}`}
              >
                <IconTile icon={ClipboardCheck} tint={inPrequal ? NAV_TILE_ACTIVE : NAV_TILE} />
                <span className={`flex-1 text-left ${hideWhenCollapsed}`}>Pre-qualification</span>
                <ChevronDown
                  size={16}
                  className={`text-ios-tertiary transition-transform ${preQualOpen ? "" : "-rotate-90"} ${hideWhenCollapsed}`}
                />
              </button>
              {preQualOpen && (
                <div className={`ml-[22px] pl-3 border-l border-ios-separator space-y-0.5 py-0.5 ${hideWhenCollapsed}`}>
                  {PREQUAL_NAV.map(({ href, label, icon: Icon }) => {
                    const active = pathname === href;
                    return (
                      <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setSidebarOpen(false)}
                        className={`ios-press w-full flex items-center gap-2.5 px-2.5 py-[7px] rounded-[10px] text-[14px] ${
                          active
                            ? "bg-primary text-slate-950 font-semibold shadow-[0_8px_20px_rgba(210,174,54,0.28)]"
                            : "text-ios-label-2 hover:bg-black/[0.04] hover:text-ios-label"
                        }`}
                      >
                        <Icon size={16} className={active ? "text-accent-light" : "text-ios-secondary"} />
                        {label}
                      </Link>
                    );
                  })}
                </div>
              )}

              {BOTTOM_NAV.map(renderLeaf)}
            </nav>
          </div>

          {/* Footer */}
          <div className="px-3.5 py-3.5 hairline-t">
            {collapsed && (
              <div className="hidden lg:flex justify-center">
                <Link
                  href="/"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-ios-red hover:bg-ios-red/10 transition-colors"
                  title="Sign out"
                >
                  <LogOut size={18} />
                </Link>
              </div>
            )}
            <div className={hideWhenCollapsed}>
              <div className="flex items-center justify-between">
                <Segmented
                  value={lang}
                  onChange={setLang}
                  options={[
                    { value: "EN", label: "English" },
                    { value: "AR", label: "عربي" },
                  ]}
                />
                <Link
                  href="/"
                  className="text-[13px] text-ios-red font-medium flex items-center gap-1.5 px-2 py-1 rounded-full hover:bg-ios-red/10 transition-colors"
                >
                  <LogOut size={14} />
                  Sign out
                </Link>
              </div>
              <p className="text-[11px] text-ios-tertiary truncate mt-2.5 px-0.5" title="Signed in as">lokesh.singh@sustaininsight.com</p>
            </div>
          </div>
        </aside>

        {/* ============================ Main ============================ */}
        <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${EASE} ${collapsed ? "lg:ml-[84px]" : "lg:ml-[280px]"}`}>
          <header
            className={`fixed top-0 right-0 left-0 z-30 h-[60px] ios-bar hairline-b px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${EASE} ${
              collapsed ? "lg:left-[84px]" : "lg:left-[280px]"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-ios-label hover:bg-ios-fill transition-colors cursor-pointer"
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>
              <nav className="flex items-center gap-1.5 text-[14px] min-w-0" aria-label="Breadcrumb">
                {crumb.section && (
                  <>
                    <span className="text-ios-secondary hidden sm:inline">{crumb.section}</span>
                    <ChevronRight size={14} className="text-ios-tertiary hidden sm:inline" />
                  </>
                )}
                <span className="font-semibold text-ios-label truncate">{crumb.title}</span>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              {/* Notifications */}
              <div className="relative z-50">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(!notifOpen);
                    setProfileMenuOpen(false);
                  }}
                  className="ios-press relative w-9 h-9 rounded-full bg-ios-fill hover:bg-ios-bg-2 flex items-center justify-center text-ios-label cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell size={17} />
                  <span className="absolute top-[7px] right-[8px] w-[9px] h-[9px] rounded-full bg-ios-red ring-2 ring-[#fbfaf7]" />
                </button>

                {notifOpen && (
                  <div className="animate-pop-in origin-top-right absolute right-0 mt-2.5 w-[min(92vw,380px)] ios-sheet rounded-[22px] overflow-hidden">
                    <div className="px-5 pt-4 pb-3 flex items-baseline justify-between">
                      <h3 className="text-[20px] font-bold tracking-tight">Notifications</h3>
                      <span className="text-[13px] text-ios-blue font-medium">{NOTIFICATIONS.length} new</span>
                    </div>
                    <div className="max-h-[420px] overflow-y-auto ios-scroll px-2.5 pb-2.5 space-y-1.5">
                      {NOTIFICATIONS.map((n, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 p-3 rounded-[16px] bg-white/80 ring-[0.5px] ring-black/5 hover:bg-white transition-colors cursor-pointer"
                        >
                          <IconTile icon={CheckCircle2} tint="bg-ios-green" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <p className="text-[14px] font-semibold text-ios-label truncate">Document accepted</p>
                              <span className="text-[12px] text-ios-tertiary shrink-0">{n.time}</span>
                            </div>
                            <p className="text-[13px] text-ios-label-2 leading-snug mt-0.5">{n.title} passed the document check.</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative z-50">
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(!profileMenuOpen);
                    setNotifOpen(false);
                  }}
                  className="ios-press flex items-center gap-2 pl-1 pr-2.5 sm:pr-3 py-1 rounded-full bg-ios-fill hover:bg-ios-bg-2 cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-full bg-primary text-accent-light font-semibold text-[11px] flex items-center justify-center">
                    AS
                  </span>
                  <span className="hidden sm:block text-[13px] font-semibold text-ios-label">aditya singh</span>
                  <ChevronDown size={14} className={`text-ios-secondary transition-transform ${profileMenuOpen ? "rotate-180" : ""}`} />
                </button>

                {profileMenuOpen && (
                  <div className="animate-pop-in origin-top-right absolute right-0 mt-2.5 w-64 ios-sheet rounded-[18px] overflow-hidden">
                    <div className="px-4 py-3.5 flex items-center gap-3 hairline-b">
                      <span className="w-10 h-10 rounded-full bg-primary text-accent-light font-semibold text-[14px] flex items-center justify-center">
                        AS
                      </span>
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold text-ios-label">aditya singh</p>
                        <p className="text-[12px] text-ios-secondary truncate">lokesh.singh@sustaininsight.com</p>
                      </div>
                    </div>
                    <Link
                      href="/"
                      className="flex items-center justify-between px-4 py-3 text-[15px] text-ios-red hover:bg-black/[0.03] transition-colors"
                    >
                      Sign out
                      <LogOut size={16} />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main className="flex-1 pt-[84px] px-4 sm:px-6 lg:px-10 pb-10 max-w-[1240px] w-full mx-auto space-y-9">
            {children}
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
