"use client";

import {
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Users,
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

function StatusPill({ status }: { status: string }) {
  const isPositive =
    status === "Approved" || status === "Won / Converted" || status === "Shortlisted";
  const isNew = status === "New" || status === "Pending Review";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-display text-[11px] font-semibold whitespace-nowrap ${
        isPositive
          ? "border-[#5ed492]/40 bg-[#5ed492]/10 text-[#5ed492]"
          : isNew
            ? "border-[var(--accent-red-border)] bg-[var(--accent-red-soft)] text-[var(--accent-red)]"
            : "border-[var(--border-strong)] bg-white/[0.04] text-[var(--text-muted)]"
      }`}
    >
      {isPositive ? (
        <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : (
        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      <span>{status}</span>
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
  const [shortlistFlash, setShortlistFlash] = useState(false);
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

  // Sync admin note draft whenever inspected record changes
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
          ? `Saved notes for ${prev?.reference_id ?? "inquiry"}.`
          : `Updated inquiry status to ${status}.`
      );
    } else if (prev) {
      setInquiries((list) => list.map((item) => (item.id === id ? prev : item)));
      setSaveFeedback("Could not update inquiry.");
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
          ? `Saved notes for ${prev?.reference_id ?? "creator"}.`
          : `Updated creator status to ${status}.`
      );
    } else if (prev) {
      setCreators((list) => list.map((item) => (item.id === id ? prev : item)));
      setSaveFeedback("Could not update creator.");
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
        exists ? "Removed creator from shortlist." : "Added creator to shortlist."
      );
      setShortlistFlash(true);
      window.setTimeout(() => setShortlistFlash(false), 820);
      fetchOverview(true);
    } else {
      setShortlists(previousShortlists);
      setSaveFeedback("Could not update shortlist.");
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
    navItems.find((n) => n.id === activeSection)?.label ?? "Operations Overview";

  const isInitialSkeleton =
    loading &&
    inquiries.length === 0 &&
    creators.length === 0 &&
    messages.length === 0;

  return (
    <div className="min-h-dvh bg-[#080808] text-[#F4F0E8] lg:grid lg:grid-cols-[252px_1fr]">
      {/* LEFT OPERATIONS SIDEBAR (Desktop) */}
      <aside className="hidden flex-col justify-between border-r border-[rgba(244,240,232,0.12)] bg-[#0c0c0f] p-5 lg:sticky lg:top-0 lg:flex lg:h-dvh">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[rgba(244,240,232,0.1)] pb-5">
            <Link href="/" className="no-underline" aria-label="Signal & Ko. home">
              <Image
                src="/brand/signal-ko-wordmark.png"
                alt="Signal & Ko."
                width={150}
                height={19}
                priority
                className="block h-[19px] w-auto object-contain"
              />
            </Link>
            <span className="rounded-[2px] border border-[rgba(239,64,83,0.45)] bg-[rgba(239,64,83,0.12)] px-1.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.1em] text-[#EF4053]">
              CRM
            </span>
          </div>

          <p className="mt-5 mb-2 px-2 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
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
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-[2px] px-3 py-2 text-left font-display text-[13px] font-medium transition-colors ${
                    active
                      ? "border-l-2 border-[#EF4053] bg-white/[0.06] text-[#F4F0E8]"
                      : "text-[var(--text-secondary)] hover:bg-white/[0.03] hover:text-[#F4F0E8]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 ${active ? "text-[#EF4053]" : "text-[var(--text-muted)]"}`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="rounded-[2px] bg-[#080808] px-2 py-0.5 text-[11px] text-[var(--text-muted)] tabular-nums">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Identity & Mode Controls */}
        <div className="space-y-3 border-t border-[rgba(244,240,232,0.1)] pt-4">
          <div className="rounded-[2px] border border-[rgba(244,240,232,0.1)] bg-[#080808] p-3 text-xs">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  storageMode === "supabase" ? "bg-[#5ed492]" : "bg-[#EF4053]"
                }`}
                aria-hidden="true"
              />
              <span className="font-display font-medium text-[#F4F0E8]">
                {storageMode === "supabase" ? "Supabase Connected" : "Local Dev Store"}
              </span>
            </div>
            {adminEmail && (
              <p className="mt-1.5 mb-0 truncate text-[11px] text-[var(--text-muted)]">
                {adminEmail}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[2px] border border-[rgba(244,240,232,0.18)] px-2.5 text-xs font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[#F4F0E8] hover:text-[#F4F0E8]"
            >
              <span>Site</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[2px] border border-[rgba(244,240,232,0.18)] px-2.5 text-xs font-medium text-[var(--text-ivory)] transition-colors hover:border-[#EF4053] hover:text-[#EF4053]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-col">
        {/* TOP COMMAND BAR */}
        <header className="sticky top-0 z-30 border-b border-[rgba(244,240,232,0.12)] bg-[#080808]/95 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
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
                  height={17}
                  className="block h-[17px] w-auto object-contain"
                />
              </Link>
              <h1 className="m-0 font-display text-lg font-semibold tracking-[-0.02em] text-[#F4F0E8] sm:text-xl">
                {sectionHeading}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {activeSection !== "overview" && (
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ID, name, niche..."
                    aria-label="Search workspace records"
                    className="min-h-[40px] w-48 rounded-[2px] border border-[rgba(244,240,232,0.2)] bg-[#0e0e12] pl-9 pr-3 text-xs text-[#F4F0E8] sm:w-64"
                  />
                </div>
              )}

              {(activeSection === "inquiries" || activeSection === "creators") && (
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="min-h-[40px] rounded-[2px] border border-[rgba(244,240,232,0.2)] bg-[#0e0e12] px-3 text-xs text-[#F4F0E8]"
                >
                  <option value="ALL">All Statuses</option>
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
                aria-label="Refresh CRM data"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] border border-[rgba(244,240,232,0.2)] bg-[#0e0e12] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[#F4F0E8] hover:text-[#F4F0E8]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin text-[#EF4053]" : ""}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] border border-[rgba(244,240,232,0.2)] px-3 text-xs font-medium text-[#F4F0E8] lg:hidden"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Mobile Section Bar */}
          <div className="flex gap-1 overflow-x-auto border-t border-[rgba(244,240,232,0.08)] px-4 py-2 lg:hidden">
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
                  className={`min-h-[36px] shrink-0 rounded-[2px] px-3 font-display text-xs font-medium ${
                    active
                      ? "bg-[#EF4053] text-white"
                      : "border border-[rgba(244,240,232,0.16)] text-[var(--text-secondary)]"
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
                    className="space-y-2 rounded-[2px] border border-[rgba(244,240,232,0.1)] bg-[#0e0e12] p-4"
                  >
                    <div className="sk-skeleton h-3 w-24 rounded-[2px]" />
                    <div className="sk-skeleton h-8 w-14 rounded-[2px]" />
                  </div>
                ))}
              </div>
              <div className="sk-skeleton h-64 w-full rounded-[2px]" />
            </div>
          ) : (
            <>
              {/* COMPACT 4-KPI BAR (Always Above the Fold) */}
              <div className="grid grid-cols-2 gap-3.5 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setActiveSection("inquiries")}
                  className="rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0e0e12] p-4 text-left transition-colors hover:border-[rgba(244,240,232,0.3)]"
                >
                  <p className="m-0 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Brand Inquiries
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[#F4F0E8] tabular-nums">
                      <RollingNumber value={inquiries.length} />
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      {inquiries.filter((i) => i.status === "New").length} new
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("creators")}
                  className="rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0e0e12] p-4 text-left transition-colors hover:border-[rgba(244,240,232,0.3)]"
                >
                  <p className="m-0 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Private Creators
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[#F4F0E8] tabular-nums">
                      <RollingNumber value={creators.length} />
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      {creators.filter((c) => c.status === "Pending Review").length} pending
                    </span>
                  </div>
                </button>

                <div
                  className={`rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0e0e12] p-4 ${
                    shortlistFlash ? "sk-kpi-flash" : ""
                  }`}
                >
                  <p className="m-0 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Shortlist Pairings
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[#EF4053] tabular-nums">
                      <RollingNumber value={shortlists.length} />
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      campaign links
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSection("messages")}
                  className="rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0e0e12] p-4 text-left transition-colors hover:border-[rgba(244,240,232,0.3)]"
                >
                  <p className="m-0 font-display text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Inbox Messages
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-bold text-[#F4F0E8] tabular-nums">
                      <RollingNumber value={messages.length} />
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">contact leads</span>
                  </div>
                </button>
              </div>

              {/* LIVE STATUS ANNOUNCER */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <p aria-live="polite" className="m-0">
                  {saveFeedback || "Select any row to inspect details, shortlist pairings, and internal notes."}
                </p>
                {activeSection === "creators" && inquiries.length > 0 && (
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#EF4053]" aria-hidden="true" />
                    <label htmlFor="shortlist-target" className="text-[var(--text-secondary)]">
                      Active shortlist campaign:
                    </label>
                    <select
                      id="shortlist-target"
                      value={activeInquiryForShortlist}
                      onChange={(e) => setActiveInquiryForShortlist(e.target.value)}
                      className="min-h-[36px] rounded-[2px] border border-[rgba(244,240,232,0.2)] bg-[#0e0e12] px-2.5 text-xs text-[#F4F0E8]"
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

              {/* MASTER-DETAIL SPLIT (TABLE + STICKY INSPECTOR) */}
              <div className="grid items-start gap-6 xl:grid-cols-[1fr_390px]">
                {/* LEFT / CENTER WORKSPACE VIEW */}
                <div className="min-w-0 space-y-6">
                  {activeSection === "overview" && (
                    <>
                      {/* Recent Brand Inquiries */}
                      <section className="overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0d0d10]">
                        <div className="flex items-center justify-between border-b border-[rgba(244,240,232,0.1)] px-5 py-3.5">
                          <h2 className="m-0 font-display text-sm font-semibold text-[#F4F0E8]">
                            Recent Brand Inquiries
                          </h2>
                          <button
                            type="button"
                            onClick={() => setActiveSection("inquiries")}
                            className="font-display text-xs font-medium text-[#EF4053] hover:underline"
                          >
                            View all →
                          </button>
                        </div>
                        {inquiries.length === 0 ? (
                          <p className="p-5 text-sm text-[var(--text-muted)]">
                            No brand campaign briefs submitted yet.
                          </p>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs">
                              <thead>
                                <tr className="border-b border-[rgba(244,240,232,0.08)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                                  <th className="px-4 py-3 font-medium">Ref ID</th>
                                  <th className="px-4 py-3 font-medium">Brand</th>
                                  <th className="px-4 py-3 font-medium">Budget</th>
                                  <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[rgba(244,240,232,0.07)]">
                                {inquiries.slice(0, 5).map((inq) => {
                                  const isSel =
                                    selection?.kind === "inquiry" && selection.id === inq.id;
                                  return (
                                    <tr
                                      key={inq.id}
                                      onClick={() => setSelection({ kind: "inquiry", id: inq.id })}
                                      className={`cursor-pointer transition-colors ${
                                        isSel
                                          ? "bg-white/[0.05] shadow-[inset_2px_0_0_#EF4053]"
                                          : "hover:bg-white/[0.025]"
                                      }`}
                                    >
                                      <td className="px-4 py-3 font-display font-semibold text-[#EF4053] tabular-nums">
                                        {inq.reference_id}
                                      </td>
                                      <td className="px-4 py-3 font-medium text-[#F4F0E8]">
                                        {inq.company_name}
                                        <span className="block text-[11px] font-normal text-[var(--text-muted)]">
                                          {inq.contact_name} · {inq.industry}
                                        </span>
                                      </td>
                                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                                        {inq.budget_range}
                                      </td>
                                      <td className="px-4 py-3">
                                        <StatusPill status={inq.status} />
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
                      <section className="overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0d0d10]">
                        <div className="flex items-center justify-between border-b border-[rgba(244,240,232,0.1)] px-5 py-3.5">
                          <h2 className="m-0 font-display text-sm font-semibold text-[#F4F0E8]">
                            Recent Creator Applications
                          </h2>
                          <button
                            type="button"
                            onClick={() => setActiveSection("creators")}
                            className="font-display text-xs font-medium text-[#EF4053] hover:underline"
                          >
                            View all →
                          </button>
                        </div>
                        {creators.length === 0 ? (
                          <p className="p-5 text-sm text-[var(--text-muted)]">
                            No creator applications yet.
                          </p>
                        ) : (
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-xs">
                              <thead>
                                <tr className="border-b border-[rgba(244,240,232,0.08)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                                  <th className="px-4 py-3 font-medium">Ref ID</th>
                                  <th className="px-4 py-3 font-medium">Creator</th>
                                  <th className="px-4 py-3 font-medium">Niche</th>
                                  <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[rgba(244,240,232,0.07)]">
                                {creators.slice(0, 5).map((cr) => {
                                  const isSel =
                                    selection?.kind === "creator" && selection.id === cr.id;
                                  return (
                                    <tr
                                      key={cr.id}
                                      onClick={() => setSelection({ kind: "creator", id: cr.id })}
                                      className={`cursor-pointer transition-colors ${
                                        isSel
                                          ? "bg-white/[0.05] shadow-[inset_2px_0_0_#EF4053]"
                                          : "hover:bg-white/[0.025]"
                                      }`}
                                    >
                                      <td className="px-4 py-3 font-display font-semibold text-[#EF4053] tabular-nums">
                                        {cr.reference_id}
                                      </td>
                                      <td className="px-4 py-3 font-medium text-[#F4F0E8]">
                                        {cr.full_name}
                                        <span className="block text-[11px] font-normal text-[var(--text-muted)]">
                                          {cr.city_country}
                                        </span>
                                      </td>
                                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                                        {cr.primary_niche}
                                      </td>
                                      <td className="px-4 py-3">
                                        <StatusPill status={cr.status} />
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
                    <section className="overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0d0d10]">
                      {filteredInquiries.length === 0 ? (
                        <p className="p-6 text-sm text-[var(--text-muted)]">
                          No matching brand inquiries.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-[rgba(244,240,232,0.1)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                                <th className="px-3.5 py-3 font-medium">Ref</th>
                                <th className="px-3.5 py-3 font-medium">Brand / Contact</th>
                                <th className="px-3.5 py-3 font-medium">Budget</th>
                                <th className="px-3.5 py-3 font-medium">Cast</th>
                                <th className="px-3.5 py-3 font-medium">Status</th>
                                <th className="px-3.5 py-3 font-medium">Date</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[rgba(244,240,232,0.07)]">
                              {filteredInquiries.map((inq) => {
                                const isSel =
                                  selection?.kind === "inquiry" && selection.id === inq.id;
                                const linkedCount = shortlists.filter(
                                  (s) => s.inquiry_id === inq.id
                                ).length;
                                return (
                                  <tr
                                    key={inq.id}
                                    onClick={() => setSelection({ kind: "inquiry", id: inq.id })}
                                    className={`cursor-pointer transition-colors ${
                                      isSel
                                        ? "bg-white/[0.05] shadow-[inset_2px_0_0_#EF4053]"
                                        : "hover:bg-white/[0.025]"
                                    }`}
                                  >
                                    <td className="px-3.5 py-3 font-display font-semibold text-[#EF4053] tabular-nums whitespace-nowrap">
                                      {inq.reference_id}
                                    </td>
                                    <td className="px-3.5 py-3">
                                      <span className="block font-medium text-[#F4F0E8]">
                                        {inq.company_name}
                                      </span>
                                      <span className="text-[11px] text-[var(--text-muted)]">
                                        {inq.contact_name} · {inq.industry}
                                      </span>
                                    </td>
                                    <td className="px-3.5 py-3 text-[var(--text-secondary)] whitespace-nowrap">
                                      {inq.budget_range}
                                    </td>
                                    <td className="px-3.5 py-3 font-display text-[var(--text-secondary)] tabular-nums">
                                      {linkedCount}
                                    </td>
                                    <td className="px-3.5 py-3">
                                      <StatusPill status={inq.status} />
                                    </td>
                                    <td className="px-3.5 py-3 text-[var(--text-muted)] whitespace-nowrap tabular-nums">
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
                    <section className="overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0d0d10]">
                      {filteredCreators.length === 0 ? (
                        <p className="p-6 text-sm text-[var(--text-muted)]">
                          No matching creator applications.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-[rgba(244,240,232,0.1)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                                <th className="px-4 py-3 font-medium">Ref</th>
                                <th className="px-4 py-3 font-medium">Creator</th>
                                <th className="px-4 py-3 font-medium">Niche</th>
                                <th className="px-4 py-3 font-medium">Privacy</th>
                                <th className="px-4 py-3 font-medium">Status</th>
                                <th className="px-4 py-3 font-medium text-right">Shortlist</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[rgba(244,240,232,0.07)]">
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
                                    onClick={() => setSelection({ kind: "creator", id: cr.id })}
                                    className={`cursor-pointer transition-colors ${
                                      isSel
                                        ? "bg-white/[0.05] shadow-[inset_2px_0_0_#EF4053]"
                                        : "hover:bg-white/[0.025]"
                                    }`}
                                  >
                                    <td className="px-4 py-3 font-display font-semibold text-[#EF4053] tabular-nums whitespace-nowrap">
                                      {cr.reference_id}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span className="block font-medium text-[#F4F0E8]">
                                        {cr.full_name}
                                      </span>
                                      <span className="text-[11px] text-[var(--text-muted)]">
                                        {cr.city_country}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                                      {cr.primary_niche}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                                        {cr.consent_public_profile ? (
                                          <>
                                            <Eye className="h-3 w-3 text-[#5ed492]" />
                                            <span>Opt-In</span>
                                          </>
                                        ) : (
                                          <>
                                            <Lock className="h-3 w-3" />
                                            <span>Private</span>
                                          </>
                                        )}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3">
                                      <StatusPill status={cr.status} />
                                    </td>
                                    <td
                                      className="px-4 py-3 text-right"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {activeInquiryForShortlist && (
                                        <button
                                          type="button"
                                          onClick={() => handleToggleShortlist(cr.id)}
                                          className={`inline-flex min-h-[34px] items-center gap-1 rounded-[2px] px-2.5 py-1 font-display text-[11px] font-semibold transition-colors ${
                                            isShortlisted
                                              ? "bg-[#EF4053] text-white"
                                              : "border border-[rgba(244,240,232,0.22)] text-[#F4F0E8] hover:border-[#EF4053]"
                                          } ${recentSavedId === cr.id ? "sk-save-pulse" : ""}`}
                                        >
                                          {isShortlisted ? (
                                            <Check className="h-3 w-3" aria-hidden="true" />
                                          ) : (
                                            <Plus className="h-3 w-3" aria-hidden="true" />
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
                    <section className="overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.12)] bg-[#0d0d10]">
                      {filteredMessages.length === 0 ? (
                        <p className="p-6 text-sm text-[var(--text-muted)]">
                          No general contact messages yet.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-[rgba(244,240,232,0.1)] text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                                <th className="px-4 py-3 font-medium">Ref</th>
                                <th className="px-4 py-3 font-medium">Sender</th>
                                <th className="px-4 py-3 font-medium">Subject</th>
                                <th className="px-4 py-3 font-medium">Date</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[rgba(244,240,232,0.07)]">
                              {filteredMessages.map((msg) => {
                                const isSel =
                                  selection?.kind === "message" && selection.id === msg.id;
                                return (
                                  <tr
                                    key={msg.id}
                                    onClick={() => setSelection({ kind: "message", id: msg.id })}
                                    className={`cursor-pointer transition-colors ${
                                      isSel
                                        ? "bg-white/[0.05] shadow-[inset_2px_0_0_#EF4053]"
                                        : "hover:bg-white/[0.025]"
                                    }`}
                                  >
                                    <td className="px-4 py-3 font-display font-semibold text-[#EF4053] tabular-nums whitespace-nowrap">
                                      {msg.reference_id}
                                    </td>
                                    <td className="px-4 py-3">
                                      <span className="block font-medium text-[#F4F0E8]">
                                        {msg.name}
                                      </span>
                                      <span className="text-[11px] text-[var(--text-muted)]">
                                        {msg.email}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                                      {msg.subject}
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-muted)] whitespace-nowrap tabular-nums">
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

                {/* RIGHT INSPECTOR PANEL */}
                <aside
                  aria-label="Record inspector"
                  className="rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#0e0e12] p-5 xl:sticky xl:top-[76px]"
                >
                  {selectedInquiry ? (
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-2 border-b border-[rgba(244,240,232,0.1)] pb-4">
                        <div>
                          <span className="font-display text-xs font-bold text-[#EF4053] tabular-nums">
                            {selectedInquiry.reference_id}
                          </span>
                          <h2 className="mt-1 mb-0 font-display text-lg font-semibold text-[#F4F0E8]">
                            {selectedInquiry.company_name}
                          </h2>
                          <p className="mt-0.5 mb-0 text-xs text-[var(--text-muted)]">
                            {selectedInquiry.contact_name} · {selectedInquiry.email}
                            {selectedInquiry.phone ? ` · ${selectedInquiry.phone}` : ""}
                          </p>
                        </div>
                        <StatusPill status={selectedInquiry.status} />
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="rounded-[2px] border border-[rgba(244,240,232,0.08)] bg-[#080808] p-2.5">
                          <span className="block text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                            Budget
                          </span>
                          <span className="mt-0.5 block font-medium text-[#F4F0E8]">
                            {selectedInquiry.budget_range}
                          </span>
                        </div>
                        <div className="rounded-[2px] border border-[rgba(244,240,232,0.08)] bg-[#080808] p-2.5">
                          <span className="block text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                            Timeline
                          </span>
                          <span className="mt-0.5 block font-medium text-[#F4F0E8]">
                            {selectedInquiry.timeline}
                          </span>
                        </div>
                      </div>

                      <div>
                        <p className="mb-1.5 font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                          Campaign Brief
                        </p>
                        <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {selectedInquiry.campaign_brief}
                        </p>
                        {selectedInquiry.platforms.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {selectedInquiry.platforms.map((p) => (
                              <span
                                key={p}
                                className="rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#080808] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="border-t border-[rgba(244,240,232,0.1)] pt-4">
                        <label
                          htmlFor="inspector-inq-status"
                          className="block font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]"
                        >
                          Pipeline Stage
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
                          className={`mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[rgba(244,240,232,0.22)] bg-[#080808] px-3 text-xs font-medium text-[#F4F0E8] ${
                            recentSavedId === selectedInquiry.id
                              ? "sk-save-pulse border-[#5ed492]"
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
                          className="block font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]"
                        >
                          Internal Admin Notes
                        </label>
                        <textarea
                          id="inspector-admin-notes"
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Add casting angle, follow-up date, or internal context..."
                          className="mt-1.5 w-full rounded-[2px] border border-[rgba(244,240,232,0.2)] bg-[#080808] p-3 text-xs leading-relaxed text-[#F4F0E8]"
                        />
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveInquiryForShortlist(selectedInquiry.id);
                              setActiveSection("creators");
                            }}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[rgba(244,240,232,0.2)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:border-[#EF4053] hover:text-[#F4F0E8]"
                          >
                            <Users className="h-3.5 w-3.5 text-[#EF4053]" />
                            <span>Cast Creators</span>
                          </button>
                          <button
                            type="button"
                            disabled={savingNote}
                            onClick={handleSaveNotes}
                            className="inline-flex min-h-[38px] items-center rounded-[2px] bg-[#EF4053] px-3.5 font-display text-xs font-semibold text-white hover:bg-[#ff5265] disabled:opacity-60"
                          >
                            {savingNote ? "Saving..." : "Save Note"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : selectedCreator ? (
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-2 border-b border-[rgba(244,240,232,0.1)] pb-4">
                        <div>
                          <span className="font-display text-xs font-bold text-[#EF4053] tabular-nums">
                            {selectedCreator.reference_id}
                          </span>
                          <h2 className="mt-1 mb-0 font-display text-lg font-semibold text-[#F4F0E8]">
                            {selectedCreator.full_name}
                          </h2>
                          <p className="mt-0.5 mb-0 text-xs text-[var(--text-muted)]">
                            {selectedCreator.primary_niche} · {selectedCreator.city_country}
                          </p>
                        </div>
                        <StatusPill status={selectedCreator.status} />
                      </div>

                      <div className="space-y-1.5 rounded-[2px] border border-[rgba(244,240,232,0.1)] bg-[#080808] p-3 text-xs">
                        <p className="m-0 font-display text-[10px] uppercase tracking-[0.1em] text-[#EF4053]">
                          Private Contact &amp; Rates
                        </p>
                        <p className="m-0 text-[#F4F0E8]">{selectedCreator.email}</p>
                        {selectedCreator.phone && (
                          <p className="m-0 text-[var(--text-secondary)]">
                            {selectedCreator.phone}
                          </p>
                        )}
                        {selectedCreator.rate_card_range && (
                          <p className="m-0 text-[var(--text-secondary)]">
                            Rate Card: {selectedCreator.rate_card_range}
                          </p>
                        )}
                        <p className="m-0 text-[var(--text-muted)]">
                          Showcase Consent:{" "}
                          {selectedCreator.consent_public_profile
                            ? "Opted In (After Approval)"
                            : "Strictly Private"}
                        </p>
                      </div>

                      <div>
                        <p className="mb-1.5 font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                          Creator Bio &amp; Channels
                        </p>
                        <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {selectedCreator.bio}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {selectedCreator.platforms.map((p, idx) => (
                            <span
                              key={idx}
                              className="rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#080808] px-2.5 py-1 text-[11px] text-[#F4F0E8]"
                            >
                              {p.platform}: {p.handle}
                              {p.followers ? ` (${p.followers})` : ""}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[rgba(244,240,232,0.1)] pt-4">
                        <label
                          htmlFor="inspector-creator-status"
                          className="block font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]"
                        >
                          Vetting Status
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
                          className={`mt-1.5 min-h-[42px] w-full rounded-[2px] border border-[rgba(244,240,232,0.22)] bg-[#080808] px-3 text-xs font-medium text-[#F4F0E8] ${
                            recentSavedId === selectedCreator.id
                              ? "sk-save-pulse border-[#5ed492]"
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
                          className="block font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]"
                        >
                          Internal Vetting Notes
                        </label>
                        <textarea
                          id="inspector-creator-notes"
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Audience fit observations, rates, past brand safety..."
                          className="mt-1.5 w-full rounded-[2px] border border-[rgba(244,240,232,0.2)] bg-[#080808] p-3 text-xs leading-relaxed text-[#F4F0E8]"
                        />
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          {activeInquiryForShortlist ? (
                            <button
                              type="button"
                              onClick={() => handleToggleShortlist(selectedCreator.id)}
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border border-[rgba(244,240,232,0.2)] px-3 text-xs font-medium text-[#F4F0E8] hover:border-[#EF4053]"
                            >
                              {shortlists.some(
                                (s) =>
                                  s.inquiry_id === activeInquiryForShortlist &&
                                  s.creator_id === selectedCreator.id
                              )
                                ? "Remove Shortlist"
                                : "Add to Shortlist"}
                            </button>
                          ) : (
                            <span />
                          )}
                          <button
                            type="button"
                            disabled={savingNote}
                            onClick={handleSaveNotes}
                            className="inline-flex min-h-[38px] items-center rounded-[2px] bg-[#EF4053] px-3.5 font-display text-xs font-semibold text-white hover:bg-[#ff5265] disabled:opacity-60"
                          >
                            {savingNote ? "Saving..." : "Save Note"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : selectedMessage ? (
                    <div className="space-y-4">
                      <div className="border-b border-[rgba(244,240,232,0.1)] pb-4">
                        <span className="font-display text-xs font-bold text-[#EF4053] tabular-nums">
                          {selectedMessage.reference_id}
                        </span>
                        <h2 className="mt-1 mb-0 font-display text-lg font-semibold text-[#F4F0E8]">
                          {selectedMessage.subject}
                        </h2>
                        <p className="mt-1 mb-0 text-xs text-[var(--text-muted)]">
                          From {selectedMessage.name} ({selectedMessage.email})
                        </p>
                      </div>
                      <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {selectedMessage.message}
                      </p>
                      <a
                        href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                          `Re: ${selectedMessage.subject}`
                        )}`}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border border-[rgba(244,240,232,0.22)] px-4 text-xs font-semibold text-[#F4F0E8] no-underline hover:border-[#EF4053]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#EF4053]" aria-hidden="true" />
                        <span>Reply via Email</span>
                      </a>
                    </div>
                  ) : (
                    <div className="py-10 text-center text-xs text-[var(--text-muted)]">
                      Select an inquiry, creator, or message row from the table to inspect details.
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
