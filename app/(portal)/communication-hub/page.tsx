"use client";

import { useState } from "react";
import { Bell, Mail, User, PenSquare, Send, ChevronRight, Info, type LucideIcon } from "lucide-react";
import { PageHeader, Pill, PrimaryButton, Sheet, TextArea, TextInput, Field, IconTile } from "../../components/ui";
import { useToast } from "../../components/toast";

type Thread = {
  id: number;
  subject: string;
  preview: string;
  body: string;
  tag: { label: string; tone: "orange" | "blue" | "gray" };
  icon: LucideIcon;
  tint: string;
  time: string;
  from: string;
  unread: boolean;
  replies: string[];
};

const INITIAL: Thread[] = [
  {
    id: 1,
    subject: "RE: Supplier pre-qualification - PARKWAY INTERNATIONAL CONTRACTING (L.L.C) | Document Requirement",
    preview:
      "Dear aditya singh, I am following up on my email of 30 November 2026 regarding the pre-qualification documents for PARKWAY INTERNATIONAL CONTRACTING (L.L.C).",
    body: `Dear aditya singh,

I am following up on my email of 30 November 2026 regarding the pre-qualification documents for PARKWAY INTERNATIONAL CONTRACTING (L.L.C).

I appreciate this may not be your highest priority at the moment. To make things easier, we are happy to receive the documents in stages. Please feel free to send any documents that are ready now, with the remaining items to follow when available.

If anything on the checklist is unclear, a brief five-minute call is often quicker than an exchange of emails. I can be reached on +971 50 000 0000.

Best regards,
Platform Administrator | Outreach Lead
SustainInsight · +971 50 000 0000 · superadmin@si.dev`,
    tag: { label: "Reminder", tone: "orange" },
    icon: Bell,
    tint: "bg-ios-orange",
    time: "15h ago",
    from: "SustainInsight team",
    unread: true,
    replies: [],
  },
  {
    id: 2,
    subject: "DAMAC Contractor Pre-Qualification - PARKWAY INTERNATIONAL CONTRACTING (L.L.C) | Documents required",
    preview:
      "Dear aditya singh, I hope this message finds you well. As part of our ongoing contractor evaluation and grading process, we are in the process of updating our records…",
    body: `Dear aditya singh,

I hope this message finds you well. As part of our ongoing contractor evaluation and grading process, we are in the process of updating our records and would be grateful if you could share the documents listed under "Required documents" in this portal.

Best regards,
Platform Administrator | Outreach Lead
SustainInsight`,
    tag: { label: "Onboarding", tone: "blue" },
    icon: Mail,
    tint: "bg-ios-blue",
    time: "3d ago",
    from: "SustainInsight team",
    unread: false,
    replies: [],
  },
  {
    id: 3,
    subject: "Request for pre-qualification",
    preview:
      "You: PARKWAY INTERNATIONAL CONTRACTING (L.L.C) asked to be invited to pre-qualify on 30 November 2026. The review team will reply here.",
    body: "PARKWAY INTERNATIONAL CONTRACTING (L.L.C) asked to be invited to pre-qualify on 30 November 2026. The review team will reply here.",
    tag: { label: "Started by you", tone: "gray" },
    icon: User,
    tint: "bg-primary",
    time: "3d ago",
    from: "You",
    unread: false,
    replies: [],
  },
];

export default function CommunicationHubPage() {
  const toast = useToast();
  const [threads, setThreads] = useState(INITIAL);
  const [openId, setOpenId] = useState<number | null>(null);
  const [reply, setReply] = useState("");
  const [composeOpen, setComposeOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const unread = threads.filter((t) => t.unread).length;
  const active = threads.find((t) => t.id === openId) ?? null;

  const openThread = (id: number) => {
    setOpenId(id);
    setReply("");
    setThreads((ts) => ts.map((t) => (t.id === id ? { ...t, unread: false } : t)));
  };

  const sendReply = () => {
    if (!active || !reply.trim()) return;
    setThreads((ts) => ts.map((t) => (t.id === active.id ? { ...t, replies: [...t.replies, reply.trim()] } : t)));
    setReply("");
    toast("Reply sent");
  };

  const sendNew = () => {
    if (!subject.trim() || !message.trim()) return;
    setThreads((ts) => [
      {
        id: Date.now(),
        subject: subject.trim(),
        preview: `You: ${message.trim()}`,
        body: message.trim(),
        tag: { label: "Started by you", tone: "gray" },
        icon: User,
        tint: "bg-primary",
        time: "now",
        from: "You",
        unread: false,
        replies: [],
      },
      ...ts,
    ]);
    setComposeOpen(false);
    setSubject("");
    setMessage("");
    toast("Message sent to the SustainInsight team");
  };

  return (
    <>
      <PageHeader
        title="Communication Hub"
        description="Your conversations with SustainInsight about your pre-qualification."
        action={
          <div className="flex items-center gap-2.5">
            {unread > 0 && (
              <Pill tone="blue" dot>
                {unread} unread
              </Pill>
            )}
            <PrimaryButton onClick={() => setComposeOpen(true)}>
              <PenSquare size={16} />
              New message
            </PrimaryButton>
          </div>
        }
      />

      <ul className="animate-fade-up ios-card overflow-hidden divide-y divide-ios-separator" style={{ animationDelay: "60ms" }}>
        {threads.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => openThread(t.id)}
              className="w-full flex items-start gap-3.5 px-4 sm:px-6 py-4 text-left hover:bg-black/[0.02] transition-colors cursor-pointer group"
            >
              <span className="relative mt-0.5">
                <IconTile icon={t.icon} tint={t.tint} size="lg" />
                {t.unread && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-ios-blue ring-2 ring-white" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className={`text-[15px] truncate ${t.unread ? "font-bold text-ios-label" : "font-semibold text-ios-label"}`}>
                    {t.subject}
                  </p>
                  <span className="text-[12px] text-ios-tertiary shrink-0">{t.time}</span>
                </div>
                <p className="text-[14px] text-ios-secondary mt-0.5 line-clamp-2 leading-snug">{t.preview}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Pill tone={t.tag.tone}>{t.tag.label}</Pill>
                  {t.replies.length > 0 && (
                    <span className="text-[12px] text-ios-secondary">
                      {t.replies.length} {t.replies.length === 1 ? "reply" : "replies"}
                    </span>
                  )}
                </div>
              </div>
              <ChevronRight size={18} className="text-ios-tertiary mt-3 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </li>
        ))}
      </ul>

      {/* Thread sheet */}
      <Sheet
        open={!!active}
        onClose={() => setOpenId(null)}
        title={active?.subject}
        footer={
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary mb-2">Your reply</p>
            <TextArea rows={3} placeholder="Write to the SustainInsight team…" value={reply} onChange={(e) => setReply(e.target.value)} />
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="flex items-start gap-1.5 text-[12px] text-ios-secondary">
                <Info size={13} className="shrink-0 mt-[1px]" />
                To share a corrected document, upload it in your submission; the team is told automatically.
              </p>
              <PrimaryButton onClick={sendReply} disabled={!reply.trim()} className="shrink-0">
                <Send size={15} />
                Send reply
              </PrimaryButton>
            </div>
          </div>
        }
      >
        {active && (
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <IconTile icon={active.icon} tint={active.tint} />
              <div>
                <p className="text-[14px] font-semibold">{active.from}</p>
                <p className="text-[12px] text-ios-secondary">{active.time}</p>
              </div>
            </div>
            <div className="rounded-[18px] rounded-tl-[6px] bg-ios-bg px-4 py-3.5 text-[14px] leading-relaxed text-ios-label-2 whitespace-pre-line">
              {active.body}
            </div>
            {active.replies.map((r, i) => (
              <div key={i} className="flex justify-end">
                <div className="max-w-[85%] rounded-[18px] rounded-br-[6px] bg-primary text-white px-4 py-2.5 text-[14px] leading-relaxed whitespace-pre-line">
                  {r}
                </div>
              </div>
            ))}
          </div>
        )}
      </Sheet>

      {/* Compose sheet */}
      <Sheet
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="New message"
        footer={
          <div className="flex justify-end">
            <PrimaryButton onClick={sendNew} disabled={!subject.trim() || !message.trim()}>
              <Send size={15} />
              Send
            </PrimaryButton>
          </div>
        }
      >
        <div className="space-y-4">
          <Field label="Subject" required>
            <TextInput placeholder="What is this about?" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </Field>
          <Field label="Message" required>
            <TextArea rows={6} placeholder="Write to the SustainInsight team…" value={message} onChange={(e) => setMessage(e.target.value)} />
          </Field>
        </div>
      </Sheet>
    </>
  );
}
