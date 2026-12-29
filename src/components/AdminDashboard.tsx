"use client";

import {
  Briefcase,
  Check,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Search,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { RollingNumber } from "@/components/RollingNumber";
import type {
  BrandInquiryRecord,
  BrandLeadStatus,
  ContactMessageRecord,
  CreatorApplicationRecord,
  CreatorStatus,
  ShortlistEntry,
} from "@/lib/types";

const BRAND_STATUSES: BrandLeadStatus[] = [
  "New",
  "In Review",
  "Shortlisting",
  "Contacted",
  "Won / Converted",
  "Archived",
];

const CREATOR_STATUSES: CreatorStatus[] = [
  "Pending Review",
  "Approved",
  "Shortlisted",
  "Archived",
];

type ConsoleSection = "overview" | "inquiries" | "creators" | "messages";

type InspectorSelection =
  | { kind: "inquiry"; id: string }
  | { kind: "creator"; id: string }
  | { kind: "message"; id: string }
  | null;

function StatusTag({ status }: { status: string }) {
  const isPositive =
    status === "Approved" || status === "Won / Converted" || status === "Shortlisted";
  const isNew = status === "New" || status === "Pending Review";

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${
        isPositive
          ? "border-[#4cc38a]/30 bg-[#4cc38a]/10 text-[#4cc38a]"
          : isNew
            ? "border-[#ef4053]/35 bg-[#ef4053]/10 text-[#ef4053]"
            : "border-white/[0.1] bg-[#232325] text-[#a1a1a6]"
      }`}
    >
      {status}
    </span>
  );
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
  } catch {
    return "";
  }
}

export function AdminDashboard({ adminEmail }: { adminEmail: string | null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [storageMode, setStorageMode] = useState<"supabase" | "local-dev">("local-dev");
  const [inquiries, setInquiries] = useState<BrandInquiryRecord[]>([]);
  const [creators, setCreators] = useState<CreatorApplicationRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [shortlists, setShortlists] = useState<ShortlistEntry[]>([]);

  const [activeSection, setActiveSection] = useState<ConsoleSection>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [activeInquiryForShortlist, setActiveInquiryForShortlist] = useState("");
  const [selection, setSelection] = useState<InspectorSelection>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [recentSavedId, setRecentSavedId] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState("");

  const pulseSaved = useCallback((id: string, message: string) => {
    setRecentSavedId(id);
    setSaveFeedback(message);
    window.setTimeout(() => {
      setRecentSavedId((cur) => (cur === id ? null : cur));
    }, 1200);
  }, []);

  const fetchOverview = useCallback(
    async (manual = false) => {
      if (manual) setRefreshing(true);
      else setLoading(true);
      try {
        const res = await fetch("/api/admin/overview");
        if (res.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const data = await res.json();
        setStorageMode(data.storageMode);
        const nextInq = (data.inquiries ?? []) as BrandInquiryRecord[];
        const nextCreators = (data.creators ?? []) as CreatorApplicationRecord[];
        const nextMsgs = (data.messages ?? []) as ContactMessageRecord[];
        setInquiries(nextInq);
        setCreators(nextCreators);
        setMessages(nextMsgs);
        setShortlists(data.shortlists ?? []);

        if (nextInq.length && !activeInquiryForShortlist) {
          setActiveInquiryForShortlist(nextInq[0].id);
        }
        setSelection((prev) => {
          if (prev) return prev;
          if (nextInq.length) return { kind: "inquiry", id: nextInq[0].id };
          if (nextCreators.length) return { kind: "creator", id: nextCreators[0].id };
          if (nextMsgs.length) return { kind: "message", id: nextMsgs[0].id };
          return null;
        });
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [activeInquiryForShortlist, router]
  );

  useEffect(() => {
    fetchOverview(false);
  }, [fetchOverview]);

  const selectedInquiry = useMemo(
    () =>
      selection?.kind === "inquiry"
        ? inquiries.find((i) => i.id === selection.id) ?? null
        : null,
    [selection, inquiries]
  );

  const selectedCreator = useMemo(
    () =>
      selection?.kind === "creator"
        ? creators.find((c) => c.id === selection.id) ?? null
        : null,
    [selection, creators]
  );

  const selectedMessage = useMemo(
    () =>
      selection?.kind === "message"
        ? messages.find((m) => m.id === selection.id) ?? null
        : null,
    [selection, messages]
  );

  useEffect(() => {
    if (selectedInquiry) {
      setNoteDraft(selectedInquiry.admin_notes ?? "");
    } else if (selectedCreator) {
      setNoteDraft(selectedCreator.admin_notes ?? "");
    } else {
      setNoteDraft("");
    }
  }, [selectedInquiry, selectedCreator]);

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  };

  const handleInquiryStatus = async (
    id: string,
    status: BrandLeadStatus,
    admin_notes?: string
  ) => {
    const prev = inquiries.find((item) => item.id === id);
    setInquiries((list) =>
      list.map((item) =>
        item.id === id
          ? { ...item, status, ...(admin_notes !== undefined ? { admin_notes } : {}) }
          : item
      )
    );
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(admin_notes !== undefined ? { admin_notes } : {}) }),
    });
    if (res.ok) {
      pulseSaved(
        id,
        admin_notes !== undefined
          ? `Saved notes for ${prev?.reference_id ?? "inquiry"}`
          : `Updated inquiry status to ${status}`
      );
    } else if (prev) {
      setInquiries((list) => list.map((item) => (item.id === id ? prev : item)));
      setSaveFeedback("Could not update inquiry");
    }
  };

  const handleCreatorStatus = async (
    id: string,
    status: CreatorStatus,
    admin_notes?: string
  ) => {
    const prev = creators.find((item) => item.id === id);
    setCreators((list) =>
      list.map((item) =>
        item.id === id
          ? { ...item, status, ...(admin_notes !== undefined ? { admin_notes } : {}) }
          : item
      )
    );
    const res = await fetch(`/api/admin/creators/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...(admin_notes !== undefined ? { admin_notes } : {}) }),
    });
    if (res.ok) {
      pulseSaved(
        id,
        admin_notes !== undefined
          ? `Saved notes for ${prev?.reference_id ?? "creator"}`
          : `Updated creator status to ${status}`
      );
    } else if (prev) {
      setCreators((list) => list.map((item) => (item.id === id ? prev : item)));
      setSaveFeedback("Could not update creator");
    }
  };

  const handleSaveNotes = async () => {
    setSavingNote(true);
    try {
      if (selectedInquiry) {
        await handleInquiryStatus(selectedInquiry.id, selectedInquiry.status, noteDraft);
      } else if (selectedCreator) {
        await handleCreatorStatus(selectedCreator.id, selectedCreator.status, noteDraft);
      }
    } finally {
      setSavingNote(false);
    }
  };

  const handleToggleShortlist = async (creatorId: string, inquiryIdOverride?: string) => {
    const targetInquiryId = inquiryIdOverride || activeInquiryForShortlist;
    if (!targetInquiryId) return;

    const exists = shortlists.some(
      (s) => s.inquiry_id === targetInquiryId && s.creator_id === creatorId
    );
    const previousShortlists = shortlists;
    if (exists) {
      setShortlists((prev) =>
        prev.filter(
          (s) => !(s.inquiry_id === targetInquiryId && s.creator_id === creatorId)
        )
      );
    } else {
      setShortlists((prev) => [
        ...prev,
        {
          id: `optimistic-${creatorId}`,
          inquiry_id: targetInquiryId,
          creator_id: creatorId,
          notes: "",
          created_at: new Date().toISOString(),
        },
      ]);
    }

    const res = await fetch("/api/admin/shortlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        inquiry_id: targetInquiryId,
        creator_id: creatorId,
      }),
    });
    if (res.ok) {
      pulseSaved(
        creatorId,
        exists ? "Removed creator from shortlist" : "Added creator to shortlist"
      );
      fetchOverview(true);
    } else {
      setShortlists(previousShortlists);
      setSaveFeedback("Could not update shortlist");
    }
  };

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return inquiries.filter((item) => {
      const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.company_name.toLowerCase().includes(q) ||
        item.contact_name.toLowerCase().includes(q) ||
        item.reference_id.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, searchQuery, statusFilter]);

  const filteredCreators = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return creators.filter((item) => {
      const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.full_name.toLowerCase().includes(q) ||
        item.primary_niche.toLowerCase().includes(q) ||
        item.city_country.toLowerCase().includes(q) ||
        item.reference_id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [creators, searchQuery, statusFilter]);

  const filteredMessages = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return messages.filter(
      (m) =>
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.reference_id.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q)
    );
  }, [messages, searchQuery]);

  const linkedCreatorsForSelectedInquiry = useMemo(() => {
    if (!selectedInquiry) return [];
    const linkedIds = new Set(
      shortlists
        .filter((s) => s.inquiry_id === selectedInquiry.id)
        .map((s) => s.creator_id)
    );
    return creators.filter((c) => linkedIds.has(c.id));
  }, [selectedInquiry, shortlists, creators]);

  const navItems: Array<{
    id: ConsoleSection;
    label: string;
    icon: typeof LayoutDashboard;
    count?: number;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "inquiries", label: "Brand Inquiries", icon: Briefcase, count: inquiries.length },
    { id: "creators", label: "Creator Network", icon: Users, count: creators.length },
    { id: "messages", label: "Messages", icon: Mail, count: messages.length },
  ];

  const sectionHeading =
    navItems.find((n) => n.id === activeSection)?.label ?? "Overview";

  const isInitialSkeleton =
    loading &&
    inquiries.length === 0 &&
    creators.length === 0 &&
    messages.length === 0;

  const handleRowKeyDown = (
    e: React.KeyboardEvent<HTMLTableRowElement>,
    next: InspectorSelection
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelection(next);
    }
  };

  return (
    <div
      data-admin-workspace="true"
      className="min-h-dvh bg-[#141415] text-[#ededed] lg:grid lg:grid-cols-[256px_1fr]"
    >
      {/* LEFT SIDEBAR (Graphite desktop shell) */}
      <aside className="hidden flex-col justify-between border-r border-white/[0.08] bg-[#0f0f10] p-4 lg:sticky lg:top-0 lg:flex lg:h-dvh">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
            <Link href="/" className="no-underline" aria-label="Signal & Ko. home">
              <Image
                src="/brand/signal-ko-wordmark.png"
                alt="Signal & Ko."
                width={150}
                height={20}
                priority
                className="block h-5 w-auto object-contain"
              />
            </Link>
            <span className="text-xs text-[#85858b]">Operations</span>
          </div>

          <p className="mt-6 mb-2 px-2 text-xs font-medium text-[#85858b]">
            Workspace
          </p>

          <nav aria-label="Admin sections" className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    setStatusFilter("ALL");
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-9 w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#232325] text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "text-[#a1a1a6] hover:bg-white/[0.04] hover:text-[#ededed]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex w-4 shrink-0 items-center justify-center">
                      <Icon
                        className={`h-4 w-4 ${active ? "text-[#ef4053]" : "text-[#85858b]"}`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="text-xs text-[#85858b] tabular-nums">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Identity & Controls */}
        <div className="space-y-3 border-t border-white/[0.08] pt-4">
          <div className="rounded-lg border border-white/[0.08] bg-[#141415] p-3 text-xs">
            <p className="m-0 font-medium text-[#ededed]">
              {storageMode === "supabase" ? "Supabase PostgreSQL" : "Local Dev Store"}
            </p>
            {adminEmail && (
              <p className="mt-1 mb-0 truncate text-[#85858b]">{adminEmail}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#19191b] px-3 text-xs font-medium text-[#a1a1a6] no-underline transition-colors hover:border-white/[0.24] hover:text-[#ededed]"
            >
              View site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#19191b] px-3 text-xs font-medium text-[#ededed] transition-colors hover:border-[#ef4053] hover:text-[#ef4053]"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-col">
        {/* TOP HEADER BAR (56px desktop command height, solid neutral surface) */}
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0f0f10]">
          <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="no-underline lg:hidden"
                aria-label="Signal & Ko. home"
              >
                <Image
                  src="/brand/signal-ko-wordmark.png"
                  alt="Signal & Ko."
                  width={130}
                  height={18}
                  className="block h-4 w-auto object-contain"
                />
              </Link>
              <h1 className="m-0 font-display text-lg font-medium text-[#ededed]">
                {sectionHeading}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#85858b]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search records"
                  aria-label="Search workspace records"
                  className="h-9 w-44 rounded-lg border border-white/[0.12] bg-[#19191b] pl-9 pr-3 text-xs text-[#ededed] sm:w-56"
                />
              </div>

              {(activeSection === "inquiries" || activeSection === "creators") && (
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 rounded-lg border border-white/[0.12] bg-[#19191b] px-3 text-xs text-[#ededed]"
                >
                  <option value="ALL">All statuses</option>
                  {(activeSection === "inquiries" ? BRAND_STATUSES : CREATOR_STATUSES).map(
                    (st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    )
                  )}
                </select>
              )}

              <button
                type="button"
                onClick={() => fetchOverview(true)}
                aria-label="Refresh records"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#19191b] px-3 text-xs font-medium text-[#a1a1a6] transition-colors hover:border-white/[0.24] hover:text-[#ededed]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin text-[#ef4053]" : ""}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#19191b] px-3 text-xs font-medium text-[#ededed] lg:hidden"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          </div>

          {/* Mobile Section Bar */}
          <div className="flex gap-1 overflow-x-auto border-t border-white/[0.08] px-4 py-2 lg:hidden">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    setStatusFilter("ALL");
                  }}
                  className={`min-h-9 shrink-0 rounded-lg px-3 text-xs font-medium ${
                    active
                      ? "bg-[#232325] text-[#ededed]"
                      : "border border-white/[0.12] text-[#a1a1a6]"
                  }`}
                >
                  {item.label}
                  {item.count !== undefined ? ` (${item.count})` : ""}
                </button>
              );
            })}
          </div>
        </header>

        {/* WORKSPACE BODY */}
        <div className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {isInitialSkeleton ? (
            <div aria-busy="true" aria-label="Loading workspace records" className="space-y-6">
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border border-white/[0.08] bg-[#19191b] p-4"
                  >
                    <div className="sk-skeleton h-3 w-24 rounded" />
                    <div className="sk-skeleton h-8 w-14 rounded" />
                  </div>
                ))}
              </div>
              <div className="sk-skeleton h-64 w-full rounded-xl" />
            </div>
          ) : (
            <>
              {/* 4-KPI SUMMARY BAR */}
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setActiveSection("inquiries")}
                  className="rounded-xl border border-white/[0.08] bg-[#19191b] p-5 text-left transition-colors hover:border-white/[0.18]"
                >
                  <p className="m-0 text-xs text-[#85858b]">Brand inquiries</p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-display text-[28px] font-medium leading-none text-[#ededed] tabular-nums">
                      <RollingNumber value={inquiries.length} />
                    </span>
                    <span className="text-xs text-[#a1a1a6] tabular-nums">
                      {inquiries.filter((i) => i.status === "New").length} new
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("creators")}
                  className="rounded-xl border border-white/[0.08] bg-[#19191b] p-5 text-left transition-colors hover:border-white/[0.18]"
                >
                  <p className="m-0 text-xs text-[#85858b]">Private creators</p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-display text-[28px] font-medium leading-none text-[#ededed] tabular-nums">
                      <RollingNumber value={creators.length} />
                    </span>
                    <span className="text-xs text-[#a1a1a6] tabular-nums">
                      {creators.filter((c) => c.status === "Pending Review").length} pending
                    </span>
                  </div>
                </button>

                <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-5">
                  <p className="m-0 text-xs text-[#85858b]">Shortlist pairings</p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-display text-[28px] font-medium leading-none text-[#ef4053] tabular-nums">
                      <RollingNumber value={shortlists.length} />
                    </span>
                    <span className="text-xs text-[#85858b]">linked</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSection("messages")}
                  className="rounded-xl border border-white/[0.08] bg-[#19191b] p-5 text-left transition-colors hover:border-white/[0.18]"
                >
                  <p className="m-0 text-xs text-[#85858b]">Inbox messages</p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-display text-[28px] font-medium leading-none text-[#ededed] tabular-nums">
                      <RollingNumber value={messages.length} />
                    </span>
                    <span className="text-xs text-[#85858b]">total</span>
                  </div>
                </button>
              </div>

              {/* STATUS FEEDBACK & ACTIVE CAMPAIGN SELECTOR */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#85858b]">
                <p aria-live="polite" className="m-0">
                  {saveFeedback || "Select any row to inspect details, shortlist creators, and edit internal notes."}
                </p>
                {activeSection === "creators" && inquiries.length > 0 && (
                  <div className="flex items-center gap-2">
                    <label htmlFor="shortlist-target" className="text-[#a1a1a6]">
                      Shortlisting for:
                    </label>
                    <select
                      id="shortlist-target"
                      value={activeInquiryForShortlist}
                      onChange={(e) => setActiveInquiryForShortlist(e.target.value)}
                      className="h-9 rounded-lg border border-white/[0.12] bg-[#19191b] px-3 text-xs text-[#ededed]"
                    >
                      {inquiries.map((inq) => (
                        <option key={inq.id} value={inq.id}>
                          {inq.reference_id} — {inq.company_name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* MASTER-DETAIL SPLIT */}
              <div className="grid items-start gap-6 xl:grid-cols-[1fr_400px]">
                {/* LEFT TABLE WORKSPACE */}
                <div className="min-w-0 space-y-6">
                  {activeSection === "overview" && (
                    <>
                      {/* Recent Brand Inquiries */}
                      <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#19191b]">
                        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                          <h2 className="m-0 text-sm font-medium text-[#ededed]">
                            Recent Brand Inquiries
                          </h2>
                          <button
                            type="button"
                            onClick={() => setActiveSection("inquiries")}
                            className="text-xs font-medium text-[#a1a1a6] transition-colors hover:text-[#ededed]"
                          >
                            View all
                          </button>
                        </div>
                        {filteredInquiries.length === 0 ? (
                          <p className="p-5 text-sm text-[#85858b]">
                            No brand campaign briefs match the current filter.
                          </p>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs">
                              <thead>
                                <tr className="border-b border-white/[0.08] text-xs text-[#85858b]">
                                  <th className="px-4 py-3 font-medium">Ref ID</th>
                                  <th className="px-4 py-3 font-medium">Brand</th>
                                  <th className="px-4 py-3 font-medium">Budget</th>
                                  <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/[0.06]">
                                {filteredInquiries.slice(0, 5).map((inq) => {
                                  const isSel =
                                    selection?.kind === "inquiry" && selection.id === inq.id;
                                  return (
                                    <tr
                                      key={inq.id}
                                      tabIndex={0}
                                      aria-selected={isSel}
                                      onClick={() => setSelection({ kind: "inquiry", id: inq.id })}
                                      onKeyDown={(e) =>
                                        handleRowKeyDown(e, { kind: "inquiry", id: inq.id })
                                      }
                                      className={`cursor-pointer transition-colors focus-visible:bg-[#232325] ${
                                        isSel
                                          ? "bg-[#232325]"
                                          : "hover:bg-white/[0.03]"
                                      }`}
                                    >
                                      <td className="px-4 py-3 font-medium text-[#ef4053] tabular-nums whitespace-nowrap">
                                        {inq.reference_id}
                                      </td>
                                      <td className="px-4 py-3 font-medium text-[#ededed]">
                                        {inq.company_name}
                                        <span className="mt-0.5 block font-normal text-[#85858b]">
                                          {inq.contact_name}, {inq.industry}
                                        </span>
                                      </td>
                                      <td className="px-4 py-3 text-[#a1a1a6] whitespace-nowrap">
                                        {inq.budget_range}
                                      </td>
                                      <td className="px-4 py-3">
                                        <StatusTag status={inq.status} />
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>

                      {/* Recent Creator Applications */}
                      <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#19191b]">
                        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                          <h2 className="m-0 text-sm font-medium text-[#ededed]">
                            Recent Creator Applications
                          </h2>
                          <button
                            type="button"
                            onClick={() => setActiveSection("creators")}
                            className="text-xs font-medium text-[#a1a1a6] transition-colors hover:text-[#ededed]"
                          >
                            View all
                          </button>
                        </div>
                        {filteredCreators.length === 0 ? (
                          <p className="p-5 text-sm text-[#85858b]">
                            No creator applications match the current filter.
                          </p>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs">
                              <thead>
                                <tr className="border-b border-white/[0.08] text-xs text-[#85858b]">
                                  <th className="px-4 py-3 font-medium">Ref ID</th>
                                  <th className="px-4 py-3 font-medium">Creator</th>
                                  <th className="px-4 py-3 font-medium">Niche</th>
                                  <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/[0.06]">
                                {filteredCreators.slice(0, 5).map((cr) => {
                                  const isSel =
                                    selection?.kind === "creator" && selection.id === cr.id;
                                  return (
                                    <tr
                                      key={cr.id}
                                      tabIndex={0}
                                      aria-selected={isSel}
                                      onClick={() => setSelection({ kind: "creator", id: cr.id })}
                                      onKeyDown={(e) =>
                                        handleRowKeyDown(e, { kind: "creator", id: cr.id })
                                      }
                                      className={`cursor-pointer transition-colors focus-visible:bg-[#232325] ${
                                        isSel
                                          ? "bg-[#232325]"
                                          : "hover:bg-white/[0.03]"
                                      }`}
                                    >
                                      <td className="px-4 py-3 font-medium text-[#ef4053] tabular-nums whitespace-nowrap">
                                        {cr.reference_id}
                                      </td>
                                      <td className="px-4 py-3 font-medium text-[#ededed]">
                                        {cr.full_name}
                                        <span className="mt-0.5 block font-normal text-[#85858b]">
                                          {cr.city_country}
                                        </span>
                                      </td>
                                      <td className="px-4 py-3 text-[#a1a1a6]">
                                        {cr.primary_niche}
                                      </td>
                                      <td className="px-4 py-3">
                                        <StatusTag status={cr.status} />
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>
                    </>
                  )}

                  {activeSection === "inquiries" && (
                    <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#19191b]">
                      {filteredInquiries.length === 0 ? (
                        <p className="p-6 text-sm text-[#85858b]">
                          No matching brand inquiries.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-white/[0.08] text-xs text-[#85858b]">
                                <th className="px-4 py-3 font-medium">Ref ID</th>
                                <th className="px-4 py-3 font-medium">Brand / Contact</th>
                                <th className="px-4 py-3 font-medium">Budget</th>
                                <th className="px-4 py-3 font-medium text-right">Shortlist</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 font-medium text-right">Date</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.06]">
                              {filteredInquiries.map((inq) => {
                                const isSel =
                                  selection?.kind === "inquiry" && selection.id === inq.id;
                                const linkedCount = shortlists.filter(
                                  (s) => s.inquiry_id === inq.id
                                ).length;
                                return (
                                  <tr
                                    key={inq.id}
                                    tabIndex={0}
                                    aria-selected={isSel}
                                    onClick={() => setSelection({ kind: "inquiry", id: inq.id })}
                                    onKeyDown={(e) =>
                                      handleRowKeyDown(e, { kind: "inquiry", id: inq.id })
                                    }
                                    className={`cursor-pointer transition-colors focus-visible:bg-[#232325] ${
                                      isSel
                                        ? "bg-[#232325]"
                                        : "hover:bg-white/[0.03]"
                                    }`}
                                  >
                                    <td className="px-4 py-3 font-medium text-[#ef4053] tabular-nums whitespace-nowrap">
                                      {inq.reference_id}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span className="block font-medium text-[#ededed]">
                                        {inq.company_name}
                                      </span>
                                      <span className="mt-0.5 block text-[#85858b]">
                                        {inq.contact_name}, {inq.industry}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-[#a1a1a6] whitespace-nowrap">
                                      {inq.budget_range}
                                    </td>
                                    <td className="px-4 py-3 text-right text-[#a1a1a6] tabular-nums">
                                      {linkedCount}
                                    </td>
                                    <td className="px-4 py-3">
                                      <StatusTag status={inq.status} />
                                    </td>
                                    <td className="px-4 py-3 text-right text-[#85858b] whitespace-nowrap tabular-nums">
                                      {formatShortDate(inq.created_at)}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </section>
                  )}

                  {activeSection === "creators" && (
                    <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#19191b]">
                      {filteredCreators.length === 0 ? (
                        <p className="p-6 text-sm text-[#85858b]">
                          No matching creator applications.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-white/[0.08] text-xs text-[#85858b]">
                                <th className="px-4 py-3 font-medium">Ref ID</th>
                                <th className="px-4 py-3 font-medium">Creator</th>
                                <th className="px-4 py-3 font-medium">Niche</th>
                                <th className="px-4 py-3 font-medium">Privacy</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 font-medium text-right">Shortlist</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.06]">
                              {filteredCreators.map((cr) => {
                                const isSel =
                                  selection?.kind === "creator" && selection.id === cr.id;
                                const isShortlisted = shortlists.some(
                                  (s) =>
                                    s.inquiry_id === activeInquiryForShortlist &&
                                    s.creator_id === cr.id
                                );
                                return (
                                  <tr
                                    key={cr.id}
                                    tabIndex={0}
                                    aria-selected={isSel}
                                    onClick={() => setSelection({ kind: "creator", id: cr.id })}
                                    onKeyDown={(e) =>
                                      handleRowKeyDown(e, { kind: "creator", id: cr.id })
                                    }
                                    className={`cursor-pointer transition-colors focus-visible:bg-[#232325] ${
                                      isSel
                                        ? "bg-[#232325]"
                                        : "hover:bg-white/[0.03]"
                                    }`}
                                  >
                                    <td className="px-4 py-3 font-medium text-[#ef4053] tabular-nums whitespace-nowrap">
                                      {cr.reference_id}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span className="block font-medium text-[#ededed]">
                                        {cr.full_name}
                                      </span>
                                      <span className="mt-0.5 block text-[#85858b]">
                                        {cr.city_country}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-[#a1a1a6]">
                                      {cr.primary_niche}
                                    </td>
                                    <td className="px-4 py-3 text-[#85858b]">
                                      <span className="inline-flex items-center gap-1.5">
                                        {cr.consent_public_profile ? (
                                          <span>Opt-in</span>
                                        ) : (
                                          <>
                                            <Lock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                            <span>Private</span>
                                          </>
                                        )}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3">
                                      <StatusTag status={cr.status} />
                                    </td>
                                    <td
                                      className="px-4 py-3 text-right"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {activeInquiryForShortlist && (
                                        <button
                                          type="button"
                                          onClick={() => handleToggleShortlist(cr.id)}
                                          className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${
                                            isShortlisted
                                              ? "bg-[#d92b3f] text-white"
                                              : "border border-white/[0.14] bg-[#232325] text-[#ededed] hover:border-white/[0.3]"
                                          } ${recentSavedId === cr.id ? "sk-save-pulse" : ""}`}
                                        >
                                          {isShortlisted ? (
                                            <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                          ) : (
                                            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                          )}
                                          <span>{isShortlisted ? "Added" : "Shortlist"}</span>
                                        </button>
                                      )}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </section>
                  )}

                  {activeSection === "messages" && (
                    <section className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#19191b]">
                      {filteredMessages.length === 0 ? (
                        <p className="p-6 text-sm text-[#85858b]">
                          No general contact messages yet.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-white/[0.08] text-xs text-[#85858b]">
                                <th className="px-4 py-3 font-medium">Ref ID</th>
                                <th className="px-4 py-3 font-medium">Sender</th>
                                <th className="px-4 py-3 font-medium">Subject</th>
                                <th className="px-4 py-3 font-medium text-right">Date</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.06]">
                              {filteredMessages.map((msg) => {
                                const isSel =
                                  selection?.kind === "message" && selection.id === msg.id;
                                return (
                                  <tr
                                    key={msg.id}
                                    tabIndex={0}
                                    aria-selected={isSel}
                                    onClick={() => setSelection({ kind: "message", id: msg.id })}
                                    onKeyDown={(e) =>
                                      handleRowKeyDown(e, { kind: "message", id: msg.id })
                                    }
                                    className={`cursor-pointer transition-colors focus-visible:bg-[#232325] ${
                                      isSel
                                        ? "bg-[#232325]"
                                        : "hover:bg-white/[0.03]"
                                    }`}
                                  >
                                    <td className="px-4 py-3 font-medium text-[#ef4053] tabular-nums whitespace-nowrap">
                                      {msg.reference_id}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span className="block font-medium text-[#ededed]">
                                        {msg.name}
                                      </span>
                                      <span className="mt-0.5 block text-[#85858b]">
                                        {msg.email}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-[#a1a1a6]">
                                      {msg.subject}
                                    </td>
                                    <td className="px-4 py-3 text-right text-[#85858b] whitespace-nowrap tabular-nums">
                                      {formatShortDate(msg.created_at)}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </section>
                  )}
                </div>

                {/* RIGHT INSPECTOR PANEL (Viewport-constrained scrollable card) */}
                <aside
                  aria-label="Record inspector"
                  className="rounded-xl border border-white/[0.08] bg-[#19191b] p-5 xl:sticky xl:top-20 xl:max-h-[calc(100dvh-104px)] xl:overflow-y-auto"
                >
                  {selectedInquiry ? (
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-2 border-b border-white/[0.08] pb-4">
                        <div>
                          <span className="text-xs font-medium text-[#ef4053] tabular-nums">
                            {selectedInquiry.reference_id}
                          </span>
                          <h2 className="mt-1 mb-0 text-lg font-medium text-[#ededed]">
                            {selectedInquiry.company_name}
                          </h2>
                          <p className="mt-1 mb-0 text-xs text-[#85858b]">
                            {selectedInquiry.contact_name}, {selectedInquiry.email}
                            {selectedInquiry.phone ? ` (${selectedInquiry.phone})` : ""}
                          </p>
                        </div>
                        <StatusTag status={selectedInquiry.status} />
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="rounded-lg border border-white/[0.08] bg-[#141415] p-3">
                          <span className="block text-[#85858b]">Budget</span>
                          <span className="mt-1 block font-medium text-[#ededed]">
                            {selectedInquiry.budget_range}
                          </span>
                        </div>
                        <div className="rounded-lg border border-white/[0.08] bg-[#141415] p-3">
                          <span className="block text-[#85858b]">Timeline</span>
                          <span className="mt-1 block font-medium text-[#ededed]">
                            {selectedInquiry.timeline}
                          </span>
                        </div>
                      </div>

                      <div>
                        <p className="mb-1.5 text-xs font-medium text-[#85858b]">
                          Campaign brief
                        </p>
                        <p className="m-0 text-sm leading-relaxed text-[#a1a1a6]">
                          {selectedInquiry.campaign_brief}
                        </p>
                        {selectedInquiry.platforms.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {selectedInquiry.platforms.map((p) => (
                              <span
                                key={p}
                                className="rounded-md border border-white/[0.08] bg-[#232325] px-2.5 py-1 text-xs text-[#a1a1a6]"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {linkedCreatorsForSelectedInquiry.length > 0 && (
                        <div className="border-t border-white/[0.08] pt-4">
                          <p className="mb-2 text-xs font-medium text-[#85858b]">
                            Shortlisted creators ({linkedCreatorsForSelectedInquiry.length})
                          </p>
                          <ul className="m-0 list-none space-y-2 p-0">
                            {linkedCreatorsForSelectedInquiry.map((cr) => (
                              <li
                                key={cr.id}
                                className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#141415] px-3 py-2 text-xs"
                              >
                                <button
                                  type="button"
                                  onClick={() => setSelection({ kind: "creator", id: cr.id })}
                                  className="text-left font-medium text-[#ededed] hover:text-[#ef4053]"
                                >
                                  {cr.full_name}
                                  <span className="ml-2 text-[#85858b]">{cr.primary_niche}</span>
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Remove ${cr.full_name} from shortlist`}
                                  onClick={() =>
                                    handleToggleShortlist(cr.id, selectedInquiry.id)
                                  }
                                  className="rounded p-1 text-[#85858b] hover:text-[#ef4053]"
                                >
                                  <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="border-t border-white/[0.08] pt-4">
                        <label
                          htmlFor="inspector-inq-status"
                          className="block text-xs font-medium text-[#85858b]"
                        >
                          Pipeline stage
                        </label>
                        <select
                          id="inspector-inq-status"
                          value={selectedInquiry.status}
                          onChange={(e) =>
                            handleInquiryStatus(
                              selectedInquiry.id,
                              e.target.value as BrandLeadStatus
                            )
                          }
                          className={`mt-2 h-10 w-full rounded-lg border border-white/[0.14] bg-[#232325] px-3 text-xs font-medium text-[#ededed] ${
                            recentSavedId === selectedInquiry.id
                              ? "sk-save-pulse border-[#4cc38a]"
                              : ""
                          }`}
                        >
                          {BRAND_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inspector-admin-notes"
                          className="block text-xs font-medium text-[#85858b]"
                        >
                          Internal notes
                        </label>
                        <textarea
                          id="inspector-admin-notes"
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Add casting notes or next follow-up"
                          className="mt-2 w-full rounded-lg border border-white/[0.14] bg-[#141415] p-3 text-xs leading-relaxed text-[#ededed]"
                        />
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveInquiryForShortlist(selectedInquiry.id);
                              setActiveSection("creators");
                            }}
                            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#232325] px-3 text-xs font-medium text-[#ededed] transition-colors hover:border-white/[0.26]"
                          >
                            <Users className="h-3.5 w-3.5 text-[#ef4053]" strokeWidth={1.5} aria-hidden="true" />
                            <span>Cast creators</span>
                          </button>
                          <button
                            type="button"
                            disabled={savingNote}
                            onClick={handleSaveNotes}
                            className="inline-flex h-9 items-center rounded-lg bg-[#d92b3f] px-4 text-xs font-medium text-white transition-colors hover:bg-[#ef4053] disabled:opacity-60"
                          >
                            {savingNote ? "Saving..." : "Save note"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : selectedCreator ? (
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-2 border-b border-white/[0.08] pb-4">
                        <div>
                          <span className="text-xs font-medium text-[#ef4053] tabular-nums">
                            {selectedCreator.reference_id}
                          </span>
                          <h2 className="mt-1 mb-0 text-lg font-medium text-[#ededed]">
                            {selectedCreator.full_name}
                          </h2>
                          <p className="mt-1 mb-0 text-xs text-[#85858b]">
                            {selectedCreator.primary_niche}, {selectedCreator.city_country}
                          </p>
                        </div>
                        <StatusTag status={selectedCreator.status} />
                      </div>

                      <div className="space-y-1.5 rounded-lg border border-white/[0.08] bg-[#141415] p-3 text-xs">
                        <p className="m-0 font-medium text-[#ef4053]">
                          Private contact &amp; rates
                        </p>
                        <p className="m-0 text-[#ededed]">{selectedCreator.email}</p>
                        {selectedCreator.phone && (
                          <p className="m-0 text-[#a1a1a6]">{selectedCreator.phone}</p>
                        )}
                        {selectedCreator.rate_card_range && (
                          <p className="m-0 text-[#a1a1a6]">
                            Rate card: {selectedCreator.rate_card_range}
                          </p>
                        )}
                        <p className="m-0 text-[#85858b]">
                          Showcase consent:{" "}
                          {selectedCreator.consent_public_profile
                            ? "Opted in (after approval)"
                            : "Private by default"}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1.5 text-xs font-medium text-[#85858b]">
                          Bio &amp; channels
                        </p>
                        <p className="m-0 text-sm leading-relaxed text-[#a1a1a6]">
                          {selectedCreator.bio}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {selectedCreator.platforms.map((p, idx) => (
                            <span
                              key={idx}
                              className="rounded-md border border-white/[0.08] bg-[#232325] px-2.5 py-1 text-xs text-[#ededed]"
                            >
                              {p.platform}: {p.handle}
                              {p.followers ? ` (${p.followers})` : ""}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-white/[0.08] pt-4">
                        <label
                          htmlFor="inspector-creator-status"
                          className="block text-xs font-medium text-[#85858b]"
                        >
                          Vetting status
                        </label>
                        <select
                          id="inspector-creator-status"
                          value={selectedCreator.status}
                          onChange={(e) =>
                            handleCreatorStatus(
                              selectedCreator.id,
                              e.target.value as CreatorStatus
                            )
                          }
                          className={`mt-2 h-10 w-full rounded-lg border border-white/[0.14] bg-[#232325] px-3 text-xs font-medium text-[#ededed] ${
                            recentSavedId === selectedCreator.id
                              ? "sk-save-pulse border-[#4cc38a]"
                              : ""
                          }`}
                        >
                          {CREATOR_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inspector-creator-notes"
                          className="block text-xs font-medium text-[#85858b]"
                        >
                          Internal vetting notes
                        </label>
                        <textarea
                          id="inspector-creator-notes"
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Audience fit notes, pricing, or brand safety review"
                          className="mt-2 w-full rounded-lg border border-white/[0.14] bg-[#141415] p-3 text-xs leading-relaxed text-[#ededed]"
                        />
                        <div className="mt-3 flex items-center justify-between gap-2">
                          {activeInquiryForShortlist ? (
                            <button
                              type="button"
                              onClick={() => handleToggleShortlist(selectedCreator.id)}
                              className="inline-flex h-9 items-center rounded-lg border border-white/[0.12] bg-[#232325] px-3 text-xs font-medium text-[#ededed] transition-colors hover:border-white/[0.26]"
                            >
                              {shortlists.some(
                                (s) =>
                                  s.inquiry_id === activeInquiryForShortlist &&
                                  s.creator_id === selectedCreator.id
                              )
                                ? "Remove from shortlist"
                                : "Add to shortlist"}
                            </button>
                          ) : (
                            <span />
                          )}
                          <button
                            type="button"
                            disabled={savingNote}
                            onClick={handleSaveNotes}
                            className="inline-flex h-9 items-center rounded-lg bg-[#d92b3f] px-4 text-xs font-medium text-white transition-colors hover:bg-[#ef4053] disabled:opacity-60"
                          >
                            {savingNote ? "Saving..." : "Save note"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : selectedMessage ? (
                    <div className="space-y-4">
                      <div className="border-b border-white/[0.08] pb-4">
                        <span className="text-xs font-medium text-[#ef4053] tabular-nums">
                          {selectedMessage.reference_id}
                        </span>
                        <h2 className="mt-1 mb-0 text-lg font-medium text-[#ededed]">
                          {selectedMessage.subject}
                        </h2>
                        <p className="mt-1 mb-0 text-xs text-[#85858b]">
                          From {selectedMessage.name} ({selectedMessage.email})
                        </p>
                      </div>
                      <p className="m-0 text-sm leading-relaxed text-[#a1a1a6]">
                        {selectedMessage.message}
                      </p>
                      <a
                        href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                          `Re: ${selectedMessage.subject}`
                        )}`}
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.14] bg-[#232325] px-4 text-xs font-medium text-[#ededed] no-underline transition-colors hover:border-white/[0.28]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#ef4053]" strokeWidth={1.5} aria-hidden="true" />
                        <span>Reply via email</span>
                      </a>
                    </div>
                  ) : (
                    <div className="py-12 text-center text-xs text-[#85858b]">
                      Select an inquiry, creator, or message row to inspect details.
                    </div>
                  )}
                </aside>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
