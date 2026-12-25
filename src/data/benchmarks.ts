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
      "Host: Windows 11 Build 26300, Ryzen 7 8700F, 2560x1440 96 DPI, ru-RU keyboard layout (HKL 0x0419). Shorter bars are better.",
    h2hAxes: [
      {
        id: "context-tax",
        title: "MCP Context Tax (tools + instructions)",
        unitNote: "Estimated tokens per turn",
        entries: [
          { name: "win-ssh-gui 4.0.0 (--profile core)", displayValue: "~1,960 tok", pct: 26.4, note: "7 tools (-73.6% vs Windows-MCP)", status: "win" },
          { name: "DeskDive 0.4.2", displayValue: "~3,314 tok", pct: 44.6, note: "6 tools", status: "neutral" },
          { name: "computer-control-mcp 0.3.18", displayValue: "~3,405 tok", pct: 45.8, note: "16 tools", status: "neutral" },
          { name: "win-ssh-gui 4.0.0 (--profile full)", displayValue: "~3,825 tok", pct: 51.5, note: "14 tools (incl. UIA cache/diff)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "~7,428 tok", pct: 100, note: "21 tools", status: "warn" },
        ],
      },
      {
        id: "active-ram",
        title: "Active Private Memory (after 5x 1440p shots)",
        unitNote: "MB private bytes commit",
        entries: [
          { name: "win-ssh-gui 4.0.0 (C# bridge / full tree)", displayValue: "45.7 / 63.1 MB", pct: 9.4, note: "10.6x lower than Windows-MCP", status: "win" },
          { name: "DeskDive 0.4.2", displayValue: "63.1 MB", pct: 9.4, note: "Native Rust binary", status: "neutral" },
          { name: "computer-control-mcp 0.3.18", displayValue: "612.2 MB", pct: 91.2, note: "ONNX + RapidOCR loaded", status: "warn" },
          { name: "Windows-MCP 0.9.1", displayValue: "670.9 MB", pct: 100, note: "83 packages, Py >=3.14", status: "warn" },
        ],
      },
      {
        id: "screenshot",
        title: "Full-Screen 2560x1440 Screenshot (p50)",
        unitNote: "Milliseconds + encoded payload",
        entries: [
          { name: "win-ssh-gui 4.0.0", displayValue: "37.6 ms", pct: 11.5, note: "127 KB JPEG (SoM: 65.1 ms)", status: "win" },
          { name: "DeskDive 0.4.2", displayValue: "91.1 ms", pct: 27.9, note: "444 KB JPEG", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "125.7 ms", pct: 38.4, note: "567 KB PNG (SoM: 273.0 ms)", status: "neutral" },
          { name: "computer-control-mcp 0.3.18", displayValue: "327.0 ms", pct: 100, note: "303 KB PNG", status: "warn" },
        ],
      },
      {
        id: "uia",
        title: "UI Automation Text Snapshot (p50)",
        unitNote: "Milliseconds (lower is faster)",
        entries: [
          { name: "win-ssh-gui 4.0.0 (CUIAutomation8)", displayValue: "29.9 ms", pct: 23.4, note: "4.3x faster fresh (1.3 ms cached)", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "127.8 ms", pct: 100, note: "comtypes Python UIA", status: "neutral" },
          { name: "DeskDive 0.4.2", displayValue: "No UIA tree", pct: 100, note: "Vision-only mode", status: "warn" },
          { name: "computer-control-mcp 0.3.18", displayValue: "3,213 ms OCR", pct: 100, note: "No UIA, RapidOCR fallback", status: "fail" },
        ],
      },
      {
        id: "typing",
        title: "Type 131 chars RU+EN on ru-RU Desktop (p50)",
        unitNote: "Milliseconds + Oracle character verification",
        entries: [
          { name: "win-ssh-gui 4.0.0 (SendInput Unicode)", displayValue: "83.2 ms", pct: 3.7, note: "100% exact (55/55 Cyrillic)", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "749.6 ms", pct: 33.4, note: "100% exact (9.0x slower)", status: "neutral" },
          { name: "DeskDive 0.4.2", displayValue: "2,243.8 ms", pct: 100, note: "100% exact (27.0x slower)", status: "warn" },
          { name: "computer-control-mcp 0.3.18", displayValue: "123.5 ms", pct: 5.5, note: "FAILED 0/55 Cyrillic (0%)", status: "fail" },
        ],
      },
    ],
    tradeoffsTitle: "Honest trade-offs",
    tradeoffs: [
      "DeskDive 0.4.2 wins cold start (28.7 ms vs 94.3 ms) and idle RAM (12.5 MB exe vs 24.5 MB bridge / 57.3 MB tree) as a cross-platform native Rust binary, but lacks a UIA tree and SSH remote transport.",
      "Windows-MCP 0.9.1 ships 21 broader OS tools (PowerShell, Registry, Filesystem, Scrape), at the cost of Python >=3.14, 83 pip packages, ~7,428-token schema overhead, 671 MB active private RAM, and PostHog telemetry enabled by default.",
      "win-ssh-gui 4.0.0 focuses strictly on deterministic Windows GUI automation (local TCP 0.59 ms + parallel multi-target SSH, UIA cache/diff) with 0 third-party pip deps (Python 3.9+ & built-in csc.exe) and zero telemetry.",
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
      "Auto-compiles the 85.5 KB modular 6-file C# bridge on first call via built-in Windows .NET 4.x csc.exe. Zero third-party pip dependencies (Python 3.9+), zero SSH required for local Windows or VMs.",
    installTabs: [
      {
        id: "claude-code",
        label: "Claude Code",
        note: "Add directly via Claude CLI with lean 7-tool --profile core (~1.9K tokens).",
        code: "claude mcp add win-ssh-gui -- uvx --from win-ssh-gui win-ssh-gui-mcp --local --auto-init --profile core",
      },
      {
        id: "codex-cli",
        label: "Codex CLI",
        note: "Register as a local stdio MCP server in OpenAI Codex CLI.",
        code: "codex mcp add win-ssh-gui -- uvx --from win-ssh-gui win-ssh-gui-mcp --local --auto-init --profile core",
      },
      {
        id: "mcp-json",
        label: "Cursor / Antigravity JSON",
        note: "Works in mcp_config.json, .cursor/mcp.json, and Claude Desktop.",
        code: `{
  "mcpServers": {
    "win-ssh-gui": {
      "command": "uvx",
      "args": ["--from", "win-ssh-gui", "win-ssh-gui-mcp", "--local", "--auto-init", "--profile", "core"]
    }
  }
}`,
      },
      {
        id: "uvx-pip",
        label: "uvx / pip + Remote SSH",
        note: "Direct CLI bootstrap or remote Linux-to-Windows tunnel over OpenSSH.",
        code: `pip install win-ssh-gui
win-ssh-gui init --local
win-ssh-gui doctor --local`,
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
      "Стенд: Windows 11 Build 26300, Ryzen 7 8700F, 2560x1440 96 DPI, раскладка ru-RU (HKL 0x0419). Короче бар = лучше.",
    h2hAxes: [
      {
        id: "context-tax",
        title: "Контекстный налог MCP (схема инструментов + инструкции)",
        unitNote: "Оценка токенов на каждый ход",
        entries: [
          { name: "win-ssh-gui 4.0.0 (--profile core)", displayValue: "~1,960 tok", pct: 26.4, note: "7 инструментов (-73.6% к Windows-MCP)", status: "win" },
          { name: "DeskDive 0.4.2", displayValue: "~3,314 tok", pct: 44.6, note: "6 инструментов", status: "neutral" },
          { name: "computer-control-mcp 0.3.18", displayValue: "~3,405 tok", pct: 45.8, note: "16 инструментов", status: "neutral" },
          { name: "win-ssh-gui 4.0.0 (--profile full)", displayValue: "~3,825 tok", pct: 51.5, note: "14 инструментов (вкл. UIA cache/diff)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "~7,428 tok", pct: 100, note: "21 инструмент", status: "warn" },
        ],
      },
      {
        id: "active-ram",
        title: "Активная приватная память (после 5 скриншотов 1440p)",
        unitNote: "MB Private Bytes commit",
        entries: [
          { name: "win-ssh-gui 4.0.0 (C# мост / всё дерево)", displayValue: "45.7 / 63.1 MB", pct: 9.4, note: "в 10.6x меньше Windows-MCP", status: "win" },
          { name: "DeskDive 0.4.2", displayValue: "63.1 MB", pct: 9.4, note: "Нативный Rust-бинарник", status: "neutral" },
          { name: "computer-control-mcp 0.3.18", displayValue: "612.2 MB", pct: 91.2, note: "ONNX + RapidOCR в памяти", status: "warn" },
          { name: "Windows-MCP 0.9.1", displayValue: "670.9 MB", pct: 100, note: "83 пакета, Python >=3.14", status: "warn" },
        ],
      },
      {
        id: "screenshot",
        title: "Скриншот экрана 2560x1440 (p50)",
        unitNote: "Миллисекунды + размер файла",
        entries: [
          { name: "win-ssh-gui 4.0.0", displayValue: "37.6 ms", pct: 11.5, note: "127 KB JPEG (SoM: 65.1 ms)", status: "win" },
          { name: "DeskDive 0.4.2", displayValue: "91.1 ms", pct: 27.9, note: "444 KB JPEG", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "125.7 ms", pct: 38.4, note: "567 KB PNG (SoM: 273.0 ms)", status: "neutral" },
          { name: "computer-control-mcp 0.3.18", displayValue: "327.0 ms", pct: 100, note: "303 KB PNG", status: "warn" },
        ],
      },
      {
        id: "uia",
        title: "Снимок дерева UI Automation без скриншота (p50)",
        unitNote: "Миллисекунды (меньше = быстрее)",
        entries: [
          { name: "win-ssh-gui 4.0.0 (CUIAutomation8)", displayValue: "29.9 ms", pct: 23.4, note: "в 4.3x быстрее свежий (1.3 ms кэш)", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "127.8 ms", pct: 100, note: "comtypes Python UIA", status: "neutral" },
          { name: "DeskDive 0.4.2", displayValue: "Нет UIA", pct: 100, note: "Только vision-режим", status: "warn" },
          { name: "computer-control-mcp 0.3.18", displayValue: "3,213 ms OCR", pct: 100, note: "Нет UIA, RapidOCR fallback", status: "fail" },
        ],
      },
      {
        id: "typing",
        title: "Ввод 131 символа RU+EN при раскладке ru-RU (p50)",
        unitNote: "Миллисекунды + посимвольная проверка оракулом",
        entries: [
          { name: "win-ssh-gui 4.0.0 (SendInput Unicode)", displayValue: "83.2 ms", pct: 3.7, note: "100% точно (55/55 кириллицы)", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "749.6 ms", pct: 33.4, note: "100% точно (в 9.0x медленнее)", status: "neutral" },
          { name: "DeskDive 0.4.2", displayValue: "2,243.8 ms", pct: 100, note: "100% точно (в 27.0x медленнее)", status: "warn" },
          { name: "computer-control-mcp 0.3.18", displayValue: "123.5 ms", pct: 5.5, note: "ПРОВАЛ 0/55 кириллицы (0%)", status: "fail" },
        ],
      },
    ],
    tradeoffsTitle: "Честные компромиссы",
    tradeoffs: [
      "DeskDive 0.4.2 выигрывает холодный старт (28.7 ms против 94.3 ms) и idle RAM (12.5 MB против 24.5 MB мост / 57.3 MB дерево) как кроссплатформенный бинарник на Rust, но не поддерживает UIA-дерево и удалённый SSH-транспорт.",
      "Windows-MCP 0.9.1 даёт 21 системный инструмент (PowerShell, Registry, Filesystem, Scrape), но требует Python >=3.14, 83 пакета, ~7,428 токенов схемы, 671 MB активной памяти и включает PostHog-телеметрию по умолчанию.",
      "win-ssh-gui 4.0.0 сфокусирован на детерминированной GUI-автоматизации Windows (локальный TCP 0.59 ms + параллельный мульти-таргет SSH, UIA кэш/дифф) с 0 сторонних pip-зависимостей (Python 3.9+ и встроенный csc.exe) и без телеметрии.",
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
      "При первом вызове сервер сам компилирует модульный 6-файловый C#-мост 85.5 KB встроенным .NET 4.x csc.exe. Без сторонних pip-зависимостей (Python 3.9+) и без SSH для локальной Windows или VM.",
    installTabs: [
      {
        id: "claude-code",
        label: "Claude Code",
        note: "Подключение одной командой с компактным профилем core на 7 инструментов (~1.9K токенов).",
        code: "claude mcp add win-ssh-gui -- uvx --from win-ssh-gui win-ssh-gui-mcp --local --auto-init --profile core",
      },
      {
        id: "codex-cli",
        label: "Codex CLI",
        note: "Регистрация локального stdio MCP-сервера в OpenAI Codex CLI.",
        code: "codex mcp add win-ssh-gui -- uvx --from win-ssh-gui win-ssh-gui-mcp --local --auto-init --profile core",
      },
      {
        id: "mcp-json",
        label: "Cursor / Antigravity JSON",
        note: "Подходит для mcp_config.json, .cursor/mcp.json и Claude Desktop.",
        code: `{
  "mcpServers": {
    "win-ssh-gui": {
      "command": "uvx",
      "args": ["--from", "win-ssh-gui", "win-ssh-gui-mcp", "--local", "--auto-init", "--profile", "core"]
    }
  }
}`,
      },
      {
        id: "uvx-pip",
        label: "uvx / pip + Remote SSH",
        note: "Ручная инициализация локального моста или удалённого SSH-туннеля.",
        code: `pip install win-ssh-gui
win-ssh-gui init --local
win-ssh-gui doctor --local`,
      },
    ],
  },
};
