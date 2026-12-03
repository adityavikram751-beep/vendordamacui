"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  LifeBuoy,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ArrowRight,
  Save,
  Check,
  ChevronsUpDown,
  FileText,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { Pill, ProgressBar, Segmented, PrimaryButton, SecondaryButton } from "../../../components/ui";
import { useToast } from "../../../components/toast";
import { CompanyInfoFormBody, type CompanyInfoForm } from "./company-info-forms";

type Part = { title: string; answered: number; total: number; form?: CompanyInfoForm };
type Stage = { title: string; desc: string; parts: Part[] };

const STAGES: Stage[] = [
  {
    title: "Company information",
    desc: "Legal identity, trade licence, tax registration and who to contact.",
    parts: [
      { title: "Legal identity", answered: 4, total: 6, form: "legal" },
      { title: "Trade licence", answered: 4, total: 5, form: "licence" },
      { title: "Tax registration", answered: 2, total: 2, form: "tax" },
      { title: "Offices and contacts", answered: 5, total: 5, form: "offices" },
    ],
  },
  { title: "Classification", desc: "Work package role, trades, capacity tier and asset classes.", parts: [{ title: "Role & trades", answered: 4, total: 4 }, { title: "Capacity tier", answered: 2, total: 2 }] },
  { title: "Financials & banking", desc: "Three years of audited figures, every bank facility and your bonding position.", parts: [{ title: "Audited accounts", answered: 3, total: 3 }, { title: "Bank facilities", answered: 2, total: 2 }, { title: "Bonding", answered: 1, total: 1 }] },
  { title: "Projects, capacity & workload", desc: "Ongoing and completed projects, your MOHRE workforce, key staff and plant.", parts: [{ title: "Completed projects", answered: 3, total: 3 }, { title: "Ongoing projects", answered: 3, total: 3 }, { title: "Workforce & plant", answered: 4, total: 4 }] },
  { title: "Technical & management", desc: "Management depth, technical staff, self-performance and construction methodology.", parts: [{ title: "Management team", answered: 3, total: 3 }, { title: "Methodology", answered: 2, total: 2 }] },
  { title: "HSE performance", desc: "Five-year incident record, HSE system, staffing and training.", parts: [{ title: "Incident record", answered: 2, total: 2 }, { title: "HSE system", answered: 3, total: 3 }] },
  { title: "Quality & digital systems", desc: "Quality management, site quality record, BIM and information security.", parts: [{ title: "Quality management", answered: 2, total: 2 }, { title: "BIM & digital", answered: 2, total: 2 }] },
  { title: "Integrity & litigation", desc: "Sanctions and blacklisting declarations, terminated contracts, disputes, ownership and conflicts.", parts: [{ title: "Declarations", answered: 4, total: 4 }, { title: "Disputes", answered: 1, total: 1 }] },
  { title: "Sustainability, ICV & Emiratisation", desc: "ICV, Emiratisation and green-building delivery.", parts: [{ title: "ICV certificate", answered: 1, total: 1 }, { title: "Emiratisation", answered: 2, total: 2 }] },
];

const MY_DOCS: { name: string; file: string; status: "ok" | "fix" }[] = [
  { name: "Commercial Register", file: "2. Registration Certificate.pdf", status: "ok" },
  { name: "Trade / Commercial Licence", file: "3. Updated Trade License.pdf", status: "ok" },
  { name: "Tax Registration Certificate", file: "4. Tax Registration Certificate.pdf", status: "ok" },
  { name: "Bank Account Letter", file: "parkway bank account.pdf", status: "ok" },
  { name: "Audited Financials: Last Year", file: "AUDIT REPORT - 2025.pdf", status: "ok" },
  { name: "Audited Financials: 2 Years Ago", file: "AUDIT REPORT - 2024.pdf", status: "fix" },
  { name: "Organisation Structure", file: "Company Organization Chart (Management).pdf", status: "ok" },
];

export default function SubmissionPage() {
  const toast = useToast();
  const fileInput = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"docs" | "data">("data");
  const [stage, setStage] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [dragging, setDragging] = useState(false);

  const current = STAGES[stage];
  const allOpen = current.parts.every((p) => open[`${stage}-${p.title}`]);
  const toggleAll = () =>
    setOpen((o) => {
      const next = { ...o };
      current.parts.forEach((p) => (next[`${stage}-${p.title}`] = !allOpen));
      return next;
    });

  const onFiles = (files: FileList | null) => {
    if (files?.length) toast(`${files.length} file${files.length > 1 ? "s" : ""} added — reading now`);
  };

  return (
    <>
      {/* Progress / deadline */}
      <div className="animate-fade-up ios-card p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 mb-3">
            <h1 className="text-[22px] font-bold tracking-tight">Overall Progress — 100%</h1>
            <Pill tone="blue">Under review</Pill>
          </div>
          <ProgressBar value={100} className="!h-2" />
        </div>
        <div className="flex items-center gap-4 lg:pl-6 lg:border-l lg:border-ios-separator">
          <div className="text-left lg:text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ios-secondary">Deadline</p>
            <p className="text-[17px] font-bold text-ios-red">14 December 2026</p>
            <p className="text-[12px] text-ios-secondary">12 days remaining</p>
          </div>
          <SecondaryButton onClick={() => toast("Support request opened")} className="!text-[14px]">
            <LifeBuoy size={16} />
            Help & Support
          </SecondaryButton>
        </div>
      </div>

      {/* Upload */}
      <section className="animate-fade-up ios-card p-5 sm:p-6" style={{ animationDelay: "60ms" }}>
        <h2 className="text-[19px] font-semibold tracking-tight">Upload all your documents at once</h2>
        <p className="text-[13px] text-ios-secondary mt-1">
          Drop every file together, for any stage. Each one is recognised, put in the right stage and read, and what it
          says is used to fill the form. You can still upload one by one in each stage.
        </p>
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            onFiles(e.dataTransfer.files);
          }}
          className={`mt-4 w-full rounded-[18px] border-[1.5px] border-dashed px-6 py-9 flex flex-col items-center text-center transition-colors cursor-pointer ${
            dragging ? "border-accent bg-accent-soft" : "border-ios-tertiary/50 bg-ios-bg/60 hover:bg-ios-bg"
          }`}
        >
          <span className="w-12 h-12 rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] flex items-center justify-center text-accent-deep mb-3">
            <UploadCloud size={22} />
          </span>
          <span className="text-[16px] font-semibold text-ios-label">Drop files or folders here, or choose files</span>
          <span className="text-[13px] text-ios-secondary mt-1">
            PDF, JPG, PNG or Excel (.xlsx, for forms and lists only), up to 100 MB each and 500 MB in total, 150 files at a time
          </span>
        </button>
        <input
          ref={fileInput}
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,.xlsx"
          className="hidden"
          onChange={(e) => onFiles(e.target.files)}
        />
      </section>

      {/* What docs say */}
      <section className="animate-fade-up ios-card p-5 sm:p-6" style={{ animationDelay: "100ms" }}>
        <p className="text-[13px] text-ios-secondary mb-3">Check the form against the 13 documents you already uploaded</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-accent to-accent-deep text-white flex items-center justify-center">
              <Sparkles size={18} />
            </span>
            <div>
              <p className="text-[16px] font-semibold">What your documents say</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                <Pill tone="accent">33 filled</Pill>
                <Pill tone="orange">2 to decide</Pill>
                <Pill tone="green">1 match</Pill>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowSummary(!showSummary)}
            className="inline-flex items-center gap-1 text-[14px] font-semibold text-ios-blue cursor-pointer"
          >
            {showSummary ? "Hide details" : "Show details"}
            <ChevronDown size={15} className={`transition-transform ${showSummary ? "rotate-180" : ""}`} />
          </button>
        </div>
        {showSummary && (
          <ul className="animate-pop-in mt-4 rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 divide-y divide-ios-separator text-[14px]">
            <li className="flex items-center gap-3 px-4 py-3">
              <CheckCircle2 size={18} className="text-accent shrink-0" />
              33 answers were filled in for you from your documents.
            </li>
            <li className="flex items-center gap-3 px-4 py-3">
              <AlertTriangle size={18} className="text-ios-orange shrink-0" />
              2 answers differ between documents — choose which one is right.
            </li>
            <li className="flex items-center gap-3 px-4 py-3">
              <Check size={18} className="text-ios-green shrink-0" />1 answer you typed matches your documents.
            </li>
          </ul>
        )}
      </section>

      {/* Tabs */}
      <div className="animate-fade-up" style={{ animationDelay: "140ms" }}>
        <div className="max-w-md">
          <Segmented
            full
            value={tab}
            onChange={setTab}
            options={[
              {
                value: "docs",
                label: (
                  <>
                    Your documents <span className="text-[11px] text-ios-secondary font-semibold">7/7</span> <span className="text-[11px] text-ios-orange font-semibold">1 to fix</span>
                  </>
                ),
              },
              {
                value: "data",
                label: (
                  <>
                    Data capture <span className="text-[11px] text-ios-secondary font-semibold">9/9 stages</span>
                  </>
                ),
              },
            ]}
          />
        </div>
      </div>

      {tab === "docs" ? (
        <section className="animate-pop-in ios-card overflow-hidden">
          <div className="px-5 sm:px-6 py-4 hairline-b flex items-center justify-between">
            <p className="text-[16px] font-semibold">Required documents</p>
            <Pill tone="green">7/7 uploaded</Pill>
          </div>
          <ul className="divide-y divide-ios-separator">
            {MY_DOCS.map((d) => (
              <li key={d.name} className="flex items-center gap-3 px-5 sm:px-6 py-3.5">
                <span className="w-9 h-9 rounded-[10px] bg-ios-fill flex items-center justify-center text-ios-secondary shrink-0">
                  <FileText size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold truncate">{d.name}</p>
                  <p className="text-[13px] text-ios-secondary truncate">{d.file}</p>
                </div>
                {d.status === "ok" ? (
                  <Pill tone="green">Accepted</Pill>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    className="text-[13px] font-semibold text-white bg-ios-orange px-3 py-1.5 rounded-full cursor-pointer"
                  >
                    Replace
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="animate-pop-in grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 items-start">
          {/* Steps */}
          <nav className="ios-card p-3 lg:sticky lg:top-[84px]">
            <p className="px-2 pt-1 pb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary">
              Pre-qualification steps
            </p>
            <ol className="relative">
              {STAGES.map((s, i) => (
                <li key={s.title} className="relative">
                  {i < STAGES.length - 1 && (
                    <span className="absolute left-[21px] top-[34px] bottom-[-6px] w-[2px] bg-accent/30" />
                  )}
                  <button
                    type="button"
                    onClick={() => setStage(i)}
                    className={`relative w-full flex items-start gap-3 px-2 py-2 rounded-[12px] text-left transition-colors cursor-pointer ${
                      stage === i ? "bg-accent-soft" : "hover:bg-black/[0.03]"
                    }`}
                  >
                    <span className="w-6 h-6 mt-0.5 rounded-full bg-accent text-white flex items-center justify-center shrink-0 ring-4 ring-white">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-[14px] leading-snug ${stage === i ? "font-semibold text-ios-label" : "text-ios-label-2"}`}>
                        {s.title}
                      </span>
                      <span className="block text-[12px] text-ios-green font-medium">Complete</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {/* Stage panel */}
          <section className="ios-card overflow-hidden">
            <div className="px-5 sm:px-6 py-4 hairline-b flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#d2ae36] text-slate-950 text-[14px] font-bold flex items-center justify-center shadow-2xs">
                  {stage + 1}
                </span>
                <h2 className="text-[19px] font-semibold tracking-tight">{current.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleAll}
                  className="ios-press inline-flex items-center gap-1.5 text-[13px] font-semibold px-3 py-1.5 rounded-full bg-ios-fill hover:bg-ios-bg-2 cursor-pointer"
                >
                  <ChevronsUpDown size={14} />
                  {allOpen ? "Collapse all" : "Expand all"}
                </button>
                <Pill tone="green">Completed</Pill>
              </div>
            </div>
            <div className="p-5 sm:p-6 space-y-3">
              <p className="text-[14px] text-ios-secondary mb-1">{current.desc}</p>
              {current.parts.map((p, i) => {
                const key = `${stage}-${p.title}`;
                const isOpen = !!open[key];
                const done = p.answered === p.total;
                return (
                  <div key={key} className="rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpen((o) => ({ ...o, [key]: !isOpen }))}
                      className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer"
                    >
                      <span className="w-7 h-7 rounded-full bg-white text-accent-deep text-[13px] font-bold flex items-center justify-center shadow-[0_0_0_0.5px_rgba(0,0,0,0.06)]">
                        {i + 1}
                      </span>
                      <span className="flex-1 text-[15px] font-semibold">{p.title}</span>
                      {done ? (
                        <Pill tone="green">
                          <Check size={12} strokeWidth={3} />
                          Complete
                        </Pill>
                      ) : (
                        <Pill tone="orange">
                          {p.answered} of {p.total} answered
                        </Pill>
                      )}
                      <ChevronDown size={17} className={`text-ios-tertiary transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen &&
                      (p.form ? (
                        <CompanyInfoFormBody form={p.form} />
                      ) : (
                        <p className="animate-pop-in bg-white mx-2 mb-2 rounded-[14px] px-4 py-3 text-[14px] text-ios-secondary">
                          All {p.total} answers were filled in from your documents.
                        </p>
                      ))}
                  </div>
                );
              })}
            </div>
            <div className="px-5 sm:px-6 py-4 hairline-t flex items-center justify-between gap-2">
              <SecondaryButton disabled={stage === 0} onClick={() => setStage((s) => Math.max(0, s - 1))}>
                <ChevronLeft size={16} />
                Previous
              </SecondaryButton>
              <div className="flex gap-2">
                <SecondaryButton onClick={() => toast("Draft saved")} className="hidden sm:inline-flex">
                  <Save size={16} />
                  Save Draft
                </SecondaryButton>
                <PrimaryButton
                  onClick={() => {
                    if (stage < STAGES.length - 1) setStage(stage + 1);
                    else toast("All stages complete — submitted for review");
                  }}
                >
                  {stage < STAGES.length - 1 ? "Continue" : "Finish"}
                  <ArrowRight size={16} className="text-accent-light" />
                </PrimaryButton>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
