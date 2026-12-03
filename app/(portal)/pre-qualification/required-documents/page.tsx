"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardList, Sparkles } from "lucide-react";
import { PageHeader, Section } from "../../../components/ui";

const DOCS: { title: string; detail?: string }[] = [
  { title: "Commercial Register / Company Registration Certificate" },
  { title: "Trade/Commercial Licence" },
  { title: "Tax Registration Certificate" },
  { title: "Organization Structure", detail: "Including total number of employees, with MOHRE report" },
  {
    title: "Financial Information",
    detail:
      "Audited Financial Report for the last three years, Balance sheet and profit & loss statements for the last three (3) years, and Credit Bureau Report",
  },
  { title: "Insurance Details", detail: "Professional Indemnity (PI) and Public Liability (PL) insurance copies" },
  {
    title: "Landmark Projects/Contracts",
    detail:
      "Completed in the last five (5) years, along with the scope and value of each contract. Provide the listed documents for the project mentioned: Building Permit, Building completion certificate or Work completion acceptance certificate, Audit report of BCC, Approved WBS plan copy of the project, Redacted contracts.",
  },
  {
    title: "Ongoing projects",
    detail:
      "With details as per the attachment. Provide the listed documents for the project mentioned: Building Permit, Current Project Work Orders, Approved WBS plan copy of the project, Redacted contracts",
  },
  {
    title: "Details of current projects being executed",
    detail: "Project name, project location, value, scope of work, start date, expected completion date",
  },
  { title: "Quality Management Policy/Manual and ISO certifications" },
  { title: "Environmental Policy/Manual and ISO certifications" },
  { title: "Health & Safety Policy/Manual and ISO certifications" },
  { title: "Document Management or Collaboration System", detail: "Details of any system used" },
  { title: "Use of BIM Modelling", detail: "Provide BIM model screenshots of previous contracts" },
  {
    title: "List of Equipment",
    detail: "Owned or leased. Provide copies of equipment Mulkiya (ownership) or hiring contracts for leased equipment",
  },
  { title: "Any other supporting documents" },
];

export default function RequiredDocumentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pre-qualification"
        title="DAMAC Contractor Pre-Qualification Programme"
        description="Want to participate in the DAMAC Contractor Pre-Qualification Programme? This is a structured pre-qualification process that builds a verified profile for your organisation, covering company registration, financial standing, HSE and quality credentials, and delivery capability."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-up" style={{ animationDelay: "60ms" }}>
        <div className="ios-card p-5 sm:p-6 flex gap-4">
          <span className="w-11 h-11 rounded-[12px] bg-accent-soft text-accent-deep flex items-center justify-center shrink-0">
            <BadgeCheck size={22} />
          </span>
          <div>
            <p className="text-[16px] font-semibold">What this means for you</p>
            <p className="text-[14px] text-ios-secondary mt-1 leading-relaxed">
              A single, verified profile that removes the need to resubmit the same paperwork for every future
              engagement, and visibility to the parties running this programme.
            </p>
          </div>
        </div>
        <div className="ios-card p-5 sm:p-6 flex gap-4">
          <span className="w-11 h-11 rounded-[12px] bg-ios-blue/10 text-ios-blue flex items-center justify-center shrink-0">
            <Sparkles size={22} />
          </span>
          <div>
            <p className="text-[16px] font-semibold">What we need from you</p>
            <p className="text-[14px] text-ios-secondary mt-1 leading-relaxed">
              We would need company and project information, which will have to be supported by documents.
            </p>
          </div>
        </div>
      </div>

      <Section
        icon={ClipboardList}
        tint="bg-primary"
        title="Required documents"
        description={`${DOCS.length} items`}
        padded={false}
        delay={100}
      >
        <ol className="divide-y divide-ios-separator">
          {DOCS.map((d, i) => (
            <li key={d.title} className="flex items-start gap-4 px-5 sm:px-6 py-3.5">
              <span className="w-7 h-7 rounded-full bg-ios-fill text-ios-label-2 text-[13px] font-semibold tabular-nums flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <div className="min-w-0 pt-[3px]">
                <p className="text-[15px] font-semibold text-ios-label leading-snug">{d.title}</p>
                {d.detail && <p className="text-[13px] text-ios-secondary mt-1 leading-relaxed">{d.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <div className="flex justify-end">
        <Link
          href="/pre-qualification/submission"
          className="ios-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-[15px] font-semibold"
        >
          Go to submission
          <ArrowRight size={16} className="text-accent-light" />
        </Link>
      </div>
    </>
  );
}
