"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Gauge,
  Activity,
  Award,
  FolderCheck,
  CalendarClock,
  Trophy,
  FileWarning,
  RefreshCcw,
  Target,
  CheckCircle2,
  Building2,
  Layers,
  DollarSign,
  HardHat,
  Wrench,
  HeartPulse,
  BadgeCheck,
  Scale,
  Leaf,
  ChevronRight,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { IconTile, Section, Pill } from "../../components/ui";

const STATS: { label: string; value: string; sub: string; icon: LucideIcon; tint: string }[] = [
  { label: "Completion", value: "100%", sub: "of assessment", icon: Gauge, tint: "bg-ios-blue" },
  { label: "Pre-qualification status", value: "In Progress", sub: "Pre-Qualification", icon: Activity, tint: "bg-ios-indigo" },
  { label: "Score", value: "59/100", sub: "Awaiting review", icon: Award, tint: "bg-ios-green" },
  { label: "Documents", value: "21", sub: "uploaded", icon: FolderCheck, tint: "bg-ios-orange" },
];

const GRADES = [
  { grade: "A", range: "85–100", title: "Preferred", desc: "Priority invitation to matching packages.", tint: "bg-ios-green" },
  { grade: "B", range: "70–84", title: "Approved", desc: "Invited to tender as normal, no restriction.", tint: "bg-ios-blue" },
  { grade: "C", range: "55–69", title: "Conditional", desc: "An improvement plan is required before an award.", tint: "bg-ios-orange" },
  { grade: "D", range: "below 55", title: "Not qualified — remediation required, re-apply after 6 months", desc: "Remediation required; you may re-apply after 6 months.", tint: "bg-ios-red" },
];

const NEEDS_REPLACING = [
  { file: "Registration Card-W09585005FEL05537.pdf", reason: "This document expired on 2026-11-15." },
  { file: "46201.pdf", reason: "This document expired on 2026-11-08." },
  { file: "21338.pdf", reason: "This document expired on 2026-11-08." },
  { file: "49084.pdf", reason: "This document expired on 2026-11-08." },
  { file: "82419.pdf", reason: "This document expired on 2026-11-19." },
  { file: "37013.pdf", reason: "This document expired on 2026-10-19." },
  {
    file: "PIC HSE STATISTICS 2026 ALL PROJECT .pdf",
    reason:
      "This report covers only 2023 through June 2026, not the required five years. These pages show HSE meeting and violation records and environmental performance data, not a five-year HSE statistics record. Upload the required five-year HSE statistics document.",
  },
  { file: "67268.pdf", reason: "This document expired on 2026-11-08." },
  { file: "81783.pdf", reason: "This document expired on 2026-06-11." },
  { file: "93148.pdf", reason: "This document expired on 2026-11-08." },
  {
    file: "AUDIT REPORT - 2024.pdf",
    reason:
      "The supplied page does not establish that the document is audited financial statements with an independent auditor's report.",
  },
  { file: "60498.pdf", reason: "This document expired on 2026-11-08." },
  { file: "70981.pdf", reason: "This document expired on 2026-11-08." },
];

const EXPIRING = [
  ...["81783", "37013", "46201", "21338", "49084", "67268", "93148", "60498", "70981"].map((f) => ({
    file: `${f}.pdf`,
    left: "expired",
  })),
  { file: "Registration Card-W09585005FEL05537.pdf", left: "expired" },
  { file: "82419.pdf", left: "expired" },
  { file: "69616.pdf", left: "4 days left" },
  { file: "69473.pdf", left: "4 days left" },
  { file: "59854.pdf", left: "4 days left" },
];

const MATCHING = [
  { q: "What you are engaged as", a: "MAIN_CONTRACTOR", note: "Packages looking for MAIN_CONTRACTOR reach you." },
  {
    q: "Your trades",
    a: "Main / General Contracting · MEP (Mechanical / Electrical / Plumbing) · Waterproofing & Insulation · Landscaping (Soft & Hard)",
    note: "You are reached by packages calling for Main / General Contracting, MEP (Mechanical / Electrical / Plumbing), Waterproofing & Insulation and 1 more.",
  },
  { q: "The contract size you can carry", a: "OVER_1B", note: "Packages up to OVER_1B are matched to you." },
  { q: "The kinds of project you have evidenced", a: "RESIDENTIAL", note: "Projects of type RESIDENTIAL match your experience." },
];

const CATEGORIES: { title: string; desc: string; icon: LucideIcon; tint: string }[] = [
  { title: "Company information", desc: "Legal identity, trade licence, tax registration and contacts", icon: Building2, tint: "bg-ios-blue" },
  { title: "Classification", desc: "Work package role, trades, capacity tier and asset classes", icon: Layers, tint: "bg-ios-indigo" },
  { title: "Financials & banking", desc: "Three years of audited figures, every bank facility and your bonding position", icon: DollarSign, tint: "bg-primary-2" },
  { title: "Projects, capacity & workload", desc: "Ongoing and completed projects, your MOHRE workforce, key staff and plant", icon: HardHat, tint: "bg-ios-teal" },
  { title: "Technical & management", desc: "Management depth, technical staff, self-performance and construction methodology", icon: Wrench, tint: "bg-ios-teal" },
  { title: "HSE performance", desc: "Five-year incident record, HSE system, staffing and training", icon: HeartPulse, tint: "bg-ios-red" },
  { title: "Quality & digital systems", desc: "Quality management, site quality record, BIM and information security", icon: BadgeCheck, tint: "bg-ios-indigo" },
  { title: "Integrity & litigation", desc: "Sanctions and blacklisting declarations, terminated contracts, disputes, ownership and conflicts", icon: Scale, tint: "bg-[#6b6558]" },
  { title: "Sustainability, ICV & Emiratisation", desc: "ICV, Emiratisation and green-building delivery", icon: Leaf, tint: "bg-ios-green" },
];

type TabId = "stand" | "docs" | "match" | "cats";
const TABS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "stand", label: "Where you stand", icon: CalendarClock },
  { id: "docs", label: "Your documents", icon: FileWarning },
  { id: "match", label: "What you can be invited to", icon: Target },
  { id: "cats", label: "Assessment Categories", icon: Layers },
];

export default function OverviewPage() {
  const [tab, setTab] = useState<TabId>("stand");
  const [showAllReplace, setShowAllReplace] = useState(false);
  const [showAllExpiring, setShowAllExpiring] = useState(false);
  const replaceList = showAllReplace ? NEEDS_REPLACING : NEEDS_REPLACING.slice(0, 5);
  const expiringList = showAllExpiring ? EXPIRING : EXPIRING.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="animate-fade-up wallet-card relative overflow-hidden rounded-[24px] text-slate-950 px-5 py-5 sm:px-7 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900/75">Welcome back, aditya singh</p>
              <h1 className="text-[19px] sm:text-[22px] font-bold tracking-tight leading-snug text-slate-950 truncate mt-0.5">
                PARKWAY INTERNATIONAL CONTRACTING <span className="text-slate-900/65 font-semibold">(L.L.C)</span>
              </h1>
              <span className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/10 text-[11px] font-semibold text-slate-950">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                Pre-Qualification - In Progress
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-28 sm:w-36">
              <div className="flex justify-between text-[11px] font-bold text-slate-900/80 mb-1.5">
                <span>Overall Progress</span>
                <span className="text-slate-950 tabular-nums">100%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-950/15 overflow-hidden">
                <div className="h-full w-full rounded-full bg-slate-950" />
              </div>
            </div>
            <Link
              href="/pre-qualification/submission"
              className="ios-press bg-slate-950 hover:bg-slate-900 text-white inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13px] font-semibold whitespace-nowrap shadow-md transition-colors"
            >
              Continue Assessment
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div
        className="animate-fade-up ios-card grid grid-cols-2 lg:grid-cols-4 divide-ios-separator lg:divide-x [&>*:nth-child(-n+2)]:border-b lg:[&>*]:!border-b-0 [&>*]:border-ios-separator [&>*:nth-child(odd)]:border-r lg:[&>*:nth-child(odd)]:border-r-0"
        style={{ animationDelay: "60ms" }}
      >
        {STATS.map((s) => (
          <div key={s.label} className="flex items-center gap-3 px-4 py-3.5 min-w-0">
            <IconTile icon={s.icon} tint={s.tint} />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ios-secondary truncate">{s.label}</p>
              <p className="text-[17px] font-bold tracking-tight tabular-nums leading-tight truncate">
                {s.value} <span className="text-[12px] font-medium text-ios-secondary">{s.sub}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="animate-fade-up overflow-x-auto -mx-1 px-1 pb-1" style={{ animationDelay: "80ms" }}>
        <div role="tablist" className="inline-flex gap-1 p-1 rounded-full bg-ios-fill">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`ios-press inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                tab === t.id ? "bg-[#d2ae36] text-slate-950 shadow-sm" : "text-ios-secondary hover:text-ios-label hover:bg-white/60"
              }`}
            >
              <t.icon size={15} className={tab === t.id ? "text-slate-950" : ""} />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "stand" && (
        <>
      {/* Where you stand */}
      <Section icon={CalendarClock} tint="bg-ios-teal" title="Where you stand" delay={100}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6">
          <div>
            <p className="text-[34px] font-bold tracking-tight leading-none">
              12 <span className="text-[17px] font-semibold text-ios-secondary">days to complete</span>
            </p>
            <p className="text-[15px] text-ios-label-2 mt-3">You are in good time. Reminders start once a week has passed.</p>
            <p className="text-[13px] text-ios-secondary mt-3">
              We asked for this by <span className="font-semibold text-ios-label">December 14, 2026</span> · invited 2 days ago
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary mb-2 px-1">
              <Trophy size={14} />
              What your grade decides
            </p>
            <ul className="rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 divide-y divide-ios-separator">
              {GRADES.map((g) => (
                <li key={g.grade} className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className={`w-8 h-8 rounded-[9px] ${g.tint} text-white text-[15px] font-bold flex items-center justify-center shrink-0`}>
                    {g.grade}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-ios-label">
                      {g.title} <span className="font-normal text-ios-tertiary tabular-nums text-[12px] ml-1">{g.range}</span>
                    </p>
                    <p className="text-[13px] text-ios-secondary leading-snug">{g.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
        </>
      )}

      {tab === "docs" && (
        <>
      {/* Documents */}
      <Section
        icon={FileWarning}
        tint="bg-ios-orange"
        title="Your documents"
        description="13 documents need replacing. 14 are expiring or expired."
        delay={140}
        action={
          <Link
            href="/pre-qualification/submission"
            className="hidden sm:inline-flex items-center gap-1 text-[14px] font-semibold text-ios-blue"
          >
            Replace now <ChevronRight size={16} />
          </Link>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary mb-2 px-1">Needs replacing</p>
            <ul className="rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 divide-y divide-ios-separator">
              {replaceList.map((d) => (
                <li key={d.file} className="flex items-start gap-3 px-3.5 py-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-ios-orange/15 text-ios-orange flex items-center justify-center shrink-0">
                    <RefreshCcw size={13} strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-ios-label break-all">{d.file}</p>
                    <p className="text-[13px] text-[#8a5512] leading-snug mt-0.5">{d.reason}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setShowAllReplace(!showAllReplace)}
              className="mt-2 px-1 inline-flex items-center gap-1 text-[14px] font-semibold text-ios-blue cursor-pointer"
            >
              {showAllReplace ? "Show less" : `Show all ${NEEDS_REPLACING.length}`}
              <ChevronDown size={15} className={`transition-transform ${showAllReplace ? "rotate-180" : ""}`} />
            </button>
          </div>
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary mb-2 px-1">Expiring</p>
            <ul className="rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 divide-y divide-ios-separator">
              {expiringList.map((d, i) => (
                <li key={d.file + i} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <span className="text-[14px] text-ios-label truncate">{d.file}</span>
                  <Pill tone={d.left === "expired" ? "red" : "orange"}>{d.left}</Pill>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setShowAllExpiring(!showAllExpiring)}
              className="mt-2 px-1 inline-flex items-center gap-1 text-[14px] font-semibold text-ios-blue cursor-pointer"
            >
              {showAllExpiring ? "Show less" : `Show all ${EXPIRING.length}`}
              <ChevronDown size={15} className={`transition-transform ${showAllExpiring ? "rotate-180" : ""}`} />
            </button>
            <p className="text-[13px] text-ios-secondary mt-3 px-1">
              Replacing these before they lapse keeps your rating from being held up.
            </p>
          </div>
        </div>
      </Section>
        </>
      )}

      {tab === "match" && (
        <>
      {/* Matching */}
      <Section
        icon={Target}
        tint="bg-ios-green"
        title="What you can be invited to"
        description={<><span className="font-semibold text-ios-label">You can be matched on every axis.</span> Nothing about your classification is holding back the packages you are considered for.</>}
        delay={180}
      >
        <ul className="divide-y divide-ios-separator -my-2">
          {MATCHING.map((m) => (
            <li key={m.q} className="flex items-start gap-3 py-3.5">
              <CheckCircle2 size={20} className="text-ios-green shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[13px] text-ios-secondary">{m.q}</p>
                <p className="text-[15px] font-semibold text-ios-label mt-0.5">{m.a}</p>
                <p className="text-[13px] text-ios-secondary mt-0.5">{m.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
        </>
      )}

      {tab === "cats" && (
        <>
      {/* Categories */}
      <section className="animate-fade-up" style={{ animationDelay: "220ms" }}>
        <div className="flex items-end justify-between px-1 mb-3">
          <h2 className="text-[22px] font-bold tracking-tight">Assessment Categories</h2>
          <span className="text-[13px] text-ios-secondary">{CATEGORIES.length} categories</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.title}
              href="/pre-qualification/submission"
              className="ios-card ios-press group flex items-start gap-4 p-4 sm:p-5 hover:shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)] transition-shadow"
            >
              <IconTile icon={c.icon} tint={c.tint} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[16px] font-semibold text-ios-label">{c.title}</p>
                  <CheckCircle2 size={19} className="text-ios-green shrink-0" />
                </div>
                <p className="text-[13px] text-ios-secondary leading-snug mt-0.5">{c.desc}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <Pill tone="green">Complete</Pill>
                  <ChevronRight size={17} className="text-ios-tertiary group-hover:text-ios-label group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
        </>
      )}
    </>
  );
}
