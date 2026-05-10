"use client";
import { useState } from "react";

const PHASES = [
  { id: 0, label: "System Overview", icon: "◈" },
  { id: 1, label: "Phase 1 — Architecture", icon: "①" },
  { id: 2, label: "Phase 2 — Database", icon: "②" },
  { id: 3, label: "Phase 3 — Auth & RBAC", icon: "③" },
  { id: 4, label: "Phase 4 — Ad Integrations", icon: "④" },
  { id: 5, label: "Phase 5 — Funnel Tracking", icon: "⑤" },
  { id: 6, label: "Phase 6 — Lead Scoring", icon: "⑥" },
  { id: 7, label: "Phase 7 — Dashboards", icon: "⑦" },
  { id: 8, label: "Phase 8 — AI Layer", icon: "⑧" },
  { id: 9, label: "Phase 9 — DevOps", icon: "⑨" },
  { id: 10, label: "Phase 10 — Scaling", icon: "⑩" },
  { id: 11, label: "Phase 11 — Pricing Model", icon: "⑪" },
  { id: 12, label: "Phase 12 — Stripe Billing", icon: "⑫" },
  { id: 13, label: "Phase 13 — Onboarding", icon: "⑬" },
];

const Code = ({ children }) => (
  <pre style={{
    background: "#0d1117",
    border: "1px solid #21262d",
    borderRadius: "6px",
    padding: "16px",
    fontSize: "12px",
    lineHeight: "1.6",
    overflowX: "auto",
    color: "#e6edf3",
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    margin: "12px 0"
  }}>{children}</pre>
);

const Callout = ({ type = "info", title, children }) => {
  const styles = {
    info:    { border: "#1d6fa4", bg: "#0d1f2d", icon: "ℹ" },
    warn:    { border: "#9a6700", bg: "#2b1d00", icon: "⚠" },
    danger:  { border: "#8b0000", bg: "#1c0000", icon: "✗" },
    success: { border: "#1a7f37", bg: "#0d2b0d", icon: "✓" },
    cto:     { border: "#6e40c9", bg: "#1a0a3d", icon: "★" },
  };
  const s = styles[type];
  return (
    <div style={{
      border: `1px solid ${s.border}`,
      background: s.bg,
      borderRadius: "6px",
      padding: "14px 16px",
      margin: "14px 0",
      fontSize: "13px",
      lineHeight: "1.7",
      color: "#e6edf3"
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6, color: s.border, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        {s.icon} {title}
      </div>
      <div>{children}</div>
    </div>
  );
};

const H2 = ({ children }) => (
  <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#f0f6fc", margin: "28px 0 10px", letterSpacing: "-0.02em", fontFamily: "'Syne', sans-serif" }}>{children}</h2>
);
const H3 = ({ children }) => (
  <h3 style={{ fontSize: "15px", fontWeight: 600, color: "#8b949e", margin: "20px 0 8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{children}</h3>
);
const P = ({ children }) => (
  <p style={{ color: "#c9d1d9", fontSize: "14px", lineHeight: "1.8", margin: "8px 0" }}>{children}</p>
);
const Badge = ({ color = "#1d6fa4", children }) => (
  <span style={{ background: color + "22", border: `1px solid ${color}`, color, borderRadius: "4px", padding: "2px 8px", fontSize: "11px", fontWeight: 600, marginRight: 6 }}>{children}</span>
);

// ─── CONTENT ─────────────────────────────────────────────────────────────────

const CONTENT = {
  0: () => (
    <div>
      <H2>GrowthOS — Platform Architecture Master Document</H2>
      <P>
        This is a production-grade internal marketing intelligence platform. Before writing a single line of code,
        understand what you're building at a systems level. Most solo developers fail not because they can't code,
        but because they start coding before they understand the system.
      </P>

      <Callout type="cto" title="CTO Mindset">
        A marketing analytics platform is fundamentally a <strong>data pipeline with a UI</strong>. Your real product is
        data freshness, data accuracy, and insight delivery speed. Everything else — dashboards, scoring, attribution —
        is just how you surface that pipeline's output.
      </Callout>

      <H3>System Topology</H3>
      <Code>{`
┌──────────────────────────────────────────────────────────────────────┐
│                          CLIENT LAYER                                │
│                                                                      │
│   Next.js App (TypeScript + Tailwind + shadcn/ui)                    │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                 │
│   │  Dashboard  │  │  Campaign   │  │ Lead Mgmt   │  ...            │
│   └──────┬──────┘  └──────┬──────┘  └──────┬──────┘                 │
│          └────────────────┼────────────────┘                         │
│                           │ REST / WebSocket                         │
└───────────────────────────┼──────────────────────────────────────────┘
                            │
┌───────────────────────────▼──────────────────────────────────────────┐
│                        API GATEWAY (Nginx)                           │
│   Rate limiting · SSL termination · Request routing                  │
└──────────┬────────────────────────────────┬─────────────────────────┘
           │                                │
┌──────────▼──────────┐         ┌───────────▼─────────────┐
│   FastAPI Backend   │         │  Tracking Ingest API    │
│   (Core API)        │         │  (High-throughput)      │
│                     │         │                         │
│  Auth, CRM, RBAC    │         │  Events, Pixels, UTMs   │
│  Campaign Mgmt      │         │  Session tracking       │
│  Lead scoring       │         │  Funnel detection       │
└──────────┬──────────┘         └───────────┬─────────────┘
           │                                │
           ▼                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         MESSAGE QUEUE (Redis + Celery)               │
│                                                                      │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐   │
│  │  Ad Sync Tasks   │  │  Score Engine    │  │  AI Inference    │   │
│  │  (periodic)      │  │  (event-driven)  │  │  (async)         │   │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘   │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
           ┌───────────────────────┼───────────────┐
           │                       │               │
┌──────────▼──────┐    ┌───────────▼───────┐   ┌──▼────────────────┐
│   PostgreSQL    │    │   Redis Cache     │   │   ClickHouse      │
│   (primary)     │    │   (L1 cache,      │   │   (analytics DB,  │
│                 │    │    sessions,      │   │    optional)      │
│  Multi-tenant   │    │    rate limits)   │   │                   │
│  source of      │    │                  │   │  Aggregations,    │
│  truth          │    │                  │   │  time-series      │
└─────────────────┘    └──────────────────┘   └───────────────────┘
           │
┌──────────▼──────────────────────────────────────────────────────────┐
│               EXTERNAL INTEGRATIONS                                  │
│                                                                      │
│   Meta Ads API  ·  Google Ads API  ·  TikTok API  ·  LinkedIn API   │
│   OpenAI / Claude API  ·  Sentry  ·  SMTP                           │
└──────────────────────────────────────────────────────────────────────┘`}
      </Code>

      <H3>Why This Topology?</H3>
      <Callout type="info" title="Design Decision: Separate Ingest API">
        The tracking ingest API is <strong>separate from the core API</strong> for a critical reason: tracking endpoints
        get hit thousands of times per minute (every page load, every click). They must be stateless, ultra-fast, and
        never blocked by CRM logic or auth overhead. Mixing concerns here is the #1 beginner mistake.
      </Callout>

      <H3>Monolith vs Microservices</H3>
      <P>
        <strong>Recommendation: Modular Monolith first.</strong> This is what Shopify, Stack Overflow, and Basecamp
        used to scale to millions of users. A microservices architecture for a solo developer is operational suicide —
        you'll spend 70% of your time on service discovery, network failures, and distributed tracing instead of features.
      </P>
      <Code>{`
MONOLITH (recommended for solo dev):
  ✓ Single deployment unit
  ✓ Simple debugging (one log stream)
  ✓ Shared database transactions
  ✓ Zero network latency between modules
  ✓ Refactor boundaries without breaking contracts
  ✗ Cannot scale modules independently

MICROSERVICES (for teams of 5+):
  ✓ Independent scaling
  ✓ Technology diversity
  ✗ Distributed tracing complexity
  ✗ Network failures between services
  ✗ Eventual consistency headaches
  ✗ 3x more infrastructure to manage

Strategy: Build modular monolith with clean internal
boundaries. Extract to services ONLY when specific
bottlenecks justify the operational cost.`}
      </Code>

      <H3>Folder Structure — Monorepo</H3>
      <Code>{`
growthOS/
├── frontend/                    # Next.js app
│   ├── app/                     # App router
│   │   ├── (auth)/              # Auth group
│   │   ├── (dashboard)/         # Protected routes
│   │   └── api/                 # Next.js API routes (BFF layer)
│   ├── components/
│   │   ├── ui/                  # shadcn primitives
│   │   ├── charts/              # Recharts wrappers
│   │   └── modules/             # Feature components
│   └── lib/                     # API clients, hooks, utils
│
├── backend/                     # FastAPI app
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── auth/        # Login, refresh, OAuth
│   │   │       ├── campaigns/   # Ad platform data
│   │   │       ├── leads/       # CRM + scoring
│   │   │       ├── funnels/     # Funnel analytics
│   │   │       ├── dashboards/  # Aggregated metrics
│   │   │       └── ai/          # AI insights endpoints
│   │   ├── core/
│   │   │   ├── config.py        # Settings from env
│   │   │   ├── security.py      # JWT, hashing
│   │   │   └── database.py      # SQLAlchemy engine
│   │   ├── models/              # SQLAlchemy ORM models
│   │   ├── schemas/             # Pydantic request/response
│   │   ├── services/            # Business logic layer
│   │   ├── repositories/        # DB query layer
│   │   ├── workers/             # Celery tasks
│   │   │   ├── ad_sync.py       # Platform sync jobs
│   │   │   ├── scoring.py       # Lead scoring jobs
│   │   │   └── ai_jobs.py       # AI inference jobs
│   │   └── integrations/        # External API clients
│   │       ├── meta.py
│   │       ├── google_ads.py
│   │       ├── tiktok.py
│   │       └── linkedin.py
│   └── tests/
│
├── ingest/                      # Tracking ingest microservice
│   ├── main.py                  # FastAPI app (lightweight)
│   ├── handlers/
│   │   ├── event.py             # Event ingestion
│   │   └── pixel.py             # Pixel fire handler
│   └── queue.py                 # Redis write
│
├── infra/
│   ├── docker-compose.yml
│   ├── docker-compose.prod.yml
│   ├── nginx/
│   │   └── nginx.conf
│   └── scripts/
│       ├── backup.sh
│       └── deploy.sh
│
└── docs/
    └── architecture.md`}
      </Code>

      <Callout type="warn" title="Beginner Mistake #1">
        Putting business logic in API route handlers. Your routes should be thin — validate input, call a service,
        return a response. Business logic lives in <code>services/</code>. DB queries live in <code>repositories/</code>.
        This is the Repository Pattern and it's what makes codebases maintainable at scale.
      </Callout>
    </div>
  ),

  1: () => (
    <div>
      <H2>Phase 1 — Product Architecture & API Design</H2>

      <H3>API Design Philosophy</H3>
      <P>Your API is the contract between your frontend and backend. Treat it like a public API even if it's internal.
        REST for CRUD operations. WebSockets for real-time updates. Webhooks for inbound events from ad platforms.</P>

      <Code>{`
# API Versioning Strategy
/api/v1/...     ← current stable
/api/v2/...     ← future (breaking changes)
/ws/...         ← WebSocket namespace
/ingest/...     ← high-throughput tracking (separate service)

# Resource naming (nouns, not verbs)
GET    /api/v1/campaigns              → list campaigns
GET    /api/v1/campaigns/:id          → get campaign
POST   /api/v1/campaigns              → create campaign
PATCH  /api/v1/campaigns/:id          → partial update
DELETE /api/v1/campaigns/:id          → delete

# Nested resources (careful: max 2 levels deep)
GET    /api/v1/campaigns/:id/metrics  → campaign metrics
GET    /api/v1/leads/:id/activities   → lead timeline

# Action endpoints (when REST breaks down)
POST   /api/v1/leads/:id/score        → trigger rescore
POST   /api/v1/campaigns/:id/sync     → trigger manual sync`}
      </Code>

      <H3>Request / Response Pattern</H3>
      <Code>{`
# All responses follow this envelope
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "per_page": 25,
    "total": 142,
    "request_id": "req_abc123"   ← for debugging
  },
  "error": null
}

# Error shape
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "email is required",
    "details": [
      { "field": "email", "issue": "required" }
    ]
  }
}`}
      </Code>

      <Callout type="cto" title="Why a Response Envelope?">
        Consistent response shapes let your frontend write generic error handlers, loading states, and pagination
        logic once. Without this, every endpoint is a snowflake and every junior dev does it differently.
      </Callout>

      <H3>Event Flow — Campaign Data Sync</H3>
      <Code>{`
User connects Meta Ads account
         │
         ▼
OAuth flow → store access_token + refresh_token (encrypted)
         │
         ▼
Celery beat scheduler fires every 6 hours:
  task: sync_meta_campaigns(workspace_id)
         │
         ▼
Meta API client → fetch campaigns, ad sets, ads
         │
         ├─ Rate limit hit? → exponential backoff + reschedule
         │
         ▼
Normalize to internal schema (MetricSnapshot model)
         │
         ▼
Upsert into PostgreSQL (ON CONFLICT DO UPDATE)
         │
         ▼
Invalidate Redis cache for affected dashboard queries
         │
         ▼
Publish "metrics_updated" event to WebSocket subscribers
         │
         ▼
Frontend dashboard auto-refreshes`}
      </Code>

      <H3>Service Layer Architecture</H3>
      <Code>{`
# backend/app/services/campaign_service.py
# This is how companies structure business logic

class CampaignService:
    def __init__(
        self,
        repo: CampaignRepository,
        cache: RedisCache,
        queue: TaskQueue
    ):
        # Dependency injection → testable, swappable
        self.repo = repo
        self.cache = cache
        self.queue = queue

    async def get_campaign_metrics(
        self,
        workspace_id: UUID,
        campaign_id: UUID,
        date_range: DateRange
    ) -> CampaignMetrics:
        # 1. Check cache first
        cache_key = f"metrics:{workspace_id}:{campaign_id}:{date_range}"
        cached = await self.cache.get(cache_key)
        if cached:
            return CampaignMetrics(**cached)

        # 2. Query database
        raw = await self.repo.get_metrics(
            campaign_id, date_range
        )

        # 3. Compute derived metrics
        metrics = self._compute_derived(raw)

        # 4. Cache result (5 min TTL for live data)
        await self.cache.set(cache_key, metrics.dict(), ttl=300)

        return metrics

    def _compute_derived(self, raw) -> CampaignMetrics:
        # ROAS = revenue / spend
        # CAC = spend / conversions
        # CTR = clicks / impressions
        ...`}
      </Code>

      <Callout type="warn" title="Beginner Mistake #2">
        Calculating ROAS, CAC, and CTR on the fly in the frontend. These should be computed server-side and cached.
        The frontend is for display only — never for business logic.
      </Callout>
    </div>
  ),

  2: () => (
    <div>
      <H2>Phase 2 — Database Design</H2>
      <P>PostgreSQL is the right choice. It gives you JSONB for flexibility, window functions for analytics,
        row-level security for multi-tenancy, and a 30-year track record. ClickHouse comes later for heavy aggregations.</P>

      <H3>Multi-Tenancy Strategy</H3>
      <Callout type="info" title="Design Decision: Shared Schema with org_id">
        Three strategies exist: separate databases per tenant (expensive), separate schemas per tenant (complex migrations),
        or shared schema with tenant ID on every table (recommended). We use shared schema + RLS (Row Level Security)
        in PostgreSQL. Every table has <code>workspace_id</code>. Every query filters by it. PostgreSQL RLS enforces
        this at the DB level, making data leaks structurally impossible.
      </Callout>

      <H3>Core Schema</H3>
      <Code>{`
-- ═══════════════════════════════════════════
-- ORGANIZATIONS & MULTI-TENANCY
-- ═══════════════════════════════════════════

CREATE TABLE organizations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL,       -- URL-safe identifier
  plan          TEXT DEFAULT 'free',        -- free, starter, pro, enterprise
  settings      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE workspaces (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name            TEXT NOT NULL,
  timezone        TEXT DEFAULT 'UTC',
  currency        TEXT DEFAULT 'USD',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           TEXT UNIQUE NOT NULL,
  password_hash   TEXT,                     -- NULL if OAuth-only
  full_name       TEXT,
  avatar_url      TEXT,
  is_verified     BOOLEAN DEFAULT FALSE,
  last_login_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE workspace_members (
  workspace_id  UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  role          TEXT NOT NULL DEFAULT 'viewer',  -- owner, admin, editor, viewer
  invited_at    TIMESTAMPTZ DEFAULT NOW(),
  accepted_at   TIMESTAMPTZ,
  PRIMARY KEY (workspace_id, user_id)
);

-- ═══════════════════════════════════════════
-- AD PLATFORM CONNECTIONS
-- ═══════════════════════════════════════════

CREATE TABLE ad_connections (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id      UUID NOT NULL REFERENCES workspaces(id),
  platform          TEXT NOT NULL,           -- meta, google, tiktok, linkedin
  account_id        TEXT NOT NULL,           -- platform's account ID
  account_name      TEXT,
  access_token      TEXT NOT NULL,           -- encrypted at rest
  refresh_token     TEXT,                    -- encrypted at rest
  token_expires_at  TIMESTAMPTZ,
  scopes            TEXT[],
  sync_status       TEXT DEFAULT 'active',   -- active, error, paused
  last_synced_at    TIMESTAMPTZ,
  error_message     TEXT,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, platform, account_id)
);

-- ═══════════════════════════════════════════
-- CAMPAIGNS & METRICS
-- ═══════════════════════════════════════════

CREATE TABLE campaigns (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID NOT NULL REFERENCES workspaces(id),
  connection_id   UUID NOT NULL REFERENCES ad_connections(id),
  external_id     TEXT NOT NULL,             -- platform's campaign ID
  name            TEXT NOT NULL,
  platform        TEXT NOT NULL,
  status          TEXT,                      -- active, paused, archived
  objective       TEXT,                      -- awareness, conversion, traffic
  daily_budget    NUMERIC(12,2),
  total_budget    NUMERIC(12,2),
  start_date      DATE,
  end_date        DATE,
  raw_data        JSONB,                     -- store full API response
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workspace_id, platform, external_id)
);

CREATE TABLE campaign_metrics (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id   UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  workspace_id  UUID NOT NULL,               -- denormalized for perf
  date          DATE NOT NULL,
  -- spend metrics
  spend         NUMERIC(12,2) DEFAULT 0,
  impressions   BIGINT DEFAULT 0,
  clicks        BIGINT DEFAULT 0,
  -- conversion metrics
  conversions   INTEGER DEFAULT 0,
  revenue       NUMERIC(12,2) DEFAULT 0,
  -- computed (stored for query speed)
  ctr           NUMERIC(8,6),               -- clicks/impressions
  cpc           NUMERIC(8,2),               -- spend/clicks
  cpm           NUMERIC(8,2),               -- spend/impressions*1000
  roas          NUMERIC(8,4),               -- revenue/spend
  cac           NUMERIC(10,2),              -- spend/conversions
  synced_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(campaign_id, date)
);

-- ═══════════════════════════════════════════
-- FUNNEL & TRACKING
-- ═══════════════════════════════════════════

CREATE TABLE sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID NOT NULL REFERENCES workspaces(id),
  anonymous_id    TEXT NOT NULL,             -- cookie-based visitor ID
  user_id         UUID REFERENCES users(id), -- NULL until identified
  ip_address      INET,
  user_agent      TEXT,
  country         TEXT,
  city            TEXT,
  -- UTM parameters
  utm_source      TEXT,
  utm_medium      TEXT,
  utm_campaign    TEXT,
  utm_content     TEXT,
  utm_term        TEXT,
  referrer        TEXT,
  landing_page    TEXT,
  started_at      TIMESTAMPTZ DEFAULT NOW(),
  last_seen_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE events (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id  UUID NOT NULL,
  session_id    UUID REFERENCES sessions(id),
  anonymous_id  TEXT NOT NULL,
  event_name    TEXT NOT NULL,              -- page_view, form_submit, purchase
  properties    JSONB DEFAULT '{}',
  page_url      TEXT,
  occurred_at   TIMESTAMPTZ DEFAULT NOW()
) PARTITION BY RANGE (occurred_at);        -- partition by month for perf

-- ═══════════════════════════════════════════
-- LEADS & CRM
-- ═══════════════════════════════════════════

CREATE TABLE leads (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID NOT NULL REFERENCES workspaces(id),
  email           TEXT,
  phone           TEXT,
  full_name       TEXT,
  company         TEXT,
  job_title       TEXT,
  -- source tracking
  source          TEXT,                     -- meta, google, organic, referral
  utm_campaign    TEXT,
  utm_source      TEXT,
  first_session_id UUID REFERENCES sessions(id),
  -- scoring
  score           INTEGER DEFAULT 0,
  score_grade     TEXT,                     -- A, B, C, D
  score_updated_at TIMESTAMPTZ,
  -- pipeline
  stage           TEXT DEFAULT 'new',       -- new, contacted, qualified, proposal, won, lost
  assigned_to     UUID REFERENCES users(id),
  -- metadata
  properties      JSONB DEFAULT '{}',
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE lead_activities (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id       UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  workspace_id  UUID NOT NULL,
  activity_type TEXT NOT NULL,              -- call, email, note, stage_change, score_change
  content       TEXT,
  metadata      JSONB DEFAULT '{}',
  performed_by  UUID REFERENCES users(id),
  occurred_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE lead_scores (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id       UUID NOT NULL REFERENCES leads(id),
  workspace_id  UUID NOT NULL,
  score         INTEGER NOT NULL,
  components    JSONB NOT NULL,             -- breakdown by scoring dimension
  computed_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ═══════════════════════════════════════════
-- INDEXES (performance critical)
-- ═══════════════════════════════════════════

-- Multi-tenant: every query filters by workspace_id
CREATE INDEX idx_campaigns_workspace       ON campaigns(workspace_id);
CREATE INDEX idx_campaign_metrics_campaign ON campaign_metrics(campaign_id, date DESC);
CREATE INDEX idx_campaign_metrics_workspace ON campaign_metrics(workspace_id, date DESC);
CREATE INDEX idx_events_workspace_time     ON events(workspace_id, occurred_at DESC);
CREATE INDEX idx_events_session            ON events(session_id);
CREATE INDEX idx_leads_workspace           ON leads(workspace_id, created_at DESC);
CREATE INDEX idx_leads_stage               ON leads(workspace_id, stage);
CREATE INDEX idx_sessions_anonymous        ON sessions(anonymous_id);

-- JSONB indexing for properties filtering
CREATE INDEX idx_leads_properties ON leads USING GIN(properties);
CREATE INDEX idx_events_properties ON events USING GIN(properties);`}
      </Code>

      <H3>Why Store Computed Metrics (CTR, ROAS)?</H3>
      <Callout type="info" title="Denormalization for Analytics">
        Database purists will say: "don't store computed values." They're wrong for analytics workloads.
        When you have 5M rows in campaign_metrics and a user asks for "ROAS by day for Q4 across all campaigns",
        you don't want PostgreSQL dividing 5M times per query. Store computed values on write. Recompute only on
        data corrections. This is how Mixpanel, Amplitude, and every analytics company works.
      </Callout>

      <Callout type="warn" title="Partitioning the Events Table">
        The events table will grow to tens of millions of rows. Partition it by month from day one.
        PostgreSQL table partitioning means queries scoped to a date range only scan the relevant partition,
        not the entire table. This is a 10-100x query speed improvement at scale.
      </Callout>
    </div>
  ),

  3: () => (
    <div>
      <H2>Phase 3 — Authentication & Authorization</H2>

      <H3>Auth Architecture</H3>
      <Code>{`
                     ┌─────────────────────┐
                     │   Auth Flow         │
                     └──────────┬──────────┘
                                │
         ┌──────────────────────┼──────────────────────┐
         │                      │                      │
    Email/Pass               OAuth 2.0            Magic Link
    (bcrypt hash)       (Meta, Google, LinkedIn)   (email token)
         │                      │                      │
         └──────────────────────┼──────────────────────┘
                                │
                     ┌──────────▼──────────┐
                     │  JWT Token Pair     │
                     │                     │
                     │  access_token       │  ← 15 min expiry
                     │  refresh_token      │  ← 30 day expiry
                     └──────────┬──────────┘
                                │
                     ┌──────────▼──────────┐
                     │  Token Storage      │
                     │                     │
                     │  access  → memory   │  ← never in localStorage
                     │  refresh → httpOnly │  ← XSS-proof cookie
                     │            cookie   │
                     └─────────────────────┘`}
      </Code>

      <Callout type="danger" title="Security: Never store JWTs in localStorage">
        localStorage is accessible by any JavaScript on the page — including injected XSS scripts.
        Store your access token in memory (React state/context). Store your refresh token in an httpOnly,
        Secure, SameSite=Strict cookie. The browser sends it automatically; JavaScript cannot read it.
      </Callout>

      <H3>RBAC Permission Model</H3>
      <Code>{`
ROLES (ordered by privilege):

owner   → full control, billing, delete workspace
admin   → manage users, connections, settings
editor  → create/edit campaigns, leads, funnels
viewer  → read-only access to all data
analyst → read-only + export permissions

PERMISSION MATRIX:

Resource              owner  admin  editor  viewer  analyst
─────────────────────────────────────────────────────────
workspace.settings     RW     RW     -       -       -
workspace.billing      RW     -      -       -       -
members.invite         RW     RW     -       -       -
ad_connections.manage  RW     RW     -       -       -
campaigns.read         RW     RW     RW      RW      RW
campaigns.write        RW     RW     RW      -       -
leads.read             RW     RW     RW      RW      RW
leads.write            RW     RW     RW      -       -
leads.delete           RW     RW     -       -       -
reports.export         RW     RW     RW      -       RW
ai_insights.view       RW     RW     RW      RW      RW`}
      </Code>

      <H3>FastAPI Auth Implementation</H3>
      <Code>{`
# backend/app/core/security.py

from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
import secrets

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class TokenService:
    SECRET_KEY = settings.SECRET_KEY      # 64 random bytes from env
    ALGORITHM = "HS256"
    ACCESS_TOKEN_EXPIRE = timedelta(minutes=15)
    REFRESH_TOKEN_EXPIRE = timedelta(days=30)

    def create_access_token(self, user_id: str, workspace_id: str, role: str) -> str:
        payload = {
            "sub": user_id,
            "wid": workspace_id,          # workspace claim
            "role": role,                 # role claim
            "type": "access",
            "exp": datetime.utcnow() + self.ACCESS_TOKEN_EXPIRE,
            "iat": datetime.utcnow(),
            "jti": secrets.token_hex(16)  # unique token ID (for revocation)
        }
        return jwt.encode(payload, self.SECRET_KEY, algorithm=self.ALGORITHM)

    def create_refresh_token(self, user_id: str) -> str:
        # Refresh tokens are opaque — stored in DB, not decoded
        token = secrets.token_urlsafe(64)
        # Store hash in refresh_tokens table with expiry
        return token


# Dependency for protected routes
async def require_permission(permission: str):
    async def _checker(
        token: str = Depends(oauth2_scheme),
        db: AsyncSession = Depends(get_db)
    ):
        payload = verify_access_token(token)
        role = payload.get("role")
        if not has_permission(role, permission):
            raise HTTPException(403, "Insufficient permissions")
        return payload
    return _checker

# Usage in route
@router.delete("/leads/{lead_id}")
async def delete_lead(
    lead_id: UUID,
    auth = Depends(require_permission("leads.delete"))
):
    ...`}
      </Code>

      <H3>OAuth Integration (Meta/Google)</H3>
      <Code>{`
Meta OAuth Flow for Ad Account Connection:

1. Frontend: redirect to Meta OAuth URL
   https://www.facebook.com/v18.0/dialog/oauth
   ?client_id={APP_ID}
   &redirect_uri={YOUR_CALLBACK}
   &scope=ads_read,ads_management
   &state={csrf_token}           ← prevent CSRF

2. Meta redirects back with ?code=xxx

3. Backend exchanges code for tokens:
   POST https://graph.facebook.com/v18.0/oauth/access_token
   { code, redirect_uri, client_id, client_secret }

4. Store tokens encrypted (Fernet symmetric encryption):
   from cryptography.fernet import Fernet
   encrypted = fernet.encrypt(access_token.encode())
   # Store encrypted bytes in ad_connections.access_token

5. Celery beat task: check token expiry every hour
   → if expires_in < 24h: refresh proactively
   → update ad_connections.token_expires_at`}
      </Code>
    </div>
  ),

  4: () => (
    <div>
      <H2>Phase 4 — Advertising Platform Integrations</H2>

      <H3>How Ad APIs Work</H3>
      <P>Ad platforms expose REST APIs with OAuth 2.0. You get read access to campaign performance data,
        ad sets, creatives, and audiences. The key challenge is: rate limits, token rotation, data normalization,
        and handling partial failures gracefully.</P>

      <H3>Data Sync Architecture</H3>
      <Code>{`
┌──────────────────────────────────────────────────────────┐
│                  Sync Orchestrator (Celery Beat)         │
│                                                          │
│  Every 6h: sync_all_workspaces()                        │
│    └─ For each active connection:                        │
│         └─ queue task: sync_platform(connection_id)     │
└──────────────────────────────────────────────────────────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
        Meta Ads      Google Ads    TikTok Ads
              │            │            │
    ┌─────────▼────────────▼────────────▼─────────┐
    │           Platform Adapter Layer             │
    │                                              │
    │  class MetaAdapter(BaseAdAdapter):           │
    │    def fetch_campaigns() → List[Campaign]    │
    │    def fetch_metrics(date_range) → Metrics   │
    │    def normalize(raw) → StandardSchema       │
    └──────────────────────┬───────────────────────┘
                           │
                    Normalized data
                           │
              ┌────────────▼────────────┐
              │      Upsert Layer       │
              │  ON CONFLICT DO UPDATE  │
              └────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │   Cache Invalidation    │
              │   WebSocket Notify      │
              └─────────────────────────┘`}
      </Code>

      <H3>Platform Adapter Pattern</H3>
      <Code>{`
# backend/app/integrations/base.py
from abc import ABC, abstractmethod
from dataclasses import dataclass
from datetime import date

@dataclass
class NormalizedCampaign:
    external_id: str
    name: str
    status: str
    spend: float
    impressions: int
    clicks: int
    conversions: int
    date: date
    platform: str

class BaseAdAdapter(ABC):
    """
    Every platform implements this interface.
    This is the Adapter pattern — platforms differ wildly
    in their API shapes. We normalize to one schema.
    """
    def __init__(self, access_token: str):
        self.token = access_token

    @abstractmethod
    async def fetch_campaigns(self) -> list[dict]:
        ...

    @abstractmethod
    async def fetch_metrics(
        self, campaign_ids: list[str], date_range: tuple[date, date]
    ) -> list[NormalizedCampaign]:
        ...

    @abstractmethod
    def normalize(self, raw: dict) -> NormalizedCampaign:
        ...

    async def safe_request(self, url: str, params: dict) -> dict:
        """Rate-limit aware request with exponential backoff"""
        for attempt in range(5):
            try:
                resp = await self.client.get(url, params=params)
                if resp.status_code == 429:
                    wait = 2 ** attempt
                    await asyncio.sleep(wait)
                    continue
                resp.raise_for_status()
                return resp.json()
            except Exception as e:
                if attempt == 4:
                    raise
                await asyncio.sleep(2 ** attempt)


# backend/app/integrations/meta.py
class MetaAdapter(BaseAdAdapter):
    BASE_URL = "https://graph.facebook.com/v18.0"

    async def fetch_metrics(self, campaign_ids, date_range):
        # Meta uses "insights" endpoint with fields param
        # Returns one row per campaign per day
        fields = "spend,impressions,clicks,conversions,date_start"
        params = {
            "fields": fields,
            "time_range": {
                "since": date_range[0].isoformat(),
                "until": date_range[1].isoformat()
            },
            "time_increment": 1,  # daily breakdown
            "access_token": self.token
        }
        raw = await self.safe_request(
            f"{self.BASE_URL}/act_{self.account_id}/insights",
            params
        )
        return [self.normalize(row) for row in raw["data"]]

    def normalize(self, raw: dict) -> NormalizedCampaign:
        actions = {a["action_type"]: a["value"]
                   for a in raw.get("actions", [])}
        return NormalizedCampaign(
            external_id=raw["campaign_id"],
            name=raw.get("campaign_name", ""),
            status=raw.get("effective_status", "UNKNOWN"),
            spend=float(raw.get("spend", 0)),
            impressions=int(raw.get("impressions", 0)),
            clicks=int(raw.get("clicks", 0)),
            conversions=int(actions.get("purchase", 0)),
            date=date.fromisoformat(raw["date_start"]),
            platform="meta"
        )`}
      </Code>

      <H3>Rate Limits by Platform</H3>
      <Code>{`
Platform       Rate Limit                 Strategy
─────────────────────────────────────────────────────────
Meta Ads       200 calls/hour/token       Batch requests, use bulk insights API
Google Ads     10,000 ops/day             Use reports API, cache results
TikTok Ads     100 calls/minute           Queue with delay between calls
LinkedIn Ads   500 calls/day              Strict scheduling, alert near limit

UNIVERSAL RULES:
1. Never retry immediately on 429 — exponential backoff
2. Log every rate limit hit to Sentry
3. Alert when hitting 80% of daily quota
4. Store raw API responses in JSONB — you'll need them later
5. Idempotent writes (upsert, not insert) — syncs run multiple times`}
      </Code>

      <Callout type="cto" title="Store Raw Responses">
        Always store the full raw API response in a JSONB column alongside your normalized data.
        Ad platforms add new fields constantly. You'll want historical raw data when you add new
        features. Disk is cheap. Re-fetching 6 months of Meta data is expensive (rate limits + time).
      </Callout>
    </div>
  ),

  5: () => (
    <div>
      <H2>Phase 5 — Funnel Tracking System</H2>

      <H3>What You're Building</H3>
      <P>A first-party event collection system. Similar to Segment, Mixpanel, or PostHog — but yours.
        Every page view, form submission, click, and conversion flows through a single tracking pipeline.</P>

      <H3>Tracking Architecture</H3>
      <Code>{`
User's Browser
     │
     │  1. Page loads → JS snippet initializes
     │  2. Sets anonymous_id cookie (UUID, 1 year)
     │  3. Reads UTM params from URL
     │  4. Sends events to ingest API
     │
     ▼
┌─────────────────────────────────────────┐
│  Tracking Snippet (client-side JS)      │
│                                         │
│  window.growthOS = {                    │
│    track(event, props) { ... },         │
│    identify(userId, traits) { ... },    │
│    page(name, props) { ... }            │
│  }                                      │
└─────────────────────────────────────────┘
     │
     │  POST /ingest/event
     │  { event, properties, anonymous_id, timestamp }
     ▼
┌─────────────────────────────────────────┐
│  Ingest API (lightweight FastAPI)       │
│  - No auth required (public endpoint)  │
│  - Validate schema minimally           │
│  - Write to Redis stream immediately   │
│  - Return 200 instantly (fire&forget)  │
└─────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│  Redis Stream (growthOS:events)         │
│  Consumer group: event-processors      │
└─────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│  Celery Worker: process_event()         │
│  - Session resolution                  │
│  - Identity stitching                  │
│  - UTM attribution                     │
│  - Funnel stage detection              │
│  - Write to PostgreSQL events table    │
│  - Update lead score if applicable     │
└─────────────────────────────────────────┘`}
      </Code>

      <H3>Tracking Snippet</H3>
      <Code>{`
<!-- Add to every page of customer's site -->
<script>
(function(w, d, k) {
  w._gos = w._gos || { q: [], track: function(e, p) { this.q.push(['track', e, p]); },
    identify: function(id, t) { this.q.push(['identify', id, t]); } };

  // Anonymous ID from cookie (persistent across sessions)
  function getAnonymousId() {
    let id = getCookie('_gos_id');
    if (!id) {
      id = crypto.randomUUID();
      setCookie('_gos_id', id, 365);
    }
    return id;
  }

  // Parse UTM params from URL
  function getUtmParams() {
    const params = new URLSearchParams(location.search);
    return {
      utm_source: params.get('utm_source'),
      utm_medium: params.get('utm_medium'),
      utm_campaign: params.get('utm_campaign'),
      utm_content: params.get('utm_content'),
      utm_term: params.get('utm_term'),
    };
  }

  // Send event to ingest API
  async function send(type, payload) {
    await fetch('https://ingest.yourdomain.com/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        workspace_id: k,                 // injected at snippet load
        type,
        anonymous_id: getAnonymousId(),
        ...payload,
        ...getUtmParams(),
        page_url: location.href,
        referrer: document.referrer,
        timestamp: new Date().toISOString()
      }),
      keepalive: true                    // fires even on page unload
    });
  }

  // Auto page view
  send('page_view', { title: document.title });

  // Load queued calls
  w._gos.track = (e, p) => send('track', { event: e, properties: p });
  w._gos.identify = (id, t) => send('identify', { user_id: id, traits: t });
})(window, document, 'YOUR_WORKSPACE_ID');
</script>`}
      </Code>

      <H3>Attribution Logic</H3>
      <Code>{`
ATTRIBUTION MODELS:

First Touch:
  Lead came from → first UTM source ever seen for this anonymous_id
  Use case: which channel DISCOVERS customers?

Last Touch:
  Lead came from → most recent UTM source before conversion
  Use case: which channel CLOSES customers?
  Problem: overvalues retargeting (last to touch is often a retarget ad)

Linear Multi-Touch:
  Credit split equally across all touchpoints
  [Meta → Google → Direct] = 33% / 33% / 33%

Time-Decay Multi-Touch:
  More recent touches get more credit
  [Meta(7d ago)=10%, Google(2d ago)=30%, Direct(today)=60%]
  Use case: shorter sales cycles

Data-Driven (requires 1000+ conversions):
  ML model assigns credit based on which touchpoints correlate
  with conversion probability. How Google Ads & Meta actually work.

IMPLEMENTATION:

sessions table stores UTM per session.
When a lead converts, query all sessions for that anonymous_id.
Compute credit split based on selected model.
Store attribution in leads.properties JSONB.`}
      </Code>

      <H3>Identity Resolution</H3>
      <Code>{`
PROBLEM: Same user, different devices/browsers = different anonymous_ids

SOLUTION: Identity stitching on the identify() call

When user submits email form:
  1. Call identify(user_id, { email: "john@example.com" })
  2. Ingest API creates/finds lead record for that email
  3. Update sessions: SET user_id = lead.id
     WHERE anonymous_id = current_anonymous_id
  4. Now ALL historical events for this anonymous_id
     are linked to this lead
  5. This retroactively builds their full journey`}
      </Code>
    </div>
  ),

  6: () => (
    <div>
      <H2>Phase 6 — Lead Scoring Engine</H2>

      <H3>What Lead Scoring Actually Is</H3>
      <P>Lead scoring is a number (0-100) representing the probability that a lead will convert.
        CRMs like Salesforce charge $150/user/month partly because of their scoring models.
        You're going to build one from scratch.</P>

      <H3>Scoring Architecture</H3>
      <Code>{`
┌──────────────────────────────────────────────────────────┐
│                  Score Components                        │
│                                                          │
│  Demographic Score (max 30 pts)                         │
│  ├─ Job title match         → 0-15 pts                  │
│  ├─ Company size match      → 0-10 pts                  │
│  └─ Industry match          → 0-5 pts                   │
│                                                          │
│  Behavioral Score (max 50 pts)                          │
│  ├─ Pricing page visit      → +10 pts                   │
│  ├─ Demo request            → +25 pts                   │
│  ├─ Email opened            → +3 pts                    │
│  ├─ Feature page visit      → +5 pts                    │
│  ├─ >3 visits in 7d         → +10 pts                   │
│  └─ Downloaded case study   → +8 pts                    │
│                                                          │
│  Engagement Score (max 20 pts)                          │
│  ├─ Email reply             → +10 pts                   │
│  ├─ Responded to outreach   → +15 pts                   │
│  └─ Attended webinar        → +10 pts (capped at 20)    │
│                                                          │
│  Decay: -2 pts per week inactive (floor: 0)             │
└──────────────────────────────────────────────────────────┘
              │
              ▼
     Total Score = min(100, Σ components - decay)
              │
              ▼
     Grade: A (>80) · B (60-79) · C (40-59) · D (<40)`}
      </Code>

      <H3>Rules Engine Implementation</H3>
      <Code>{`
# backend/app/services/scoring/engine.py

from dataclasses import dataclass
from datetime import datetime, timedelta

@dataclass
class ScoringRule:
    name: str
    dimension: str              # demographic, behavioral, engagement
    points: int
    max_fires: int = 1          # prevent stacking (e.g., pricing page)
    condition: callable = None  # function(lead, events) -> bool

# Configurable rules (stored in DB or config file)
DEFAULT_RULES = [
    ScoringRule("pricing_page_view", "behavioral", 10,
        condition=lambda l, e: any(
            ev["event_name"] == "page_view" and
            "/pricing" in ev["properties"].get("page_url", "")
            for ev in e
        )
    ),
    ScoringRule("demo_request", "behavioral", 25,
        condition=lambda l, e: any(
            ev["event_name"] == "demo_requested" for ev in e
        )
    ),
    ScoringRule("job_title_match", "demographic", 15,
        condition=lambda l, e:
            any(title in (l.job_title or "").lower()
                for title in ["vp", "director", "head of", "cmo", "ceo"])
    ),
]

class LeadScoringEngine:
    def __init__(self, rules: list[ScoringRule] = DEFAULT_RULES):
        self.rules = rules

    async def score_lead(
        self,
        lead: Lead,
        events: list[dict],
        fired_rule_ids: set[str]
    ) -> tuple[int, dict]:
        components = {}
        total = 0

        for rule in self.rules:
            # Skip if max_fires exceeded
            fire_count = fired_rule_ids.get(rule.name, 0)
            if fire_count >= rule.max_fires:
                continue

            if rule.condition(lead, events):
                pts = rule.points
                components[rule.name] = pts
                total += pts

        # Apply decay
        decay = self._compute_decay(lead.score_updated_at)
        total = max(0, total - decay)

        return min(100, total), components

    def _compute_decay(self, last_updated: datetime) -> int:
        if not last_updated:
            return 0
        weeks_inactive = (datetime.utcnow() - last_updated).days // 7
        return weeks_inactive * 2  # -2 pts/week`}
      </Code>

      <H3>Event-Driven Scoring</H3>
      <Code>{`
# When ANY event arrives for a lead, trigger rescore

# backend/app/workers/scoring.py (Celery task)

@celery_app.task(
    bind=True,
    max_retries=3,
    acks_late=True            # don't ack until task succeeds
)
async def rescore_lead(self, lead_id: str, workspace_id: str):
    try:
        lead = await repo.get_lead(lead_id)
        events = await repo.get_lead_events(lead_id, days=90)
        fired_rules = await repo.get_fired_rules(lead_id)

        engine = LeadScoringEngine()
        new_score, components = await engine.score_lead(
            lead, events, fired_rules
        )

        # Persist score
        await repo.update_lead_score(lead_id, new_score, components)

        # Log score change activity
        if abs(new_score - lead.score) >= 5:    # only log significant changes
            await repo.add_activity(lead_id, "score_change", {
                "old_score": lead.score,
                "new_score": new_score,
                "delta": new_score - lead.score,
                "components": components
            })

    except Exception as exc:
        raise self.retry(exc=exc, countdown=60)`}
      </Code>

      <Callout type="cto" title="Predictive Scoring (Next Level)">
        Once you have 500+ converted leads, train a logistic regression model on behavioral features
        (pages visited, time on site, session count, email opens) to predict conversion probability.
        Feature importance from the model will tell you WHICH behaviors actually predict sales.
        This is what HubSpot's "AI-powered scoring" actually does under the hood.
      </Callout>
    </div>
  ),

  7: () => (
    <div>
      <H2>Phase 7 — Dashboard & Analytics Layer</H2>

      <H3>Dashboard Architecture</H3>
      <Code>{`
REQUEST FLOW:

User loads Executive Dashboard
         │
         ▼
Next.js page → React Query fetch with SWR
         │
         ▼
GET /api/v1/dashboards/executive?from=2024-01-01&to=2024-03-31
         │
         ▼
FastAPI route → DashboardService
         │
         ├─── Check Redis cache (TTL: 5 min for live, 1hr for historical)
         │    Cache hit → return immediately
         │
         ├─── Cache miss → PostgreSQL aggregation query
         │    (pre-aggregated materialized views where possible)
         │
         ▼
Response: { spend_total, roas_avg, leads_count, cac, ... }
         │
         ▼
Frontend: Recharts renders charts
         │  (React Query auto-refetches every 5 min)
         ▼
WebSocket: push "metrics_updated" when sync completes
         → React Query invalidates cache → refetch`}
      </Code>

      <H3>Aggregation Strategy</H3>
      <Code>{`
-- Option 1: Real-time query (works up to ~1M rows)
SELECT
  DATE_TRUNC('day', cm.date) as day,
  SUM(cm.spend) as total_spend,
  SUM(cm.impressions) as total_impressions,
  SUM(cm.clicks) as total_clicks,
  SUM(cm.conversions) as total_conversions,
  ROUND(SUM(cm.revenue) / NULLIF(SUM(cm.spend), 0), 2) as roas,
  ROUND(SUM(cm.spend) / NULLIF(SUM(cm.conversions), 0), 2) as cac
FROM campaign_metrics cm
JOIN campaigns c ON c.id = cm.campaign_id
WHERE cm.workspace_id = $1
  AND cm.date BETWEEN $2 AND $3
GROUP BY 1
ORDER BY 1 DESC;

-- Option 2: Materialized view (for heavy dashboards)
CREATE MATERIALIZED VIEW daily_workspace_metrics AS
SELECT
  workspace_id,
  date,
  platform,
  SUM(spend) as spend,
  SUM(impressions) as impressions,
  SUM(clicks) as clicks,
  SUM(conversions) as conversions,
  SUM(revenue) as revenue
FROM campaign_metrics
JOIN campaigns USING (id)
GROUP BY 1, 2, 3;

-- Refresh every hour via Celery beat
CREATE UNIQUE INDEX ON daily_workspace_metrics(workspace_id, date, platform);
-- REFRESH MATERIALIZED VIEW CONCURRENTLY daily_workspace_metrics;`}
      </Code>

      <H3>Caching Strategy</H3>
      <Code>{`
CACHE KEY DESIGN:
  dashboard:{workspace_id}:{dashboard_type}:{date_from}:{date_to}

TTL RULES:
  Today's data       → 5 minutes   (frequently updated)
  Last 7 days        → 15 minutes
  Last 30 days       → 1 hour
  Historical (>30d)  → 6 hours     (rarely changes)
  Real-time metrics  → 60 seconds  (WebSocket pushes)

CACHE INVALIDATION:
  When ad sync completes → delete all keys for that workspace
  When lead score changes → delete lead dashboard keys
  On manual refresh → delete + recompute synchronously

REDIS KEY PATTERN:
  SET dashboard:ws123:executive:2024-01-01:2024-03-31 {json} EX 3600
  DEL dashboard:ws123:*     ← invalidate all dashboard caches for workspace`}
      </Code>

      <H3>Frontend Chart Architecture</H3>
      <Code>{`
// Recharts + React Query pattern

// hooks/useExecutiveDashboard.ts
export function useExecutiveDashboard(dateRange: DateRange) {
  return useQuery({
    queryKey: ['dashboard', 'executive', dateRange],
    queryFn: () => api.get('/dashboards/executive', { params: dateRange }),
    staleTime: 5 * 60 * 1000,        // 5 min before refetch
    gcTime: 30 * 60 * 1000,          // keep in memory 30 min
    refetchInterval: 5 * 60 * 1000,  // auto-refresh every 5 min
    refetchOnWindowFocus: false,      // don't refetch on tab switch
  });
}

// Dashboard component
export function ExecutiveDashboard() {
  const [dateRange, setDateRange] = useState(last30Days());
  const { data, isLoading, error } = useExecutiveDashboard(dateRange);

  // Skeleton loading (not spinner — shows structure immediately)
  if (isLoading) return <DashboardSkeleton />;

  return (
    <div>
      <KPICards data={data.kpis} />
      <SpendTrendChart data={data.daily_metrics} />
      <ChannelBreakdownChart data={data.by_platform} />
      <FunnelChart data={data.funnel} />
    </div>
  );
}`}
      </Code>
    </div>
  ),

  8: () => (
    <div>
      <H2>Phase 8 — AI Intelligence Layer</H2>

      <H3>Where AI Genuinely Adds Value</H3>
      <Callout type="success" title="High-value AI use cases">
        <strong>Anomaly detection</strong> — spend spike at 3am, CTR drop on a campaign, unusual conversion rate.
        Rules-based anomaly detection is brittle. LLMs can contextualize: "Your CPM increased 40% — this is consistent
        with iOS 17 attribution changes affecting Meta CPMs industry-wide."<br/><br/>
        <strong>Natural language insights</strong> — "Summarize this campaign's last 30 days."
        Takes 5 lines of code and adds enormous perceived value.<br/><br/>
        <strong>Lead quality prediction</strong> — given a lead's behavior, predict conversion probability.
      </Callout>

      <Callout type="warn" title="Where AI Is Overrated">
        Don't use AI to replace clear analytics. If ROAS is 3.2x, show 3.2x.
        Don't ask AI to compute ROAS — it can hallucinate math.
        AI adds value in interpretation, not computation.
      </Callout>

      <H3>AI Architecture</H3>
      <Code>{`
┌────────────────────────────────────────────────────────┐
│              AI Intelligence Service                   │
│                                                        │
│  Triggered by:                                         │
│  - Daily Celery beat (overnight insight generation)    │
│  - User request (on-demand analysis)                   │
│  - Anomaly alert (reactive insight)                    │
└──────────────────────┬─────────────────────────────────┘
                       │
         ┌─────────────┼──────────────┐
         │             │              │
    Anomaly       Campaign        Lead Quality
    Detection     Summary         Prediction
         │             │              │
┌────────▼─────────────▼──────────────▼────────┐
│           Data Preparation Layer              │
│                                               │
│  NEVER send raw DB records to AI              │
│  Summarize first: "Campaign X: spend $5200,   │
│  ROAS 2.1x, -15% vs last week"               │
│  Keep context window lean → cheaper + faster  │
└──────────────────────┬────────────────────────┘
                       │
              Anthropic / OpenAI API
                       │
              Structured JSON response
                       │
              Store in ai_insights table
                       │
              Surface in dashboard`}
      </Code>

      <H3>Anomaly Detection</H3>
      <Code>{`
# backend/app/services/ai/anomaly_detector.py

class AnomalyDetector:
    """
    Statistical anomaly detection first (no LLM needed for detection).
    LLM only for EXPLAINING the anomaly.
    """

    def detect_metric_anomaly(
        self,
        metric_history: list[float],    # last 30 days
        current_value: float
    ) -> AnomalyResult | None:
        # Simple Z-score method
        mean = statistics.mean(metric_history)
        std = statistics.stdev(metric_history)

        if std == 0:
            return None

        z_score = (current_value - mean) / std

        if abs(z_score) > 2.5:          # 2.5 std deviations from mean
            return AnomalyResult(
                metric=metric_name,
                current=current_value,
                expected=mean,
                z_score=z_score,
                direction="above" if z_score > 0 else "below",
                severity="high" if abs(z_score) > 3.5 else "medium"
            )
        return None

    async def explain_anomaly(
        self,
        anomaly: AnomalyResult,
        campaign_context: dict
    ) -> str:
        """Use LLM only to EXPLAIN the anomaly, not detect it"""
        prompt = f"""
        You are a senior paid media analyst.

        Campaign: {campaign_context['name']}
        Platform: {campaign_context['platform']}

        Anomaly detected:
        Metric: {anomaly.metric}
        Current value: {anomaly.current}
        Expected (30-day avg): {anomaly.expected}
        Standard deviations from mean: {anomaly.z_score:.1f}
        Direction: {anomaly.direction}

        Recent context:
        - Total spend: ${campaign_context['spend_30d']}
        - ROAS trend: {campaign_context['roas_trend']}
        - Campaign age: {campaign_context['age_days']} days

        In 2-3 sentences, explain what likely caused this anomaly
        and what action the marketer should consider.
        Be specific. Do not hedge excessively.
        """
        response = await anthropic_client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=300,
            messages=[{"role": "user", "content": prompt}]
        )
        return response.content[0].text`}
      </Code>

      <H3>Cost Optimization</H3>
      <Code>{`
INFERENCE COST STRATEGY:

1. Batching: Generate insights for all campaigns in one nightly
   run, not on every page load

2. Caching: Store AI insights in ai_insights table with expires_at.
   Don't regenerate if insight is < 24h old.

3. Prompt compression: Summarize data before sending to API.
   Don't send 1000 rows — send aggregated stats.

4. Model tiering:
   - Haiku: anomaly explanations (cheap, fast)
   - Sonnet: campaign summaries (medium)
   - Opus: strategic recommendations (expensive, rare)

5. User-triggered only for expensive operations:
   "Generate full campaign strategy" → user clicks button,
   sees "Analyzing..." → billed clearly if on paid plan`}
      </Code>
    </div>
  ),

  9: () => (
    <div>
      <H2>Phase 9 — DevOps & Deployment</H2>

      <H3>Docker Architecture</H3>
      <Code>{`
# docker-compose.prod.yml

version: '3.9'
services:

  nginx:
    image: nginx:alpine
    ports: ["80:80", "443:443"]
    volumes:
      - ./infra/nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./certbot/conf:/etc/letsencrypt
    depends_on: [frontend, backend, ingest]

  frontend:
    build: ./frontend
    environment:
      - NEXT_PUBLIC_API_URL=https://api.yourdomain.com
    restart: unless-stopped

  backend:
    build: ./backend
    environment:
      - DATABASE_URL=postgresql://...
      - REDIS_URL=redis://redis:6379
      - SECRET_KEY=${SECRET_KEY}
    depends_on: [postgres, redis]
    restart: unless-stopped

  ingest:
    build: ./ingest
    environment:
      - REDIS_URL=redis://redis:6379
    restart: unless-stopped

  celery_worker:
    build: ./backend
    command: celery -A app.workers worker --loglevel=info
    depends_on: [redis, postgres]
    restart: unless-stopped

  celery_beat:
    build: ./backend
    command: celery -A app.workers beat --loglevel=info
    depends_on: [redis]
    restart: unless-stopped

  postgres:
    image: postgres:16
    volumes:
      - pgdata:/var/lib/postgresql/data
    environment:
      - POSTGRES_DB=growthOS
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redisdata:/data
    restart: unless-stopped

  prometheus:
    image: prom/prometheus
    volumes:
      - ./infra/prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports: ["3001:3000"]
    depends_on: [prometheus]

volumes:
  pgdata:
  redisdata:`}
      </Code>

      <H3>Nginx Configuration</H3>
      <Code>{`
# infra/nginx/nginx.conf

upstream backend { server backend:8000; }
upstream ingest  { server ingest:8001; }
upstream frontend { server frontend:3000; }

server {
    listen 443 ssl;
    server_name yourdomain.com;

    # Route tracking traffic to ingest (no logging for privacy)
    location /ingest/ {
        proxy_pass http://ingest;
        access_log off;               # don't log tracking events
        proxy_read_timeout 5s;        # fast timeout for tracking
    }

    # API backend
    location /api/ {
        proxy_pass http://backend;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Request-ID $request_id;

        # Rate limiting
        limit_req zone=api_limit burst=20 nodelay;
    }

    # WebSocket
    location /ws/ {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # Frontend
    location / {
        proxy_pass http://frontend;
    }
}`}
      </Code>

      <H3>CI/CD Pipeline</H3>
      <Code>{`
# .github/workflows/deploy.yml

name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run backend tests
        run: cd backend && pytest tests/ --cov=app
      - name: Run frontend tests
        run: cd frontend && npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to VPS
        uses: appleboy/ssh-action@v1
        with:
          host: $\{{ secrets.VPS_HOST }}
          key: $\{{ secrets.VPS_KEY }}
          script: |
            cd /opt/growthOS
            git pull origin main
            docker compose -f docker-compose.prod.yml build
            docker compose -f docker-compose.prod.yml up -d --no-deps backend frontend
            # Zero-downtime: only restart changed services
            docker compose exec backend alembic upgrade head  # run migrations
            docker system prune -f   # clean old images`}
      </Code>

      <H3>Security Hardening</H3>
      <Code>{`
PRODUCTION SECURITY CHECKLIST:

✓ Secrets in environment variables, never in code
✓ Tokens encrypted at rest (Fernet/AES-256)
✓ PostgreSQL: no public network access (internal only)
✓ Redis: no public network access (auth password set)
✓ Nginx: security headers (HSTS, CSP, X-Frame-Options)
✓ Rate limiting on all public endpoints
✓ JWT secret: 64 random bytes (not a password)
✓ Database: principle of least privilege (app user ≠ superuser)
✓ Backups: automated daily pg_dump to encrypted S3
✓ SSH: key-based auth only, no password auth
✓ Firewall: only 80/443/22 open (UFW rules)
✓ Sentry: error monitoring (no PII in error messages)
✓ All logs: structured JSON format (ELK or Loki)`}
      </Code>
    </div>
  ),

  10: () => (
    <div>
      <H2>Phase 10 — Scaling Strategy</H2>

      <H3>Bottleneck Map</H3>
      <Code>{`
CURRENT STATE (1-50 customers):
  All services on single VPS
  PostgreSQL handles everything
  Redis for caching
  Celery with 4 workers

FIRST BOTTLENECK (~50-200 customers):
  Problem: Celery workers maxed during nightly ad syncs
  Solution: Dedicated worker VPS + increase concurrency
  Cost: +$20/month

SECOND BOTTLENECK (~200-500 customers):
  Problem: PostgreSQL query time on campaign_metrics (100M+ rows)
  Solution: 
    1. Materialized views for dashboard queries
    2. Partition events table by month (already designed in)
    3. PgBouncer connection pooling
    4. Read replica for analytics queries
  Cost: +$50/month

THIRD BOTTLENECK (~500-2000 customers):
  Problem: Redis memory, tracking ingest throughput
  Solution:
    1. Redis Cluster or Upstash
    2. Kafka/Redpanda for event streaming (replace Redis streams)
    3. ClickHouse for analytics queries (PostgreSQL for OLTP)
  Cost: +$200/month

FOURTH BOTTLENECK (2000+ customers):
  Problem: Single PostgreSQL primary
  Solution: Citus (PostgreSQL sharding) or move to PlanetScale
  Consider: Neon (serverless PostgreSQL) for multi-tenant isolation
  Cost: Significant — justify with revenue first`}
      </Code>

      <H3>ClickHouse Migration Path</H3>
      <Code>{`
WHEN to add ClickHouse:
  - Dashboard query time > 2 seconds
  - campaign_metrics > 50M rows
  - Events table > 500M rows

HOW:
  1. Keep PostgreSQL as source of truth (OLTP)
  2. Replicate campaign_metrics → ClickHouse (nightly ETL)
  3. Replicate events → ClickHouse (real-time via Kafka)
  4. Dashboard queries → ClickHouse (100x faster aggregations)
  5. CRUD operations → PostgreSQL

ClickHouse aggregation that takes 0.1s vs PostgreSQL 15s:
  SELECT
    toDate(occurred_at) as day,
    count() as event_count,
    uniqExact(anonymous_id) as unique_visitors
  FROM events
  WHERE workspace_id = 'xxx'
    AND occurred_at >= today() - 30
  GROUP BY day
  ORDER BY day DESC`}
      </Code>

      <H3>Multi-Tenant Cost Optimization</H3>
      <Code>{`
PLAN-BASED FEATURE GATING:

Free:
  - 1 ad connection
  - 30-day data retention
  - Basic dashboards
  - No AI insights
  - Sync every 24h

Starter ($49/mo):
  - 3 ad connections
  - 90-day retention
  - All dashboards
  - AI summaries (10/month)
  - Sync every 6h

Pro ($149/mo):
  - Unlimited connections
  - 1-year retention
  - AI anomaly detection
  - Predictive lead scoring
  - Sync every 1h
  - API access

WHY THIS MATTERS ARCHITECTURALLY:
  Sync frequency = direct infrastructure cost
  AI inference = direct API cost
  Data retention = direct storage cost
  Gate features by plan → protect margins at scale`}
      </Code>

      <Callout type="cto" title="The Real Scaling Secret">
        Most platforms don't fail because of technical scaling. They fail because the unit economics
        break before they get enough customers to optimize. Design your infrastructure costs to grow
        sublinearly with customer count. That means aggressive caching, smart sync scheduling (stagger
        across the hour, not all at :00), and metered AI usage. Your infrastructure should be 10-15% of
        revenue, not 40%.
      </Callout>

      <H3>Observability Stack</H3>
      <Code>{`
METRICS (Prometheus + Grafana):
  - API response time (p50, p95, p99)
  - Celery task queue depth
  - Ad sync success/failure rate
  - Cache hit ratio
  - PostgreSQL query time

ERRORS (Sentry):
  - All unhandled exceptions
  - API 5xx errors
  - Celery task failures
  - Integration errors (Meta API down, etc.)

LOGS (Structured JSON → Loki or CloudWatch):
  {
    "timestamp": "2024-01-15T10:23:45Z",
    "level": "error",
    "service": "ad_sync",
    "workspace_id": "ws123",
    "platform": "meta",
    "error": "rate_limit_exceeded",
    "retry_at": "2024-01-15T10:30:00Z"
  }

ALERTS (PagerDuty / Slack):
  - Celery queue depth > 1000 for > 5 min
  - Any service restart loop
  - Database connection pool exhausted
  - AI API error rate > 5%
  - Sync failure for any workspace > 24h`}
      </Code>
    </div>
  ),
};

// ─── PHASE 11–13 CONTENT ─────────────────────────────────────────────────────

Object.assign(CONTENT, {
  11: () => (
    <div>
      <H2>Phase 11 — Pricing Model Design</H2>
      <P>
        Pricing is a product decision, not a finance decision. It signals who your product is for,
        determines which features you build, and sets the ceiling on your revenue per customer.
        Most solo founders underprice by 3–5x because they anchor on cost, not on value delivered.
      </P>

      <Callout type="cto" title="CTO Mindset: Price on Value, Not Cost">
        If your platform saves a marketing team 10 hours/week and those hours cost $50/hr, you're
        delivering $2,000/month in value. Charging $49/month means you're capturing 2.5% of value
        created. Enterprise SaaS benchmarks: capture 10–30% of value delivered. Your pricing floor
        is infrastructure cost. Your pricing ceiling is willingness to pay. Everything in between
        is a positioning decision.
      </Callout>

      <H3>Pricing Architecture: The 3-Tier Model</H3>
      <Code>{`
┌─────────────────────────────────────────────────────────────────┐
│                      PRICING TIERS                              │
├──────────────────┬──────────────────┬───────────────────────────┤
│   STARTER        │   PRO            │   ENTERPRISE              │
│   $79/mo         │   $249/mo        │   $799+/mo                │
├──────────────────┼──────────────────┼───────────────────────────┤
│ 1 workspace      │ 3 workspaces     │ Unlimited workspaces      │
│ 2 ad connections │ 10 connections   │ Unlimited connections     │
│ 3 users          │ 10 users         │ Unlimited users + SSO     │
│ 90-day data      │ 1-year data      │ Unlimited data retention  │
│ Basic dashboards │ All dashboards   │ Custom dashboards         │
│ Sync every 24h   │ Sync every 1h    │ Sync every 15 min         │
│ No AI insights   │ 50 AI/month      │ Unlimited AI + custom AI  │
│ Email support    │ Priority support │ Dedicated CSM             │
└──────────────────┴──────────────────┴───────────────────────────┘

Annual discount: 20% off (2.4 months free)
→ Starter: $758/yr  (vs $948 monthly)
→ Pro:     $2,390/yr (vs $2,988 monthly)
→ Enterprise: $7,670/yr (vs $9,588 monthly)`}
      </Code>

      <H3>Usage-Based Limits (Metered Billing)</H3>
      <P>
        Pure flat-rate pricing leaves money on the table from power users and creates
        churn risk from low-usage customers who feel they're overpaying. Hybrid model:
        flat base + overage charges for high-usage dimensions.
      </P>
      <Code>{`
METERED DIMENSIONS:

1. Ad Spend Under Management (AUM)
   Why: Bigger spenders get more value → price correlates with value
   Implementation:
     Starter:    up to $50K AUM included
     Pro:        up to $500K AUM included
     Enterprise: $500K+ → $0.02 per $100 additional AUM

2. AI Insight Credits
   Why: Direct inference cost, easy to understand
   Implementation:
     Starter:    0 credits (upsell hook)
     Pro:        50 credits/month ($0.50/credit overage)
     Enterprise: Unlimited

3. Events Tracked
   Why: Tracking volume = infrastructure cost
   Implementation:
     Starter:    500K events/month
     Pro:        10M events/month
     Enterprise: Unlimited (custom)

DATABASE SCHEMA for usage tracking:
  workspace_usage (
    workspace_id,
    period_start,
    period_end,
    events_count,
    ai_credits_used,
    aum_dollars,
    overage_events,
    overage_ai_credits,
    overage_amount_cents
  )`}
      </Code>

      <H3>Pricing Psychology & Positioning</H3>
      <Code>{`
ANCHORING: Always show the highest tier first (right to left layout)
  Enterprise → Pro → Starter
  Most users anchor on Enterprise price, making Pro feel cheap.

DECOY PRICING: Pro tier is your actual target
  Starter is positioned to be "obviously limited"
  Enterprise is positioned to be "more than most need"
  Pro is the Goldilocks tier → this is where 70% of revenue comes from

ANNUAL UPSELL: Present annual pricing as the default
  "Save 20% with annual" shown prominently
  Monthly billing presented as "flexible" (not recommended)
  Annual customers churn 3–4x less than monthly customers

FEATURE GATING STRATEGY:
  ✓ Gate features that signal growth (more connections, more users)
  ✓ Gate AI — it's sexy, easy to upsell, and has real COGS
  ✗ Don't gate core value (dashboards) — free plan must be genuinely useful
  ✗ Don't gate by user count only — teams bypass this by sharing logins

TRIAL STRATEGY:
  14-day free trial, no credit card required (removes friction)
  Day 7: check-in email from "founder" (you)
  Day 12: upgrade prompt with specific feature they used most
  Day 14: trial ends → downgrade to read-only (don't delete data)
  Day 21: "Your data is still here" re-engagement email`}
      </Code>

      <H3>Plan Enforcement in Code</H3>
      <Code>{`
# backend/app/core/plan_limits.py

from enum import Enum
from dataclasses import dataclass

@dataclass
class PlanLimits:
    workspaces: int
    ad_connections: int
    users: int
    data_retention_days: int
    sync_interval_hours: int
    ai_credits_monthly: int
    events_monthly: int
    aum_dollars: int

PLAN_LIMITS = {
    "free": PlanLimits(
        workspaces=1, ad_connections=1, users=1,
        data_retention_days=30, sync_interval_hours=24,
        ai_credits_monthly=0, events_monthly=100_000,
        aum_dollars=0
    ),
    "starter": PlanLimits(
        workspaces=1, ad_connections=2, users=3,
        data_retention_days=90, sync_interval_hours=24,
        ai_credits_monthly=0, events_monthly=500_000,
        aum_dollars=50_000
    ),
    "pro": PlanLimits(
        workspaces=3, ad_connections=10, users=10,
        data_retention_days=365, sync_interval_hours=1,
        ai_credits_monthly=50, events_monthly=10_000_000,
        aum_dollars=500_000
    ),
    "enterprise": PlanLimits(
        workspaces=999, ad_connections=999, users=999,
        data_retention_days=9999, sync_interval_hours=0,  # realtime
        ai_credits_monthly=9999, events_monthly=999_000_000,
        aum_dollars=999_000_000
    ),
}

# Dependency used in API routes
async def check_plan_limit(resource: str, org_id: str, db):
    org = await db.get(Organization, org_id)
    limits = PLAN_LIMITS[org.plan]
    current = await get_current_usage(resource, org_id, db)

    limit_value = getattr(limits, resource)
    if current >= limit_value:
        raise HTTPException(
            status_code=402,
            detail={
                "code": "PLAN_LIMIT_REACHED",
                "resource": resource,
                "current": current,
                "limit": limit_value,
                "upgrade_url": f"/settings/billing"
            }
        )`}
      </Code>

      <Callout type="warn" title="Beginner Mistake: Checking Limits at Write Time Only">
        Check plan limits at every write operation AND surface them in the UI before the user hits
        the wall. Nothing kills conversion like a user building a workflow and hitting a wall at step 5.
        Show a progress bar: "3 of 10 ad connections used." Users upgrade proactively when they see
        the limit approaching — not when they crash into it.
      </Callout>
    </div>
  ),

  12: () => (
    <div>
      <H2>Phase 12 — Stripe Billing Integration</H2>
      <P>
        Stripe is the right choice. Not because it's cheapest (2.9% + $0.30/transaction), but because
        it has the best developer experience, the most complete API, and handles the compliance nightmare
        of global payments, SCA (EU), and tax collection. Lemon Squeezy is fine for micro-SaaS.
        For anything serious, use Stripe.
      </P>

      <H3>Billing Architecture</H3>
      <Code>{`
┌──────────────────────────────────────────────────────────────────┐
│                    STRIPE OBJECT MODEL                           │
│                                                                  │
│  Customer ──────────────────────────────────────────────────┐   │
│  (one per Organization)                                     │   │
│       │                                                     │   │
│       ├── Subscription ──────────────────────────────────┐  │   │
│       │   (active plan + billing cycle)                  │  │   │
│       │        │                                         │  │   │
│       │        ├── SubscriptionItem (base plan)          │  │   │
│       │        └── SubscriptionItem (metered - events)   │  │   │
│       │                                                   │  │   │
│       ├── PaymentMethod (credit card, ACH)                │  │   │
│       │                                                   │  │   │
│       └── Invoice (monthly, auto-collected)               │  │   │
│               │                                           │  │   │
│               └── InvoiceItems (base + overages)          │  │   │
└──────────────────────────────────────────────────────────────┘

YOUR DATABASE mirrors Stripe:
  organizations.stripe_customer_id → Stripe Customer
  organizations.plan               → from Stripe Subscription
  organizations.subscription_id    → Stripe Subscription ID
  organizations.subscription_status → active/past_due/canceled
  organizations.trial_ends_at      → from Stripe trial period`}
      </Code>

      <H3>Stripe Setup & Configuration</H3>
      <Code>{`
# Products & Prices to create in Stripe Dashboard (or via API):

# 1. Create Products
stripe products create --name="GrowthOS Starter"
stripe products create --name="GrowthOS Pro"
stripe products create --name="GrowthOS Enterprise"

# 2. Create recurring Prices (monthly + annual)
stripe prices create \\
  --product=prod_starter_id \\
  --unit-amount=7900 \\           # $79.00 in cents
  --currency=usd \\
  --recurring[interval]=month

stripe prices create \\
  --product=prod_starter_id \\
  --unit-amount=75840 \\           # $758.40/yr (20% off)
  --currency=usd \\
  --recurring[interval]=year

# 3. Create metered Price for AI credits
stripe prices create \\
  --product=prod_ai_credits \\
  --unit-amount=50 \\              # $0.50 per credit
  --currency=usd \\
  --recurring[interval]=month \\
  --recurring[usage_type]=metered \\
  --billing-scheme=per_unit`}
      </Code>

      <H3>Subscription Flow Implementation</H3>
      <Code>{`
# backend/app/services/billing_service.py

import stripe
stripe.api_key = settings.STRIPE_SECRET_KEY

class BillingService:

    async def create_checkout_session(
        self,
        org: Organization,
        price_id: str,           # Stripe Price ID for selected plan
        success_url: str,
        cancel_url: str
    ) -> str:
        """
        Stripe Checkout handles the entire payment UI.
        Never build your own payment form. PCI compliance nightmare.
        """
        # Ensure customer exists in Stripe
        if not org.stripe_customer_id:
            customer = stripe.Customer.create(
                email=org.owner_email,
                name=org.name,
                metadata={"org_id": str(org.id)}
            )
            await self.repo.update_org_stripe_id(org.id, customer.id)
            customer_id = customer.id
        else:
            customer_id = org.stripe_customer_id

        session = stripe.checkout.Session.create(
            customer=customer_id,
            mode="subscription",
            line_items=[{"price": price_id, "quantity": 1}],
            success_url=success_url + "?session_id={CHECKOUT_SESSION_ID}",
            cancel_url=cancel_url,
            subscription_data={
                "trial_period_days": 14,
                "metadata": {"org_id": str(org.id)}
            },
            allow_promotion_codes=True,   # coupons work automatically
            billing_address_collection="required",
            tax_id_collection={"enabled": True},  # B2B tax IDs
        )
        return session.url

    async def create_customer_portal_session(
        self,
        org: Organization,
        return_url: str
    ) -> str:
        """
        Stripe Customer Portal = self-serve billing management.
        Cancellations, upgrades, invoice history, card updates.
        Zero code needed on your side — Stripe handles it all.
        """
        session = stripe.billing_portal.Session.create(
            customer=org.stripe_customer_id,
            return_url=return_url,
        )
        return session.url

    async def report_metered_usage(
        self,
        org: Organization,
        quantity: int,          # e.g. AI credits used this period
        subscription_item_id: str
    ):
        """Called by Celery task at end of billing period"""
        stripe.SubscriptionItem.create_usage_record(
            subscription_item_id,
            quantity=quantity,
            timestamp="now",
            action="set"        # 'set' replaces, 'increment' adds
        )`}
      </Code>

      <H3>Webhook Handler (Critical)</H3>
      <Code>{`
# backend/app/api/v1/billing/webhooks.py
# This is the most important billing code you'll write.
# Stripe's state must always mirror your database.

HANDLED_EVENTS = {
    "checkout.session.completed",       # subscription started
    "customer.subscription.updated",    # plan change / renewal
    "customer.subscription.deleted",    # cancellation
    "invoice.payment_succeeded",        # successful payment
    "invoice.payment_failed",           # failed payment → dunning
    "customer.subscription.trial_will_end",  # trial ending in 3 days
}

@router.post("/webhooks/stripe")
async def stripe_webhook(request: Request, db: AsyncSession = Depends(get_db)):
    payload = await request.body()
    sig = request.headers.get("stripe-signature")

    # ALWAYS verify the webhook signature
    # Without this, anyone can POST fake events to your endpoint
    try:
        event = stripe.Webhook.construct_event(
            payload, sig, settings.STRIPE_WEBHOOK_SECRET
        )
    except stripe.error.SignatureVerificationError:
        raise HTTPException(400, "Invalid signature")

    if event["type"] not in HANDLED_EVENTS:
        return {"status": "ignored"}

    # Idempotency: Stripe retries failed webhooks up to 3 days
    # Use event.id to deduplicate
    if await webhook_already_processed(event["id"], db):
        return {"status": "duplicate"}

    match event["type"]:

        case "checkout.session.completed":
            session = event["data"]["object"]
            org_id = session["subscription_data"]["metadata"]["org_id"]
            sub = stripe.Subscription.retrieve(session["subscription"])
            await billing_service.activate_subscription(
                org_id=org_id,
                subscription_id=sub.id,
                plan=derive_plan_from_price(sub["items"]["data"][0]["price"]["id"]),
                current_period_end=sub["current_period_end"],
                trial_end=sub.get("trial_end")
            )

        case "customer.subscription.updated":
            sub = event["data"]["object"]
            org_id = sub["metadata"]["org_id"]
            new_plan = derive_plan_from_price(sub["items"]["data"][0]["price"]["id"])
            await billing_service.update_plan(
                org_id=org_id,
                new_plan=new_plan,
                status=sub["status"]
            )

        case "customer.subscription.deleted":
            sub = event["data"]["object"]
            org_id = sub["metadata"]["org_id"]
            await billing_service.cancel_subscription(org_id)
            await email_service.send_cancellation_email(org_id)

        case "invoice.payment_failed":
            invoice = event["data"]["object"]
            org_id = invoice["subscription_details"]["metadata"]["org_id"]
            attempt = invoice["attempt_count"]
            await billing_service.handle_payment_failure(org_id, attempt)
            # attempt 1: email "please update your card"
            # attempt 2 (3 days later): email "service at risk"
            # attempt 3 (7 days later): downgrade to read-only

        case "customer.subscription.trial_will_end":
            sub = event["data"]["object"]
            org_id = sub["metadata"]["org_id"]
            await email_service.send_trial_ending_email(org_id, days_left=3)

    await mark_webhook_processed(event["id"], db)
    return {"status": "ok"}`}
      </Code>

      <H3>Dunning Management (Failed Payment Recovery)</H3>
      <Code>{`
DUNNING SEQUENCE (automated in Stripe + your code):

Day 0:  Payment fails
        → Stripe retries in 3 days (configure in Stripe settings)
        → Your webhook: send "Update your payment method" email

Day 3:  Stripe retry #2 fails
        → Your webhook: send "Your account is at risk" email
        → Show in-app banner: "Payment failed — update card"

Day 7:  Stripe retry #3 fails
        → Your webhook: downgrade to read-only mode
        → Data preserved, no new syncs
        → Email: "Your account has been paused"

Day 14: Stripe subscription canceled
        → Your webhook: send "We're sorry to see you go" email
        → Schedule data deletion in 30 days (GDPR compliance)
        → Last re-engagement attempt with discount code

Day 44: Permanent data deletion (or archive)

SMART DUNNING TIPS:
  ✓ Use Stripe's Smart Retries (ML-based retry timing)
  ✓ Send card expiry warnings 30 days before expiry
  ✓ Offer "pause subscription" instead of cancel (saves ~30% of churners)
  ✓ Exit survey on cancellation → reveal why customers leave`}
      </Code>

      <H3>Billing Database Schema</H3>
      <Code>{`
CREATE TABLE subscriptions (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id       UUID UNIQUE REFERENCES organizations(id),
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id    TEXT,
  plan                  TEXT NOT NULL DEFAULT 'free',
  status                TEXT NOT NULL DEFAULT 'trialing',
    -- trialing, active, past_due, canceled, paused
  trial_ends_at         TIMESTAMPTZ,
  current_period_start  TIMESTAMPTZ,
  current_period_end    TIMESTAMPTZ,
  cancel_at_period_end  BOOLEAN DEFAULT FALSE,
  canceled_at           TIMESTAMPTZ,
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE invoices (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id   UUID REFERENCES organizations(id),
  stripe_invoice_id TEXT UNIQUE NOT NULL,
  amount_cents      INTEGER NOT NULL,
  currency          TEXT DEFAULT 'usd',
  status            TEXT,          -- draft, open, paid, void, uncollectible
  invoice_pdf_url   TEXT,
  period_start      TIMESTAMPTZ,
  period_end        TIMESTAMPTZ,
  paid_at           TIMESTAMPTZ,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE webhook_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_event_id TEXT UNIQUE NOT NULL,  -- idempotency key
  event_type      TEXT NOT NULL,
  processed_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE usage_records (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  period_start    TIMESTAMPTZ,
  period_end      TIMESTAMPTZ,
  events_count    BIGINT DEFAULT 0,
  ai_credits_used INTEGER DEFAULT 0,
  aum_cents       BIGINT DEFAULT 0,
  reported_to_stripe BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(organization_id, period_start)
);`}
      </Code>

      <Callout type="warn" title="Beginner Mistake: Trusting Frontend for Plan State">
        Never determine a user's plan from a JWT claim or localStorage. Always read plan status from
        your database (which is synced from Stripe webhooks). A user could manipulate a JWT claim
        to fake a Pro plan. The database is the source of truth. The JWT carries workspace_id and role
        only — never plan information.
      </Callout>
    </div>
  ),

  13: () => (
    <div>
      <H2>Phase 13 — User Onboarding System</H2>
      <P>
        Onboarding is the most important product surface you'll build. Research from Intercom and Appcues
        shows that users who complete onboarding have 4–6x higher retention at 30 days. Most SaaS
        products lose 40–60% of trial users in the first 48 hours — not because the product is bad,
        but because users never reached their "aha moment."
      </P>

      <Callout type="cto" title="Engineering the Aha Moment">
        For GrowthOS, the aha moment is: "I can see all my ad spend, ROAS, and leads in one place."
        Your onboarding goal is to get every new user to that moment in under 10 minutes. Every step
        that doesn't contribute to that moment is friction. Remove it.
      </Callout>

      <H3>Onboarding Flow Architecture</H3>
      <Code>{`
SIGNUP
  │
  ├─ Email/password OR Google OAuth
  │
  ▼
ORGANIZATION SETUP (Step 1 of 4)
  ├─ Company name
  ├─ Industry (dropdown)
  ├─ Team size
  └─ Primary goal (campaign analytics / lead scoring / both)
  │   → Used to personalize dashboard defaults
  │
  ▼
CONNECT AD ACCOUNT (Step 2 of 4)  ← THE CRITICAL STEP
  ├─ Meta Ads (OAuth button)
  ├─ Google Ads (OAuth button)
  ├─ Skip for now → show empty state with "why connect?" copy
  │
  │  DO: Show which platform first based on industry
  │      (ecom → Meta first, B2B → LinkedIn first)
  │
  ▼
INSTALL TRACKING (Step 3 of 4)
  ├─ Show workspace-specific JS snippet
  ├─ "Send test event" button (verifies it's working)
  ├─ Skip option (can do later)
  │
  ▼
INVITE TEAM (Step 4 of 4)
  ├─ Email invite field (multi-line)
  ├─ Role selector
  └─ Skip option
  │
  ▼
FIRST DASHBOARD LOAD
  ├─ If connected: show real data loading animation
  ├─ If not connected: show demo data with "Connect your account" CTA
  └─ Checklist widget (sidebar): track completion %`}
      </Code>

      <H3>Onboarding Checklist System</H3>
      <Code>{`
# Persistent onboarding state — stored in database

CREATE TABLE onboarding_checklists (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id        UUID UNIQUE REFERENCES workspaces(id),
  -- steps completed
  connected_ad_account   BOOLEAN DEFAULT FALSE,
  connected_at           TIMESTAMPTZ,
  installed_tracking     BOOLEAN DEFAULT FALSE,
  tracking_verified_at   TIMESTAMPTZ,
  invited_teammate       BOOLEAN DEFAULT FALSE,
  created_first_funnel   BOOLEAN DEFAULT FALSE,
  viewed_dashboard       BOOLEAN DEFAULT FALSE,
  -- computed
  completion_pct         INTEGER DEFAULT 0,
  completed_at           TIMESTAMPTZ    -- NULL until all done
);

# backend: mark step complete
async def complete_onboarding_step(
    workspace_id: UUID,
    step: str,          # "connected_ad_account", "installed_tracking", etc.
    db: AsyncSession
):
    checklist = await db.get(OnboardingChecklist, workspace_id)
    setattr(checklist, step, True)
    setattr(checklist, f"{step.replace('_boolean', '')}_at", datetime.utcnow())

    # Recompute completion %
    steps = ["connected_ad_account", "installed_tracking",
             "invited_teammate", "viewed_dashboard"]
    completed = sum(1 for s in steps if getattr(checklist, s))
    checklist.completion_pct = int((completed / len(steps)) * 100)

    if checklist.completion_pct == 100:
        checklist.completed_at = datetime.utcnow()
        await trigger_onboarding_complete_email(workspace_id)

    await db.commit()`}
      </Code>

      <H3>Email Drip Sequence</H3>
      <Code>{`
AUTOMATED EMAIL SEQUENCE (Celery beat checks daily):

Day 0  — Welcome email
  Subject: "Your GrowthOS account is ready"
  Content: Get started CTA, 2-minute setup video link
  Trigger: Immediately on signup

Day 1  — If no ad account connected:
  Subject: "Connect Meta or Google in 60 seconds"
  Content: Why this matters, step-by-step GIF
  Trigger: Celery checks: onboarding.connected_ad_account == False

Day 3  — If ad account connected:
  Subject: "Your first week of data is in — here's what we found"
  Content: Personalized metric summary (actual data from their account)
  Trigger: first sync complete + 3 days passed

Day 3  — If NO ad account connected:
  Subject: "Quick question about your setup"
  Content: "Founder" email asking if they hit any issues
  Trigger: connected_ad_account still False after 3 days

Day 7  — Trial halfway point:
  Subject: "7 days left in your trial — what have you built?"
  Content: Usage summary + feature they haven't tried yet
  Trigger: trial_ends_at - NOW() <= 7 days

Day 12 — Trial ending soon:
  Subject: "Your trial ends in 2 days"
  Content: Pricing, what they'll lose, upgrade CTA
  Trigger: trial_ends_at - NOW() <= 2 days

Day 14 — Trial ended, not converted:
  Subject: "Your trial has ended (your data is safe)"
  Content: Read-only mode explanation, upgrade offer
  Trigger: trial_ends_at passed, no active subscription

Day 21 — Re-engagement:
  Subject: "We saved your GrowthOS workspace"
  Content: What's new, 20% off coupon (time-limited)
  Trigger: Still no subscription 7 days post-trial`}
      </Code>

      <H3>In-App Tooltip System</H3>
      <Code>{`
// Simple tooltip/walkthrough without a third-party library
// Store tooltip state per user in database

CREATE TABLE user_tooltip_state (
  user_id     UUID REFERENCES users(id),
  tooltip_id  TEXT NOT NULL,
  dismissed   BOOLEAN DEFAULT FALSE,
  shown_count INTEGER DEFAULT 0,
  last_shown  TIMESTAMPTZ,
  PRIMARY KEY (user_id, tooltip_id)
);

// Frontend: React tooltip system
const TOOLTIPS = {
  "dashboard_kpis": {
    target: "[data-tooltip='kpis']",
    content: "These KPIs pull from all your connected ad accounts. Click any card to drill down.",
    step: 1,
    show_until_dismissed: true
  },
  "connect_first_account": {
    target: "[data-tooltip='add-connection']",
    content: "Start here — connect Meta or Google Ads to see your data.",
    step: 1,
    only_when: (state) => state.adConnections.length === 0
  }
};

// Check tooltip state from API on mount
// POST /api/v1/users/tooltips/dismiss { tooltip_id }
// GET  /api/v1/users/tooltips/state`}
      </Code>

      <H3>Activation Metrics to Track</H3>
      <Code>{`
NORTH STAR: % of trial users who connect ≥1 ad account within 48h
  Industry benchmark: 25–40%
  Your target: >50% (with good onboarding)

SECONDARY METRICS:
  Time to first ad account connected
  Time to first dashboard load with real data
  % who invite a teammate (strong retention predictor)
  % who complete full checklist
  % who reach day 14 of trial with ≥3 sessions

TRACK IN PostgreSQL:

CREATE TABLE activation_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID REFERENCES workspaces(id),
  event_name      TEXT NOT NULL,
    -- trial_started, ad_connected, tracking_installed,
    -- first_dashboard_load, teammate_invited, trial_converted
  occurred_at     TIMESTAMPTZ DEFAULT NOW(),
  metadata        JSONB DEFAULT '{}'
);

-- Query: Activation funnel
SELECT
  event_name,
  COUNT(DISTINCT workspace_id) as workspaces,
  ROUND(COUNT(DISTINCT workspace_id)::numeric /
    NULLIF(LAG(COUNT(DISTINCT workspace_id))
      OVER (ORDER BY MIN(step_order)), 0) * 100, 1) as conversion_pct
FROM activation_events
JOIN funnel_step_order USING (event_name)
WHERE occurred_at > NOW() - INTERVAL '30 days'
GROUP BY event_name, step_order
ORDER BY step_order;`}
      </Code>

      <Callout type="success" title="The Onboarding ROI Math">
        If you have 100 trial signups/month and 20% convert at $79/month = $1,580 MRR.
        Improving onboarding to 35% conversion = $2,765 MRR. That's +$1,185/month from zero
        additional marketing spend. Better onboarding is almost always higher ROI than more ads.
        Instrument everything. Run weekly cohort analysis on activation events.
      </Callout>

      <H3>Lifecycle State Machine</H3>
      <Code>{`
WORKSPACE LIFECYCLE STATES:

  trialing ──────────────────────────────────────────┐
     │ (14 days)                                     │
     │                                               │ (never converts)
     ▼                                               ▼
  active ────────────────────────────────────────► churned
     │  (subscription live)                 (canceled + data deleted after 30d)
     │
     ├──► past_due (payment failed)
     │       │
     │       ├──► active (payment recovered)
     │       └──► churned (dunning exhausted)
     │
     └──► paused (user requested pause — optional feature)
              │
              └──► active (resumed)

TRANSITIONS stored in subscription_events table:
  (workspace_id, from_state, to_state, reason, occurred_at)

This gives you churn analysis:
  "Of workspaces that churned, 60% never connected an ad account"
  "Average days from trial start to churn: 9 days"
  These insights drive product decisions.`}
      </Code>
    </div>
  ),
});

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function GrowthOSDoc() {
  const [active, setActive] = useState(0);

  return (
    <div style={{
      fontFamily: "'DM Sans', system-ui, sans-serif",
      background: "#010409",
      minHeight: "100vh",
      display: "flex",
      color: "#c9d1d9"
    }}>
      {/* Sidebar */}
      <div style={{
        width: "240px",
        minHeight: "100vh",
        background: "#0d1117",
        borderRight: "1px solid #21262d",
        padding: "20px 0",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto"
      }}>
        <div style={{ padding: "0 16px 20px", borderBottom: "1px solid #21262d", marginBottom: 8 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "16px", fontWeight: 800, color: "#f0f6fc", letterSpacing: "-0.02em" }}>
            GrowthOS
          </div>
          <div style={{ fontSize: "11px", color: "#8b949e", marginTop: 2 }}>Architecture Guide</div>
        </div>
        {PHASES.map(p => (
          <button
            key={p.id}
            onClick={() => setActive(p.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              width: "100%",
              padding: "9px 16px",
              background: active === p.id ? "#161b22" : "transparent",
              border: "none",
              borderLeft: active === p.id ? "2px solid #1d6fa4" : "2px solid transparent",
              cursor: "pointer",
              textAlign: "left",
              color: active === p.id ? "#f0f6fc" : "#8b949e",
              fontSize: "12px",
              fontWeight: active === p.id ? 600 : 400,
              transition: "all 0.15s"
            }}
          >
            <span style={{ fontSize: "14px", opacity: 0.8 }}>{p.icon}</span>
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "32px 40px", overflowY: "auto", maxWidth: "900px" }}>
        {CONTENT[active]?.()}
      </div>
    </div>
  );
}
