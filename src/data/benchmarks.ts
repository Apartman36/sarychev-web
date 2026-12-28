import type { Locale } from "../utils/site";

export interface BenchBarEntry {
  name: string;
  displayValue: string;
  pct: number;
  note?: string;
  status: "win" | "neutral" | "warn" | "fail";
}

export interface BenchAxis {
  id: string;
  title: string;
  unitNote: string;
  entries: BenchBarEntry[];
}

export interface VlmRunRow {
  model: string;
  vram: string;
  speed: string;
  corePass: string;
  fullPass: string;
  coreTurn1: string;
  fullTurn1: string;
  coreOverflows: string;
  fullOverflows: string;
  somPass: string;
}

export interface InstallTab {
  id: string;
  label: string;
  note: string;
  code: string;
}

export interface BenchmarkLocaleData {
  eyebrow: string;
  title: string;
  subtitle: string;
  tabH2h: string;
  tabVlm: string;
  h2hMeta: string;
  h2hAxes: BenchAxis[];
  tradeoffsTitle: string;
  tradeoffs: string[];
  vlmMeta: string;
  vlmSummaryKpis: { value: string; label: string; tone: "accent" | "success" | "default" }[];
  vlmRows: VlmRunRow[];
  vlmTakeawaysTitle: string;
  vlmTakeaways: string[];
  installEyebrow: string;
  installTitle: string;
  installSubtitle: string;
  installTabs: InstallTab[];
}

export const benchmarkData: Record<Locale, BenchmarkLocaleData> = {
  en: {
    eyebrow: "Reproducible benchmarks",
    title: "Measured on Windows 11 2560x1440 & RTX 5060 Ti 16 GB",
    subtitle:
      "Every contender installed fresh from PyPI or GitHub Releases in isolated directories and verified against a WinForms TCP ground-truth oracle.",
    tabH2h: "Head-to-Head MCP Servers",
    tabVlm: "RTX 5060 Ti Local VLM Bench",
    h2hMeta:
      "Host: Windows 11 Build 26300, Ryzen 7 8700F, RTX 5060 Ti 16 GB, 2560x1440 96 DPI, ru-RU keyboard layout (HKL 0x0419). Shorter bars are better.",
    h2hAxes: [
      {
        id: "context-tax",
        title: "MCP Context Tax (tools + instructions)",
        unitNote: "Estimated tokens per turn",
        entries: [
          { name: "SkyDesk v5.0.0 (--profile realtime)", displayValue: "~1,756 tok", pct: 22.5, note: "6 tools (-77.5% vs Windows-MCP)", status: "win" },
          { name: "SkyDesk v5.0.0 (--profile core)", displayValue: "~1,972 tok", pct: 25.2, note: "7 tools (-74.8% vs Windows-MCP)", status: "win" },
          { name: "SkyDesk v5.0.0 (--profile full)", displayValue: "~3,829 tok", pct: 49.0, note: "14 tools (incl. batch, UIA cache/diff)", status: "neutral" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "~7,309 tok", pct: 93.6, note: "6 tools (29.2 KB nested schema)", status: "warn" },
          { name: "Windows-MCP 0.9.1", displayValue: "~7,812 tok", pct: 100, note: "21 tools (31.2 KB schema)", status: "warn" },
        ],
      },
      {
        id: "active-ram",
        title: "Peak Private Memory under 1440p + UIA Load",
        unitNote: "MB private bytes commit (lower is better)",
        entries: [
          { name: "SkyDesk v5.0.0 (112.5 KB C# bridge)", displayValue: "53.3 MB", pct: 8.0, note: "87.2 MB WS (-58.3% priv vs DeskDive)", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "127.9 MB", pct: 19.3, note: "124.1 MB WS (idle 16.1 / 5.1 MB)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "663.6 MB", pct: 100, note: "210.9 MB WS, 83 pkgs, Py >=3.14", status: "warn" },
        ],
      },
      {
        id: "screenshot",
        title: "Full-Screen 2560x1440 Screenshot (p50)",
        unitNote: "Milliseconds + encoded payload",
        entries: [
          { name: "SkyDesk v5.0.0", displayValue: "138.6 ms", pct: 39.1, note: "190 KB native 1440p JPEG", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "248.2 ms", pct: 70.0, note: "235 KB native 1440p JPEG", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "354.3 ms", pct: 100, note: "367 KB PNG (downscaled to 1080p*)", status: "warn" },
        ],
      },
      {
        id: "uia",
        title: "UI Automation / Snapshot Tree (p50)",
        unitNote: "Milliseconds (lower is faster)",
        entries: [
          { name: "SkyDesk v5.0.0 (CUIAutomation8)", displayValue: "21.0 ms", pct: 6.3, note: "40 elems; 6.4 ms cached (ttl=5s)", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "52.3 ms", pct: 15.7, note: "4 nodes, no cache (52.5 ms repeat)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "333.3 ms", pct: 100, note: "No cache (328.1 ms repeat)", status: "warn" },
        ],
      },
      {
        id: "typing",
        title: "Type 30 chars Unicode + Emoji on ru-RU Desktop (p50)",
        unitNote: "Milliseconds + OpenSSH Session 0 readiness",
        entries: [
          { name: "SkyDesk v5.0.0 (SendInput Unicode)", displayValue: "605.4 ms", pct: 81.6, note: "100% exact, OpenSSH Sess. 0 PASS", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "733.1 ms", pct: 98.8, note: "100% exact, OpenSSH Sess. 0 FAIL", status: "neutral" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "742.1 ms", pct: 100, note: "100% exact, OpenSSH Sess. 0 FAIL", status: "neutral" },
        ],
      },
    ],
    tradeoffsTitle: "Honest trade-offs",
    tradeoffs: [
      "DeskDive v0.5.2 beats SkyDesk on local Windows cold start (39.6 ms vs 52.6 ms) and idle RAM (16.1 / 5.1 MB vs 23.7 / 19.1 MB) because native Rust has no .NET CLR baseline, though SkyDesk uses -29.7% less Peak WS and -58.3% less Peak Private under active 1440p load.",
      "Windows-MCP 0.9.1 tied SkyDesk at 7/9 in the Layer 2 Arena and finished the Chrome form task faster on gpt-6.1-terra (21.4s / 8 calls vs 24.8s / 14 calls) via numbered DOM labels, at the cost of Python >=3.14, 158 MB venv (83 pkgs), ~7,812-token schema, 663.6 MB peak private RAM, and PostHog telemetry on by default.",
      "SkyDesk v5.0.0 is the only server passing pure OpenSSH Session 0 natively, with 112.5 KB footprint (0 pip deps), 362.5K Layer 2 tokens (vs 652.3K / 1,032.6K), 207s wall time, and 21/21 cloud PASS in the 13-model Arena.",
    ],
    vlmMeta:
      "Hardware: NVIDIA GeForce RTX 5060 Ti 16 GB, CUDA 12 llama-server.exe (-c 8192, temperature=0). 4 deterministic WinForms Oracle tasks per profile.",
    vlmSummaryKpis: [
      { value: "0 / 8", label: "8K overflows in --profile core (vs 3/8 full)", tone: "success" },
      { value: "75%", label: "Qwen3.5-4B core pass rate (vs 50% full)", tone: "accent" },
      { value: "4 / 4", label: "Set-of-Marks T4 pass across all models (100%)", tone: "success" },
      { value: "76.6 tok/s", label: "Qwen3.5-4B speed at 7.1 GiB VRAM", tone: "default" },
    ],
    vlmRows: [
      {
        model: "Qwen3.5-4B-Q8_0 (thinking)",
        vram: "7.1 GiB",
        speed: "76.6 tok/s",
        corePass: "3/4 (75%)",
        fullPass: "2/4 (50%)",
        coreTurn1: "2,314 tok",
        fullTurn1: "3,977 tok",
        coreOverflows: "0 / 4",
        fullOverflows: "2 / 4 (HTTP 400)",
        somPass: "2/2 (7.7-8.0s)",
      },
      {
        model: "Qwen3VL-8B-Instruct-Q8_0",
        vram: "11.4 GiB",
        speed: "45.1 tok/s",
        corePass: "2/4 (50%)",
        fullPass: "1/4 (25%)",
        coreTurn1: "2,193 tok",
        fullTurn1: "3,856 tok",
        coreOverflows: "0 / 4",
        fullOverflows: "1 / 4 (HTTP 400)",
        somPass: "2/2 (3.6-4.3s)",
      },
    ],
    vlmTakeawaysTitle: "Local VLM engineering findings",
    vlmTakeaways: [
      "Cutting MCP tool schemas from 14 tools (~3.9K tokens) to 7 core tools (~2.2K tokens) eliminated all 8K context overflows (3/8 -> 0/8) and raised completion rates on both models.",
      "4B thinking VLM (Qwen3.5-4B) outperformed 8B non-thinking VLM while using 4.3 GiB less VRAM and running 1.7x faster, because short chain-of-thought stopped hallucinated guardrail arguments.",
      "MCP bridge overhead was only 1.9-2.3s total across all 4 tasks (~5-7% of wall time); local LLM inference accounted for ~85-90% of latency.",
      "Atomic Cyrillic + click win_gui_batch (T3) passed 100% in --profile core on both models, and Set-of-Marks (T4) passed 4/4 in 3 turns flat.",
    ],
    installEyebrow: "Quick start",
    installTitle: "1-command Windows MCP setup",
    installSubtitle:
      "Auto-compiles the 180.0 KB modular 8-file C# bridge and Windows 11 Fluent 2 Acrylic Tray GUI on first call via built-in .NET 4.x csc.exe. Zero third-party pip dependencies on Python 3.9+, zero SSH required for local Windows or VMs, and 100% win-ssh-gui alias compatibility.",
    installTabs: [
      {
        id: "claude-code",
        label: "Claude Code",
        note: "Add directly via Claude CLI with lean 7-tool --profile core at ~1.97K tokens or 6-tool --profile realtime at ~1.76K.",
        code: "claude mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile core",
      },
      {
        id: "codex-cli",
        label: "Codex CLI",
        note: "Register as a local stdio MCP server in OpenAI Codex CLI.",
        code: "codex mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile core",
      },
      {
        id: "mcp-json",
        label: "Cursor / Antigravity JSON",
        note: "Works in mcp_config.json, .cursor/mcp.json, and Claude Desktop.",
        code: `{
  "mcpServers": {
    "skydesk": {
      "command": "uvx",
      "args": ["--from", "skydesk", "skydesk-mcp", "--local", "--auto-init", "--profile", "core"]
    }
  }
}`,
      },
      {
        id: "uvx-pip",
        label: "uvx / pip + Remote SSH",
        note: "Direct CLI bootstrap or remote Linux-to-Windows tunnel over OpenSSH.",
        code: `pip install skydesk
skydesk init --local
skydesk doctor --local`,
      },
    ],
  },
  ru: {
    eyebrow: "Воспроизводимые бенчмарки",
    title: "Замеры на Windows 11 2560x1440 и RTX 5060 Ti 16 GB",
    subtitle:
      "Все участники установлены с нуля из PyPI или GitHub Releases в изолированные папки и проверены WinForms TCP-оракулом.",
    tabH2h: "Сравнение MCP-серверов",
    tabVlm: "Локальные VLM на RTX 5060 Ti",
    h2hMeta:
      "Стенд: Windows 11 Build 26300, Ryzen 7 8700F, RTX 5060 Ti 16 GB, 2560x1440 96 DPI, раскладка ru-RU (HKL 0x0419). Короче бар = лучше.",
    h2hAxes: [
      {
        id: "context-tax",
        title: "Контекстный налог MCP (схема инструментов + инструкции)",
        unitNote: "Оценка токенов на каждый ход",
        entries: [
          { name: "SkyDesk v5.0.0 (--profile realtime)", displayValue: "~1,756 tok", pct: 22.5, note: "6 инструментов (-77.5% к Windows-MCP)", status: "win" },
          { name: "SkyDesk v5.0.0 (--profile core)", displayValue: "~1,972 tok", pct: 25.2, note: "7 инструментов (-74.8% к Windows-MCP)", status: "win" },
          { name: "SkyDesk v5.0.0 (--profile full)", displayValue: "~3,829 tok", pct: 49.0, note: "14 инструментов (batch, UIA cache/diff)", status: "neutral" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "~7,309 tok", pct: 93.6, note: "6 инструментов (вложенная схема 29.2 KB)", status: "warn" },
          { name: "Windows-MCP 0.9.1", displayValue: "~7,812 tok", pct: 100, note: "21 инструмент (схема 31.2 KB)", status: "warn" },
        ],
      },
      {
        id: "active-ram",
        title: "Пиковая приватная память под 1440p + UIA нагрузкой",
        unitNote: "MB Private Bytes commit (меньше = лучше)",
        entries: [
          { name: "SkyDesk v5.0.0 (C#-мост 112.5 KB)", displayValue: "53.3 MB", pct: 8.0, note: "87.2 MB WS (-58.3% priv к DeskDive)", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "127.9 MB", pct: 19.3, note: "124.1 MB WS (простой 16.1 / 5.1 MB)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "663.6 MB", pct: 100, note: "210.9 MB WS, 83 пакета, Python >=3.14", status: "warn" },
        ],
      },
      {
        id: "screenshot",
        title: "Скриншот экрана 2560x1440 (p50)",
        unitNote: "Миллисекунды + размер файла",
        entries: [
          { name: "SkyDesk v5.0.0", displayValue: "138.6 ms", pct: 39.1, note: "190 KB нативный 1440p JPEG", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "248.2 ms", pct: 70.0, note: "235 KB нативный 1440p JPEG", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "354.3 ms", pct: 100, note: "367 KB PNG (ужимает до 1080p*)", status: "warn" },
        ],
      },
      {
        id: "uia",
        title: "Снимок дерева UI Automation / Snapshot (p50)",
        unitNote: "Миллисекунды (меньше = быстрее)",
        entries: [
          { name: "SkyDesk v5.0.0 (CUIAutomation8)", displayValue: "21.0 ms", pct: 6.3, note: "40 эл.; 6.4 ms кэш (ttl=5s)", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "52.3 ms", pct: 15.7, note: "4 узла, без кэша (52.5 ms повтор)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "333.3 ms", pct: 100, note: "Без кэша (328.1 ms повтор)", status: "warn" },
        ],
      },
      {
        id: "typing",
        title: "Ввод 30 символов Unicode + эмодзи на ru-RU (p50)",
        unitNote: "Миллисекунды + работа через OpenSSH Session 0",
        entries: [
          { name: "SkyDesk v5.0.0 (SendInput Unicode)", displayValue: "605.4 ms", pct: 81.6, note: "100% точно, OpenSSH Sess. 0 PASS", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "733.1 ms", pct: 98.8, note: "100% точно, OpenSSH Sess. 0 FAIL", status: "neutral" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "742.1 ms", pct: 100, note: "100% точно, OpenSSH Sess. 0 FAIL", status: "neutral" },
        ],
      },
    ],
    tradeoffsTitle: "Честные компромиссы",
    tradeoffs: [
      "DeskDive v0.5.2 быстрее стартует локально на Windows (39.6 ms против 52.6 ms) и держит меньше idle RAM (16.1 / 5.1 MB против 23.7 / 19.1 MB) за счёт нативного Rust без .NET CLR, но под нагрузкой 1440p SkyDesk потребляет на 29.7% меньше Peak WS и на 58.3% меньше Peak Private.",
      "Windows-MCP 0.9.1 разделил со SkyDesk 7/9 в Layer 2 Arena и быстрее прошёл Chrome-форму на gpt-6.1-terra (21.4с / 8 вызовов против 24.8с / 14) за счёт нумерованных DOM-меток, но требует Python >=3.14, 158 MB venv (83 пакета), ~7,812 токенов схемы, 663.6 MB пиковой памяти и PostHog-телеметрию по умолчанию.",
      "SkyDesk v5.0.0 является единственным сервером, нативно проходящим чистый OpenSSH Session 0, с размером 112.5 KB (0 pip deps), расходом 362.5K токенов в Layer 2 Arena (против 652.3K / 1,032.6K), 207с wall time и 21/21 у облачных моделей на арене из 13 моделей.",
    ],
    vlmMeta:
      "Железо: NVIDIA GeForce RTX 5060 Ti 16 GB, CUDA 12 llama-server.exe (-c 8192, temperature=0). По 4 детерминированные задачи WinForms Oracle на профиль.",
    vlmSummaryKpis: [
      { value: "0 / 8", label: "Переполнений 8K в core (против 3/8 в full)", tone: "success" },
      { value: "75%", label: "Успех Qwen3.5-4B в core (против 50% в full)", tone: "accent" },
      { value: "4 / 4", label: "Set-of-Marks T4 пройден всеми моделями (100%)", tone: "success" },
      { value: "76.6 tok/s", label: "Скорость Qwen3.5-4B при 7.1 GiB VRAM", tone: "default" },
    ],
    vlmRows: [
      {
        model: "Qwen3.5-4B-Q8_0 (thinking)",
        vram: "7.1 GiB",
        speed: "76.6 tok/s",
        corePass: "3/4 (75%)",
        fullPass: "2/4 (50%)",
        coreTurn1: "2,314 tok",
        fullTurn1: "3,977 tok",
        coreOverflows: "0 / 4",
        fullOverflows: "2 / 4 (HTTP 400)",
        somPass: "2/2 (7.7-8.0s)",
      },
      {
        model: "Qwen3VL-8B-Instruct-Q8_0",
        vram: "11.4 GiB",
        speed: "45.1 tok/s",
        corePass: "2/4 (50%)",
        fullPass: "1/4 (25%)",
        coreTurn1: "2,193 tok",
        fullTurn1: "3,856 tok",
        coreOverflows: "0 / 4",
        fullOverflows: "1 / 4 (HTTP 400)",
        somPass: "2/2 (3.6-4.3s)",
      },
    ],
    vlmTakeawaysTitle: "Инженерные выводы по локальным VLM",
    vlmTakeaways: [
      "Сокращение MCP-схемы с 14 инструментов (~3.9K токенов) до 7 в --profile core (~2.2K токенов) полностью убрало переполнения 8K-контекста (3/8 -> 0/8) и повысило долю пройденных задач на обеих моделях.",
      "Thinking-модель на 4B (Qwen3.5-4B) обошла 8B non-thinking модель, заняв на 4.3 GiB меньше VRAM и работая в 1.7x быстрее: короткое рассуждение предотвращает галлюцинацию защитных аргументов.",
      "Задержка самого MCP-моста составила 1.9-2.3с суммарно на все 4 задачи (~5-7% общего времени); около 85-90% времени занял инференс VLM.",
      "Атомарный win_gui_batch с кликом и кириллицей (T3) прошёл 100% в core на обеих моделях, а Set-of-Marks (T4) прошёл 4/4 ровно за 3 хода.",
    ],
    installEyebrow: "Быстрый старт",
    installTitle: "Подключение MCP за одну команду",
    installSubtitle:
      "При первом вызове сервер сам компилирует модульный 8-файловый C#-мост 180.0 KB и Windows 11 Fluent 2 Acrylic Tray GUI встроенным .NET 4.x csc.exe. Ноль сторонних pip-зависимостей на Python 3.9+, без SSH для локальной Windows или VM и со 100% совместимостью алиасов win-ssh-gui.",
    installTabs: [
      {
        id: "claude-code",
        label: "Claude Code",
        note: "Подключение одной командой с профилем core на 7 инструментов и ~1.97K токенов или realtime на 6 инструментов и ~1.76K.",
        code: "claude mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile core",
      },
      {
        id: "codex-cli",
        label: "Codex CLI",
        note: "Регистрация локального stdio MCP-сервера в OpenAI Codex CLI.",
        code: "codex mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile core",
      },
      {
        id: "mcp-json",
        label: "Cursor / Antigravity JSON",
        note: "Подходит для mcp_config.json, .cursor/mcp.json и Claude Desktop.",
        code: `{
  "mcpServers": {
    "skydesk": {
      "command": "uvx",
      "args": ["--from", "skydesk", "skydesk-mcp", "--local", "--auto-init", "--profile", "core"]
    }
  }
}`,
      },
      {
        id: "uvx-pip",
        label: "uvx / pip + Remote SSH",
        note: "Ручная инициализация локального моста или удалённого SSH-туннеля.",
        code: `pip install skydesk
skydesk init --local
skydesk doctor --local`,
      },
    ],
  },
};
