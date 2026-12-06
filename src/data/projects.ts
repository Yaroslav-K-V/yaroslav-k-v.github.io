import { Project } from "../types";
import type { Locale } from "../i18n/translations";

export const projects: Project[] = [
  {
    id: 1,
    slug: "meetbadi",
    title: "meetbadi.com",
    subtitle:
      "Production meeting platform — sole full-stack developer (internship)",
    description:
      "Live web platform I developed and maintained as the sole developer during my Grenergy LLC Erasmus+ traineeship: web app, Chrome extension, and Supabase backend.",
    categories: ["fullstack", "ai"],
    badge: "Live Service",
    features: [
      "Updated web app layouts and features, fixed bugs, and kept existing pages and tools running.",
      "Worked across the stack: TypeScript/JavaScript frontend and Chrome extension, Supabase/PostgreSQL data views.",
      "Connected third-party services (OpenRouter, Stripe, Resend) via REST APIs with authentication and error handling.",
      "Debugged data and integration issues reported by users; wrote docs for handover.",
    ],
    architecture: [
      "Frontend: web app + Chrome extension (TypeScript/JavaScript)",
      "Backend & data: Supabase / PostgreSQL dashboards and tooling views",
      "Integrations: REST APIs (OpenRouter, Stripe, Resend)",
    ],
    note: "Erasmus+ Traineeship at Grenergy LLC (Jun–Aug 2026) — sole full-stack developer.",
    tech: [
      "TypeScript",
      "JavaScript",
      "React",
      "Supabase",
      "PostgreSQL",
      "REST APIs",
      "OpenRouter",
    ],
    url: "https://meetbadi.com",
    video: "/meetbadi-tour.mp4",
    webm: "/meetbadi-tour.webm",
    image: "/meetbadi-poster.jpg",
  },
  {
    id: 2,
    slug: "unitra",
    title: "Unitra",
    subtitle: "AI-powered Python Unit Test Generator — Desktop App",
    description:
      "AI-powered desktop application that automatically generates Python unit tests from source code.",
    categories: ["ai", "desktop"],
    badge: "Open Source",
    features: [
      "Built an AST-based analysis engine to extract function signatures, docstrings, and type hints for structured prompt construction.",
      "Designed the LLM integration layer with prompt engineering to produce syntactically valid, runnable pytest test cases.",
      "Packaged as a desktop app using pywebview with a Flask backend and a custom HTML/CSS/JS frontend.",
    ],
    architecture: [
      "Analysis: Python AST parsing of function signatures, docstrings, and type hints",
      "AI layer: LLM APIs with structured prompt construction for pytest generation",
      "Desktop shell: Flask backend + custom HTML/CSS/JS frontend via pywebview",
    ],
    tech: [
      "Python",
      "Flask",
      "pywebview",
      "HTML",
      "CSS",
      "JavaScript",
      "LLM APIs",
      "pytest",
    ],
    github: "https://github.com/Yaroslav-K-V/Unitra",
  },
  {
    id: 3,
    slug: "pyglow",
    title: "PyGlow",
    subtitle: "Minimal Python Code Editor with Local AI Autocomplete",
    description:
      "Lightweight Python code editor built from scratch with syntax highlighting, search/replace, auto-indent, and multiple themes.",
    categories: ["desktop", "ai"],
    badge: "Open Source",
    features: [
      "Lightweight Python code editor built from scratch with syntax highlighting (Pygments), search/replace, auto-indent, and multiple themes.",
      "Integrated optional local LLM-based code autocomplete triggered inline while editing.",
      "Designed a modular plugin-style architecture with persistent user settings across sessions.",
    ],
    architecture: [
      "Editor: Python + PySide6 with Pygments syntax highlighting",
      "AI layer: optional local LLM-based inline autocomplete",
      "Architecture: modular plugin-style with persistent user settings",
    ],
    tech: ["Python", "PySide6", "Pygments", "Local LLM"],
    github: "https://github.com/Yaroslav-K-V/PyGlow",
    image: "/pyglow-poster.jpg",
    video: "/pyglow-demo.mp4",
    webm: "/pyglow-demo.webm",
  },
  {
    id: 4,
    slug: "applied-data-science",
    title: "Applied Data Science",
    subtitle: "Exploratory Data Analysis with Python — Jupyter Notebook",
    description:
      "Conducted exploratory data analysis on real estate pricing, retail sales, and student performance datasets.",
    categories: ["ai"],
    badge: "Open Source",
    features: [
      "Conducted exploratory data analysis on real estate pricing, retail sales, and student performance datasets.",
      "Cleaned and transformed raw datasets; built visualizations to surface key trends and correlations.",
      "Delivered structured Jupyter Notebook reports with reproducible analysis and documented findings.",
    ],
    architecture: [
      "Analysis: pandas data cleaning and transformation",
      "Visualization: seaborn charts for trends and correlations",
      "Delivery: structured Jupyter Notebook reports with documented findings",
    ],
    note: "pandas, seaborn, reproducible analysis with documented findings.",
    tech: ["Python", "pandas", "seaborn", "Jupyter Notebook"],
    github: "https://github.com/Yaroslav-K-V/applied-data-science",
  },
  {
    id: 5,
    slug: "hotspotguard",
    title: "HotspotGuard",
    subtitle: "macOS Wi-Fi watchdog — built with AI agents (Swift)",
    description:
      "An exercise in agentic development: a macOS menu bar app that monitors internet reachability and reconnects Wi-Fi hotspots — specced and directed by me, implemented with AI coding agents.",
    categories: ["desktop", "systems"],
    badge: "Open Source",
    features: [
      "Built agentically: architecture and specs first, code via AI agents, everything reviewed and verified by me.",
      "Menu bar status icon: green (online), yellow (reconnecting), red (offline), gray (paused).",
      "Real TCP handshake probing — catches captive portals and dead uplinks that look “connected”.",
      "Self-test suite (192 checks), SwiftLint / Periphery / jscpd gates, and GitHub Actions CI — same quality bar as hand-written code.",
    ],
    architecture: [
      "Process: spec → agent implementation → review → tests → docs",
      "Core: Swift package with protocol-based managers, no UI dependencies in core",
      "Delivery: script-built .app bundle with versioned tag releases",
    ],
    tech: [
      "Swift",
      "SwiftUI",
      "CoreWLAN",
      "Keychain",
      "SwiftPM",
      "GitHub Actions",
    ],
    github: "https://github.com/Yaroslav-K-V/hotspot-guard",
    image: "/hotspot-poster.jpg",
    video: "/hotspot-demo.mp4",
    webm: "/hotspot-demo.webm",
  },
  {
    id: 6,
    slug: "home-management",
    title: "Home Management",
    subtitle: "Smart Device API & Monitoring Dashboard — .NET 10",
    description:
      "Full-stack .NET 10 IoT / edge device management platform with a virtual device simulator, auto-discovery, SQLite persistence, Swagger REST API, and a real-time Blazor dashboard with rule-based workflows.",
    categories: ["fullstack", "systems"],
    badge: "Open Source",
    features: [
      "Virtual smart device simulator (HomeManagementDeviceApi) exposing /info, /config, /command, /shutdown, and /restart endpoints with multi-instance launch profiles (Device1–Device4).",
      "Automatic local port-range discovery (1235–1250 by default) that probes, registers, and polls running virtual devices with response-time and telemetry tracking.",
      "SQLite persistence via Entity Framework Core storing managed devices, telemetry snapshots, command execution logs, workflow rules, and workflow audit logs.",
      "REST Web API documented with Swagger / OpenAPI alongside a real-time Blazor Interactive Server dashboard and a background Trigger–Condition–Action workflow engine.",
    ],
    architecture: [
      "Device Simulator: Minimal ASP.NET Core Web API exposing device telemetry and remote actions",
      "Management Hub: Blazor Interactive Server + REST Controllers + EF Core / SQLite (homemanagement.db)",
      "Automation: Background DeviceMonitorService polling & WorkflowEngineService rule evaluation",
    ],
    note: "Built for DataArt IT Camp 2026: Build Your Edge (Workshop 4), extending the starter repository VladislavAntonyuk/HomeManagementDeviceApi.",
    tech: [
      "C#",
      ".NET 10",
      "Blazor Server",
      "ASP.NET Core",
      "EF Core",
      "SQLite",
      "Swagger / OpenAPI",
    ],
    github: "https://github.com/Yaroslav-K-V/HomeManagementDeviceApi-main",
    image: "/home-management-poster.jpg",
    video: "/home-management-demo.mp4",
    webm: "/home-management-demo.webm",
  },
];

type ProjectTranslation = Pick<
  Project,
  "subtitle" | "description" | "features" | "architecture" | "note"
>;

const projectTranslations: Record<
  Exclude<Locale, "en">,
  Record<string, ProjectTranslation>
> = {
  ua: {
    meetbadi: {
      subtitle:
        "Продакшн-платформа для зустрічей — єдиний full-stack розробник (стажування)",
      description:
        "Жива веб-платформа, яку я створював і підтримував як єдиний розробник під час стажування Erasmus+ у Grenergy LLC: веб-застосунок, розширення Chrome та бекенд на Supabase.",
      features: [
        "Оновлював верстку та функціональність веб-застосунку, виправляв баги та підтримував стабільну роботу сервісів.",
        "Працював на всіх рівнях стеку: фронтенд і розширення Chrome на TypeScript/JavaScript, подання даних у Supabase/PostgreSQL.",
        "Інтегрував сторонні сервіси (OpenRouter, Stripe, Resend) через REST API з автентифікацією та обробкою помилок.",
        "Налагоджував проблеми з даними та інтеграціями за зверненнями користувачів; писав технічну документацію для передачі справ.",
      ],
      architecture: [
        "Фронтенд: веб-застосунок + розширення Chrome (TypeScript/JavaScript)",
        "Бекенд і дані: дашборди та службові подання Supabase / PostgreSQL",
        "Інтеграції: REST API (OpenRouter, Stripe, Resend)",
      ],
      note: "Стажування Erasmus+ у Grenergy LLC (червень–серпень 2026) — єдиний full-stack розробник.",
    },
    unitra: {
      subtitle: "AI-генератор модульних тестів Python — десктопний застосунок",
      description:
        "Десктопний застосунок зі штучним інтелектом, який автоматично генерує модульні тести pytest із вихідного коду Python.",
      features: [
        "Створив рушій статичного аналізу на базі AST для вилучення сигнатур функцій, докстрінгів та анотацій типів.",
        "Спроєктував шар інтеграції з LLM та промпт-інжинірингом для генерації синтаксично валідних, готових до запуску тестів pytest.",
        "Запакував у кросплатформний десктопний застосунок на pywebview з бекендом Flask і кастомним інтерфейсом HTML/CSS/JS.",
      ],
      architecture: [
        "Аналіз: парсинг Python AST для вилучення сигнатур, докстрінгів і типів",
        "AI-рівень: LLM API зі структурованою побудовою промптів для генерації pytest",
        "Десктопна оболонка: бекенд Flask + інтерфейс HTML/CSS/JS через pywebview",
      ],
    },
    pyglow: {
      subtitle:
        "Мінімалістичний редактор коду Python з локальним AI-автодоповненням",
      description:
        "Легкий редактор коду Python, створений з нуля: підсвічування синтаксису, пошук і заміна, автовідступи та підтримка тем.",
      features: [
        "Легкий редактор коду Python із підсвічуванням синтаксису (Pygments), пошуком/заміною, автовідступами та кількома темами оформлення.",
        "Інтегровано опціональне локальне AI-автодоповнення коду на базі LLM прямо під час набору.",
        "Спроєктовано модульну плагін-архітектуру зі збереженням користувацьких налаштувань між сесіями.",
      ],
      architecture: [
        "Редактор: Python + PySide6 із підсвічуванням синтаксису Pygments",
        "AI-рівень: опціональне локальне інлайн-автодоповнення на базі LLM",
        "Архітектура: модульна структура зі збереженням стану сесії",
      ],
    },
    "applied-data-science": {
      subtitle:
        "Розвідувальний аналіз даних (EDA) на Python — Jupyter Notebook",
      description:
        "Дослідницький аналіз реальних наборів даних: ціноутворення нерухомості, роздрібні продажі та успішність студентів.",
      features: [
        "Провів розвідувальний аналіз даних (EDA) для датасетів ринку нерухомості, роздрібної торгівлі та успішності студентів.",
        "Очистив і трансформував сирі дані; побудував інформативні візуалізації для виявлення трендів і кореляцій.",
        "Оформив відтворювані звіти у Jupyter Notebook із задокументованими висновками.",
      ],
      architecture: [
        "Аналіз: очищення й трансформація даних у pandas",
        "Візуалізація: графіки seaborn для трендів і кореляцій",
        "Результат: структуровані звіти Jupyter Notebook із висновками",
      ],
      note: "pandas, seaborn, відтворюваний аналіз із задокументованими висновками.",
    },
    hotspotguard: {
      subtitle: "macOS Wi-Fi watchdog — створений з AI-агентами (Swift)",
      description:
        "Практика агентної розробки: застосунок у меню-барі macOS, який моніторить реальну доступність інтернету та автоматично перепідключає хотспоти — спроєктований мною та реалізований з AI-агентами.",
      features: [
        "Агентна розробка: спочатку архітектура й специфікації, код через AI-агентів, повне рев'ю та верифікація мною.",
        "Іконка статусу в меню-барі: зелена (онлайн), жовта (перепідключення), червона (офлайн), сіра (пауза).",
        "Перевірка реальним TCP-рукостисканням — виявляє captive-портали та «завислі» з'єднання.",
        "192 автоматичні перевірки, гейти SwiftLint / Periphery / jscpd та GitHub Actions CI — такий самий стандарт якості, як для ручного коду.",
      ],
      architecture: [
        "Процес: специфікація → реалізація агентом → рев'ю → тести → документація",
        "Ядро: Swift-пакет із протокольними менеджерами без UI-залежностей",
        "Доставка: скриптове збирання .app бандла з версіонованими релізами",
      ],
    },
    "home-management": {
      subtitle: "Smart Device API та дашборд моніторингу — .NET 10",
      description:
        "Full-stack .NET 10 рішення для керування IoT / edge-пристроями: симулятор віртуальних пристроїв, автовиявлення, збереження в SQLite, REST API зі Swagger та Blazor-дашборд із рушієм автоматичних сценаріїв.",
      features: [
        "Симулятор віртуальних смарт-пристроїв (HomeManagementDeviceApi) з ендпоїнтами /info, /config, /command, /shutdown та /restart і профілями запуску Device1–Device4.",
        "Автоматичне сканування діапазону локальних портів (1235–1250 за замовчуванням) для виявлення, реєстрації та опитування пристроїв із відстеженням часу відгуку.",
        "Збереження в SQLite через Entity Framework Core: реєстр пристроїв, останні знімки телеметрії, історія команд, правила та логи воркфлоу.",
        "REST Web API зі Swagger / OpenAPI, інтерактивний дашборд на Blazor Server та фоновий рушій сценаріїв «Тригер → Умова → Дія».",
      ],
      architecture: [
        "Симулятор пристроїв: Minimal ASP.NET Core Web API для телеметрії та віддалених команд",
        "Центр керування: Blazor Interactive Server + REST-контролери + EF Core / SQLite (homemanagement.db)",
        "Автоматизація: фоновий моніторинг DeviceMonitorService та рушій правил WorkflowEngineService",
      ],
      note: "Створено в межах DataArt IT Camp 2026: Build Your Edge (Workshop 4) на базі стартового репозиторію VladislavAntonyuk/HomeManagementDeviceApi.",
    },
  },
  bg: {
    meetbadi: {
      subtitle:
        "Продуктова платформа за срещи — единствен full-stack разработчик (стаж)",
      description:
        "Работеща уеб платформа, която разработвах и поддържах като единствен разработчик по време на стажа ми по Erasmus+ в Grenergy LLC: уеб приложение, Chrome разширение и Supabase бекенд.",
      features: [
        "Обновявах дизайни и функционалности в уеб приложението, отстранявах бъгове и поддържах съществуващите страници и инструменти.",
        "Работих в целия стек: TypeScript/JavaScript фронтенд и Chrome разширение, както и изгледи за данни в Supabase/PostgreSQL.",
        "Интегрирах външни услуги (OpenRouter, Stripe, Resend) чрез REST API с автентикация и обработка на грешки.",
        "Отстранявах проблеми с данни и интеграции, докладвани от потребители; подготвих документация за предаване на проекта.",
      ],
      architecture: [
        "Фронтенд: уеб приложение + Chrome разширение (TypeScript/JavaScript)",
        "Бекенд и данни: табла и инструментални изгледи в Supabase / PostgreSQL",
        "Интеграции: REST API (OpenRouter, Stripe, Resend)",
      ],
      note: "Стаж по програма Erasmus+ в Grenergy LLC (юни–август 2026) — единствен full-stack разработчик.",
    },
    unitra: {
      subtitle: "AI генератор на Python модулни тестове — десктоп приложение",
      description:
        "Десктоп приложение с изкуствен интелект, което автоматично генерира модулни тестове pytest от изходен код на Python.",
      features: [
        "Изградих AST базиран анализатор за извличане на сигнатури на функции, docstrings и типова информация за структурирани промптове.",
        "Проектирах слоя за LLM интеграция и промпт инженеринг за генериране на валидни и изпълними pytest тестове.",
        "Пакетирах приложението за десктоп чрез pywebview с Flask бекенд и собствен HTML/CSS/JS интерфейс.",
      ],
      architecture: [
        "Анализ: Python AST парсване на сигнатури, docstrings и типове",
        "AI слой: LLM API със структурирани промптове за pytest генериране",
        "Десктоп обвивка: Flask бекенд + HTML/CSS/JS фронтенд чрез pywebview",
      ],
    },
    pyglow: {
      subtitle: "Минималистичен Python редактор с локално AI автодовършване",
      description:
        "Лек редактор за Python код, изграден от нулата, с оцветяване на синтаксиса, търсене/замяна, автоматичен отстъп и теми.",
      features: [
        "Лек редактор за Python код, създаден от нулата, с оцветяване на синтаксиса (Pygments), търсене/замяна, авто-отстъп и множество теми.",
        "Интегрирано опционално локално LLM автодовършване на код директно при писане.",
        "Модулна плъгин архитектура със запазване на потребителските настройки между сесиите.",
      ],
      architecture: [
        "Редактор: Python + PySide6 с Pygments оцветяване на синтаксиса",
        "AI слой: опционално локално LLM автодовършване при писане",
        "Архитектура: модулна плъгин система с постоянни настройки",
      ],
    },
    "applied-data-science": {
      subtitle:
        "Проучвателен анализ на данни (EDA) с Python — Jupyter Notebook",
      description:
        "Проучвателен анализ на реални набори от данни за цени на недвижими имоти, продажби на дребно и представяне на студенти.",
      features: [
        "Проведен проучвателен анализ на данни (EDA) върху набори за недвижими имоти, търговия на дребно и студентски резултати.",
        "Почистване и трансформация на сурови данни; изграждане на визуализации за откриване на тенденции и корелации.",
        "Структурирани Jupyter Notebook доклади с възпроизводим анализ и документирани изводи.",
      ],
      architecture: [
        "Анализ: почистване и трансформация на данни с pandas",
        "Визуализация: seaborn графики за тенденции и корелации",
        "Резултат: структурирани Jupyter Notebook доклади с изводи",
      ],
      note: "pandas, seaborn, възпроизводим анализ с документирани изводи.",
    },
    hotspotguard: {
      subtitle: "macOS Wi-Fi watchdog — изграден с AI агенти (Swift)",
      description:
        "Практика в агентната разработка: macOS приложение в меню лентата, което следи реалната интернет свързаност и презакача Wi-Fi хотспотове — специфицирано и ръководено от мен, реализирано с AI агенти.",
      features: [
        "Агентна разработка: първо архитектура и спецификации, код чрез AI агенти, пълен преглед и верификация от мен.",
        "Икона за статус в меню лентата: зелена (онлайн), жълта (свързване), червена (офлайн), сива (пауза).",
        "Реални TCP handshake проверки — улавя captive портали и увиснали връзки, които изглеждат активни.",
        "Набор от 192 автоматични теста, SwiftLint / Periphery / jscpd проверки и GitHub Actions CI.",
      ],
      architecture: [
        "Процес: спецификация → имплементация с агент → преглед → тестове → документация",
        "Ядро: Swift пакет с протоколни мениджъри без UI зависимости",
        "Доставка: скриптово изграден .app пакет с версионирани релийзи",
      ],
    },
    "home-management": {
      subtitle: "Smart Device API и табло за наблюдение — .NET 10",
      description:
        "Full-stack .NET 10 решение за управление на IoT / edge устройства: симулатор на виртуални устройства, автоматично откриване, SQLite съхранение, Swagger REST API и Blazor табло с машина за автоматизирани работни процеси.",
      features: [
        "Симулатор на виртуални смарт устройства (HomeManagementDeviceApi) с крайни точки /info, /config, /command, /shutdown и /restart и профили Device1–Device4.",
        "Автоматично сканиране на локални портове (1235–1250 по подразбиране) за откриване, регистриране и опресняване на устройства с проследяване на времето за отговор.",
        "Съхранение в SQLite чрез Entity Framework Core: управлявани устройства, телеметрия, история на командите, правила и логове на работните процеси.",
        "REST Web API със Swagger / OpenAPI, интерактивно Blazor Server табло в реално време и фонова машина за правила „Тригер → Условие → Действие“.",
      ],
      architecture: [
        "Симулатор на устройства: Minimal ASP.NET Core Web API за телеметрия и отдалечени команди",
        "Център за управление: Blazor Interactive Server + REST контролери + EF Core / SQLite (homemanagement.db)",
        "Автоматизация: фонов DeviceMonitorService и машина за правила WorkflowEngineService",
      ],
      note: "Създадено в рамките на DataArt IT Camp 2026: Build Your Edge (Workshop 4) на базата на стартовото хранилище VladislavAntonyuk/HomeManagementDeviceApi.",
    },
  },
};

export function getLocalizedProjects(locale: Locale): Project[] {
  if (locale === "en") return projects;
  const dict = projectTranslations[locale];
  if (!dict) return projects;
  return projects.map((project) => {
    const localized = dict[project.slug];
    if (!localized) return project;
    return {
      ...project,
      ...localized,
    };
  });
}
