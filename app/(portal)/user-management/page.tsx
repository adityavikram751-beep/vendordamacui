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

      <Section icon={UserPlus} tint="bg-ios-blue" title="Invite someone" delay={60}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.3fr_1fr_auto] gap-3">
          <TextInput placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} />
          <TextInput placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} />
          <TextInput
            type="email"
            placeholder="Work email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={Mail}
            iconLeft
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
                <span className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-primary-2 to-primary text-accent-light text-[13px] font-semibold flex items-center justify-center">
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
    </>
  );
}
