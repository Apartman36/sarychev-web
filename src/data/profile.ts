import type { Locale } from "../utils/site";
import { links } from "./links";

export interface VerificationBadge {
  label: string;
  href: string;
  tone: "default" | "accent" | "success";
}

export interface KpiMetric {
  value: string;
  label: string;
  sublabel: string;
  tone?: "default" | "accent" | "success";
}

export interface TelemetryRow {
  key: string;
  value: string;
  detail: string;
  tone?: "default" | "accent" | "success";
}

export interface DomainCard {
  title: string;
  description: string;
  stack: string[];
}

export interface UpstreamContribution {
  repo: string;
  href: string;
  summary: string;
  badge: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  scope: string;
  highlights: string[];
  stack: string[];
}

export interface StackGroup {
  title: string;
  description: string;
  items: string[];
}

export interface ProfileLocaleData {
  meta: {
    homeTitle: string;
    homeDescription: string;
    workTitle: string;
    workDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    usesTitle: string;
    usesDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  hero: {
    roleBadge: string;
    headline: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    telemetryTitle: string;
    telemetryStatus: string;
    telemetryRows: TelemetryRow[];
    verificationTitle: string;
  };
  proofMetrics: KpiMetric[];
  flagship: {
    eyebrow: string;
    version: string;
    title: string;
    summary: string;
    kpis: { value: string; label: string; tone?: "default" | "accent" | "success" }[];
    comparisonTitle: string;
    comparisonRows: {
      tool: string;
      contextTax: string;
      shotLatency: string;
      uiaLatency: string;
      typingRu: string;
      highlight?: boolean;
    }[];
    vlmNote: string;
  };
  selectedWork: {
    eyebrow: string;
    title: string;
    description: string;
    upstreamTitle: string;
  };
  domains: {
    eyebrow: string;
    title: string;
    description: string;
    cards: DomainCard[];
  };
  contactBar: {
    eyebrow: string;
    title: string;
    description: string;
    availability: string;
  };
  upstream: UpstreamContribution[];
  about: {
    eyebrow: string;
    title: string;
    summary: string;
    facts: { label: string; value: string }[];
    experienceEyebrow: string;
    experienceTitle: string;
    experience: ExperienceItem[];
    ossEyebrow: string;
    ossTitle: string;
    ossItems: { name: string; href: string; detail: string; metric: string }[];
    publicationsTitle: string;
    publications: { title: string; platform: string; href: string; detail: string }[];
    educationEyebrow: string;
    educationTitle: string;
    education: { degree: string; institution: string; year: string; detail: string }[];
    mobilityTitle: string;
    mobilityItems: string[];
  };
  uses: {
    eyebrow: string;
    title: string;
    description: string;
    groups: StackGroup[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
    directTitle: string;
    engagementTitle: string;
    engagementModes: { title: string; detail: string }[];
    availabilityLabel: string;
    availabilityValue: string;
    timezoneLabel: string;
    timezoneValue: string;
  };
}

export const verificationBadges: VerificationBadge[] = [
  { label: "PyPI v5.2.1", href: links.pypi, tone: "accent" },
  { label: "Official MCP Registry", href: links.mcpRegistry, tone: "accent" },
  { label: "OpenSSF Passing", href: links.openssfBestPractices, tone: "success" },
  { label: "Scorecard 8.1/10", href: links.openssfScorecard, tone: "success" },
  { label: "CodeQL 0 alerts", href: links.codeqlSkyDesk, tone: "success" },
  { label: "227 tests", href: links.skydeskRepo, tone: "default" },
];

export const profileData: Record<Locale, ProfileLocaleData> = {
  en: {
    meta: {
      homeTitle: "Antonii Sarychev | Senior Applied AI & Systems Engineer",
      homeDescription:
        "Applied AI systems, MCP infrastructure, local LLM engineering, and production backends. 17+ production systems, 10,000+ automated tests, OpenSSF verified open source.",
      workTitle: "Work | Antonii Sarychev",
      workDescription:
        "Selected engineering case studies across MCP infrastructure, production AI systems, local LLMs, diffusion pipelines, and document AI.",
      aboutTitle: "About & Experience | Antonii Sarychev",
      aboutDescription:
        "Engineering background, commercial production impact, open-source credentials, upstream contributions, and education of Antonii Sarychev.",
      usesTitle: "Stack | Antonii Sarychev",
      usesDescription:
        "Production AI, agentic infrastructure, backend, observability, and local GPU workstation stack used by Antonii Sarychev.",
      contactTitle: "Contact | Antonii Sarychev",
      contactDescription:
        "Direct contact channels, availability for Senior and Staff Applied AI roles, remote worldwide or relocation.",
    },
    hero: {
      roleBadge: "Senior Applied AI & Systems Engineer",
      headline: "Applied AI systems, MCP infrastructure and production backends",
      subhead:
        "I build measurable LLM products, low-overhead agent tooling, local PyTorch/CUDA pipelines, and high-reliability services from prototype to production.",
      primaryCta: "Selected work",
      secondaryCta: "Contact & Resume",
      telemetryTitle: "Engineering telemetry",
      telemetryStatus: "Verified 2026",
      telemetryRows: [
        {
          key: "Production systems",
          value: "17+",
          detail: "226+ MRs, 143+ releases, 1.09M client base",
          tone: "default",
        },
        {
          key: "Automated tests",
          value: "10,000+",
          detail: "Unit, integration, eval suites and live E2E",
          tone: "success",
        },
        {
          key: "OSS flagship",
          value: "222 KB / 0.83 ms",
          detail: "SkyDesk v5.2.1, Fluent 2 Glass GUI, 2 MCP profiles (default & full), 0 pip deps, 0 Defender threats",
          tone: "accent",
        },
        {
          key: "Supply chain",
          value: "8.1 / 10",
          detail: "OpenSSF Scorecard, Sigstore + SLSA v1.0, ClusterFuzzLite",
          tone: "success",
        },
      ],
      verificationTitle: "Verified credentials",
    },
    proofMetrics: [
      {
        value: "17+",
        label: "Production AI systems",
        sublabel: "226+ MRs, 143+ releases, 1.09M clients",
      },
      {
        value: "10,000+",
        label: "Automated tests",
        sublabel: "CI gates, RAG evals and live Win11 E2E",
        tone: "success",
      },
      {
        value: "0.83 ms",
        label: "Local GUI bridge p50",
        sublabel: "SkyDesk v5.2.1, 222 KB C# binary + Fluent 2 Glass GUI, 0 pip deps",
        tone: "accent",
      },
      {
        value: "8.1 / 10",
        label: "OpenSSF Scorecard",
        sublabel: "12 checks 10/10, Sigstore + SLSA v1.0, Fuzzing 10/10",
        tone: "success",
      },
    ],
    flagship: {
      eyebrow: "Open-source flagship",
      version: "v5.2.1",
      title: "SkyDesk",
      summary:
        "222 KB native Windows desktop automation driver and Windows 11 Fluent 2 Glass Tray GUI for Claude Code & Desktop, Codex, Cursor, LM Studio, Antigravity, or any LLM across local TCP, resilient OpenSSH Session 0 bypass, and parallel multi-host SSH fleets. 2 clean MCP profiles (default 7 tools & full 14 tools), compact e1..eN lines, opt-in --allow-launch, Control | Watch only | Stop safety switcher, 0/3 to 2/3 local VLM Chrome form breakthrough, 0.06-0.17% idle CPU, 227 tests, and 0 Defender threats.",
      kpis: [
        { value: "222 KB", label: "8-file C# .exe + Fluent 2 GUI", tone: "accent" },
        { value: "0.83 ms", label: "Local ping p50", tone: "success" },
        { value: "0/3 -> 2/3", label: "Local VLM Chrome form pass", tone: "success" },
        { value: "2 profiles", label: "default (7t) & full (14t) · 0 pip deps", tone: "default" },
      ],
      comparisonTitle: "Win11 2560x1440 head-to-head · v5.2.1 engine",
      comparisonRows: [
        {
          tool: "SkyDesk v5.2.1 · default / full",
          contextTax: "~1,249 tok (7t) / ~4,228 (14t)",
          shotLatency: "138.6 ms · 190 KB",
          uiaLatency: "21.0 ms · 6.4 ms cache",
          typingRu: "605.4 ms · 100% + emoji",
          highlight: true,
        },
        {
          tool: "DeskDive v0.5.2 · Rust",
          contextTax: "~7,309 tok",
          shotLatency: "248.2 ms · 235 KB",
          uiaLatency: "52.3 ms · no cache",
          typingRu: "742.1 ms · 100%",
        },
        {
          tool: "Windows-MCP 0.9.1",
          contextTax: "~7,812 tok",
          shotLatency: "354.3 ms · 367 KB*",
          uiaLatency: "333.3 ms · no cache",
          typingRu: "733.1 ms · 100%",
        },
      ],
      vlmNote:
        "RTX 5060 Ti local VLM breakthrough: the unified default profile with e1..eN lines and universal non_editable_element guard lifted Chrome form pass rate from 0/3 to 2/3 with 0 errors (Qwen3.5-4B in 7 turns, Qwen4-35B-A3B in 6 calls). Layer 2 Arena: 7/9 in 362.5K tok and 207s vs Windows-MCP 7/9 at 652.3K tok and DeskDive 3/9 at 1,032.6K tok. Extended 13-model Arena: 21/21 cloud PASS.",
    },
    selectedWork: {
      eyebrow: "Selected work",
      title: "Measured engineering systems",
      description:
        "Production platforms, from-scratch PyTorch models, local-first MCP infrastructure, and document AI pipelines.",
      upstreamTitle: "Upstream open-source contributions",
    },
    domains: {
      eyebrow: "Core domains",
      title: "Full stack around real model constraints",
      description:
        "From Win32 COM and CUDA training loops to Kubernetes deployments and deterministic eval gates.",
      cards: [
        {
          title: "Agentic & MCP Infra",
          description:
            "Low-token MCP servers, Computer Use bridges, fail-closed safety guardrails, deterministic replay, and tool schema optimization.",
          stack: ["MCP", "C# / Win32", "Python", "TypeScript"],
        },
        {
          title: "Production AI & RAG",
          description:
            "Clinician recommenders, role-aware hybrid RAG, automated eval suites, cost routing, and online A/B attribution.",
          stack: ["FastAPI", "vLLM", "Hybrid RAG", "Langfuse"],
        },
        {
          title: "Local LLM, PyTorch & Diffusion",
          description:
            "From-scratch Transformer pretraining, SFT, local VLM benchmarking on RTX 5060 Ti, and low-VRAM diffusion pipelines.",
          stack: ["PyTorch", "CUDA", "llama.cpp", "Diffusion"],
        },
        {
          title: "High-Load Backends & Data",
          description:
            "PostgreSQL 17 DWH optimization, k3s microservices, Airflow orchestration, OCR/IDP extraction, and OpenSSF CI hardening.",
          stack: ["PostgreSQL 17", "k3s", "Docker", "Airflow"],
        },
      ],
    },
    contactBar: {
      eyebrow: "Contact",
      title: "Open to Senior & Staff Applied AI roles",
      description:
        "Direct engineering discussions around agentic platforms, MCP tooling, LLM infrastructure, and production AI teams.",
      availability: "Remote Worldwide / EMEA · Relocation ready (Europe, Asia, Australia) · UTC+3",
    },
    upstream: [
      {
        repo: "CursorTouch/Windows-MCP",
        href: "https://github.com/CursorTouch/Windows-MCP/pulls?q=is%3Apr+author%3AApartman36",
        summary: "UIA cycle hardening, browser COM reference cleanup, and skipping non-browser UIA walks.",
        badge: "3 merged PRs",
      },
      {
        repo: "openclaw/acpx",
        href: "https://github.com/openclaw/acpx/pulls?q=is%3Apr+author%3AApartman36",
        summary: "Protocol steering fix for reliable agent session handling.",
        badge: "Upstream PR",
      },
      {
        repo: "PrefectHQ/fastmcp",
        href: "https://github.com/PrefectHQ/fastmcp/pulls?q=is%3Apr+author%3AApartman36",
        summary: "CLI Rich markup escaping fix for safe terminal rendering.",
        badge: "Upstream PR",
      },
    ],
    about: {
      eyebrow: "About & Experience",
      title: "Applied AI & Systems Engineer",
      summary:
        "Founding AI engineer with 2+ years of commercial delivery across 17+ production systems, 226+ merge requests, and 10,000+ automated tests. Author of OpenSSF-verified open-source MCP tooling, from-scratch PyTorch language models, and reproducible multimodal benchmarks.",
      facts: [
        { label: "Commercial experience", value: "2+ years" },
        { label: "Production systems", value: "17+ shipped" },
        { label: "Public repositories", value: "23+ on GitHub" },
        { label: "Test coverage culture", value: "10,000+ automated tests" },
        { label: "Languages", value: "Russian (native), English (B1-B2 technical)" },
        { label: "Mobility", value: "Remote Worldwide / Relocation ready" },
      ],
      experienceEyebrow: "Experience",
      experienceTitle: "Commercial engineering track",
      experience: [
        {
          role: "Founding Applied AI & Systems Engineer",
          organization: "Healthcare Clinic Network (100+ locations)",
          period: "Jul 2026 - Present",
          scope: "Core member of the 4-engineer founding AI department serving a 1.09M client base.",
          highlights: [
            "Shipped 17+ production systems across 226+ MRs, 143+ releases, and 10,000+ automated tests.",
            "Scaled FastAPI + PostgreSQL 17 + vLLM clinician recommender to 558/576 clinicians across 96/109 clinics: p50 1.4s, 2,162 tests, 8,258 purchases/30d at 22.3% CR (13x vs control across 41 services).",
            "Built k3s customer journey engine (2,883 tests, 123k messages/30d, 0 failures) and stabilized messaging pipelines from 59.2% errors down to 0.86% (99.1% delivery, 357k deliveries in 19 days).",
            "Engineered PostgreSQL 17 marketing data platform (1,480+ tests, 113 MRs): 44.8M RUB verified spend with 0 discrepancies, 96.3% mapping loss recovered, 3-80x SQL speedups.",
            "Delivered RAG knowledge assistant achieving 100% top-5 retrieval across 1,292 automated evals at 0.015 RUB per query, plus 93% LLM cost reduction on monitoring workloads.",
          ],
          stack: ["Python", "FastAPI", "PostgreSQL 17", "vLLM", "k3s", "Docker", "Airflow", "Langfuse", "Grafana/Loki"],
        },
        {
          role: "AI Integration Engineer (Contract)",
          organization: "UNICA Engineering",
          period: "Jan 2026 - Present",
          scope: "Annual contract delivering internal agent tooling and enterprise RAG integrations.",
          highlights: [
            "Designed 12-tool Redmine MCP server with compact JSON schemas, safe error surfaces, and reporting workflows.",
            "Built role-aware corporate VK Teams RAG assistant indexing 200+ Wiki.js pages and PDF regulations (2-3k chunks) with hybrid retrieval.",
          ],
          stack: ["Python", "MCP", "Hybrid RAG", "VK Teams API", "Wiki.js", "PDF"],
        },
        {
          role: "AI Integration Engineer",
          organization: "Formly / Terra AI",
          period: "Feb 2025 - Dec 2025",
          scope: "Intelligent Document Processing architecture for long unstructured business PDFs.",
          highlights: [
            "Architected OCR + PyMuPDF + Smart Anchor extraction + LLM orchestration pipeline over 20-50 page documents.",
            "Reduced estimated form-filling time from 40 minutes to 3 minutes with >95% extraction accuracy.",
            "Built async FastAPI backend with queues, caching, Pydantic validation, Docker, and AWS S3 storage.",
          ],
          stack: ["Python", "FastAPI", "Azure Document Intelligence", "PyMuPDF", "Pydantic", "AWS S3", "Docker"],
        },
        {
          role: "AI Evaluation Specialist",
          organization: "Yandex Crowd",
          period: "2024",
          scope: "LLM quality evaluation, prompt rubrics, and failure mode analysis for YaGPT.",
          highlights: [
            "Evaluated LLM outputs across reasoning, factuality, instruction following, and edge-case failure modes.",
            "Contributed structured evaluation criteria that informed practical prompt and eval harness engineering.",
          ],
          stack: ["LLM Evaluation", "Prompt Engineering", "Rubric Design"],
        },
      ],
      ossEyebrow: "Open Source & Artifacts",
      ossTitle: "Public systems and technical writing",
      ossItems: [
        {
          name: "SkyDesk v5.2.1",
          href: links.skydeskRepo,
          detail: "222 KB modular 8-file C# Windows desktop automation driver and Windows 11 Fluent 2 Glass Tray GUI for Claude Code & Desktop, Codex, Cursor, LM Studio, and Antigravity across local TCP, resilient OpenSSH Session 0 bypass, and parallel --targets SSH fleets. 2 clean profiles default (7 lean tools, ~1,249 tok) & full (14 tools, ~4,228 tok), compact e1..eN lines, opt-in --allow-launch, 0/3 to 2/3 local VLM Chrome form breakthrough, Python 3.11+, 0 pip deps, 0.06-0.17% idle CPU, PyPI, Official MCP Registry, OpenSSF Passing, Scorecard 8.1/10, Sigstore + SLSA v1.0, ClusterFuzzLite, 227 tests, and 0 Defender threats.",
          metric: "0.83 ms p50",
        },
        {
          name: "mcp-ctx v0.1.0",
          href: "https://github.com/Apartman36/mcp-ctx",
          detail: "Zero-dependency Python CLI on PyPI (uvx mcp-ctx) measuring any MCP server context token tax, cold start, RSS RAM, and Glama schema hygiene. OpenSSF Scorecard 8.0/10, Sigstore + SLSA v1.0, ClusterFuzzLite, 51 unit tests.",
          metric: "Scorecard 8.0/10",
        },
        {
          name: "codex-code-search-mcp v1.0.0",
          href: "https://github.com/Apartman36/codex-code-search-mcp",
          detail: "Local-first hybrid codebase search MCP (LanceDB + WASM Tree-sitter + CPU MiniLM + weighted RRF + redacted Git history). CodeQL, OpenSSF Scorecard 7.8/10, Sigstore + SLSA v1.0, ClusterFuzzLite, SHA-pinned Docker.",
          metric: "MRR 0.650",
        },
        {
          name: "sarych-lm",
          href: "https://github.com/Apartman36/sarych-lm",
          detail: "29.8M parameter PyTorch decoder-only Transformer trained from scratch on 327.7M tokens with RMSNorm, RoPE, SwiGLU, output-only SFT, and 44+ tests.",
          metric: "val loss 1.493",
        },
        {
          name: "blender-material-bench",
          href: "https://github.com/Apartman36/blender-material-bench",
          detail: "Headless Blender 5.2.1 scene harness and leakage-proof MEB-v1 benchmark with 7 geometry hard-gates, SHA-256 package lock, and CIEDE2000 + SSIM scoring.",
          metric: "100-pt rubric",
        },
        {
          name: "cyrillic-handwriting-diffusion",
          href: "https://github.com/Apartman36/cyrillic-handwriting-diffusion",
          detail: "7-stage local Russian cursive diffusion pipeline with local VLM OCR, <1 GB VRAM inference, 32-step DDIM, path-safe loaders, and 34 offline CPU tests.",
          metric: "<1 GB VRAM",
        },
        {
          name: "research-local-xiaomi",
          href: "https://github.com/Apartman36/research-local-xiaomi",
          detail: "Multi-stage TypeScript local research CLI with planner, researcher, critic, citation linter, resumable runs, and 26 Vitest suites.",
          metric: "3 GitHub stars",
        },
      ],
      publicationsTitle: "Technical publications",
      publications: [
        {
          title: "Engineering deep-dives on MCP, Computer Use and local VLM benchmarks",
          platform: "dev.to/apartman36",
          href: links.devto,
          detail: "Reproducible architecture write-ups covering Windows Session 0 isolation, MCP context tax, and local GPU VLM evaluation.",
        },
      ],
      educationEyebrow: "Education & Mobility",
      educationTitle: "Credentials and work authorization readiness",
      education: [
        {
          degree: "M.S. in AI Systems Architecture",
          institution: "RSAU-MTAA (Timiryazev Academy)",
          year: "2026 - 2028",
          detail: "Graduate specialization in production AI architecture, distributed ML systems, and evaluation methods.",
        },
        {
          degree: "B.S. in Applied Informatics (AI Systems), Honors Diploma",
          institution: "RSAU-MTAA (Timiryazev Academy)",
          year: "2022 - 2026",
          detail: "Graduated with Honors (red diploma), Hague Apostille completed for EU Blue Card and international work visas.",
        },
      ],
      mobilityTitle: "Work format and relocation",
      mobilityItems: [
        "Remote full-time worldwide or EMEA timezone overlap (UTC+3)",
        "Relocation ready for Europe (EU Blue Card eligible with apostilled Honors B.S.), Asia, and Australia",
        "Target roles: Senior / Staff Applied AI Engineer, AI Systems Engineer, Agentic / MCP Infrastructure Engineer",
      ],
    },
    uses: {
      eyebrow: "Stack",
      title: "Production tools and local hardware",
      description:
        "Systems I run daily across production deployments, open-source MCP servers, and local GPU experiments.",
      groups: [
        {
          title: "AI, Agents & Local ML",
          description: "Model serving, agent protocols, training loops, and evaluation harnesses.",
          items: [
            "MCP (stdio JSON-RPC, server.json registry, .mcpb bundles)",
            "PyTorch, CUDA 12, BF16 autocast, Diffusers",
            "vLLM, llama.cpp (CUDA 12), LM Studio",
            "Hybrid RAG (BM25 + LanceDB / Qdrant + RRF)",
            "LLM-as-a-Judge & deterministic eval suites",
            "Claude Code & Desktop, Codex, Cursor, LM Studio, OpenClaw, Antigravity",
          ],
        },
        {
          title: "Backend, Systems & Data",
          description: "Low-latency services, storage engines, and OS-level bridges.",
          items: [
            "Python 3.12, FastAPI, asyncio, Pydantic v2, SQLAlchemy, pytest",
            "PostgreSQL 17 (DWH tuning, indexing, pglast AST)",
            "TypeScript, Node.js 22, Fastify, Prisma, Vitest, Astro 5",
            "C# / .NET Win32 API, native COM CUIAutomation8, SendInput",
            "Apache Airflow, Playwright, PyMuPDF, MinIO / AWS S3",
            "WASM Tree-sitter, embedded LanceDB, SQLite",
          ],
        },
        {
          title: "Infrastructure, CI & Security",
          description: "Container orchestration, telemetry, and supply-chain verification.",
          items: [
            "Kubernetes / k3s, Docker (multi-stage, non-root, SHA-pinned)",
            "Linux, systemd, OpenSSH ControlMaster tunneling",
            "GitHub Actions (SHA-pinned), GitLab CI (>=90% diff-cover)",
            "OpenSSF Best Practices, Scorecard 8.1/10, CodeQL, Sigstore + SLSA v1.0, ClusterFuzzLite",
            "Langfuse, Grafana, Loki, structured JSON logging",
            "Zero-telemetry design, HMAC-SHA256 loopback auth",
          ],
        },
        {
          title: "Local GPU Workstation",
          description: "Dedicated single-GPU setup for training, VLM evals, and Windows E2E testing.",
          items: [
            "NVIDIA GeForce RTX 5060 Ti 16 GB VRAM",
            "AMD Ryzen 7 8700F (8-core)",
            "32 GB DDR5 RAM",
            "Windows 11 Pro 2560x1440 (native GUI E2E + CUDA 12)",
            "Linux VPS nodes for SSH tunneling and automation",
          ],
        },
      ],
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Direct channels",
      description:
        "Fastest response by email or Telegram. No forms, no intermediaries.",
      directTitle: "Reach out",
      engagementTitle: "How we can work together",
      engagementModes: [
        {
          title: "Full-time Senior / Staff Applied AI & Systems",
          detail: "Product and infrastructure teams building agentic workflows, MCP platforms, RAG systems, or high-throughput LLM backends.",
        },
        {
          title: "Remote Worldwide or Relocation",
          detail: "UTC+3 base with apostilled Honors B.S. ready for EU Blue Card, EMEA, Asia, or Australia relocation.",
        },
        {
          title: "Technical Advisory & Architecture Review",
          detail: "Focused audits of MCP context budgets, local vs cloud LLM latency/cost, RAG retrieval evals, and CI test hardening.",
        },
      ],
      availabilityLabel: "Availability",
      availabilityValue: "Open to Senior / Staff roles and targeted technical collaborations",
      timezoneLabel: "Timezone",
      timezoneValue: "UTC+3 (EMEA overlap, async worldwide)",
    },
  },
  ru: {
    meta: {
      homeTitle: "Антоний Сарычев | Senior Applied AI & Systems Engineer",
      homeDescription:
        "Прикладные AI-системы, MCP-инфраструктура, локальные LLM и production-бэкенды. 17+ продовых систем, 10 000+ автотестов, OpenSSF open source.",
      workTitle: "Проекты | Антоний Сарычев",
      workDescription:
        "Инженерные кейсы: MCP-инфраструктура, production AI-системы, локальные LLM на PyTorch/CUDA, диффузия и Document AI.",
      aboutTitle: "Опыт и профиль | Антоний Сарычев",
      aboutDescription:
        "Коммерческий опыт, измеримый продакшн-импакт, open-source проекты, публикации и образование Антония Сарычева.",
      usesTitle: "Стек | Антоний Сарычев",
      usesDescription:
        "Рабочий стек 2026: AI-агенты, MCP, PyTorch, vLLM, FastAPI, PostgreSQL 17, k3s, наблюдаемость и локальная GPU-станция.",
      contactTitle: "Контакты | Антоний Сарычев",
      contactDescription:
        "Прямые контакты Антония Сарычева: удалёнка по миру и EMEA, релокация, Senior/Staff Applied AI роли.",
    },
    hero: {
      roleBadge: "Senior Applied AI & Systems Engineer",
      headline: "Прикладные AI-системы, MCP-инфраструктура и production-бэкенды",
      subhead:
        "Проектирую и вывожу в прод измеримые LLM-системы, лёгкие инструменты для агентов, локальные PyTorch/CUDA-пайплайны и отказоустойчивые сервисы.",
      primaryCta: "Смотреть проекты",
      secondaryCta: "Контакты и резюме",
      telemetryTitle: "Инженерная телеметрия",
      telemetryStatus: "Актуально 2026",
      telemetryRows: [
        {
          key: "Production-системы",
          value: "17+",
          detail: "226+ MR, 143+ релизов, база 1.09M клиентов",
          tone: "default",
        },
        {
          key: "Автотесты",
          value: "10 000+",
          detail: "Unit, интеграционные, RAG-evals и live E2E",
          tone: "success",
        },
        {
          key: "OSS-флагман",
          value: "222 KB / 0.83 ms",
          detail: "SkyDesk v5.2.1, Fluent 2 Glass GUI, 2 профиля MCP (default и full), 0 pip deps, 0 угроз Defender",
          tone: "accent",
        },
        {
          key: "Безопасность CI",
          value: "8.1 / 10",
          detail: "OpenSSF Scorecard, Sigstore + SLSA v1.0, ClusterFuzzLite",
          tone: "success",
        },
      ],
      verificationTitle: "Подтверждённые регалии",
    },
    proofMetrics: [
      {
        value: "17+",
        label: "Production AI-систем",
        sublabel: "226+ MR, 143+ релизов, 1.09M клиентов",
      },
      {
        value: "10 000+",
        label: "Автотестов",
        sublabel: "CI-гейты, RAG-evals и live Win11 E2E",
        tone: "success",
      },
      {
        value: "0.83 ms",
        label: "Локальный GUI-мост p50",
        sublabel: "SkyDesk v5.2.1, 222 KB C# .exe + Fluent 2 Glass GUI, 0 pip deps",
        tone: "accent",
      },
      {
        value: "8.1 / 10",
        label: "OpenSSF Scorecard",
        sublabel: "12 проверок 10/10, Sigstore + SLSA v1.0, Fuzzing 10/10",
        tone: "success",
      },
    ],
    flagship: {
      eyebrow: "Open-source флагман",
      version: "v5.2.1",
      title: "SkyDesk",
      summary:
        "222 KB нативный C#-драйвер автоматизации Windows и Windows 11 Fluent 2 Glass Tray GUI для Claude Code & Desktop, Codex, Cursor, LM Studio, Antigravity и любых LLM: локальный TCP, отказоустойчивый обход OpenSSH Session 0 и параллельные SSH-флоты. 2 чистых профиля MCP default (7 инструментов) и full (14 инструментов), строки e1..eN, опциональный --allow-launch, прорыв локальных VLM 0/3 -> 2/3 на Chrome-форме, 0.06-0.17% idle CPU, 227 тестов и 0 угроз Defender.",
      kpis: [
        { value: "222 KB", label: "8-файловый .exe + Fluent 2 GUI", tone: "accent" },
        { value: "0.83 ms", label: "Локальный ping p50", tone: "success" },
        { value: "0/3 -> 2/3", label: "Прорыв локальных VLM на Chrome-форме", tone: "success" },
        { value: "2 профиля", label: "default (7) и full (14) · 0 pip deps", tone: "default" },
      ],
      comparisonTitle: "Сравнение на Win11 2560x1440 · движок v5.2.1",
      comparisonRows: [
        {
          tool: "SkyDesk v5.2.1 · default / full",
          contextTax: "~1,249 tok (7) / ~4,228 (14)",
          shotLatency: "138.6 ms · 190 KB",
          uiaLatency: "21.0 ms · 6.4 ms кэш",
          typingRu: "605.4 ms · 100% + эмодзи",
          highlight: true,
        },
        {
          tool: "DeskDive v0.5.2 · Rust",
          contextTax: "~7,309 tok",
          shotLatency: "248.2 ms · 235 KB",
          uiaLatency: "52.3 ms · без кэша",
          typingRu: "742.1 ms · 100%",
        },
        {
          tool: "Windows-MCP 0.9.1",
          contextTax: "~7,812 tok",
          shotLatency: "354.3 ms · 367 KB*",
          uiaLatency: "333.3 ms · без кэша",
          typingRu: "733.1 ms · 100%",
        },
      ],
      vlmNote:
        "Прорыв локальных VLM на RTX 5060 Ti: единый профиль default со строками e1..eN и защитой non_editable_element поднял прохождение Chrome-формы с 0/3 до 2/3 при 0 ошибках (Qwen3.5-4B за 7 ходов, Qwen4-35B-A3B за 6 вызовов). Layer 2 Arena: 7/9 при 362.5K tok и 207с против Windows-MCP 7/9 на 652.3K tok и DeskDive 3/9 на 1,032.6K tok. Арена из 13 моделей: 21/21 у облачных.",
    },
    selectedWork: {
      eyebrow: "Избранные проекты",
      title: "Системы с измеримым результатом",
      description:
        "Коммерческие AI-платформы, обучение моделей с нуля на PyTorch, локальная MCP-инфраструктура и Document AI.",
      upstreamTitle: "Вклад в upstream open-source",
    },
    domains: {
      eyebrow: "Ключевые направления",
      title: "Инженерия вокруг реальных ограничений моделей",
      description:
        "От Win32 COM и циклов обучения на CUDA до кластеров k3s и детерминированных eval-гейтов.",
      cards: [
        {
          title: "Агенты и MCP-инфраструктура",
          description:
            "Компактные MCP-серверы, мосты Computer Use, fail-closed защитные контуры, идемпотентность и оптимизация контекстного бюджета.",
          stack: ["MCP", "C# / Win32", "Python", "TypeScript"],
        },
        {
          title: "Production AI и RAG",
          description:
            "Рекомендательные системы, ролевой гибридный RAG, автоматические eval-пайплайны, контроль стоимости и A/B-атрибуция.",
          stack: ["FastAPI", "vLLM", "Hybrid RAG", "Langfuse"],
        },
        {
          title: "Local LLM, PyTorch и диффузия",
          description:
            "Обучение Transformer с нуля, SFT, бенчмарки локальных VLM на RTX 5060 Ti и диффузионные пайплайны до 1 GB VRAM.",
          stack: ["PyTorch", "CUDA", "llama.cpp", "Diffusion"],
        },
        {
          title: "Нагруженные бэкенды и данные",
          description:
            "Оптимизация PostgreSQL 17 DWH, сервисы в k3s, Airflow, OCR/IDP-извлечение и усиление CI по стандартам OpenSSF.",
          stack: ["PostgreSQL 17", "k3s", "Docker", "Airflow"],
        },
      ],
    },
    contactBar: {
      eyebrow: "Контакты",
      title: "Открыт к Senior и Staff Applied AI ролям",
      description:
        "Прямое обсуждение задач по агентным платформам, MCP-инструментам, LLM-инфраструктуре и продуктовому AI.",
      availability: "Удалённо по миру / EMEA · Готов к релокации (Европа, Азия, Австралия) · UTC+3",
    },
    upstream: [
      {
        repo: "CursorTouch/Windows-MCP",
        href: "https://github.com/CursorTouch/Windows-MCP/pulls?q=is%3Apr+author%3AApartman36",
        summary: "Защита от циклов в UIA-дереве, очистка COM-ссылок браузера и пропуск лишних UIA-обходов.",
        badge: "3 вмерженных PR",
      },
      {
        repo: "openclaw/acpx",
        href: "https://github.com/openclaw/acpx/pulls?q=is%3Apr+author%3AApartman36",
        summary: "Исправление протокольного управления сессиями агента.",
        badge: "Upstream PR",
      },
      {
        repo: "PrefectHQ/fastmcp",
        href: "https://github.com/PrefectHQ/fastmcp/pulls?q=is%3Apr+author%3AApartman36",
        summary: "Исправление экранирования Rich-разметки в CLI.",
        badge: "Upstream PR",
      },
    ],
    about: {
      eyebrow: "Опыт и профиль",
      title: "Applied AI & Systems Engineer",
      summary:
        "Один из основателей ИИ-отдела с опытом более 2 лет в коммерческой разработке: 17+ продовых систем, 226+ MR и 10 000+ автотестов. Автор open-source MCP-инструментов с верификацией OpenSSF, языковых моделей на PyTorch с нуля и воспроизводимых бенчмарков.",
      facts: [
        { label: "Коммерческий опыт", value: "2+ года" },
        { label: "Production-системы", value: "17+ в проде" },
        { label: "Публичные репо", value: "23+ на GitHub" },
        { label: "Культура тестирования", value: "10 000+ автотестов" },
        { label: "Языки", value: "Русский (родной), English (B1-B2 рабочий)" },
        { label: "Формат", value: "Удалённо / Релокация" },
      ],
      experienceEyebrow: "Опыт работы",
      experienceTitle: "Коммерческие проекты и импакт",
      experience: [
        {
          role: "Founding Applied AI & Systems Engineer",
          organization: "Сеть клиник (100+ филиалов)",
          period: "Июл 2026 - н.в.",
          scope: "Один из 4 основателей ИИ-отдела, клиентская база 1.09M пользователей.",
          highlights: [
            "Вывел в продакшн 17+ систем: 226+ MR, 143+ релизов и 10 000+ автотестов.",
            "Масштабировал AI-рекомендатель врачей на FastAPI + PostgreSQL 17 + vLLM до 558/576 врачей в 96/109 клиниках: p50 1.4с, 2 162 теста, 8 258 покупок за 30д при 22.3% CR (x13 к контролю по 41 услуге).",
            "Собрал CJM-платформу на k3s (2 883 теста, 123k сообщений за 30д, 0 сбоев) и стабилизировал рассылки с 59.2% ошибок до 0.86% (99.1% доставки, 357k доставок за 19д).",
            "Развил DWH и платформу маркетинговых данных на PostgreSQL 17 (1 480+ тестов, 113 MR): 44.8M ₽ верифицированных расходов с 0 расхождений, возвращено 96.3% потерь маппинга, ускорение SQL в 3-80x.",
            "Сделал RAG-тренера со 100% top-5 retrieval на 1 292 автоматических evals (0.015 ₽/вопрос) и снизил стоимость LLM на мониторинге на 93%.",
          ],
          stack: ["Python", "FastAPI", "PostgreSQL 17", "vLLM", "k3s", "Docker", "Airflow", "Langfuse", "Grafana/Loki"],
        },
        {
          role: "AI Integration Engineer (Контракт)",
          organization: "UNICA Engineering",
          period: "Янв 2026 - н.в.",
          scope: "Годовой контракт по разработке внутренних агентных инструментов и корпоративного RAG.",
          highlights: [
            "Разработал Redmine MCP-сервер на 12 инструментов с компактным JSON-выводом, безопасными ошибками и отчётностью.",
            "Внедрил ролевой RAG-бот в VK Teams по 200+ документам Wiki.js и PDF-регламентам (2-3k фрагментов) с гибридным поиском.",
          ],
          stack: ["Python", "MCP", "Hybrid RAG", "VK Teams API", "Wiki.js", "PDF"],
        },
        {
          role: "AI Integration Engineer",
          organization: "Formly / Terra AI",
          period: "Фев 2025 - Дек 2025",
          scope: "Архитектура Intelligent Document Processing для длинных неструктурированных PDF.",
          highlights: [
            "Спроектировал пайплайн OCR + PyMuPDF + Smart Anchor extraction + LLM-оркестрация для документов на 20-50 страниц.",
            "Сократил расчётное время заполнения форм с 40 минут до 3 минут при точности извлечения >95%.",
            "Реализовал асинхронный FastAPI-бэкенд с очередями, кэшированием, Pydantic-валидацией, Docker и AWS S3.",
          ],
          stack: ["Python", "FastAPI", "Azure Document Intelligence", "PyMuPDF", "Pydantic", "AWS S3", "Docker"],
        },
        {
          role: "Специалист по оценке AI",
          organization: "Яндекс Крауд",
          period: "2024",
          scope: "Оценка качества LLM, составление рубрик и анализ ошибок YaGPT.",
          highlights: [
            "Проводил систематическую оценку рассуждений, фактической точности и соблюдения инструкций.",
            "Сформировал практическую базу для проектирования автоматических eval-наборов и LLM-as-a-Judge.",
          ],
          stack: ["LLM Evaluation", "Prompt Engineering", "Rubric Design"],
        },
      ],
      ossEyebrow: "Open Source и публикации",
      ossTitle: "Публичные инженерные артефакты",
      ossItems: [
        {
          name: "SkyDesk v5.2.1",
          href: links.skydeskRepo,
          detail: "Модульный C#-драйвер 222 KB из 8 файлов и Windows 11 Fluent 2 Glass Tray GUI для Claude Code & Desktop, Codex, Cursor, LM Studio и Antigravity: локальный TCP, отказоустойчивый обход OpenSSH Session 0 и параллельные --targets SSH-флоты. 2 чистых профиля default (7 инструментов, ~1,249 tok) и full (14 инструментов, ~4,228 tok), строки e1..eN, опциональный --allow-launch, прорыв локальных VLM 0/3 -> 2/3 на Chrome-форме, Python 3.11+, 0 pip deps, 0.06-0.17% idle CPU, PyPI, Official MCP Registry, OpenSSF Passing, Scorecard 8.1/10, Sigstore + SLSA v1.0, ClusterFuzzLite, 227 тестов и 0 угроз Defender.",
          metric: "0.83 ms p50",
        },
        {
          name: "mcp-ctx v0.1.0",
          href: "https://github.com/Apartman36/mcp-ctx",
          detail: "Python CLI на PyPI (uvx mcp-ctx) без зависимостей для замера контекстного налога токенов, холодного старта, RSS RAM и Glama-гигиены схем любых MCP-серверов. OpenSSF Scorecard 8.0/10, Sigstore + SLSA v1.0, ClusterFuzzLite, 51 unit-тест.",
          metric: "Scorecard 8.0/10",
        },
        {
          name: "codex-code-search-mcp v1.0.0",
          href: "https://github.com/Apartman36/codex-code-search-mcp",
          detail: "Локальный гибридный поиск по коду для MCP (LanceDB + WASM Tree-sitter + CPU MiniLM + RRF + очищенная Git-история). CodeQL, OpenSSF Scorecard 7.8/10, Sigstore + SLSA v1.0, ClusterFuzzLite, SHA-pinned Docker.",
          metric: "MRR 0.650",
        },
        {
          name: "sarych-lm",
          href: "https://github.com/Apartman36/sarych-lm",
          detail: "Языковая модель 29.8M параметров на PyTorch с нуля на 327.7M токенов: RMSNorm, RoPE, SwiGLU, output-only SFT, 44+ теста.",
          metric: "val loss 1.493",
        },
        {
          name: "blender-material-bench",
          href: "https://github.com/Apartman36/blender-material-bench",
          detail: "Headless-стенд Blender 5.2.1 и бенчмарк MEB-v1 без утечек: 7 проверок целостности геометрии, SHA-256 контракт и 100-балльная рубрика CIEDE2000 + SSIM.",
          metric: "100 баллов",
        },
        {
          name: "cyrillic-handwriting-diffusion",
          href: "https://github.com/Apartman36/cyrillic-handwriting-diffusion",
          detail: "7-этапный локальный пайплайн генерации кириллического почерка: VLM OCR, инференс <1 GB VRAM, 32-шаговый DDIM и 34 оффлайн CPU-теста.",
          metric: "<1 GB VRAM",
        },
        {
          name: "research-local-xiaomi",
          href: "https://github.com/Apartman36/research-local-xiaomi",
          detail: "Многоэтапный TypeScript CLI для локального исследования с планировщиком, критиком, проверкой цитат и 26 наборами тестов Vitest.",
          metric: "3 звезды GitHub",
        },
      ],
      publicationsTitle: "Технические статьи",
      publications: [
        {
          title: "Разборы архитектуры MCP, Windows Computer Use и локальных VLM-бенчмарков",
          platform: "dev.to/apartman36",
          href: links.devto,
          detail: "Воспроизводимые инженерные статьи про изоляцию Session 0, контекстный налог MCP и тестирование локальных VLM на RTX 5060 Ti.",
        },
      ],
      educationEyebrow: "Образование и мобильность",
      educationTitle: "Дипломы и готовность к релокации",
      education: [
        {
          degree: "Магистратура «Архитектура систем ИИ»",
          institution: "РГАУ-МСХА им. К.А. Тимирязева",
          year: "2026 - 2028",
          detail: "Специализация по архитектуре промышленных систем ИИ, распределённому ML и методам оценки моделей.",
        },
        {
          degree: "Бакалавриат «Прикладная информатика (Системы ИИ)», красный диплом",
          institution: "РГАУ-МСХА им. К.А. Тимирязева",
          year: "2022 - 2026",
          detail: "Диплом с отличием, проставлен Гаагский апостиль для EU Blue Card и зарубежных рабочих виз.",
        },
      ],
      mobilityTitle: "Формат работы и релокация",
      mobilityItems: [
        "Полная занятость удалённо по миру, РФ и EMEA (часовой пояс UTC+3)",
        "Готовность к релокации в Европу (EU Blue Card с апостилированным дипломом), Азию и Австралию",
        "Целевые роли: Senior / Staff Applied AI Engineer, AI Systems Engineer, Agentic / MCP Infrastructure Engineer",
      ],
    },
    uses: {
      eyebrow: "Стек",
      title: "Продакшн-инструменты и локальное железо",
      description:
        "Технологии, которые я ежедневно использую в боевых сервисах, open-source MCP и локальных GPU-экспериментах.",
      groups: [
        {
          title: "AI, агенты и локальный ML",
          description: "Инференс, агентные протоколы, обучение моделей и автоматические evals.",
          items: [
            "MCP (stdio JSON-RPC, server.json реестр, пакеты .mcpb)",
            "PyTorch, CUDA 12, BF16 autocast, Diffusers",
            "vLLM, llama.cpp (CUDA 12), LM Studio",
            "Гибридный RAG (BM25 + LanceDB / Qdrant + RRF)",
            "LLM-as-a-Judge и детерминированные eval-стенды",
            "Claude Code & Desktop, Codex, Cursor, LM Studio, OpenClaw, Antigravity",
          ],
        },
        {
          title: "Бэкенд, системный уровень и данные",
          description: "Быстрые API, хранилища и низкоуровневые мосты ОС.",
          items: [
            "Python 3.12, FastAPI, asyncio, Pydantic v2, SQLAlchemy, pytest",
            "PostgreSQL 17 (DWH, тюнинг SQL, pglast AST)",
            "TypeScript, Node.js 22, Fastify, Prisma, Vitest, Astro 5",
            "C# / .NET Win32 API, нативный COM CUIAutomation8, SendInput",
            "Apache Airflow, Playwright, PyMuPDF, MinIO / AWS S3",
            "WASM Tree-sitter, встроенный LanceDB, SQLite",
          ],
        },
        {
          title: "Инфраструктура, CI и безопасность",
          description: "Оркестрация контейнеров, наблюдаемость и проверка цепочки поставок.",
          items: [
            "Kubernetes / k3s, Docker (multi-stage, non-root, SHA-pinning)",
            "Linux, systemd, туннелирование OpenSSH ControlMaster",
            "GitHub Actions (SHA-pinned), GitLab CI (>=90% diff-cover)",
            "OpenSSF Best Practices, Scorecard 8.1/10, CodeQL, Sigstore + SLSA v1.0, ClusterFuzzLite",
            "Langfuse, Grafana, Loki, структурированное JSON-логирование",
            "Zero-telemetry подход и взаимная HMAC-SHA256 авторизация",
          ],
        },
        {
          title: "Локальная GPU-станция",
          description: "Выделенная машина для обучения моделей, VLM-evals и live Windows E2E.",
          items: [
            "NVIDIA GeForce RTX 5060 Ti 16 GB VRAM",
            "AMD Ryzen 7 8700F (8 ядер)",
            "32 GB DDR5 RAM",
            "Windows 11 Pro 2560x1440 (живые GUI E2E + CUDA 12)",
            "Linux VPS-узлы для SSH-туннелей и автоматизации",
          ],
        },
      ],
    },
    contactPage: {
      eyebrow: "Контакты",
      title: "Прямые каналы связи",
      description:
        "Быстрее всего отвечаю в Telegram и по email. Без форм и посредников.",
      directTitle: "Связаться напрямую",
      engagementTitle: "Форматы сотрудничества",
      engagementModes: [
        {
          title: "Полная занятость Senior / Staff Applied AI & Systems",
          detail: "Продуктовые и инфраструктурные команды: агентные системы, MCP-платформы, RAG и нагруженные LLM-бэкенды.",
        },
        {
          title: "Удалённо по миру или релокация",
          detail: "Часовой пояс UTC+3, красный диплом с апостилем для EU Blue Card, готовность к переезду в Европу, Азию или Австралию.",
        },
        {
          title: "Технический аудит и консультации",
          detail: "Оптимизация контекстного бюджета MCP, задержка и стоимость локальных/облачных LLM, eval-контуры RAG и усиление CI.",
        },
      ],
      availabilityLabel: "Статус",
      availabilityValue: "Открыт к Senior / Staff ролям и сильным инженерным проектам",
      timezoneLabel: "Часовой пояс",
      timezoneValue: "UTC+3 (удобное пересечение с EMEA, асинхронно по миру)",
    },
  },
};
