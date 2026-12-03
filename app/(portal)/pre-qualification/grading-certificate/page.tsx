"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Check,
  FileSearch,
  Scale,
  Award,
  Clock,
  MessageSquare,
  FileText,
  Eye,
  Lock,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  type LucideIcon,
} from "lucide-react";
import { PageHeader, Section } from "../../../components/ui";

const STEPS: { label: string; icon: LucideIcon; state: "done" | "current" | "todo" }[] = [
  { label: "Submission", icon: Check, state: "done" },
  { label: "Document checks", icon: FileSearch, state: "current" },
  { label: "Grading and approval", icon: Scale, state: "todo" },
  { label: "Grading certificate", icon: Award, state: "todo" },
];

type SubmittedDoc = { title: string; file: string; date: string; /** Real file URL from the API; when set, the viewer shows it. */ url?: string };

const COMPANY = "PARKWAY INTERNATIONAL CONTRACTING (L.L.C)";

const SUBMITTED: SubmittedDoc[] = [
  { title: "Audited Financials: 2 Years Ago (PDF)", file: "AUDIT REPORT - 2024.pdf", date: "Dec 02, 2026" },
  { title: "Audited Financials: Last Year (PDF)", file: "AUDIT REPORT - 2025.pdf", date: "Nov 30, 2026" },
  { title: "Organisation Structure", file: "Company Organization Chart (Management).pdf", date: "Nov 30, 2026" },
  { title: "QMS Policies, Procedures and User Manuals", file: "PIC_HSE_IMS_Manual.pdf", date: "Nov 30, 2026" },
  { title: "HSE Manual", file: "PIC_HSSE_Policy_Statement_2026.pdf", date: "Nov 30, 2026" },
  { title: "ISO 14001 Certificate", file: "PIC_ISO_14001_2015_Certificate.pdf", date: "Nov 30, 2026" },
  { title: "ISO 45001 Certificate", file: "PIC_ISO_45001_2018_Certificate.pdf", date: "Nov 30, 2026" },
];

type ViewerState = { kind: "certificate" } | { kind: "doc"; index: number } | null;

export default function GradingCertificatePage() {
  const [viewer, setViewer] = useState<ViewerState>(null);

  return (
    <>
      <PageHeader
        eyebrow="Pre-qualification"
        title="Grading certificate"
        description="Your grade, the reasons for it and your certificate appear here once the review is complete."
      />

      {/* Stepper */}
      <ol className="animate-fade-up ios-card p-4 sm:p-5 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ animationDelay: "60ms" }}>
        {STEPS.map((s, i) => (
          <li key={s.label} className="flex items-center gap-3 min-w-0">
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                s.state === "done"
                  ? "bg-ios-green text-white"
                  : s.state === "current"
                    ? "bg-[#d2ae36] text-slate-950 ring-4 ring-[#d2ae36]/25"
                    : "bg-ios-fill text-ios-tertiary"
              }`}
            >
              <s.icon size={17} strokeWidth={2.3} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ios-tertiary">Step {i + 1}</p>
              <p className={`text-[14px] leading-tight truncate ${s.state === "todo" ? "text-ios-secondary" : "font-semibold text-ios-label"}`}>
                {s.label}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Review status */}
      <div className="animate-fade-up ios-card px-6 py-10 flex flex-col items-center text-center" style={{ animationDelay: "100ms" }}>
        <span className="relative w-16 h-16 rounded-full bg-accent-soft text-accent-deep flex items-center justify-center mb-4">
          <span className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
          <Clock size={28} />
        </span>
        <h2 className="text-[22px] font-bold tracking-tight">Your submission is being reviewed</h2>
        <p className="text-[15px] text-ios-secondary mt-2 max-w-md">
          The team is checking your documents and will grade your company. You will get a notification and an email as
          soon as your grading is ready.
        </p>
        <Link
          href="/communication-hub"
          className="ios-press mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ios-fill hover:bg-ios-bg-2 text-[15px] font-semibold"
        >
          <MessageSquare size={16} />
          See messages from the team
        </Link>
      </div>

      {/* Certificate preview */}
      <Section
        icon={Award}
        tint="bg-gradient-to-br from-accent to-accent-deep"
        title="Preview of your certificate"
        description="This is how your certificate will look. It becomes valid, with your grade and certificate number, once your grading is approved."
        delay={140}
        action={
          <button
            type="button"
            onClick={() => setViewer({ kind: "certificate" })}
            className="ios-press hidden sm:inline-flex items-center gap-1.5 text-[13px] font-semibold px-3.5 py-2 rounded-full bg-ios-fill hover:bg-ios-bg-2 cursor-pointer shrink-0"
          >
            <Eye size={14} />
            View certificate
          </button>
        }
      >
        <button
          type="button"
          onClick={() => setViewer({ kind: "certificate" })}
          className="group relative block w-full cursor-zoom-in"
          aria-label="View certificate full screen"
        >
          <Certificate />
          <span className="absolute top-4 right-4 sm:right-[calc(50%-360px)] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#d2ae36]/95 backdrop-blur text-slate-950 text-[12px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
            <Maximize2 size={13} />
            View full screen
          </span>
        </button>
      </Section>

      {/* Submitted documents */}
      <Section
        icon={FileText}
        tint="bg-primary"
        title="Your submitted documents"
        description={
          <span className="inline-flex items-center gap-1.5">
            <Lock size={12} /> Previews are watermarked with your company name and today&apos;s date.
          </span>
        }
        padded={false}
        delay={180}
      >
        <ul className="divide-y divide-ios-separator max-h-[460px] overflow-y-auto ios-scroll">
          {SUBMITTED.map((d, i) => (
            <li key={d.title} className="flex items-center gap-3 px-5 sm:px-6 py-3.5">
              <span className="w-9 h-9 rounded-[10px] bg-ios-fill flex items-center justify-center text-ios-secondary shrink-0">
                <FileText size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold truncate">{d.title}</p>
                <p className="text-[13px] text-ios-secondary truncate">
                  {d.file} · Uploaded {d.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewer({ kind: "doc", index: i })}
                className="ios-press inline-flex items-center gap-1.5 text-[13px] font-semibold px-3.5 py-1.5 rounded-full bg-ios-fill hover:bg-ios-bg-2 cursor-pointer shrink-0"
              >
                <Eye size={14} />
                Preview
              </button>
            </li>
          ))}
        </ul>
      </Section>

      {viewer?.kind === "certificate" && (
        <QuickLook title="Certificate of Qualification" subtitle="Preview · not valid until approved" onClose={() => setViewer(null)}>
          <div className="w-[760px] max-w-[92vw]">
            <Certificate />
          </div>
        </QuickLook>
      )}

      {viewer?.kind === "doc" && (
        <QuickLook
          title={SUBMITTED[viewer.index].title}
          subtitle={`${SUBMITTED[viewer.index].file} · Uploaded ${SUBMITTED[viewer.index].date}`}
          onClose={() => setViewer(null)}
          position={{ index: viewer.index, total: SUBMITTED.length }}
          onNavigate={(index) => setViewer({ kind: "doc", index })}
        >
          <DocumentPage doc={SUBMITTED[viewer.index]} />
        </QuickLook>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Certificate                                                         */
/* ------------------------------------------------------------------ */

function Certificate() {
  return (
  <div className="relative mx-auto w-full max-w-[760px] rounded-[22px] text-left p-[2px] bg-gradient-to-br from-accent-light via-accent to-primary-2 shadow-[0_24px_60px_rgba(15,29,58,0.22)]">
    <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-b from-white to-[#fbf7ee] px-6 sm:px-12 py-10 sm:py-12 text-center">
      {/* Watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[-40%] rotate-[-24deg] flex flex-wrap content-start gap-x-10 gap-y-7 text-[13px] font-bold tracking-[0.3em] text-ios-red/[0.13] select-none"
      >
        {Array.from({ length: 90 }).map((_, i) => (
          <span key={i}>{["PREVIEW", "NOT VALID", "UNDER REVIEW"][i % 3]}</span>
        ))}
      </div>
      <div className="absolute inset-3 rounded-[14px] border border-accent/30 pointer-events-none" />

      <div className="relative">
        <span className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-primary-2 to-primary text-accent-light text-[20px] font-bold flex items-center justify-center ring-4 ring-accent/25">
          SI
        </span>
        <p className="mt-4 text-[12px] font-bold tracking-[0.45em] text-accent-deep">DAMAC</p>
        <h3 className="mt-2 text-[30px] sm:text-[40px] font-bold tracking-tight leading-none text-primary">
          Certificate of Qualification
        </h3>
        <p className="mt-4 text-[14px] text-ios-secondary">This certifies that</p>
        <p className="mt-1 text-[19px] sm:text-[22px] font-semibold text-ios-label">
          PARKWAY INTERNATIONAL CONTRACTING (L.L.C)
        </p>
        <p className="mt-2 text-[14px] text-ios-secondary">
          has been pre-qualified as a <span className="font-semibold text-ios-label-2">Main Contractor</span> with grade
        </p>
        <span className="mt-3 inline-flex w-14 h-14 rounded-[16px] border-2 border-dashed border-accent/50 text-accent-deep text-[24px] font-bold items-center justify-center">
          ?
        </span>

        <div className="mt-8 grid grid-cols-3 items-end gap-4 text-left">
          <div>
            <p className="font-[cursive] text-[20px] text-primary leading-tight">Procurement Board</p>
            <div className="h-px bg-ios-separator my-1.5" />
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ios-secondary">Authorised signatory</p>
            <p className="text-[12px] text-ios-label-2">DAMAC Procurement Board</p>
          </div>
          <div className="flex justify-center">
            <span className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-accent-light via-accent to-accent-deep flex flex-col items-center justify-center text-white shadow-[0_8px_20px_rgba(138,103,50,0.35)] ring-4 ring-white">
              <ShieldCheck size={22} />
              <span className="text-[8px] font-bold tracking-[0.15em] mt-0.5">VERIFIED</span>
            </span>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ios-secondary">Certificate no.</p>
            <p className="text-[13px] font-mono text-ios-label-2 mt-1">Issued on approval</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}

/* ------------------------------------------------------------------ */
/* Watermarked document page                                           */
/* ------------------------------------------------------------------ */

function DocumentPage({ doc }: { doc: SubmittedDoc }) {
  const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const mark = `${COMPANY} · ${today}`;

  return (
    <div className="relative w-[640px] max-w-[92vw] aspect-[1/1.414] bg-white rounded-[6px] shadow-[0_30px_80px_rgba(0,0,0,0.45)] overflow-hidden">
      {doc.url ? (
        <iframe src={doc.url} title={doc.title} className="absolute inset-0 w-full h-full" />
      ) : (
        <div className="absolute inset-0 p-[7%] flex flex-col">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-ios-separator">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ios-tertiary">{COMPANY}</p>
              <p className="mt-1 text-[18px] font-bold text-ios-label leading-snug">{doc.title}</p>
            </div>
            <span className="w-10 h-10 rounded-[10px] bg-ios-red/10 text-ios-red text-[10px] font-bold flex items-center justify-center shrink-0">
              PDF
            </span>
          </div>
          <div className="mt-6 space-y-2.5" aria-hidden>
            {[92, 100, 86, 97, 64, 0, 100, 94, 88, 99, 72, 0, 96, 83, 100, 58].map((w, i) =>
              w ? <div key={i} className="h-2 rounded-full bg-ios-fill" style={{ width: `${w}%` }} /> : <div key={i} className="h-3" />,
            )}
          </div>
          <div className="mt-auto pt-4 border-t border-ios-separator flex items-center justify-between text-[11px] text-ios-tertiary">
            <span className="truncate">{doc.file}</span>
            <span>Page 1</span>
          </div>
        </div>
      )}

      {/* Watermark: company name + today's date */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[-50%] rotate-[-30deg] flex flex-wrap content-start gap-x-12 gap-y-14 text-[12px] font-bold tracking-[0.12em] text-primary/[0.09] select-none"
      >
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className="whitespace-nowrap">
            {mark}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full-screen viewer (iOS Quick Look style)                           */
/* ------------------------------------------------------------------ */

function QuickLook({
  title,
  subtitle,
  onClose,
  children,
  position,
  onNavigate,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  position?: { index: number; total: number };
  onNavigate?: (index: number) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const canPrev = !!position && position.index > 0;
  const canNext = !!position && position.index < position.total - 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && canPrev) onNavigate?.(position!.index - 1);
      if (e.key === "ArrowRight" && canNext) onNavigate?.(position!.index + 1);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)));
      if (e.key === "-") setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)));
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onNavigate, position, canPrev, canNext]);

  const iconBtn =
    "w-9 h-9 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-default";

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#0b1226]/92 backdrop-blur-2xl" role="dialog" aria-modal="true" aria-label={title}>
      {/* Top bar */}
      <div className="shrink-0 h-[60px] px-3 sm:px-5 flex items-center justify-between gap-3 text-white border-b border-white/10">
        <button type="button" onClick={onClose} className={iconBtn} aria-label="Close preview" autoFocus>
          <X size={19} />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="text-[15px] font-semibold truncate">{title}</p>
          {subtitle && <p className="text-[12px] text-white/50 truncate">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.25).toFixed(2)))} disabled={zoom <= 0.5} className={iconBtn} aria-label="Zoom out">
            <ZoomOut size={18} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className="hidden sm:block min-w-[52px] text-[12px] font-semibold text-white/70 hover:text-white tabular-nums cursor-pointer"
            title="Reset zoom"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button type="button" onClick={() => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))} disabled={zoom >= 2} className={iconBtn} aria-label="Zoom in">
            <ZoomIn size={18} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="flex-1 overflow-auto ios-scroll" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="min-h-full flex items-center justify-center p-6 sm:p-10" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div key={title} className="animate-pop-in origin-center transition-[zoom] duration-200" style={{ zoom }}>
            {children}
          </div>
        </div>
      </div>

      {/* Pager */}
      {position && onNavigate && (
        <div className="shrink-0 pb-5 pt-2 flex justify-center">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/10 ring-[0.5px] ring-white/15 text-white">
            <button type="button" onClick={() => onNavigate(position.index - 1)} disabled={!canPrev} className={iconBtn} aria-label="Previous document">
              <ChevronLeft size={19} />
            </button>
            <span className="px-2 text-[13px] font-semibold tabular-nums text-white/80">
              {position.index + 1} of {position.total}
            </span>
            <button type="button" onClick={() => onNavigate(position.index + 1)} disabled={!canNext} className={iconBtn} aria-label="Next document">
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
