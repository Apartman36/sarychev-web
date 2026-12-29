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
      "Every contender installed fresh from PyPI or GitHub Releases in isolated directories and verified against deterministic WinForms and Chrome form oracles.",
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
          { name: "SkyDesk v5.2.1 (--profile frontier)", displayValue: "~1.1K tok", pct: 14.1, note: "Minimalist cloud profile, e1..eN lines, -86% vs Windows-MCP", status: "win" },
          { name: "SkyDesk v5.2.1 (--profile local-sgr)", displayValue: "~1.1K tok", pct: 14.5, note: "Local 4B-35B VLM profile, shot coords & fail-closed guards", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "~7,309 tok", pct: 93.6, note: "6 tools (29.2 KB nested schema)", status: "warn" },
          { name: "Windows-MCP 0.9.1", displayValue: "~7,812 tok", pct: 100, note: "21 tools (31.2 KB schema)", status: "warn" },
        ],
      },
      {
        id: "active-ram",
        title: "Peak Private Memory under 1440p + UIA Load",
        unitNote: "MB private bytes commit (lower is better)",
        entries: [
          { name: "SkyDesk v5.2.1 (218 KB C# + Fluent 2 GUI)", displayValue: "53.3 MB", pct: 8.0, note: "87.2 MB WS (-58.3% priv vs DeskDive), 0.06-0.17% idle CPU", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "127.9 MB", pct: 19.3, note: "124.1 MB WS (idle 16.1 / 5.1 MB)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "663.6 MB", pct: 100, note: "210.9 MB WS, 83 pkgs, Py >=3.14", status: "warn" },
        ],
      },
      {
        id: "screenshot",
        title: "Full-Screen 2560x1440 Screenshot (p50)",
        unitNote: "Milliseconds + encoded payload",
        entries: [
          { name: "SkyDesk v5.2.1", displayValue: "138.6 ms", pct: 39.1, note: "190 KB native 1440p JPEG, -66% shot element tokens via e1..eN", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "248.2 ms", pct: 70.0, note: "235 KB native 1440p JPEG", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "354.3 ms", pct: 100, note: "367 KB PNG (downscaled to 1080p*)", status: "warn" },
        ],
      },
      {
        id: "uia",
        title: "UI Automation / Snapshot Tree (p50)",
        unitNote: "Milliseconds (lower is faster)",
        entries: [
          { name: "SkyDesk v5.2.1 (CUIAutomation8)", displayValue: "21.0 ms", pct: 6.3, note: "40 elems; 6.4 ms cached (ttl=5s)", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "52.3 ms", pct: 15.7, note: "4 nodes, no cache (52.5 ms repeat)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "333.3 ms", pct: 100, note: "No cache (328.1 ms repeat)", status: "warn" },
        ],
      },
      {
        id: "typing",
        title: "Type 30 chars Unicode + Emoji on ru-RU Desktop (p50)",
        unitNote: "Milliseconds + OpenSSH Session 0 readiness",
        entries: [
          { name: "SkyDesk v5.2.1 (SendInput Unicode)", displayValue: "605.4 ms", pct: 81.6, note: "100% exact, OpenSSH Sess. 0 PASS", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "733.1 ms", pct: 98.8, note: "100% exact, OpenSSH Sess. 0 FAIL", status: "neutral" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "742.1 ms", pct: 100, note: "100% exact, OpenSSH Sess. 0 FAIL", status: "neutral" },
        ],
      },
    ],
    tradeoffsTitle: "Honest trade-offs",
    tradeoffs: [
      "DeskDive v0.5.2 beats SkyDesk on local Windows cold start (39.6 ms vs 52.6 ms) and idle RAM (16.1 / 5.1 MB vs 23.7 / 19.1 MB headless) because native Rust has no .NET CLR baseline, though SkyDesk uses -29.7% less Peak WS and -58.3% less Peak Private under active 1440p load and stays at 0.06-0.17% idle CPU with the Fluent 2 Glass GUI open.",
      "Windows-MCP 0.9.1 tied SkyDesk at 7/9 in the Layer 2 Arena and finished the Chrome form task faster on gpt-6.1-terra (21.4s / 8 calls vs 24.8s / 14 calls) via numbered DOM labels, at the cost of Python >=3.14, 158 MB venv (83 pkgs), ~7,812-token schema, 663.6 MB peak private RAM, and PostHog telemetry on by default.",
      "SkyDesk v5.2.1 is the only server passing pure OpenSSH Session 0 natively, shipping a 218 KB C# + Fluent 2 Glass binary (0 pip deps, 0 Defender threats), 2 clean profiles cutting MCP schemas ~7x, 0/3 -> 2/3 local VLM Chrome form breakthrough, 362.5K Layer 2 tokens, and 21/21 cloud PASS in the 13-model Arena.",
    ],
    vlmMeta:
      "Hardware: NVIDIA GeForce RTX 5060 Ti 16 GB, CUDA 12 llama-server.exe (-c 8192, temperature=0). Verified across both 4 WinForms Oracle tasks and the v5.2 T4 Chrome multi-field form benchmark.",
    vlmSummaryKpis: [
      { value: "0/3 -> 2/3", label: "Local VLM T4 Chrome form pass with --profile local-sgr (0 errors)", tone: "success" },
      { value: "-66%", label: "Annotated shot element tokens via compact e1..eN lines", tone: "accent" },
      { value: "0 / 8", label: "8K context overflows on WinForms Oracle (vs 3/8 full)", tone: "success" },
      { value: "76.6 tok/s", label: "Qwen3.5-4B speed at 7.1 GiB VRAM (7 turns to solve Chrome form)", tone: "default" },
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
    vlmTakeawaysTitle: "Local VLM engineering findings (v5.2.1)",
    vlmTakeaways: [
      "On the hard T4 Chrome form benchmark (name input, native <select> dropdown, checkbox, submit), --profile local-sgr with compact e1..eN lines lifted RTX 5060 Ti local VLMs from 0/3 (0/6 in v4/v5.0) to 2/3 with 0 MCP tool errors: Qwen3.5-4B solved in 7 turns and Qwen4-35B-A3B solved in 6 calls / 7 turns.",
      "Across the 4-task desktop stress suite (Calculator, Notepad Cyrillic+emoji, Chrome form, MS Paint), --profile local-sgr lifted Qwen3.5-9B from 1/4 (25%) to 3/4 (75%) with 0 errors and cut aggregate tool errors by -81.3% (16 -> 3).",
      "Replacing JSON element arrays with compact e1..eN lines reduced Chrome form tokens across every tested model without exception (-16.8% to -43.2%) while eliminating 8K context overflows (3/8 -> 0/8) on the WinForms Oracle suite.",
      "Native win_gui_launch via CreateProcessW eliminated launch schema guessing, and MCP bridge overhead stayed at ~5-7% of wall time while local LLM inference accounted for ~85-90%.",
    ],
    installEyebrow: "Quick start",
    installTitle: "1-command Windows MCP setup",
    installSubtitle:
      "Auto-compiles the 218 KB modular 8-file C# driver and Windows 11 Fluent 2 Glass Tray GUI on first call via built-in .NET 4.x csc.exe. Zero third-party pip dependencies on Python 3.11+, 2 clean profiles frontier and local-sgr, zero SSH required for local Windows or VMs, and 100% win-ssh-gui alias compatibility.",
    installTabs: [
      {
        id: "claude-code",
        label: "Claude Code & Desktop",
        note: "Add directly via Claude CLI with --profile frontier (minimalist cloud profile + compact e1..eN lines).",
        code: "claude mcp add --scope user skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile frontier",
      },
      {
        id: "codex",
        label: "Codex",
        note: "Register as a local stdio MCP server in OpenAI Codex with --profile frontier.",
        code: "codex mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile frontier",
      },
      {
        id: "cursor-antigravity",
        label: "Cursor / Antigravity",
        note: "Works in .cursor/mcp.json, Antigravity mcp_config.json, and Claude Desktop.",
        code: `{
  "mcpServers": {
    "skydesk": {
      "command": "uvx",
      "args": ["--from", "skydesk", "skydesk-mcp", "--local", "--auto-init", "--profile", "frontier"]
    }
  }
}`,
      },
      {
        id: "lm-studio",
        label: "LM Studio (Local VLM)",
        note: "Drop into ~/.lmstudio/mcp.json with --profile local-sgr for 4B-35B local VLMs.",
        code: `{
  "mcpServers": {
    "skydesk": {
      "command": "uvx",
      "args": ["--from", "skydesk", "skydesk-mcp", "--local", "--auto-init", "--profile", "local-sgr"]
    }
  }
}`,
      },
      {
        id: "uvx-pip",
        label: "uvx / pip + SSH Fleet",
        note: "Direct CLI bootstrap on Windows or remote Linux/macOS tunnel over resilient OpenSSH.",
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
      "Все участники установлены с нуля из PyPI или GitHub Releases в изолированные папки и проверены детерминированными оракулами WinForms и Chrome-формы.",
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
          { name: "SkyDesk v5.2.1 (--profile frontier)", displayValue: "~1.1K tok", pct: 14.1, note: "Минималистичный облачный профиль, строки e1..eN, -86% к Windows-MCP", status: "win" },
          { name: "SkyDesk v5.2.1 (--profile local-sgr)", displayValue: "~1.1K tok", pct: 14.5, note: "Профиль для 4B-35B локальных VLM, shot-координаты и fail-closed защиты", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "~7,309 tok", pct: 93.6, note: "6 инструментов (вложенная схема 29.2 KB)", status: "warn" },
          { name: "Windows-MCP 0.9.1", displayValue: "~7,812 tok", pct: 100, note: "21 инструмент (схема 31.2 KB)", status: "warn" },
        ],
      },
      {
        id: "active-ram",
        title: "Пиковая приватная память под 1440p + UIA нагрузкой",
        unitNote: "MB Private Bytes commit (меньше = лучше)",
        entries: [
          { name: "SkyDesk v5.2.1 (218 KB C# + Fluent 2 GUI)", displayValue: "53.3 MB", pct: 8.0, note: "87.2 MB WS (-58.3% priv к DeskDive), 0.06-0.17% idle CPU", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "127.9 MB", pct: 19.3, note: "124.1 MB WS (простой 16.1 / 5.1 MB)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "663.6 MB", pct: 100, note: "210.9 MB WS, 83 пакета, Python >=3.14", status: "warn" },
        ],
      },
      {
        id: "screenshot",
        title: "Скриншот экрана 2560x1440 (p50)",
        unitNote: "Миллисекунды + размер файла",
        entries: [
          { name: "SkyDesk v5.2.1", displayValue: "138.6 ms", pct: 39.1, note: "190 KB нативный 1440p JPEG, -66% токенов элементов через e1..eN", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "248.2 ms", pct: 70.0, note: "235 KB нативный 1440p JPEG", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "354.3 ms", pct: 100, note: "367 KB PNG (ужимает до 1080p*)", status: "warn" },
        ],
      },
      {
        id: "uia",
        title: "Снимок дерева UI Automation / Snapshot (p50)",
        unitNote: "Миллисекунды (меньше = быстрее)",
        entries: [
          { name: "SkyDesk v5.2.1 (CUIAutomation8)", displayValue: "21.0 ms", pct: 6.3, note: "40 эл.; 6.4 ms кэш (ttl=5s)", status: "win" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "52.3 ms", pct: 15.7, note: "4 узла, без кэша (52.5 ms повтор)", status: "neutral" },
          { name: "Windows-MCP 0.9.1", displayValue: "333.3 ms", pct: 100, note: "Без кэша (328.1 ms повтор)", status: "warn" },
        ],
      },
      {
        id: "typing",
        title: "Ввод 30 символов Unicode + эмодзи на ru-RU (p50)",
        unitNote: "Миллисекунды + работа через OpenSSH Session 0",
        entries: [
          { name: "SkyDesk v5.2.1 (SendInput Unicode)", displayValue: "605.4 ms", pct: 81.6, note: "100% точно, OpenSSH Sess. 0 PASS", status: "win" },
          { name: "Windows-MCP 0.9.1", displayValue: "733.1 ms", pct: 98.8, note: "100% точно, OpenSSH Sess. 0 FAIL", status: "neutral" },
          { name: "DeskDive v0.5.2 (Rust)", displayValue: "742.1 ms", pct: 100, note: "100% точно, OpenSSH Sess. 0 FAIL", status: "neutral" },
        ],
      },
    ],
    tradeoffsTitle: "Честные компромиссы",
    tradeoffs: [
      "DeskDive v0.5.2 быстрее стартует локально на Windows (39.6 ms против 52.6 ms) и держит меньше idle RAM (16.1 / 5.1 MB против 23.7 / 19.1 MB без трея) за счёт нативного Rust без .NET CLR, но под нагрузкой 1440p SkyDesk потребляет на 29.7% меньше Peak WS и на 58.3% меньше Peak Private при 0.06-0.17% CPU с открытым Fluent 2 Glass GUI.",
      "Windows-MCP 0.9.1 разделил со SkyDesk 7/9 в Layer 2 Arena и быстрее прошёл Chrome-форму на gpt-6.1-terra (21.4с / 8 вызовов против 24.8с / 14) за счёт нумерованных DOM-меток, но требует Python >=3.14, 158 MB venv (83 пакета), ~7,812 токенов схемы, 663.6 MB пиковой памяти и PostHog-телеметрию по умолчанию.",
      "SkyDesk v5.2.1 остаётся единственным сервером, нативно проходящим чистый OpenSSH Session 0, с бинарником 218 KB + Fluent 2 Glass GUI (0 pip deps, 0 угроз Defender), 2 чистыми профилями MCP (~7x компактнее), прорывом 0/3 -> 2/3 локальных VLM на Chrome-форме, 362.5K токенов в Layer 2 Arena и 21/21 у облачных моделей.",
    ],
    vlmMeta:
      "Железо: NVIDIA GeForce RTX 5060 Ti 16 GB, CUDA 12 llama-server.exe (-c 8192, temperature=0). Проверка на 4 задачах WinForms Oracle и стресс-тесте Chrome-формы T4 в v5.2.",
    vlmSummaryKpis: [
      { value: "0/3 -> 2/3", label: "Прохождение Chrome-формы T4 локальными VLM с --profile local-sgr (0 ошибок)", tone: "success" },
      { value: "-66%", label: "Снижение токенов элементов скриншота за счёт строк e1..eN", tone: "accent" },
      { value: "0 / 8", label: "Переполнений 8K-контекста на WinForms Oracle (против 3/8 в full)", tone: "success" },
      { value: "76.6 tok/s", label: "Скорость Qwen3.5-4B на 7.1 GiB VRAM (7 ходов на Chrome-форму)", tone: "default" },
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
    vlmTakeawaysTitle: "Инженерные выводы по локальным VLM (v5.2.1)",
    vlmTakeaways: [
      "На сложной Chrome-форме T4 (поле имени, нативный <select>, чекбокс, отправка) профиль --profile local-sgr со строками e1..eN поднял локальные VLM на RTX 5060 Ti с 0/3 (0/6 в v4/v5.0) до 2/3 при 0 ошибках MCP: Qwen3.5-4B решила за 7 ходов, а Qwen4-35B-A3B за 6 вызовов и 7 ходов.",
      "На полном стресс-тесте из 4 задач (Калькулятор, Блокнот с кириллицей и эмодзи, Chrome-форма, Paint) --profile local-sgr поднял Qwen3.5-9B с 1/4 (25%) до 3/4 (75%) при 0 ошибках и сократил общее число ошибок инструментов на -81.3% (16 -> 3).",
      "Замена JSON-массивов элементов на компактные строки e1..eN снизила расход токенов на Chrome-форме на каждой протестированной модели (-16.8%..-43.2%) и полностью убрала переполнения 8K-контекста (3/8 -> 0/8) на WinForms Oracle.",
      "Нативный win_gui_launch через CreateProcessW убрал ошибки запуска приложений, а накладные расходы самого MCP-моста остались на уровне ~5-7% общего времени против ~85-90% на инференс VLM.",
    ],
    installEyebrow: "Быстрый старт",
    installTitle: "Подключение MCP за одну команду",
    installSubtitle:
      "При первом вызове сервер сам компилирует модульный 8-файловый C#-драйвер 218 KB и Windows 11 Fluent 2 Glass Tray GUI встроенным .NET 4.x csc.exe. Ноль сторонних pip-зависимостей на Python 3.11+, 2 чистых профиля frontier и local-sgr, без SSH для локальной Windows или VM и со 100% совместимостью алиасов win-ssh-gui.",
    installTabs: [
      {
        id: "claude-code",
        label: "Claude Code & Desktop",
        note: "Подключение одной командой с профилем --profile frontier (облачные модели + строки e1..eN).",
        code: "claude mcp add --scope user skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile frontier",
      },
      {
        id: "codex",
        label: "Codex",
        note: "Регистрация локального stdio MCP-сервера в OpenAI Codex с --profile frontier.",
        code: "codex mcp add skydesk -- uvx --from skydesk skydesk-mcp --local --auto-init --profile frontier",
      },
      {
        id: "cursor-antigravity",
        label: "Cursor / Antigravity",
        note: "Подходит для .cursor/mcp.json, Antigravity mcp_config.json и Claude Desktop.",
        code: `{
  "mcpServers": {
    "skydesk": {
      "command": "uvx",
      "args": ["--from", "skydesk", "skydesk-mcp", "--local", "--auto-init", "--profile", "frontier"]
    }
  }
}`,
      },
      {
        id: "lm-studio",
        label: "LM Studio (Local VLM)",
        note: "Конфиг для ~/.lmstudio/mcp.json с --profile local-sgr для локальных 4B-35B VLM.",
        code: `{
  "mcpServers": {
    "skydesk": {
      "command": "uvx",
      "args": ["--from", "skydesk", "skydesk-mcp", "--local", "--auto-init", "--profile", "local-sgr"]
    }
  }
}`,
      },
      {
        id: "uvx-pip",
        label: "uvx / pip + SSH Fleet",
        note: "Ручная инициализация локального моста или отказоустойчивого удалённого SSH-туннеля.",
        code: `pip install skydesk
skydesk init --local
skydesk doctor --local`,
      },
    ],
  },
};
