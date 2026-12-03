"use client";

import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronsUpDown, X, type LucideIcon } from "lucide-react";

/* iOS Settings-style rounded icon tile */
export function IconTile({
  icon: Icon,
  tint,
  size = "md",
}: {
  icon: LucideIcon;
  tint: string;
  size?: "sm" | "md" | "lg";
}) {
  const box =
    size === "sm"
      ? "w-6 h-6 rounded-[7px]"
      : size === "lg"
        ? "w-11 h-11 rounded-[12px]"
        : "w-[30px] h-[30px] rounded-[8px]";
  const glyph = size === "sm" ? 14 : size === "lg" ? 21 : 17;
  return (
    <span
      className={`${box} ${tint} ${tint.includes("text-") ? "" : "text-white"} shrink-0 inline-flex items-center justify-center shadow-[inset_0_0.5px_0_rgba(255,255,255,0.35)]`}
    >
      <Icon size={glyph} strokeWidth={2.1} />
    </span>
  );
}

/* Large iOS title at the top of every page */
export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="animate-fade-up flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
      <div className="min-w-0">
        {eyebrow && (
          <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-accent-deep mb-2">
            <span className="w-5 h-px bg-accent" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.05] text-ios-label">
          {title}
        </h1>
        {description && <p className="text-[15px] text-ios-secondary mt-2.5 max-w-2xl">{description}</p>}
      </div>
      {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
    </div>
  );
}

/* Titled card section: header sits above the card, like iOS grouped lists */
export function Section({
  icon,
  tint,
  title,
  description,
  action,
  children,
  delay = 0,
  padded = true,
}: {
  icon?: LucideIcon;
  tint?: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  delay?: number;
  padded?: boolean;
}) {
  return (
    <section className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-end justify-between gap-4 px-1 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          {icon && tint && <IconTile icon={icon} tint={tint} />}
          <div className="min-w-0">
            <h2 className="text-[19px] font-semibold tracking-tight text-ios-label leading-tight">{title}</h2>
            {description && <p className="text-[13px] text-ios-secondary mt-0.5 leading-snug">{description}</p>}
          </div>
        </div>
        {action}
      </div>
      <div className={`ios-card ${padded ? "p-5 sm:p-6" : "overflow-hidden"}`}>{children}</div>
    </section>
  );
}

export function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[13px] font-medium text-ios-label-2 mb-1.5 pl-0.5">
        {label}
        {required && <span className="text-ios-red ml-0.5">*</span>}
      </span>
      {children}
    </label>
  );
}

export function TextInput({
  icon: Icon,
  iconLeft = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { icon?: LucideIcon; iconLeft?: boolean }) {
  if (!Icon) return <input {...props} className="ios-input" />;
  return (
    <div className="relative">
      <input {...props} className={`ios-input ${iconLeft ? "pl-10" : "pr-10"}`} />
      <Icon
        size={17}
        className={`absolute top-1/2 -translate-y-1/2 text-ios-secondary pointer-events-none ${
          iconLeft ? "left-3.5" : "right-3.5"
        }`}
      />
    </div>
  );
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className="ios-input resize-none leading-relaxed" />;
}

export function SelectInput({ children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className="ios-input invalid:text-ios-tertiary">
        {children}
      </select>
      <ChevronsUpDown
        size={16}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ios-secondary pointer-events-none"
      />
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[31px] w-[51px] shrink-0 items-center rounded-full transition-colors duration-300 cursor-pointer ${
        checked ? "bg-ios-green" : "bg-ios-bg-2"
      }`}
    >
      <span
        className={`inline-block h-[27px] w-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_1px_1px_rgba(0,0,0,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          checked ? "translate-x-[22px]" : "translate-x-[2px]"
        }`}
      />
    </button>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  full = false,
}: {
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  full?: boolean;
}) {
  return (
    <div
      className={`${full ? "flex w-full" : "inline-flex"} p-[2px] rounded-[10px] bg-ios-fill text-[13px] font-medium`}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`${full ? "flex-1" : ""} inline-flex items-center justify-center gap-1.5 px-3 py-[5px] rounded-[8px] transition-all cursor-pointer ${
            value === o.value
              ? "bg-white text-ios-label shadow-[0_3px_8px_rgba(0,0,0,0.12),0_0_0_0.5px_rgba(0,0,0,0.04)]"
              : "text-ios-secondary hover:text-ios-label"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

type Tone = "green" | "orange" | "red" | "blue" | "gray" | "accent" | "indigo";
const TONES: Record<Tone, string> = {
  green: "bg-ios-green/12 text-[#1d6b48]",
  orange: "bg-ios-orange/14 text-[#8a5512]",
  red: "bg-ios-red/10 text-[#a33434]",
  blue: "bg-ios-blue/10 text-ios-blue",
  gray: "bg-ios-fill text-ios-label-2",
  accent: "bg-accent-soft text-accent-deep",
  indigo: "bg-ios-indigo/10 text-ios-indigo",
};

export function Pill({ tone = "gray", children, dot = false }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[12px] font-semibold px-2.5 py-[3px] rounded-full whitespace-nowrap ${TONES[tone]}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function PrimaryButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`ios-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[15px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`ios-press inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-ios-fill hover:bg-ios-bg-2 text-[15px] font-semibold text-ios-label cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`w-full h-[6px] bg-ios-fill rounded-full overflow-hidden ${className}`}>
      <div
        className="h-full bg-gradient-to-r from-accent-deep to-accent rounded-full transition-[width] duration-700"
        style={{ width: `${Math.max(value, 3)}%` }}
      />
    </div>
  );
}

/* iOS sheet-style modal */
export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[6px]" onClick={onClose} />
      <div className="animate-pop-in relative w-full sm:max-w-[640px] max-h-[92vh] flex flex-col bg-white rounded-t-[26px] sm:rounded-[26px] shadow-[0_30px_80px_rgba(0,0,0,0.3)] overflow-hidden">
        <div className="sm:hidden mx-auto mt-2 w-9 h-[5px] rounded-full bg-ios-bg-2" />
        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 hairline-b">
          <h2 className="text-[18px] font-semibold tracking-tight leading-snug">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="w-8 h-8 shrink-0 rounded-full bg-ios-fill hover:bg-ios-bg-2 flex items-center justify-center text-ios-secondary cursor-pointer"
            aria-label="Close"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto ios-scroll px-6 py-5">{children}</div>
        {footer && <div className="px-6 py-4 hairline-t bg-ios-bg/40">{footer}</div>}
      </div>
    </div>
  );
}
