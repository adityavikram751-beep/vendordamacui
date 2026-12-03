"use client";

import { useMemo, useState } from "react";
import { Search, HelpCircle, FileText, ShieldCheck, LifeBuoy, ChevronDown, SearchX, type LucideIcon } from "lucide-react";
import { PageHeader, IconTile, PrimaryButton, Sheet, Field, TextInput, TextArea, SelectInput } from "../../components/ui";
import { useToast } from "../../components/toast";

const FAQ: { group: string; icon: LucideIcon; tint: string; items: { q: string; a: string }[] }[] = [
  {
    group: "General",
    icon: HelpCircle,
    tint: "bg-ios-blue",
    items: [
      {
        q: "What is the vendor pre-qualification assessment?",
        a: "It is a structured review that builds one verified profile of your company — registration, financial standing, HSE and quality credentials, and delivery capability — so you do not have to resubmit the same paperwork for every engagement.",
      },
      {
        q: "How long does the assessment take?",
        a: "Most companies finish the form in a few sittings, because answers are filled in from the documents you upload. Once you submit, the review team checks your documents and grades your company; you are notified by email when your grade is ready.",
      },
      {
        q: "Who do I contact for support?",
        a: "Use the Communication Hub to message the SustainInsight team, or raise a help request at the bottom of this page. Each request gets a reference and you are told by email when they reply.",
      },
    ],
  },
  {
    group: "Documents",
    icon: FileText,
    tint: "bg-ios-orange",
    items: [
      {
        q: "What file formats are accepted?",
        a: "PDF, JPG and PNG for documents, and Excel (.xlsx) for forms and lists only. Each file can be up to 100 MB, up to 500 MB in total and 150 files at a time.",
      },
      {
        q: "What if my trade licence is expiring soon?",
        a: "Upload the renewed licence as soon as you have it. Documents that expire are listed on your Overview page; replacing them before they lapse keeps your rating from being held up.",
      },
      {
        q: "Can I update documents after submission?",
        a: "Yes. Upload the corrected or renewed document in your Submission — the review team is told automatically.",
      },
    ],
  },
  {
    group: "Scoring",
    icon: ShieldCheck,
    tint: "bg-ios-green",
    items: [
      {
        q: "How is my score calculated?",
        a: "Each of the nine assessment categories — from company information to sustainability — is scored from your answers and the documents that support them, giving an overall score out of 100.",
      },
      {
        q: "What score do I need to pass?",
        a: "A score of 55 or more qualifies you. 85–100 is grade A (Preferred), 70–84 is B (Approved), 55–69 is C (Conditional). Below 55 is D: remediation is required and you may re-apply after 6 months.",
      },
      {
        q: 'What does "Conditional" mean?',
        a: "Grade C companies are qualified, but an improvement plan is required before a contract can be awarded.",
      },
    ],
  },
];

export default function HelpPage() {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [requestOpen, setRequestOpen] = useState(false);
  const [topic, setTopic] = useState("Documents");
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ;
    return FAQ.map((g) => ({
      ...g,
      items: g.items.filter((i) => i.q.toLowerCase().includes(q) || i.a.toLowerCase().includes(q)),
    })).filter((g) => g.items.length);
  }, [query]);

  const submitRequest = () => {
    if (!subject.trim() || !details.trim()) return;
    const ref = `HR-${Math.floor(1000 + Math.random() * 9000)}`;
    setRequestOpen(false);
    setSubject("");
    setDetails("");
    toast(`Request ${ref} raised — we'll email you`);
  };

  return (
    <>
      <PageHeader title="Help & FAQ" description="Find answers to common questions about the vendor assessment process." />

      <div className="animate-fade-up max-w-xl" style={{ animationDelay: "40ms" }}>
        <div className="relative">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-ios-secondary pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for help topics..."
            className="w-full h-11 rounded-full bg-white pl-11 pr-4 text-[15px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06),0_2px_10px_rgba(0,0,0,0.04)] focus:outline-none focus:shadow-[0_0_0_4px_rgba(184,147,90,0.2)] transition-shadow placeholder:text-ios-tertiary"
          />
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="ios-card px-6 py-12 flex flex-col items-center text-center">
          <SearchX size={32} className="text-ios-tertiary mb-3" />
          <p className="text-[17px] font-semibold">No results for “{query}”</p>
          <p className="text-[14px] text-ios-secondary mt-1">Try another word, or raise a help request below.</p>
        </div>
      )}

      {filtered.map((g, gi) => (
        <section key={g.group} className="animate-fade-up" style={{ animationDelay: `${80 + gi * 40}ms` }}>
          <div className="flex items-center gap-3 px-1 mb-3">
            <IconTile icon={g.icon} tint={g.tint} />
            <h2 className="text-[19px] font-semibold tracking-tight">{g.group}</h2>
          </div>
          <ul className="ios-card overflow-hidden divide-y divide-ios-separator">
            {g.items.map((item) => {
              const isOpen = open === item.q;
              return (
                <li key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.q)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-black/[0.02] transition-colors cursor-pointer"
                  >
                    <span className={`text-[15px] ${isOpen ? "font-semibold" : "font-medium"} text-ios-label`}>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-ios-tertiary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="animate-pop-in px-5 sm:px-6 pb-4 -mt-1 text-[14px] leading-relaxed text-ios-label-2 max-w-3xl">
                      {item.a}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {/* Help requests */}
      <div className="animate-fade-up wallet-card relative overflow-hidden rounded-[24px] text-slate-950 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="w-11 h-11 rounded-[12px] bg-[#0b0b0c] flex items-center justify-center text-[#f3e3a3] shrink-0">
            <LifeBuoy size={22} />
          </span>
          <div>
            <p className="text-[17px] font-semibold">Help requests</p>
            <p className="text-[14px] text-slate-900/80 mt-0.5">
              Ask the review team for help. Each request gets a reference and you are told by email when they reply.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setRequestOpen(true)}
          className="ios-press bg-[#0b0b0c] text-[#f3e3a3] shadow-[0_8px_20px_rgba(0,0,0,0.25)] hover:bg-black shrink-0 px-5 py-2.5 rounded-full text-[15px] font-semibold cursor-pointer"
        >
          Raise a request
        </button>
      </div>

      <Sheet
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        title="Raise a help request"
        footer={
          <div className="flex justify-end">
            <PrimaryButton onClick={submitRequest} disabled={!subject.trim() || !details.trim()}>
              Submit request
            </PrimaryButton>
          </div>
        }
      >
        <div className="space-y-4">
          <Field label="Topic">
            <SelectInput value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option>Documents</option>
              <option>Submission</option>
              <option>Scoring & grading</option>
              <option>Account & users</option>
              <option>Something else</option>
            </SelectInput>
          </Field>
          <Field label="Subject" required>
            <TextInput placeholder="Short summary" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </Field>
          <Field label="Details" required>
            <TextArea rows={5} placeholder="Tell us what you need help with…" value={details} onChange={(e) => setDetails(e.target.value)} />
          </Field>
        </div>
      </Sheet>
    </>
  );
}
