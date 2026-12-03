"use client";

import { useState, type ReactNode } from "react";
import { Info, AlertTriangle, Plus, Trash2, Sparkles } from "lucide-react";
import { TextInput, SelectInput, TextArea } from "../../../components/ui";

export type CompanyInfoForm = "legal" | "licence" | "tax" | "offices";

/* A form field: label, required star, info tooltip, hint, and a gold tint when the answer came from documents */
function Q({
  label,
  required,
  info,
  hint,
  fromDocs,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  info?: string;
  hint?: ReactNode;
  fromDocs?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${fromDocs ? "from-docs" : ""} ${className}`}>
      <div className="flex items-center justify-between gap-2 mb-1.5 pl-0.5">
        <span className="text-[13px] font-medium text-ios-label-2">
          {label}
          {required && <span className="text-ios-red ml-0.5">*</span>}
        </span>
        {info && (
          <span title={info} className="text-accent-deep/70 hover:text-accent-deep cursor-help" aria-label={info}>
            <Info size={14} />
          </span>
        )}
      </div>
      {children}
      {hint && <div className="mt-1.5 pl-0.5 text-[12px] text-ios-secondary">{hint}</div>}
    </div>
  );
}

const grid = "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-4";

function LegalIdentity() {
  return (
    <div className={grid}>
      <Q label="Legal entity name" required info="Exactly as printed on your trade licence." fromDocs>
        <TextInput defaultValue="PARKWAY INTERNATIONAL CONTRACTING (L.L.C)" />
      </Q>
      <Q label="Trading name (if different)" info="The name you trade under, if not the legal name." fromDocs>
        <TextInput defaultValue="PARKWAY INTERNATIONAL CONTRACTING (L.L.C)" />
      </Q>
      <Q label="Legal form" required info="The legal form shown on your licence." fromDocs>
        <SelectInput defaultValue="LLC">
          <option>LLC</option>
          <option>Sole Establishment</option>
          <option>Civil Company</option>
          <option>Branch of Foreign Company</option>
          <option>Free Zone Company</option>
          <option>PJSC</option>
        </SelectInput>
      </Q>
      <Q label="Year established" info="The year the company was first registered." fromDocs>
        <TextInput defaultValue="2005" inputMode="numeric" />
      </Q>
      <Q label="Parent / group company" hint="Leave blank if the bidding entity is standalone.">
        <TextInput />
      </Q>
      <Q label="Relationship to group">
        <SelectInput defaultValue="" required>
          <option value="" disabled>
            Select…
          </option>
          <option>Subsidiary</option>
          <option>Branch</option>
          <option>Joint venture</option>
          <option>Sister company</option>
        </SelectInput>
      </Q>
    </div>
  );
}

function TradeLicence() {
  return (
    <div className={grid}>
      <Q label="Trade licence number" required info="As printed on your trade licence." fromDocs>
        <TextInput defaultValue="573494" />
      </Q>
      <Q label="Licensing authority" required info="The authority that issued the licence." fromDocs>
        <SelectInput defaultValue="Dubai — DET">
          <option>Dubai — DET</option>
          <option>Abu Dhabi — ADDED</option>
          <option>Sharjah — SEDD</option>
          <option>Ajman — DED</option>
          <option>Ras Al Khaimah — DED</option>
          <option>Free zone authority</option>
        </SelectInput>
      </Q>
      <Q label="Licence expiry date" required info="The licence must be valid on the date you submit." fromDocs>
        <TextInput type="date" defaultValue="2027-09-19" />
      </Q>
      <Q
        label="Licensed activities (as printed on the licence)"
        required
        info="Copy the activities exactly as printed."
        hint="The evaluator checks these against the roles and trades you select in Step 2."
        fromDocs
        className="md:col-span-2 xl:col-span-3"
      >
        <TextArea
          rows={3}
          defaultValue="Pre-Fabricated Concrete Houses Contracting; Building Contracting; Electromechanical Equipment Installation and Maintenance; Landscape & Gardening works & Maintenance; Steel Products Installation & Maintenance; Metal Parts & Erections Contracting; Insulation Contracting"
        />
      </Q>
      <Q label="Branch licences (emirate · licence no.)">
        <TextInput />
      </Q>
    </div>
  );
}

function TaxRegistration() {
  return (
    <div className={grid}>
      <Q label="Tax registration number (TRN)" required info="Your 15-digit UAE VAT registration number." fromDocs>
        <TextInput defaultValue="100597925500003" inputMode="numeric" />
      </Q>
      <Q label="TRN status" required info="Whether your VAT registration is currently active." fromDocs>
        <SelectInput defaultValue="Active">
          <option>Active</option>
          <option>Deregistered</option>
          <option>Not registered</option>
        </SelectInput>
      </Q>
    </div>
  );
}

type Contact = { name: string; title: string; email: string; phone: string; address: string };

function OfficesAndContacts() {
  const [email, setEmail] = useState("lokesh.singh@sustaininsight.com");
  const docEmail = "tarek@parkwayintl.ae";
  const [contacts, setContacts] = useState<Contact[]>([
    { name: "Tarek Zoabi", title: "", email: "tarek@parkwayintl.ae", phone: "04 357 8166", address: "Same as above" },
    { name: "Mohamed Othman", title: "", email: "mousman@parkwayintl.ae", phone: "04 357 8166", address: "Same as above" },
    { name: "Samson John", title: "", email: "samson.j@parkwayintl.ae", phone: "04 357 8166", address: "Same as above" },
    { name: "Sasi Kumar", title: "", email: "skumar@parkwayintl.ae", phone: "04 357 8166", address: "Same as above" },
  ]);

  const update = (i: number, key: keyof Contact, value: string) =>
    setContacts((cs) => cs.map((c, j) => (j === i ? { ...c, [key]: value } : c)));

  const cell =
    "w-full min-w-0 bg-transparent px-2.5 py-2 text-[14px] rounded-[8px] hover:bg-ios-fill-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/40 placeholder:text-ios-tertiary";

  return (
    <div className="space-y-5">
      <div className={grid}>
        <Q label="Head office emirate" info="The emirate where your head office is." fromDocs>
          <SelectInput defaultValue="Dubai">
            <option>Dubai</option>
            <option>Abu Dhabi</option>
            <option>Sharjah</option>
            <option>Ajman</option>
            <option>Umm Al Quwain</option>
            <option>Ras Al Khaimah</option>
            <option>Fujairah</option>
          </SelectInput>
        </Q>
        <Q label="Head office address" info="Street, area and city of your head office." fromDocs>
          <TextInput defaultValue="13B St., Industrial 4, Al Quoz, UAE" />
        </Q>
        <Q label="Local office address" info="Your office in the UAE, if different from the head office." fromDocs>
          <TextInput defaultValue="Same as above" />
        </Q>
        <Q label="Authorised signatory (name · title)" required info="The person who can sign for the company." fromDocs>
          <TextInput defaultValue="TAREK ZOABI · Manager" />
        </Q>
        <Q
          label="Submission contact e-mail"
          required
          info="We send updates about this submission here."
          hint={
            email !== docEmail ? (
              <span className="flex flex-wrap items-center gap-1.5 text-[#8a5512]">
                <AlertTriangle size={13} className="text-ios-orange" />
                Documents show: <span className="font-semibold">{docEmail}</span>
                <button
                  type="button"
                  onClick={() => setEmail(docEmail)}
                  className="px-2 py-0.5 rounded-full bg-accent-soft text-accent-deep text-[11px] font-bold hover:bg-accent/20 cursor-pointer"
                >
                  Use
                </button>
              </span>
            ) : null
          }
        >
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Q>
      </div>

      {/* Company contacts */}
      <div className="rounded-[16px] ring-[0.5px] ring-black/8 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-ios-bg/60 hairline-b">
          <p className="flex items-center gap-1.5 text-[14px] font-semibold">
            Company contacts
            <span title="People the review team can contact about this submission." className="text-accent-deep/70 cursor-help">
              <Info size={14} />
            </span>
          </p>
          <button
            type="button"
            onClick={() => setContacts((cs) => [...cs, { name: "", title: "", email: "", phone: "", address: "" }])}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent-deep hover:text-primary cursor-pointer"
          >
            <Plus size={15} />
            Add row
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="text-[12px] font-semibold uppercase tracking-[0.05em] text-ios-secondary">
                <th className="px-4 pt-3 pb-1.5 w-[24%]">Name</th>
                <th className="px-2 pt-3 pb-1.5 w-[14%]">Title</th>
                <th className="px-2 pt-3 pb-1.5 w-[26%]">Email</th>
                <th className="px-2 pt-3 pb-1.5 w-[16%]">Telephone</th>
                <th className="px-2 pt-3 pb-1.5">Address</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ios-separator">
              {contacts.map((c, i) => (
                <tr key={i} className="group">
                  <td className="pl-2 pr-1 py-1">
                    <input aria-label="Name" className={`${cell} font-medium`} value={c.name} onChange={(e) => update(i, "name", e.target.value)} placeholder="Full name" />
                  </td>
                  <td className="px-1 py-1">
                    <input aria-label="Title" className={cell} value={c.title} onChange={(e) => update(i, "title", e.target.value)} placeholder="Title" />
                  </td>
                  <td className="px-1 py-1">
                    <input aria-label="Email" type="email" className={cell} value={c.email} onChange={(e) => update(i, "email", e.target.value)} placeholder="name@company.com" />
                  </td>
                  <td className="px-1 py-1">
                    <input aria-label="Telephone" className={`${cell} tabular-nums`} value={c.phone} onChange={(e) => update(i, "phone", e.target.value)} placeholder="Phone" />
                  </td>
                  <td className="px-1 py-1">
                    <input aria-label="Address" className={cell} value={c.address} onChange={(e) => update(i, "address", e.target.value)} placeholder="Address" />
                  </td>
                  <td className="pr-2 py-1 text-right">
                    <button
                      type="button"
                      onClick={() => setContacts((cs) => cs.filter((_, j) => j !== i))}
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-ios-tertiary hover:text-ios-red hover:bg-ios-red/10 transition-colors cursor-pointer"
                      aria-label={`Remove ${c.name || "contact"}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function CompanyInfoFormBody({ form }: { form: CompanyInfoForm }) {
  return (
    <div className="animate-pop-in bg-white mx-2 mb-2 rounded-[14px] p-4 sm:p-5">
      <p className="mb-4 inline-flex items-center gap-1.5 text-[12px] text-accent-deep">
        <Sparkles size={13} />
        Gold fields were filled from your documents — check them and change if needed.
      </p>
      {form === "legal" && <LegalIdentity />}
      {form === "licence" && <TradeLicence />}
      {form === "tax" && <TaxRegistration />}
      {form === "offices" && <OfficesAndContacts />}
    </div>
  );
}
