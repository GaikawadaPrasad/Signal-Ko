"use client";

import {
  Check,
  CheckCircle2,
  Clock,
  Eye,
  Lock,
  LogOut,
  Plus,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { RollingNumber } from "@/components/RollingNumber";
import { SubmitActionButton } from "@/components/SubmitActionButton";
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

function StatusPill({ status }: { status: string }) {
  const isPositive =
    status === "Approved" || status === "Won / Converted" || status === "Shortlisted";
  const isNew = status === "New" || status === "Pending Review";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-display text-[11px] font-semibold ${
        isPositive
          ? "border-[#5ed492]/40 bg-[#5ed492]/10 text-[#5ed492]"
          : isNew
            ? "border-[var(--accent-red-border)] bg-[var(--accent-red-soft)] text-[var(--accent-red)]"
            : "border-[var(--border-strong)] bg-white/[0.04] text-[var(--text-muted)]"
      }`}
    >
      {isPositive ? (
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
      ) : (
        <Clock className="h-3 w-3" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}

export function AdminDashboard({ initialAuthorized }: { initialAuthorized: boolean }) {
  const [authorized, setAuthorized] = useState(initialAuthorized);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authShake, setAuthShake] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [loading, setLoading] = useState(false);

  const [storageMode, setStorageMode] = useState<"supabase" | "local-dev">("local-dev");
  const [inquiries, setInquiries] = useState<BrandInquiryRecord[]>([]);
  const [creators, setCreators] = useState<CreatorApplicationRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [shortlists, setShortlists] = useState<ShortlistEntry[]>([]);

  const [activeTab, setActiveTab] = useState<"inquiries" | "creators" | "messages">(
    "inquiries"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [activeInquiryForShortlist, setActiveInquiryForShortlist] = useState("");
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

  const fetchOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401) {
        setAuthorized(false);
        return;
      }
      const data = await res.json();
      setStorageMode(data.storageMode);
      setInquiries(data.inquiries ?? []);
      setCreators(data.creators ?? []);
      setMessages(data.messages ?? []);
      setShortlists(data.shortlists ?? []);
      if (data.inquiries?.length && !activeInquiryForShortlist) {
        setActiveInquiryForShortlist(data.inquiries[0].id);
      }
    } finally {
      setLoading(false);
    }
  }, [activeInquiryForShortlist]);

  useEffect(() => {
    if (authorized) {
      fetchOverview();
    }
  }, [authorized, fetchOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsAuthenticating(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setAuthError(data.error || "Invalid passcode.");
        setAuthShake(true);
        window.setTimeout(() => setAuthShake(false), 320);
        return;
      }
      setPasscode("");
      setAuthorized(true);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthorized(false);
  };

  const handleInquiryStatus = async (id: string, status: BrandLeadStatus) => {
    const prevStatus = inquiries.find((item) => item.id === id)?.status;
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      pulseSaved(id, `Updated inquiry status to ${status}.`);
    } else if (prevStatus) {
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: prevStatus } : item))
      );
      setSaveFeedback("Could not save inquiry status.");
    }
  };

  const handleCreatorStatus = async (id: string, status: CreatorStatus) => {
    const prevStatus = creators.find((item) => item.id === id)?.status;
    setCreators((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    const res = await fetch(`/api/admin/creators/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      pulseSaved(id, `Updated creator status to ${status}.`);
    } else if (prevStatus) {
      setCreators((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: prevStatus } : item))
      );
      setSaveFeedback("Could not save creator status.");
    }
  };

  const handleToggleShortlist = async (creatorId: string) => {
    if (!activeInquiryForShortlist) return;
    const exists = shortlists.some(
      (s) => s.inquiry_id === activeInquiryForShortlist && s.creator_id === creatorId
    );
    const previousShortlists = shortlists;
    if (exists) {
      setShortlists((prev) =>
        prev.filter(
          (s) =>
            !(
              s.inquiry_id === activeInquiryForShortlist &&
              s.creator_id === creatorId
            )
        )
      );
    } else {
      setShortlists((prev) => [
        ...prev,
        {
          id: `optimistic-${creatorId}`,
          inquiry_id: activeInquiryForShortlist,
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
        inquiry_id: activeInquiryForShortlist,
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
      fetchOverview();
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

  if (!authorized) {
    return (
      <div className="mx-auto max-w-md rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-7 sm:p-9">
        <div className="flex items-center gap-2 text-[var(--accent-red)]">
          <Lock className="h-5 w-5" aria-hidden="true" />
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em]">
            Protected Agency CRM
          </span>
        </div>
        <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-ivory)]">
          Admin Sign In
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Access brand inquiries, private creator profiles, and campaign
          shortlisting.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-passcode"
              className="block font-display text-sm font-medium text-[var(--text-ivory)]"
            >
              Admin Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              autoComplete="current-password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
              placeholder="Enter admin passcode"
            />
          </div>

          {authError && (
            <p role="alert" className="text-xs text-[var(--status-error)]">
              {authError}
            </p>
          )}

          <div className={authShake ? "sk-shake" : ""}>
            <SubmitActionButton
              isSubmitting={isAuthenticating}
              idleLabel="Unlock Admin Workspace"
              stages={["Verifying passcode...", "Opening workspace..."]}
            />
          </div>
        </form>
      </div>
    );
  }

  const isInitialSkeleton =
    loading &&
    inquiries.length === 0 &&
    creators.length === 0 &&
    messages.length === 0;

  if (isInitialSkeleton) {
    return (
      <div aria-busy="true" aria-label="Loading workspace records" className="space-y-8">
        <div className="sk-skeleton h-14 w-full rounded-[2px]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="space-y-3 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
            >
              <div className="sk-skeleton h-3 w-24 rounded-[2px]" />
              <div className="sk-skeleton h-9 w-16 rounded-[2px]" />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="space-y-3 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
            >
              <div className="sk-skeleton h-4 w-32 rounded-[2px]" />
              <div className="sk-skeleton h-6 w-2/3 rounded-[2px]" />
              <div className="sk-skeleton h-12 w-full rounded-[2px]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Status & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-6 py-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-display font-semibold uppercase tracking-[0.12em] text-[var(--accent-red)]">
            Storage Mode:
          </span>
          <span className="rounded-[2px] border border-[var(--border-strong)] px-3 py-1 text-[var(--text-ivory)]">
            {storageMode === "supabase"
              ? "Supabase PostgreSQL Connected"
              : "Local Dev JSON Store (Configure .env.local for Supabase)"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-[var(--border-strong)] px-3.5 py-1.5 font-display text-xs font-medium text-[var(--text-ivory)] transition-colors duration-100 hover:border-[var(--accent-red)] active:scale-[0.96]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* KPI Summary Strip with rolling digits and change-blindness highlight */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[var(--text-subtle)]">
            Brand Inquiries
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-[var(--text-ivory)] tabular-nums">
            <RollingNumber value={inquiries.length} />
          </p>
        </div>
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[var(--text-subtle)]">
            Private Creator Profiles
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-[var(--text-ivory)] tabular-nums">
            <RollingNumber value={creators.length} />
          </p>
        </div>
        <div
          className={`rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 ${
            shortlistFlash ? "sk-kpi-flash" : ""
          }`}
        >
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[var(--text-subtle)]">
            Shortlist Pairings
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-[var(--accent-red)] tabular-nums">
            <RollingNumber value={shortlists.length} />
          </p>
        </div>
        <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[var(--text-subtle)]">
            Contact Messages
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-[var(--text-ivory)] tabular-nums">
            <RollingNumber value={messages.length} />
          </p>
        </div>
      </div>

      {/* Tabs + Search/Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Admin sections" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "inquiries"}
            onClick={() => {
              setActiveTab("inquiries");
              setStatusFilter("ALL");
            }}
            className={`min-h-[44px] rounded-[2px] px-4 py-2 font-display text-sm font-medium transition-colors ${
              activeTab === "inquiries"
                ? "bg-[var(--accent-red)] text-white"
                : "border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-ivory)]"
            }`}
          >
            Brand Inquiries ({inquiries.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "creators"}
            onClick={() => {
              setActiveTab("creators");
              setStatusFilter("ALL");
            }}
            className={`min-h-[44px] rounded-[2px] px-4 py-2 font-display text-sm font-medium transition-colors ${
              activeTab === "creators"
                ? "bg-[var(--accent-red)] text-white"
                : "border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-ivory)]"
            }`}
          >
            Creator Network ({creators.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "messages"}
            onClick={() => setActiveTab("messages")}
            className={`min-h-[44px] rounded-[2px] px-4 py-2 font-display text-sm font-medium transition-colors ${
              activeTab === "messages"
                ? "bg-[var(--accent-red)] text-white"
                : "border border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text-ivory)]"
            }`}
          >
            Messages ({messages.length})
          </button>
        </div>

        {activeTab !== "messages" && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search records"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, ref ID, niche..."
                className="min-h-[44px] rounded-[2px] border border-[var(--border-strong)] bg-[#080808] pl-9 pr-3 text-sm text-[var(--text-ivory)]"
              />
            </div>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-h-[44px] rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-3 text-sm text-[var(--text-ivory)]"
            >
              <option value="ALL">All Statuses</option>
              {(activeTab === "inquiries" ? BRAND_STATUSES : CREATOR_STATUSES).map(
                (st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                )
              )}
            </select>
          </div>
        )}
      </div>

      {/* Live region announcing filtered count and optimistic save state */}
      <p aria-live="polite" className="text-xs text-[var(--text-subtle)]">
        {loading
          ? "Refreshing workspace..."
          : activeTab === "inquiries"
            ? `Showing ${filteredInquiries.length} of ${inquiries.length} brand inquiries.`
            : activeTab === "creators"
              ? `Showing ${filteredCreators.length} of ${creators.length} creator profiles.`
              : `Showing ${messages.length} contact messages.`}
        {saveFeedback ? ` · ${saveFeedback}` : ""}
      </p>

      {/* TAB 1: BRAND INQUIRIES */}
      {activeTab === "inquiries" && (
        <div className="space-y-4">
          {filteredInquiries.length === 0 ? (
            <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-muted)]">
              No brand inquiries yet. Submissions from{" "}
              <code>/start-a-campaign</code> appear here immediately with their
              Reference ID.
            </div>
          ) : (
            filteredInquiries.map((inq) => {
              const linkedCount = shortlists.filter(
                (s) => s.inquiry_id === inq.id
              ).length;
              return (
                <article
                  key={inq.id}
                  className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-xs font-bold text-[var(--accent-red)] tabular-nums">
                          {inq.reference_id}
                        </span>
                        <StatusPill status={inq.status} />
                        <span className="text-xs text-[var(--text-subtle)] tabular-nums">
                          Shortlisted Creators: {linkedCount}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-ivory)]">
                        {inq.company_name} — {inq.contact_name}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {inq.email} {inq.phone ? `· ${inq.phone}` : ""} ·{" "}
                        {inq.industry} · {inq.budget_range} · {inq.timeline}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor={`status-${inq.id}`}
                        className="visually-hidden"
                      >
                        Update status for {inq.company_name}
                      </label>
                      <select
                        id={`status-${inq.id}`}
                        value={inq.status}
                        onChange={(e) =>
                          handleInquiryStatus(
                            inq.id,
                            e.target.value as BrandLeadStatus
                          )
                        }
                        className={`min-h-[44px] rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-3 text-xs font-medium text-[var(--text-ivory)] ${
                          recentSavedId === inq.id ? "sk-save-pulse border-[var(--status-success)]" : ""
                        }`}
                      >
                        {BRAND_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {inq.campaign_brief}
                  </p>

                  {inq.platforms.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {inq.platforms.map((p) => (
                        <span
                          key={p}
                          className="rounded-[2px] border border-[var(--border-hairline)] bg-[#080808] px-2.5 py-0.5 text-xs text-[var(--text-muted)]"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: CREATOR NETWORK */}
      {activeTab === "creators" && (
        <div className="space-y-5">
          {inquiries.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-sm">
              <SlidersHorizontal className="h-4 w-4 text-[var(--accent-red)]" aria-hidden="true" />
              <label htmlFor="shortlist-target" className="text-[var(--text-muted)]">
                Shortlisting for Campaign:
              </label>
              <select
                id="shortlist-target"
                value={activeInquiryForShortlist}
                onChange={(e) => setActiveInquiryForShortlist(e.target.value)}
                className="min-h-[44px] rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-3 text-xs text-[var(--text-ivory)]"
              >
                {inquiries.map((inq) => (
                  <option key={inq.id} value={inq.id}>
                    {inq.reference_id} — {inq.company_name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {filteredCreators.length === 0 ? (
            <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-muted)]">
              No creator applications yet. Submissions from{" "}
              <code>/join-as-creator</code> appear here privately.
            </div>
          ) : (
            filteredCreators.map((creator) => {
              const isShortlistedForActive = shortlists.some(
                (s) =>
                  s.inquiry_id === activeInquiryForShortlist &&
                  s.creator_id === creator.id
              );

              return (
                <article
                  key={creator.id}
                  className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-display text-xs font-bold text-[var(--accent-red)] tabular-nums">
                          {creator.reference_id}
                        </span>
                        <StatusPill status={creator.status} />
                        <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--border-hairline)] px-2.5 py-0.5 text-[11px] text-[var(--text-subtle)]">
                          {creator.consent_public_profile ? (
                            <>
                              <Eye className="h-3 w-3 text-[#5ed492]" />
                              <span>Public Showcase Opt-In</span>
                            </>
                          ) : (
                            <>
                              <Users className="h-3 w-3" />
                              <span>Private Only</span>
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-ivory)]">
                        {creator.full_name} · {creator.primary_niche}
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {creator.city_country} · {creator.email}{" "}
                        {creator.phone ? `· ${creator.phone}` : ""}
                        {creator.rate_card_range
                          ? ` · Rate: ${creator.rate_card_range}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {activeInquiryForShortlist && (
                        <button
                          type="button"
                          onClick={() => handleToggleShortlist(creator.id)}
                          className={`inline-flex min-h-[44px] items-center gap-2 rounded-[2px] px-3.5 py-2 font-display text-xs font-semibold transition-colors duration-100 active:scale-[0.96] ${
                            isShortlistedForActive
                              ? "bg-[var(--accent-red)] text-white"
                              : "border border-[var(--border-strong)] text-[var(--text-ivory)] hover:border-[var(--accent-red)]"
                          } ${recentSavedId === creator.id ? "sk-save-pulse" : ""}`}
                        >
                          <span className="sk-icon-morph" aria-hidden="true">
                            <Plus className={`sk-icon-layer h-3.5 w-3.5 ${!isShortlistedForActive ? "is-active" : ""}`} />
                            <Check className={`sk-icon-layer h-3.5 w-3.5 ${isShortlistedForActive ? "is-active" : ""}`} />
                          </span>
                          <span>{isShortlistedForActive ? "Shortlisted" : "Shortlist"}</span>
                        </button>
                      )}

                      <select
                        aria-label={`Status for ${creator.full_name}`}
                        value={creator.status}
                        onChange={(e) =>
                          handleCreatorStatus(
                            creator.id,
                            e.target.value as CreatorStatus
                          )
                        }
                        className={`min-h-[44px] rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-3 text-xs font-medium text-[var(--text-ivory)] ${
                          recentSavedId === creator.id ? "sk-save-pulse border-[var(--status-success)]" : ""
                        }`}
                      >
                        {CREATOR_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {creator.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {creator.platforms.map((p, idx) => (
                      <span
                        key={idx}
                        className="rounded-[2px] border border-[var(--border-hairline)] bg-[#080808] px-2.5 py-1 text-xs text-[var(--text-ivory)]"
                      >
                        {p.platform}: {p.handle}{" "}
                        {p.followers ? `(${p.followers})` : ""}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3: CONTACT MESSAGES */}
      {activeTab === "messages" && (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-muted)]">
              No general contact messages yet.
            </div>
          ) : (
            messages.map((msg) => (
              <article
                key={msg.id}
                className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold text-[var(--accent-red)] tabular-nums">
                    {msg.reference_id}
                  </span>
                  <span className="text-xs text-[var(--text-subtle)]">
                    {new Date(msg.created_at).toLocaleString()}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[var(--text-ivory)]">
                  {msg.subject}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  From {msg.name} ({msg.email})
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {msg.message}
                </p>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
