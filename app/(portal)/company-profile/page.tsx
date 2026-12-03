"use client";

import { useState, type ReactNode } from "react";
import {
  Building2,
  FileText,
  CheckCircle2,
  Tag,
  Layers,
  MapPin,
  User,
  ArrowRight,
  Calendar,
  Sparkles,
  ShieldCheck,
  BadgeCheck,
  Landmark,
  Receipt,
  ScrollText,
  Info,
  Plus,
  Check,
  Factory,
  type LucideIcon,
} from "lucide-react";
import { IconTile, Section, Field, TextInput, SelectInput, Toggle } from "../../components/ui";
import { useToast } from "../../components/toast";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type DocRow = { label: string; value: ReactNode; strong?: boolean };
type DocCardData = {
  title: string;
  source: string;
  icon: LucideIcon;
  tint: string;
  rows: DocRow[];
};

const LICENSED_ACTIVITIES = [
  "Pre-Fabricated Concrete Houses Contracting",
  "Building Contracting",
  "Electromechanical Equipment Installation and Maintenance",
  "Landscape & Gardening works & Maintenance",
  "Steel Products Installation & Maintenance",
  "Metal Parts & Erections Contracting",
  "Insulation Contracting",
];

const OWNERS = [
  { name: "Ahmad Abdulla Ali Alshafar", pct: 51 },
  { name: "Tarek Zoabi", pct: 28 },
  { name: "Sufian Saeed", pct: 16 },
  { name: "Bud Ellin Fostoria", pct: 5 },
];

const OWNER_SHADES = ["#0f1d3a", "#3a5185", "#b8935a", "#e6d3a8"];

const DOCUMENTS: DocCardData[] = [
  {
    title: "Commercial Register / Company Registration Certificate",
    source: "2. Registration Certificate.pdf",
    icon: ScrollText,
    tint: "bg-ios-indigo",
    rows: [
      { label: "Legal name", value: "PARKWAY INTERNATIONAL CONTRACTING (L.L.C)", strong: true },
      { label: "Registration number", value: "573494" },
      { label: "Issuing authority", value: "Department of Economy and Tourism in Dubai" },
      { label: "Issue date", value: "Sep 19, 2005" },
      { label: "Expiry date", value: "Sep 19, 2027" },
    ],
  },
  {
    title: "Tax Registration Certificate (TRN)",
    source: "4. Tax Registration Certificate.pdf",
    icon: Receipt,
    tint: "bg-ios-teal",
    rows: [
      { label: "Legal name", value: "PARKWAY INTERNATIONAL CONTRACTING (L.L.C)", strong: true },
      { label: "TRN", value: <span className="tabular-nums">100597925500003</span> },
      { label: "Effective date", value: "Jan 01, 2018" },
    ],
  },
  {
    title: "Bank Account Letter",
    source: "parkway bank account.pdf",
    icon: Landmark,
    tint: "bg-ios-green",
    rows: [
      { label: "Bank", value: "GULF MERIDIAN BANK P.J.S.C.", strong: true },
      { label: "Branch", value: "Business Banking Centre, Dubai" },
      { label: "Account name", value: "PARKWAY INTERNATIONAL CONTRACTING LLC" },
      { label: "Account number", value: <span className="tabular-nums">1014478209301</span> },
      { label: "IBAN", value: <span className="tabular-nums">AE28 0990 0010 1447 8209 301</span> },
      { label: "SWIFT code", value: "GMBKAEADXXX" },
      { label: "Currency", value: "AED (UAE Dirham)" },
      { label: "Letter date", value: "Nov 16, 2026" },
      {
        label: "Account standing",
        value:
          "The account has been in operation since March 2014 and has been conducted satisfactorily to date.",
      },
    ],
  },
];

const TRADE_LICENCE: DocCardData = {
  title: "Trade / Commercial Licence",
  source: "3. Updated Trade License.pdf",
  icon: BadgeCheck,
  tint: "bg-primary",
  rows: [
    { label: "Legal name", value: "PARKWAY INTERNATIONAL CONTRACTING (LLC)", strong: true },
    { label: "Trade name", value: "PARKWAY INTERNATIONAL CONTRACTING (LLC)" },
    { label: "Licence number", value: "573494" },
    { label: "Issuing authority", value: "Dep. of Economic Development" },
    { label: "Issue date", value: "Sep 20, 2005" },
    { label: "Expiry date", value: "Sep 19, 2027" },
    { label: "Legal form", value: "Limited Liability Company (LLC)" },
    {
      label: "Registered address",
      value: (
        <span dir="rtl" className="block text-right sm:text-left">
          مستودع رقم S16 - ملك مؤسسة دبي العقاريه - القوز الصناعية الرابعه
        </span>
      ),
    },
    { label: "Manager", value: "TAREK ZOABI · Manager" },
  ],
};

const SUGGESTIONS: { heading: string; items: { name: string; from: string; quote: string }[] }[] = [
  {
    heading: "Discipline / trade(s)",
    items: [
      {
        name: "Enabling Works (Excavation / Shoring / Dewatering)",
        from: "Project References (min. 3)",
        quote: "Zabeel Feed Mill – Package 1 Enabling Works",
      },
      {
        name: "Plumbing & Drainage",
        from: "Project References (min. 3)",
        quote:
          "The Palm Tower - Palm Jumeirah ID Fit out works including Specialist Lighting and Sanitary Fittings for Residential Apartments (L19-L47) – Balance Works",
      },
      {
        name: "Fit-Out & Interior",
        from: "Project References (min. 3)",
        quote:
          "The Palm Tower - Palm Jumeirah ID Fit out works including Specialist Lighting and Sanitary Fittings for Residential Apartments (L19-L47) – Balance Works",
      },
    ],
  },
  {
    heading: "Package specialisation",
    items: [
      {
        name: "MEP",
        from: "Trade/Commercial Licence",
        quote: "Electromechanical Equipment Installation and Maintenance",
      },
      {
        name: "Landscape",
        from: "Trade/Commercial Licence",
        quote: "Landscape & Gardening works & Maintenance",
      },
      {
        name: "Interior Design & Fit-out",
        from: "Project References (min. 3)",
        quote:
          "The Palm Tower - Palm Jumeirah ID Fit out works including Specialist Lighting and Sanitary Fittings for Residential Apartments (L19-L47) – Balance Works",
      },
    ],
  },
  {
    heading: "Project categories",
    items: [
      {
        name: "Villas",
        from: "Ongoing Projects Schedule",
        quote: "Vida Residence Club Point | Main Contract Works on Plot No PA9B.0007",
      },
    ],
  },
  {
    heading: "Project specialisation",
    items: [
      {
        name: "Villas & Townhouses",
        from: "Ongoing Projects Schedule",
        quote:
          "TH-01 - Velora, 488 No. Townhouses (G+1+R) + 01 No. Community Center + 01 No. Guard House on Plot 9150122",
      },
      { name: "Retail & Malls", from: "Ongoing Projects Schedule", quote: "Dubai Expo Mall" },
      {
        name: "Hotels & Hospitality",
        from: "Project References (min. 3)",
        quote: "Al Habtoor Polo Resort & Club at Dubailand",
      },
      {
        name: "Offices & Commercial",
        from: "Project References (min. 3)",
        quote: "TRA Office Building on Plot No. P-78, E-18/03",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Document card                                                       */
/* ------------------------------------------------------------------ */

function DocCard({ doc, children }: { doc: DocCardData; children?: ReactNode }) {
  return (
    <div className="rounded-[18px] bg-ios-bg/70 ring-[0.5px] ring-black/5 overflow-hidden">
      <div className="flex items-start gap-3 px-4 sm:px-5 pt-4 pb-3.5">
        <IconTile icon={doc.icon} tint={doc.tint} />
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold text-ios-label leading-snug">{doc.title}</h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-ios-secondary">
            <FileText size={12} />
            <span className="truncate">{doc.source}</span>
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-ios-green bg-ios-green/10 px-2 py-1 rounded-full">
          <Check size={12} strokeWidth={3} />
          Verified
        </span>
      </div>
      <dl className="bg-white mx-2 mb-2 rounded-[14px] px-3.5 sm:px-4 divide-y divide-ios-separator">
        {doc.rows.map((r) => (
          <div key={r.label} className="py-2.5 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-0.5 sm:gap-4">
            <dt className="text-[13px] text-ios-secondary">{r.label}</dt>
            <dd className={`text-[14px] leading-snug ${r.strong ? "font-semibold text-ios-label" : "text-ios-label-2"}`}>
              {r.value}
            </dd>
          </div>
        ))}
        {children}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CompanyProfilePage() {
  const showToast = useToast();
  const [manufactureOwn, setManufactureOwn] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "registration" | "company" | "disciplines" | "capabilities" | "licence" | "address"
  >("registration");

  return (
    <>
      {/* Large title */}
      <div className="animate-fade-up flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
        <div>
          <h1 className="text-[32px] sm:text-[38px] font-bold tracking-[-0.025em] leading-none text-ios-label">
            Company Profile
          </h1>
          <p className="text-[15px] text-ios-secondary mt-2.5 max-w-xl">
            Your company details, capabilities and licence — the first step of your submission.
          </p>
        </div>
        <span className="self-start sm:self-auto inline-flex items-center gap-2 pl-2.5 pr-3.5 py-1.5 rounded-full bg-white text-[13px] font-semibold text-ios-label-2 shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.05)]">
          <span className="relative flex w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-ios-orange animate-ping opacity-60" />
            <span className="relative w-2.5 h-2.5 rounded-full bg-ios-orange" />
          </span>
          Pre-qualification · In progress
        </span>
      </div>

      {/* Wallet-style company card */}
      <div
        className="animate-fade-up wallet-card relative overflow-hidden rounded-[26px] text-slate-950 p-6 sm:p-8"
        style={{ animationDelay: "60ms" }}
      >
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-slate-900/80">
              <ShieldCheck size={15} />
              Verified supplier profile
            </div>
            <h2 className="mt-3 text-[22px] sm:text-[28px] font-bold tracking-tight leading-tight text-slate-950">
              PARKWAY International Contracting
              <span className="text-slate-900/65 font-semibold"> (L.L.C)</span>
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Main Contractor", "Mainland · Dubai", "Est. 2005"].map((c) => (
                <span
                  key={c}
                  className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/10 ring-[0.5px] ring-slate-950/15 text-slate-950"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 shrink-0">
            {[
              ["Licence no.", "573494"],
              ["TRN", "1005979255…"],
              ["Financial tier", "AED 1B+"],
              ["Valid until", "Sep 2027"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-900/75">{k}</dt>
                <dd className="text-[16px] font-semibold tabular-nums mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Top Tabs Navigation */}
      <div className="overflow-x-auto pb-1 no-scrollbar">
        <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white/55 backdrop-blur-md border border-white/80 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          {[
            { id: "registration", label: "Registration details" },
            { id: "company", label: "Company & account" },
            { id: "disciplines", label: "Type & disciplines" },
            { id: "capabilities", label: "Capabilities" },
            { id: "licence", label: "Licence & tax" },
            { id: "address", label: "Address & contact" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setActiveTab(
                    tab.id as
                    | "registration"
                    | "company"
                    | "disciplines"
                    | "capabilities"
                    | "licence"
                    | "address"
                  )
                }
                  className={`shrink-0 px-4 py-2 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#d2ae36] text-slate-950 shadow-sm"
                      : "text-ios-secondary hover:text-ios-label hover:bg-white/60"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Registration details */}
        {activeTab === "registration" && (
        <Section
          icon={FileText}
          tint="bg-primary"
          title="Registration details"
          description="Read from the documents you registered with. To change a detail, upload a new copy of the document."
          delay={100}
        >
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
            <div className="space-y-4">
              <DocCard doc={TRADE_LICENCE}>
                <div className="py-3">
                  <dt className="text-[13px] text-ios-secondary mb-2">Licensed activities</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {LICENSED_ACTIVITIES.map((a) => (
                      <span
                        key={a}
                        className="text-[12px] font-medium text-ios-label-2 bg-ios-bg px-2.5 py-1 rounded-full"
                      >
                        {a}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-[13px] text-ios-secondary mb-2">Owners</dt>
                  <dd>
                    <div className="flex h-2 rounded-full overflow-hidden mb-2.5">
                      {OWNERS.map((o, i) => (
                        <span key={o.name} style={{ width: `${o.pct}% `, background: OWNER_SHADES[i] }} />
                      ))}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {OWNERS.map((o, i) => (
                        <li key={o.name} className="flex items-center gap-2 text-[13px]">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: OWNER_SHADES[i] }} />
                          <span className="text-ios-label-2 truncate flex-1">{o.name}</span>
                          <span className="font-semibold tabular-nums text-ios-label">{o.pct}%</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-[13px] text-ios-secondary mb-2">Licence restrictions</dt>
                  <dd className="flex gap-2.5 rounded-[12px] bg-ios-orange/10 p-3 text-[13px] text-[#8a5512] leading-relaxed">
                    <Info size={16} className="shrink-0 mt-0.5 text-ios-orange" />
                    Building contracting (unlimited floors). Issuing project licences is linked to the
                    requirements stated in the technical practice certificate issued by the Municipality; the
                    register may be viewed at deqsmart.dm.gov.ae.
                  </dd>
                </div>
              </DocCard>
            </div>
            <div className="space-y-4">
              <DocCard doc={DOCUMENTS[0]} />
              <DocCard doc={DOCUMENTS[1]} />
              <DocCard doc={DOCUMENTS[2]} />
            </div>
          </div>
        </Section>
        )}

        {/* Company & Account */}
        {activeTab === "company" && (
        <>
        <Section icon={Building2} tint="bg-ios-blue" title="Company & account" delay={140}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Company name" required>
              <TextInput type="text" defaultValue="PARKWAY INTERNATIONAL CONTRACTING (L.L.C)" />
            </Field>
            <Field label="Trading / brand name">
              <TextInput type="text" defaultValue="PARKWAY INTERNATIONAL CONTRACTING (L.L.C)" />
            </Field>
            <Field label="Email">
              <TextInput type="email" defaultValue="lokesh.singh@sustaininsight.com" readOnly />
            </Field>
            <Field label="Website">
              <TextInput type="url" placeholder="https://" />
            </Field>
          </div>
        </Section>

        {/* Suggested from documents */}
        <Section
          icon={Sparkles}
          tint="bg-gradient-to-br from-accent to-accent-deep"
          title="Suggested from your documents"
          description="Your documents show the work below. Add what applies to your company."
          delay={160}
          action={
            <button
              type="button"
              onClick={() => showToast("Suggestions added to your profile")}
              className="ios-btn-primary hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[14px] font-semibold cursor-pointer"
            >
              <Plus size={16} />
              Add these
            </button>
          }
        >
          <div className="flex items-start gap-2.5 rounded-[14px] bg-ios-blue/[0.07] px-4 py-3 mb-5 text-[13px] text-ios-label-2">
            <Info size={16} className="text-ios-blue shrink-0 mt-0.5" />
            Discipline / trade(s) was filled from your Trade Licence copy. Check and change it if needed.
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-6">
            {SUGGESTIONS.map((g) => (
              <div key={g.heading}>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary mb-2 px-1">
                  {g.heading}
                </p>
                <ul className="rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 divide-y divide-ios-separator">
                  {g.items.map((it) => (
                    <li key={it.name + it.quote} className="flex items-start gap-3 px-3.5 py-3">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-accent-soft text-accent-deep flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-ios-label">{it.name}</p>
                        <p className="text-[12px] text-ios-secondary mt-0.5 leading-snug">
                          from {it.from} · <span className="italic">“{it.quote}”</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => showToast("Suggestions added to your profile")}
            className="ios-btn-primary sm:hidden mt-5 w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-[15px] font-semibold cursor-pointer"
          >
            <Plus size={16} />
            Add these
          </button>
        </Section>
        </>
        )}

        {/* Type & Disciplines */}
        {activeTab === "disciplines" && (
        <Section icon={Tag} tint="bg-ios-indigo" title="Type & disciplines" delay={180}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Supplier type(s)" required>
              <SelectInput defaultValue="Main Contractor">
                <option>Main Contractor</option>
                <option>Sub-Contractor</option>
                <option>Supplier / Manufacturer</option>
                <option>Consultant</option>
              </SelectInput>
            </Field>
            <Field label="Package specialisation">
              <SelectInput defaultValue="Main Works Contracts">
                <option>Main Works Contracts</option>
                <option>MEP</option>
                <option>Landscape</option>
                <option>Interior Design &amp; Fit-out</option>
              </SelectInput>
            </Field>
            <Field label="Discipline / trade(s)" required>
              <SelectInput defaultValue="4 selected">
                <option>4 selected</option>
                <option>Building Contracting</option>
                <option>Enabling Works</option>
                <option>Plumbing &amp; Drainage</option>
                <option>Fit-Out &amp; Interior</option>
              </SelectInput>
            </Field>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-[14px] bg-ios-bg/70 px-4 py-3">
            <div className="flex items-center gap-3">
              <IconTile icon={Factory} tint="bg-ios-green" size="sm" />
              <div>
                <p className="text-[15px] text-ios-label">We manufacture our own products</p>
                <p className="text-[12px] text-ios-secondary">Turn on if you produce in-house</p>
              </div>
            </div>
            <Toggle checked={manufactureOwn} onChange={setManufactureOwn} label="We manufacture our own products" />
          </div>
        </Section>
        )}

        {/* Project Capabilities */}
        {activeTab === "capabilities" && (
        <Section icon={Layers} tint="bg-ios-orange" title="Project capabilities" delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Project categories">
              <SelectInput defaultValue="Buildings">
                <option>Buildings</option>
                <option>Villas</option>
                <option>Infrastructure</option>
              </SelectInput>
            </Field>
            <Field label="Project specialisation">
              <SelectInput defaultValue="Residential / Apartments">
                <option>Residential / Apartments</option>
                <option>Villas &amp; Townhouses</option>
                <option>Retail &amp; Malls</option>
                <option>Hotels &amp; Hospitality</option>
              </SelectInput>
            </Field>
            <Field label="Capacity & financial tier (AED)">
              <SelectInput defaultValue="1B+">
                <option>1B+</option>
                <option>500M - 1B</option>
                <option>100M - 500M</option>
                <option>Under 100M</option>
              </SelectInput>
            </Field>
            <Field label="Max project GFA delivered">
              <SelectInput defaultValue="" required>
                <option value="" disabled>
                  Select band
                </option>
                <option>Up to 100,000 sq ft</option>
                <option>100,000 - 500,000 sq ft</option>
                <option>500,000+ sq ft</option>
              </SelectInput>
            </Field>
          </div>
        </Section>
        )}

        {/* Trade Licence & Tax */}
        {activeTab === "licence" && (
        <Section icon={BadgeCheck} tint="bg-ios-teal" title="Trade licence & tax" delay={220}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Trade licence no.">
              <TextInput type="text" defaultValue="573494" />
            </Field>
            <Field label="Issuing authority">
              <TextInput type="text" defaultValue="Dep. of Economic Development" />
            </Field>
            <Field label="Jurisdiction">
              <SelectInput defaultValue="Mainland">
                <option>Mainland</option>
                <option>Free Zone</option>
                <option>Offshore</option>
              </SelectInput>
            </Field>
            <Field label="Tax Registration Number (TRN)">
              <TextInput type="text" defaultValue="100597925500003" />
            </Field>
            <Field label="Licence issue date">
              <TextInput type="text" defaultValue="09/20/2005" icon={Calendar} />
            </Field>
            <Field label="Licence expiry date">
              <TextInput type="text" defaultValue="09/19/2027" icon={Calendar} />
            </Field>
          </div>
        </Section>
        )}

        {/* Address */}
        {activeTab === "address" && (
        <>
        <Section icon={MapPin} tint="bg-ios-red" title="Address" delay={240}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Address">
              <TextInput
                type="text"
                dir="rtl"
                defaultValue="مستودع رقم S16 - ملك مؤسسة دبي العقاريه - القوز الصناعية الرابعه"
              />
            </Field>
            <Field label="City">
              <TextInput type="text" placeholder="Enter city" />
            </Field>
            <Field label="Emirate">
              <SelectInput defaultValue="Dubai">
                <option>Dubai</option>
                <option>Abu Dhabi</option>
                <option>Sharjah</option>
                <option>Ajman</option>
                <option>Ras Al Khaimah</option>
              </SelectInput>
            </Field>
            <Field label="Country">
              <TextInput type="text" defaultValue="United Arab Emirates" />
            </Field>
            <Field label="P.O. Box">
              <TextInput type="text" placeholder="Enter P.O. Box" />
            </Field>
          </div>
        </Section>

        {/* Contact & Company size */}
        <Section icon={User} tint="bg-ios-blue" title="Contact & company size" delay={260}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Contact person name">
              <TextInput type="text" defaultValue="aditya singh" />
            </Field>
            <Field label="Designation">
              <TextInput type="text" placeholder="Enter designation" />
            </Field>
            <Field label="Phone number">
              <TextInput type="tel" defaultValue="+91 7867867860" />
            </Field>
            <Field label="Established year">
              <TextInput type="text" defaultValue="2005" />
            </Field>
            <Field label="Employees">
              <SelectInput defaultValue="" required>
                <option value="" disabled>
                  Select band
                </option>
                <option>1 - 50</option>
                <option>51 - 200</option>
                <option>201 - 500</option>
                <option>500+</option>
              </SelectInput>
            </Field>
            <Field label="Annual turnover">
              <SelectInput defaultValue="" required>
                <option value="" disabled>
                  Select band
                </option>
                <option>Under 10M AED</option>
                <option>10M - 50M AED</option>
                <option>50M - 250M AED</option>
                <option>250M+ AED</option>
              </SelectInput>
            </Field>
          </div>
        </Section>
        </>
        )}

        {/* Floating action bar */}
        <div className="sticky bottom-4 z-20">
          <div className="ios-bar rounded-[22px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_12px_36px_rgba(0,0,0,0.12)] p-2 pl-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
            <p className="hidden sm:flex items-center gap-2 text-[13px] text-ios-secondary">
              <CheckCircle2 size={16} className="text-ios-green" />
              Draft saved automatically
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => showToast("Profile saved")}
                className="ios-press flex-1 sm:flex-none px-5 py-2.5 rounded-full bg-ios-fill hover:bg-ios-bg-2 text-[15px] font-semibold text-ios-label cursor-pointer"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => showToast("Saved — moving to next step")}
                className="ios-btn-primary flex-[2] sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-[15px] font-semibold cursor-pointer"
              >
                Save &amp; continue
                <ArrowRight size={16} className="text-accent-light" />
              </button>
            </div>
          </div>
        </div>
    </>
  );
}
