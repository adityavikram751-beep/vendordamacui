"use client";

import { useState } from "react";
import { UserPlus, Users, Trash2, Plus, Mail, ShieldCheck } from "lucide-react";
import { PageHeader, Section, TextInput, SelectInput, PrimaryButton, SecondaryButton, Pill } from "../../components/ui";
import { useToast } from "../../components/toast";

const ROLES: Record<string, string> = {
  Administrator: "Manages people, documents and submissions, but cannot transfer ownership.",
  Contributor: "Uploads documents and fills in the form, but cannot submit or manage people.",
  Viewer: "Can see everything, but cannot change anything.",
};

type Member = { name: string; email: string; role: string; status: "Active" | "Invited"; lastSignIn: string; you?: boolean };

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function UserManagementPage() {
  const toast = useToast();
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Administrator");
  const [members, setMembers] = useState<Member[]>([
    {
      name: "aditya singh",
      email: "lokesh.singh@sustaininsight.com",
      role: "Owner",
      status: "Active",
      lastSignIn: "12/3/2026",
      you: true,
    },
  ]);
  const [teams, setTeams] = useState([{ name: "Company administrators", members: ["aditya singh"] }]);
  const [teamName, setTeamName] = useState("");
  const [activeTab, setActiveTab] = useState<"members" | "invite" | "teams">("members");

  const canInvite = first.trim() && last.trim() && /\S+@\S+\.\S+/.test(email);

  const invite = () => {
    if (!canInvite) return;
    setMembers((m) => [
      ...m,
      { name: `${first.trim()} ${last.trim()}`, email: email.trim(), role, status: "Invited", lastSignIn: "—" },
    ]);
    toast(`Invitation sent to ${email.trim()}`);
    setFirst("");
    setLast("");
    setEmail("");
  };

  const addTeam = () => {
    if (!teamName.trim()) return;
    setTeams((t) => [...t, { name: teamName.trim(), members: [] }]);
    toast(`Team “${teamName.trim()}” created`);
    setTeamName("");
  };

  return (
    <>
      <PageHeader
        title="User management"
        description={
          <>
            Everyone here works on this company&apos;s account. What each person can do depends on their role — you
            are <span className="font-semibold text-ios-label">Owner</span>.
          </>
        }
      />

      {/* Gold Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total members", value: members.length },
          { label: "Active", value: members.filter((m) => m.status === "Active").length },
          { label: "Teams", value: teams.length },
          { label: "Your role", value: "Owner" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="ios-card !rounded-[18px] px-4 py-3.5 flex flex-col justify-between border border-white/80"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ios-secondary">
              {stat.label}
            </span>
            <span className="text-[20px] font-bold text-ios-label mt-1 tabular-nums">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* Segmented Tabs */}
      <div className="overflow-x-auto pb-1 no-scrollbar">
        <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white/55 backdrop-blur-md border border-white/80 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          {[
            { id: "members", label: `Members (${members.length})` },
            { id: "invite", label: "Invite someone" },
            { id: "teams", label: `Teams (${teams.length})` },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as "members" | "invite" | "teams")}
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

      {activeTab === "invite" && (
      <Section icon={UserPlus} tint="bg-ios-blue" title="Invite someone" delay={60}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.3fr_1fr_auto] gap-3">
          <TextInput placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} />
          <TextInput placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} />
          <TextInput
            type="email"
            placeholder="Work email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <SelectInput value={role} onChange={(e) => setRole(e.target.value)}>
            {Object.keys(ROLES).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </SelectInput>
          <PrimaryButton onClick={invite} disabled={!canInvite} className="sm:col-span-2 xl:col-span-1">
            <UserPlus size={16} />
            Send invitation
          </PrimaryButton>
        </div>
        <p className="mt-3 flex items-center gap-2 text-[13px] text-ios-secondary">
          <ShieldCheck size={15} className="text-accent shrink-0" />
          <span>{ROLES[role]}</span>
        </p>
      </Section>
      )}

      {activeTab === "members" && (
      <section className="animate-fade-up ios-card overflow-hidden" style={{ animationDelay: "100ms" }}>
        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-ios-secondary hairline-b">
          <span>Person</span>
          <span>Role</span>
          <span>Status</span>
          <span>Last signed in</span>
        </div>
        <ul className="divide-y divide-ios-separator">
          {members.map((m) => (
            <li
              key={m.email}
              className="grid grid-cols-[1fr_auto] md:grid-cols-[2fr_1fr_1fr_1fr] items-center gap-x-4 gap-y-1 px-5 sm:px-6 py-3.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 shrink-0 rounded-full bg-[#d2ae36] text-slate-950 text-[13px] font-bold flex items-center justify-center shadow-2xs">
                  {initials(m.name)}
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold text-ios-label truncate">
                    {m.name} {m.you && <span className="font-normal text-ios-secondary">(you)</span>}
                  </p>
                  <p className="text-[13px] text-ios-secondary truncate">{m.email}</p>
                </div>
              </div>
              <span className="text-[14px] text-ios-label-2 md:order-none justify-self-end md:justify-self-start">
                {m.role}
              </span>
              <span className="hidden md:block">
                <Pill tone={m.status === "Active" ? "green" : "orange"} dot>
                  {m.status}
                </Pill>
              </span>
              <span className="hidden md:block text-[14px] text-ios-secondary tabular-nums">{m.lastSignIn}</span>
            </li>
          ))}
        </ul>
      </section>
      )}

      {activeTab === "teams" && (
      <Section
        icon={Users}
        tint="bg-ios-indigo"
        title="Teams"
        description="Group people by what they work on. Teams do not change what someone is allowed to do — that is set by their role."
        delay={140}
      >
        <div className="space-y-3">
          {teams.map((t, i) => (
            <div key={t.name + i} className="rounded-[16px] bg-ios-bg/70 ring-[0.5px] ring-black/5 px-4 py-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[15px] font-semibold text-ios-label">{t.name}</p>
                <button
                  type="button"
                  onClick={() => {
                    setTeams((all) => all.filter((_, j) => j !== i));
                    toast(`Team “${t.name}” removed`);
                  }}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-ios-tertiary hover:text-ios-red hover:bg-ios-red/10 transition-colors cursor-pointer"
                  aria-label={`Delete ${t.name}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {t.members.length ? (
                  t.members.map((m) => (
                    <Pill key={m} tone="accent">
                      {m}
                    </Pill>
                  ))
                ) : (
                  <span className="text-[13px] text-ios-tertiary">No one in this team yet</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2.5">
          <div className="flex-1">
            <TextInput
              placeholder="New team name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTeam()}
            />
          </div>
          <SecondaryButton onClick={addTeam} disabled={!teamName.trim()}>
            <Plus size={16} />
            Add team
          </SecondaryButton>
        </div>
      </Section>
      )}
    </>
  );
}
