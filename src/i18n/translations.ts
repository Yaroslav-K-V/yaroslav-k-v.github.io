export type Locale = "en" | "ua" | "bg";

export interface Translations {
  nav: {
    welcome: string;
    about: string;
    projects: string;
    contacts: string;
    resume: string;
    copyEmail: string;
    emailCopied: string;
    animationsOn: string;
    animationsOff: string;
    commandMenu: string;
  };
  home: {
    roleTitle: string;
    stackLine: string;
    btnAbout: string;
    btnContacts: string;
    featuredTitle: string;
    viewAllProjects: string;
  };
  about: {
    badge: string;
    viewCredential: string;
    infoLocationLabel: string;
    infoLocationValue: string;
    infoLocationSub: string;
    spokenLanguagesLabel: string;
    spokenLanguagesValue: string;
    milestones: {
      grenergy: {
        role: string;
        organization: string;
        location: string;
        program: string;
        period: string;
        highlights: string[];
      };
      university: {
        role: string;
        organization: string;
        location: string;
        period: string;
        highlights: string[];
      };
    };
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    projectsCount: string;
    filterAll: string;
    filterFullstack: string;
    filterAi: string;
    filterDesktop: string;
    filterSystems: string;
    viewDossier: string;
    keyFeatures: string;
    featuredBadge: string;
    featuredMarker: string;
    statusLive: string;
    statusInProgress: string;
    statusOpenSource: string;
    highlightsLabel: string;
    stackOverviewLabel: string;
    layersSuffix: string;
    stackPrefix: string;
    liveDemoBtn: string;
    demoBtn: string;
    codeBtn: string;
    detailsBtn: string;
    emptyTitle: string;
    emptySubtitle: string;
    showAllBtn: string;
  };
  modal: {
    openService: string;
    openGithub: string;
    close: string;
  };
  contacts: {
    badge: string;
    title: string;
    subtitle: string;
    statusAvailable: string;
    infoRepliesLabel: string;
    infoRepliesValue: string;
    infoRepliesSub: string;
    infoLocationLabel: string;
    infoLocationValue: string;
    infoLocationSub: string;
    infoAvailabilityLabel: string;
    infoAvailabilityValue: string;
    infoAvailabilitySub: string;
    cvTitle: string;
    cvDesc: string;
    previewCv: string;
    downloadCv: string;
    copyLink: string;
    linkCopied: string;
    scheduleTitle: string;
    scheduleTag: string;
    scheduleDesc: string;
    scheduleBtn: string;
    writeDirectly: string;
    noEmailApp: string;
    formName: string;
    formEmail: string;
    formTopic: string;
    formTopicJob: string;
    formTopicInternship: string;
    formTopicCollab: string;
    formTopicQuestion: string;
    formMessage: string;
    formSend: string;
    formSending: string;
    formSentSuccess: string;
    formSendAnother: string;
    formErrInvalidEmail: string;
    formErrCheckFields: string;
    formErrBlocked: string;
    formErrGeneric: string;
    formErrNoConnection: string;
    channelsTitle: string;
    copy: string;
    copied: string;
    toastCopiedPrefix: string;
    channels: {
      email: {
        indexTag: string;
        title: string;
        status: string;
        description: string;
        actionLabel: string;
      };
      telegram: {
        indexTag: string;
        title: string;
        status: string;
        description: string;
        actionLabel: string;
      };
      linkedin: {
        indexTag: string;
        title: string;
        status: string;
        description: string;
        actionLabel: string;
      };
      github: {
        indexTag: string;
        title: string;
        status: string;
        description: string;
        actionLabel: string;
      };
    };
  };
  footer: {
    rights: string;
    backToTop: string;
  };
  cmdPalette: {
    placeholder: string;
    groupActions: string;
    groupProjects: string;
    groupNavigation: string;
    groupPreferences: string;
    actionPreviewCv: string;
    actionPreviewCvSub: string;
    actionDownloadCv: string;
    actionDownloadCvSub: string;
    actionBookCall: string;
    actionBookCallSub: string;
    actionCopyEmail: string;
    actionEmailCopied: string;
    actionOpenTelegram: string;
    actionOpenGithub: string;
    actionOpenLinkedin: string;
    actionCopyProfile: string;
    actionCopyProfileSub: string;
    actionProfileCopied: string;
    prefLanguage: string;
    noResults: string;
    footerHint: string;
  };
  cvModal: {
    eyebrow: string;
    title: string;
    updatedBadge: string;
    summaryEducation: string;
    summaryExperience: string;
    summaryStack: string;
    openNewTab: string;
    downloadPdf: string;
    copyLink: string;
    linkCopied: string;
    close: string;
    mobileSummaryNote: string;
    sectionSummary: string;
    sectionExperience: string;
    sectionEducation: string;
    sectionSkills: string;
    sectionProjects: string;
    sectionCertifications: string;
    summaryBio: string;
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      welcome: "Welcome",
      about: "About",
      projects: "Projects",
      contacts: "Contacts",
      resume: "Resume",
      copyEmail: "Copy Email",
      emailCopied: "Copied!",
      animationsOn: "Animations: On",
      animationsOff: "Animations: Off",
      commandMenu: "Command Menu",
    },
    home: {
      roleTitle: "Junior Full-Stack & AI Automation Developer",
      stackLine:
        "Python · TypeScript · React · C# / .NET · Blazor · Supabase / PostgreSQL · AI Agents (MCP)",
      btnAbout: "About Me",
      btnContacts: "Contacts",
      featuredTitle: "Selected Work",
      viewAllProjects: "All 6 projects →",
    },
    about: {
      badge: "About Me",
      viewCredential: "Verify Credential",
      infoLocationLabel: "Location",
      infoLocationValue: "Varna, Bulgaria",
      infoLocationSub: "Open to remote · short-term relocation",
      spokenLanguagesLabel: "Spoken Languages: ",
      spokenLanguagesValue: "Ukrainian — Native · English — B2 (C1 Reading)",
      milestones: {
        grenergy: {
          role: "AI Agent Developer Intern",
          organization: "Grenergy LLC",
          location: "Istanbul",
          program: "Erasmus+ Traineeship",
          period: "Jun 2026 – Aug 2026",
          highlights: [
            "Completed an Erasmus+ Traineeship developing and maintaining a production AI platform spanning a web application, Chrome extension, and Supabase backend as the sole developer.",
            "Architected an OAuth 2.1 authorization server in TypeScript for Model Context Protocol (MCP) connectors and external tool integrations.",
            "Designed a multi-tenant PostgreSQL/Supabase database schema with granular Row-Level Security (RLS) policies.",
            "Implemented end-to-end Stripe billing, customer entitlements, and transactional email via Resend.",
            "Built lightweight API clients from scratch for OpenRouter (LLM routing) and payment gateways without external SDK dependencies.",
            "Managed VPS infrastructure and automated CI/CD deployment pipelines.",
          ],
        },
        university: {
          role: "BSc Software Engineering",
          organization: "Varna University of Management",
          location: "Varna, Bulgaria",
          period: "Sep 2025 – Present",
          highlights: [
            "Relevant coursework: Object-Oriented Programming, Data Structures & Algorithms, Software Design, SDLC, Agile.",
          ],
        },
      },
    },
    projects: {
      badge: "Portfolio",
      title: "Selected Engineering Works",
      subtitle:
        "Production platforms, desktop utilities, AST developer tooling, and applied data science.",
      projectsCount: "projects",
      filterAll: "All Projects",
      filterFullstack: "Full-stack",
      filterAi: "AI & Agents",
      filterDesktop: "Desktop Apps",
      filterSystems: "Systems & IoT",
      viewDossier: "Details",
      keyFeatures: "Key Features",
      featuredBadge: "Featured",
      featuredMarker: "FEATURED PROJECT",
      statusLive: "Live",
      statusInProgress: "In progress",
      statusOpenSource: "Open source",
      highlightsLabel: "Highlights",
      stackOverviewLabel: "Stack Overview",
      layersSuffix: "layers",
      stackPrefix: "Stack:",
      liveDemoBtn: "Live Demo",
      demoBtn: "Demo",
      codeBtn: "Code",
      detailsBtn: "Details",
      emptyTitle: "Nothing here yet",
      emptySubtitle: "No projects in this category — try another filter.",
      showAllBtn: "Show all",
    },
    modal: {
      openService: "Open Live Service",
      openGithub: "View on GitHub",
      close: "Close (Esc)",
    },
    contacts: {
      badge: "Contacts",
      title: "Get in Touch",
      subtitle:
        "Direct channels, schedule a call, or send a message directly through the form.",
      statusAvailable: "Open to internship & junior opportunities",
      infoRepliesLabel: "Replies",
      infoRepliesValue: "Within a day",
      infoRepliesSub: "I check mail daily",
      infoLocationLabel: "Primary Location & Time",
      infoLocationValue: "Varna, Bulgaria",
      infoLocationSub: "Open to remote · short-term relocation",
      infoAvailabilityLabel: "Current Availability",
      infoAvailabilityValue: "Open to Junior roles",
      infoAvailabilitySub: "Full-time / Part-time / Remote",
      cvTitle: "Curriculum Vitae",
      cvDesc:
        "My CV: background, Grenergy internship, skills, projects, and contact info.",
      previewCv: "Preview CV",
      downloadCv: "Download CV",
      copyLink: "Copy Link",
      linkCopied: "Link Copied!",
      scheduleTitle: "Schedule a 15-Minute Intro Chat",
      scheduleTag: "DIRECT CALENDAR",
      scheduleDesc:
        "Choose a suitable time on Google Meet or Zoom for a quick intro or interview chat.",
      scheduleBtn: "Book 15-min call",
      writeDirectly: "Write me directly",
      noEmailApp: "No email app needed",
      formName: "Your name",
      formEmail: "Your email",
      formTopic: "Topic",
      formTopicJob: "Job offer",
      formTopicInternship: "Internship",
      formTopicCollab: "Collaboration",
      formTopicQuestion: "Question",
      formMessage: "Hi Yaroslav, …",
      formSend: "Send message",
      formSending: "Sending…",
      formSentSuccess: "Message sent — I usually reply within a day.",
      formSendAnother: "Send another message",
      formErrInvalidEmail: "That email doesn’t look right — double-check it.",
      formErrCheckFields:
        "Something in the form looks off — check and try again.",
      formErrBlocked: "Sending is blocked right now — try email instead.",
      formErrGeneric: "Couldn’t send — try again in a minute.",
      formErrNoConnection: "No connection — check your internet and try again.",
      channelsTitle: "Direct Channels",
      copy: "Copy",
      copied: "Copied!",
      toastCopiedPrefix: "Copied",
      channels: {
        email: {
          indexTag: "Email",
          title: "Email",
          status: "Replies within a day",
          description:
            "Best way to reach me — jobs, internships, or questions about my work.",
          actionLabel: "Write",
        },
        telegram: {
          indexTag: "Messenger",
          title: "Telegram",
          status: "Replies fast",
          description: "Fastest reply — usually within a few hours.",
          actionLabel: "Open",
        },
        linkedin: {
          indexTag: "Network",
          title: "LinkedIn",
          status: "Profile",
          description: "Work history, education, and background.",
          actionLabel: "Open",
        },
        github: {
          indexTag: "Code",
          title: "GitHub",
          status: "Open source",
          description: "My code — projects, commits, and open source.",
          actionLabel: "Open",
        },
      },
    },
    footer: {
      rights: "All rights reserved",
      backToTop: "Back to top",
    },
    cmdPalette: {
      placeholder: "Type a command or search projects, CV, contacts…",
      groupActions: "Quick Actions",
      groupProjects: "Projects",
      groupNavigation: "Navigation",
      groupPreferences: "Preferences",
      actionPreviewCv: "Preview CV (Quick Look)",
      actionPreviewCvSub: "Read 1-page PDF inline without leaving the site",
      actionDownloadCv: "Download CV (PDF)",
      actionDownloadCvSub: "Save Yaroslav_Krupoder_CV.pdf",
      actionBookCall: "Book 15-min Intro Call",
      actionBookCallSub: "Google Meet / Zoom calendar slot",
      actionCopyEmail: "Copy Email Address",
      actionEmailCopied: "Copied to clipboard!",
      actionOpenTelegram: "Message on Telegram",
      actionOpenGithub: "Open GitHub Profile",
      actionOpenLinkedin: "Open LinkedIn Profile",
      actionCopyProfile: "Copy Profile for AI / ATS",
      actionCopyProfileSub: "Markdown summary matching /llms.txt",
      actionProfileCopied: "Profile copied to clipboard!",
      prefLanguage: "Switch Language",
      noResults: "No matching commands or projects found.",
      footerHint: "↑↓ to navigate · ↵ to select · Esc to close",
    },
    cvModal: {
      eyebrow: "CURRICULUM VITAE · QUICK LOOK",
      title: "Yaroslav Krupoder — Resume",
      updatedBadge: "Updated Oct 2026 · 1 Page",
      summaryEducation: "BSc Software Engineering · VUM (2025–Present)",
      summaryExperience: "AI Agent Developer Intern · Grenergy LLC (2026)",
      summaryStack: "Python · TypeScript · React · C# / .NET · Supabase",
      openNewTab: "Open in New Tab",
      downloadPdf: "Download PDF",
      copyLink: "Copy Link",
      linkCopied: "Copied!",
      close: "Close",
      mobileSummaryNote:
        "Mobile-friendly CV summary — use the buttons above to open or download the full 1-page PDF.",
      sectionSummary: "Summary",
      sectionExperience: "Experience",
      sectionEducation: "Education",
      sectionSkills: "Technical Skills",
      sectionProjects: "Selected Projects",
      sectionCertifications: "Certifications",
      summaryBio:
        "Software Engineering student with hands-on experience building AI applications, MCP connectors, and scalable backend integrations. Completed an Erasmus+ Traineeship developing a production AI platform using TypeScript, PostgreSQL/Supabase, and LLM APIs as the sole developer.",
    },
  },
  ua: {
    nav: {
      welcome: "Головна",
      about: "Про мене",
      projects: "Проєкти",
      contacts: "Контакти",
      resume: "Резюме",
      copyEmail: "Скопіювати Email",
      emailCopied: "Скопійовано!",
      animationsOn: "Анімації: Увімкнено",
      animationsOff: "Анімації: Вимкнено",
      commandMenu: "Командне меню",
    },
    home: {
      roleTitle: "Junior Full-Stack & AI Automation Developer",
      stackLine:
        "Python · TypeScript · React · C# / .NET · Blazor · Supabase / PostgreSQL · AI Agents (MCP)",
      btnAbout: "Про мене",
      btnContacts: "Контакти",
      featuredTitle: "Обрані проєкти",
      viewAllProjects: "Усі 6 проєктів →",
    },
    about: {
      badge: "Про мене",
      viewCredential: "Перевірити сертифікат",
      infoLocationLabel: "Локація",
      infoLocationValue: "Варна, Болгарія",
      infoLocationSub: "Відкритий до remote та короткострокової релокації",
      spokenLanguagesLabel: "Мови спілкування: ",
      spokenLanguagesValue:
        "Українська — Рідна · Англійська — B2 (C1 читання тех. документації)",
      milestones: {
        grenergy: {
          role: "AI Agent Developer Intern",
          organization: "Grenergy LLC",
          location: "Стамбул",
          program: "Стажування Erasmus+",
          period: "Чер 2026 – Сер 2026",
          highlights: [
            "Пройшов стажування за програмою Erasmus+: як єдиний розробник створював і підтримував продакшн AI-платформу, що охоплює веб-застосунок, розширення Chrome та бекенд на Supabase.",
            "Спроєктував сервер авторизації OAuth 2.1 на TypeScript для конекторів Model Context Protocol (MCP) та інтеграцій із зовнішніми інструментами.",
            "Розробив мультитенантну схему PostgreSQL/Supabase з детальними політиками Row-Level Security (RLS).",
            "Реалізував наскрізний білінг Stripe, керування правами клієнтів і транзакційні листи через Resend.",
            "З нуля написав легкі API-клієнти для OpenRouter (маршрутизація LLM) і платіжних шлюзів без зовнішніх SDK.",
            "Керував VPS-інфраструктурою та автоматизованими CI/CD-пайплайнами розгортання.",
          ],
        },
        university: {
          role: "BSc Програмна інженерія",
          organization: "Varna University of Management",
          location: "Варна, Болгарія",
          period: "Вер 2025 – Дотепер",
          highlights: [
            "Профільні дисципліни: Об'єктно-орієнтоване програмування, Структури даних та алгоритми, Проєктування ПЗ, SDLC, Agile.",
          ],
        },
      },
    },
    projects: {
      badge: "Портфоліо",
      title: "Вибрані інженерні роботи",
      subtitle:
        "Продакшн-платформи, десктопні утиліти, розробницькі інструменти на AST та прикладна наука про дані.",
      projectsCount: "проєктів",
      filterAll: "Усі проєкти",
      filterFullstack: "Full-stack",
      filterAi: "AI та Агенти",
      filterDesktop: "Десктопні застосунки",
      filterSystems: "Системи та IoT",
      viewDossier: "Детальніше",
      keyFeatures: "Ключові можливості",
      featuredBadge: "Вибране",
      featuredMarker: "КЛЮЧОВИЙ ПРОЄКТ",
      statusLive: "Наживо",
      statusInProgress: "У розробці",
      statusOpenSource: "Open source",
      highlightsLabel: "Ключове",
      stackOverviewLabel: "Технології та архітектура",
      layersSuffix: "рівні",
      stackPrefix: "Стек:",
      liveDemoBtn: "Живий сайт",
      demoBtn: "Демо",
      codeBtn: "Код",
      detailsBtn: "Деталі",
      emptyTitle: "У цій категорії порожньо",
      emptySubtitle: "Немає проєктів за цим фільтром — спробуйте інший.",
      showAllBtn: "Показати всі",
    },
    modal: {
      openService: "Відкрити живий сервіс",
      openGithub: "Переглянути на GitHub",
      close: "Закрити (Esc)",
    },
    contacts: {
      badge: "Контакти",
      title: "Зв’язатися зі мною",
      subtitle:
        "Прямі канали зв’язку, запис на дзвінок або швидке повідомлення через форму.",
      statusAvailable: "Відкритий до стажувань та Junior позицій",
      infoRepliesLabel: "Час відповіді",
      infoRepliesValue: "Протягом дня",
      infoRepliesSub: "Перевіряю пошту щодня",
      infoLocationLabel: "Локація та Часовий пояс",
      infoLocationValue: "Варна, Болгарія",
      infoLocationSub: "Відкритий до remote та короткострокової релокації",
      infoAvailabilityLabel: "Поточна доступність",
      infoAvailabilityValue: "Відкритий до Junior ролей",
      infoAvailabilitySub: "Full-time / Part-time / Remote",
      cvTitle: "Curriculum Vitae",
      cvDesc:
        "Моє резюме: освіта, досвід у Grenergy LLC, навички, проєкти та контакти.",
      previewCv: "Переглянути CV",
      downloadCv: "Завантажити CV",
      copyLink: "Скопіювати лінк",
      linkCopied: "Лінк скопійовано!",
      scheduleTitle: "Запланувати 15-хвилинний дзвінок",
      scheduleTag: "ОНЛАЙН КАЛЕНДАР",
      scheduleDesc:
        "Оберіть зручний час для знайомства чи інтерв’ю в Google Meet або Zoom.",
      scheduleBtn: "Записатися на дзвінок",
      writeDirectly: "Написати напряму",
      noEmailApp: "Без поштового клієнта",
      formName: "Ваше ім’я",
      formEmail: "Ваш email",
      formTopic: "Тема повідомлення",
      formTopicJob: "Пропозиція роботи",
      formTopicInternship: "Стажування",
      formTopicCollab: "Співпраця",
      formTopicQuestion: "Запитання",
      formMessage: "Привіт, Ярославе, …",
      formSend: "Надіслати повідомлення",
      formSending: "Надсилання…",
      formSentSuccess:
        "Повідомлення надіслано — зазвичай відповідаю протягом дня.",
      formSendAnother: "Надіслати ще одне",
      formErrInvalidEmail: "Перевірте правильність адреси email.",
      formErrCheckFields:
        "Перевірте заповнення полів форми та спробуйте ще раз.",
      formErrBlocked:
        "Відправлення тимчасово недоступне — напишіть, будь ласка, на email.",
      formErrGeneric: "Не вдалося надіслати — спробуйте за хвилину.",
      formErrNoConnection:
        "Немає з’єднання — перевірте інтернет і спробуйте ще раз.",
      channelsTitle: "Прямі канали",
      copy: "Скопіювати",
      copied: "Скопійовано!",
      toastCopiedPrefix: "Скопійовано:",
      channels: {
        email: {
          indexTag: "Пошта",
          title: "Email",
          status: "Відповідь протягом дня",
          description:
            "Найкращий спосіб зв’язатися — щодо вакансій, стажувань або запитань по проєктах.",
          actionLabel: "Написати",
        },
        telegram: {
          indexTag: "Месенджер",
          title: "Telegram",
          status: "Швидка відповідь",
          description:
            "Найшвидший зв’язок — зазвичай відповідаю за кілька годин.",
          actionLabel: "Відкрити",
        },
        linkedin: {
          indexTag: "Мережа",
          title: "LinkedIn",
          status: "Профіль",
          description: "Досвід роботи, освіта та професійні контакти.",
          actionLabel: "Відкрити",
        },
        github: {
          indexTag: "Код",
          title: "GitHub",
          status: "Open source",
          description: "Мій код — проєкти, коміти та відкриті репозиторії.",
          actionLabel: "Відкрити",
        },
      },
    },
    footer: {
      rights: "Усі права захищено",
      backToTop: "Нагору",
    },
    cmdPalette: {
      placeholder: "Введіть команду або шукайте проєкти, CV, контакти…",
      groupActions: "Швидкі дії",
      groupProjects: "Проєкти",
      groupNavigation: "Навігація",
      groupPreferences: "Налаштування",
      actionPreviewCv: "Переглянути CV (Quick Look)",
      actionPreviewCvSub: "Відкрити 1-сторінкове PDF прямо на сайті",
      actionDownloadCv: "Завантажити CV (PDF)",
      actionDownloadCvSub: "Зберегти файл Yaroslav_Krupoder_CV.pdf",
      actionBookCall: "Записатися на 15-хв дзвінок",
      actionBookCallSub: "Обрати слот у Google Meet / Zoom",
      actionCopyEmail: "Скопіювати Email адресу",
      actionEmailCopied: "Скопійовано в буфер!",
      actionOpenTelegram: "Написати в Telegram",
      actionOpenGithub: "Відкрити профіль GitHub",
      actionOpenLinkedin: "Відкрити профіль LinkedIn",
      actionCopyProfile: "Скопіювати профіль для AI / ATS",
      actionCopyProfileSub: "Markdown-резюме у форматі /llms.txt",
      actionProfileCopied: "Профіль скопійовано!",
      prefLanguage: "Змінити мову",
      noResults: "Команд або проєктів за цим запитом не знайдено.",
      footerHint: "↑↓ навігація · ↵ обрати · Esc закрити",
    },
    cvModal: {
      eyebrow: "CURRICULUM VITAE · ШВИДКИЙ ПЕРЕГЛЯД",
      title: "Ярослав Круподер — Резюме",
      updatedBadge: "Оновлено Жовт 2026 · 1 стор.",
      summaryEducation: "BSc Software Engineering · VUM (2025–дотепер)",
      summaryExperience: "AI Agent Developer Intern · Grenergy LLC (2026)",
      summaryStack: "Python · TypeScript · React · C# / .NET · Supabase",
      openNewTab: "У новій вкладці",
      downloadPdf: "Завантажити PDF",
      copyLink: "Скопіювати лінк",
      linkCopied: "Скопійовано!",
      close: "Закрити",
      mobileSummaryNote:
        "Адаптивний конспект резюме для мобільних — скористайтеся кнопками вище, щоб відкрити або завантажити повний PDF.",
      sectionSummary: "Профіль",
      sectionExperience: "Досвід",
      sectionEducation: "Освіта",
      sectionSkills: "Технічні навички",
      sectionProjects: "Ключові проєкти",
      sectionCertifications: "Сертифікації",
      summaryBio:
        "Студент програмної інженерії з практичним досвідом створення AI-застосунків, MCP-конекторів і масштабованих бекенд-інтеграцій. Пройшов стажування Erasmus+, розробляючи продакшн AI-платформу на TypeScript, PostgreSQL/Supabase та LLM API як єдиний розробник.",
    },
  },
  bg: {
    nav: {
      welcome: "Начало",
      about: "За мен",
      projects: "Проекти",
      contacts: "Контакти",
      resume: "CV",
      copyEmail: "Копирай Email",
      emailCopied: "Копирано!",
      animationsOn: "Анимации: Вкл",
      animationsOff: "Анимации: Изкл",
      commandMenu: "Командно меню",
    },
    home: {
      roleTitle: "Junior Full-Stack & AI Automation Developer",
      stackLine:
        "Python · TypeScript · React · C# / .NET · Blazor · Supabase / PostgreSQL · AI Agents (MCP)",
      btnAbout: "За мен",
      btnContacts: "Контакти",
      featuredTitle: "Избрани проекти",
      viewAllProjects: "Всички 6 проекта →",
    },
    about: {
      badge: "За мен",
      viewCredential: "Провери сертификат",
      infoLocationLabel: "Локация",
      infoLocationValue: "Варна, България",
      infoLocationSub:
        "Отворен за дистанционна работа и краткосрочна релокация",
      spokenLanguagesLabel: "Говорими езици: ",
      spokenLanguagesValue: "Украински — Роден · Английски — B2 (C1 четене)",
      milestones: {
        grenergy: {
          role: "AI Agent Developer Intern",
          organization: "Grenergy LLC",
          location: "Истанбул",
          program: "Стаж Erasmus+",
          period: "Юни 2026 – Авг 2026",
          highlights: [
            "Преминах стаж по програма Erasmus+: като единствен разработчик създавах и поддържах продукционна AI платформа, обхващаща уеб приложение, Chrome разширение и Supabase бекенд.",
            "Проектирах OAuth 2.1 сървър за авторизация на TypeScript за конектори Model Context Protocol (MCP) и интеграции с външни инструменти.",
            "Разработих мултитенантна PostgreSQL/Supabase схема с детайлни политики Row-Level Security (RLS).",
            "Реализирах цялостно Stripe таксуване, права на клиентите и транзакционни имейли чрез Resend.",
            "Изградих от нулата леки API клиенти за OpenRouter (маршрутизиране на LLM) и платежни шлюзове без външни SDK.",
            "Управлявах VPS инфраструктура и автоматизирани CI/CD процеси за разгръщане.",
          ],
        },
        university: {
          role: "BSc Софтуерно инженерство",
          organization: "Varna University of Management",
          location: "Варна, България",
          period: "Сеп 2025 – Настояще",
          highlights: [
            "Основни дисциплини: Обектно-ориентирано програмиране, Структури от данни и алгоритми, Софтуерен дизайн, SDLC, Agile.",
          ],
        },
      },
    },
    projects: {
      badge: "Портфолио",
      title: "Избрани инженерни проекти",
      subtitle:
        "Продукционни платформи, десктоп приложения, AST инструменти за разработчици и приложен анализ на данни.",
      projectsCount: "проекта",
      filterAll: "Всички проекти",
      filterFullstack: "Full-stack",
      filterAi: "AI & Агенти",
      filterDesktop: "Десктоп приложения",
      filterSystems: "Системи и IoT",
      viewDossier: "Детайли",
      keyFeatures: "Ключови функционалности",
      featuredBadge: "Избрано",
      featuredMarker: "ОСНОВЕН ПРОЕКТ",
      statusLive: "Активно",
      statusInProgress: "В процес",
      statusOpenSource: "Open source",
      highlightsLabel: "Акценти",
      stackOverviewLabel: "Технологии и архитектура",
      layersSuffix: "слоя",
      stackPrefix: "Стек:",
      liveDemoBtn: "Демо на живо",
      demoBtn: "Демо",
      codeBtn: "Код",
      detailsBtn: "Детайли",
      emptyTitle: "Няма проекти в тази категория",
      emptySubtitle: "Опитайте друг филтър от менюто по-горе.",
      showAllBtn: "Покажи всички",
    },
    modal: {
      openService: "Отвори услугата",
      openGithub: "Преглед в GitHub",
      close: "Затвори (Esc)",
    },
    contacts: {
      badge: "Контакти",
      title: "Свържете се с мен",
      subtitle:
        "Директни канали, запазване на разговор или съобщение директно през формата.",
      statusAvailable: "Отворен за стажове и Junior позиции",
      infoRepliesLabel: "Време за отговор",
      infoRepliesValue: "В рамките на деня",
      infoRepliesSub: "Проверявам пощата си ежедневно",
      infoLocationLabel: "Локация и Часова зона",
      infoLocationValue: "Варна, България",
      infoLocationSub:
        "Отворен за дистанционна работа и краткосрочна релокация",
      infoAvailabilityLabel: "Текуща наличност",
      infoAvailabilityValue: "Отворен за Junior позиции",
      infoAvailabilitySub: "Full-time / Part-time / Remote",
      cvTitle: "Curriculum Vitae",
      cvDesc:
        "Моята автобиография: образование, опит в Grenergy LLC, умения, проекти и контакти.",
      previewCv: "Преглед на CV",
      downloadCv: "Изтегли CV",
      copyLink: "Копирай линк",
      linkCopied: "Линкът е копиран!",
      scheduleTitle: "Запазете 15-минутен разговор",
      scheduleTag: "ОНЛАЙН КАЛЕНДАР",
      scheduleDesc:
        "Изберете удобно време в Google Meet или Zoom за кратък опознавателен разговор.",
      scheduleBtn: "Запази час",
      writeDirectly: "Пишете ми директно",
      noEmailApp: "Не изисква имейл клиент",
      formName: "Вашето име",
      formEmail: "Вашият имейл",
      formTopic: "Тема",
      formTopicJob: "Предложение за работа",
      formTopicInternship: "Стаж",
      formTopicCollab: "Сътрудничество",
      formTopicQuestion: "Въпрос",
      formMessage: "Здравей, Ярослав, …",
      formSend: "Изпрати съобщение",
      formSending: "Изпращане…",
      formSentSuccess:
        "Съобщението е изпратено — обикновено отговарям в рамките на деня.",
      formSendAnother: "Изпрати друго",
      formErrInvalidEmail: "Този имейл не изглежда валиден — проверете го.",
      formErrCheckFields: "Проверете полетата във формата и опитайте отново.",
      formErrBlocked:
        "Изпращането е временно блокирано — моля, използвайте директния имейл.",
      formErrGeneric: "Неуспешно изпращане — опитайте отново след минута.",
      formErrNoConnection:
        "Няма връзка — проверете интернета си и опитайте отново.",
      channelsTitle: "Директни канали",
      copy: "Копирай",
      copied: "Копирано!",
      toastCopiedPrefix: "Копирано:",
      channels: {
        email: {
          indexTag: "Имейл",
          title: "Email",
          status: "Отговор в рамките на деня",
          description:
            "Най-добрият начин за връзка — за работа, стажове или въпроси относно проектите ми.",
          actionLabel: "Пиши",
        },
        telegram: {
          indexTag: "Месинджър",
          title: "Telegram",
          status: "Бърз отговор",
          description:
            "Най-бърза обратна връзка — обикновено в рамките на няколко часа.",
          actionLabel: "Отвори",
        },
        linkedin: {
          indexTag: "Мрежа",
          title: "LinkedIn",
          status: "Профил",
          description: "Професионален опит, образование и контакти.",
          actionLabel: "Отвори",
        },
        github: {
          indexTag: "Код",
          title: "GitHub",
          status: "Open source",
          description: "Моят код — проекти, комити и отворени хранилища.",
          actionLabel: "Отвори",
        },
      },
    },
    footer: {
      rights: "Всички права запазени",
      backToTop: "Към началото",
    },
    cmdPalette: {
      placeholder: "Въведете команда или търсете проекти, CV, контакти…",
      groupActions: "Бързи действия",
      groupProjects: "Проекти",
      groupNavigation: "Навигация",
      groupPreferences: "Настройки",
      actionPreviewCv: "Преглед на CV (Quick Look)",
      actionPreviewCvSub: "Прочетете PDF автобиографията директно тук",
      actionDownloadCv: "Изтегли CV (PDF)",
      actionDownloadCvSub: "Запази Yaroslav_Krupoder_CV.pdf",
      actionBookCall: "Запази 15-мин разговор",
      actionBookCallSub: "Google Meet / Zoom календар",
      actionCopyEmail: "Копирай имейл адрес",
      actionEmailCopied: "Копирано в клипборда!",
      actionOpenTelegram: "Пиши в Telegram",
      actionOpenGithub: "Отвори GitHub профил",
      actionOpenLinkedin: "Отвори LinkedIn профил",
      actionCopyProfile: "Копирай профил за AI / ATS",
      actionCopyProfileSub: "Markdown резюме във формат /llms.txt",
      actionProfileCopied: "Профилът е копиран!",
      prefLanguage: "Смяна на език",
      noResults: "Няма намерени команди или проекти.",
      footerHint: "↑↓ навигация · ↵ избор · Esc затваряне",
    },
    cvModal: {
      eyebrow: "CURRICULUM VITAE · БЪРЗ ПРЕГЛЕД",
      title: "Ярослав Круподер — Автобиография",
      updatedBadge: "Обновено Окт 2026 · 1 стр.",
      summaryEducation: "BSc Software Engineering · VUM (2025–Настояще)",
      summaryExperience: "AI Agent Developer Intern · Grenergy LLC (2026)",
      summaryStack: "Python · TypeScript · React · C# / .NET · Supabase",
      openNewTab: "Отвори в нов раздел",
      downloadPdf: "Изтегли PDF",
      copyLink: "Копирай линк",
      linkCopied: "Копирано!",
      close: "Затвори",
      mobileSummaryNote:
        "Мобилно резюме — използвайте бутоните по-горе, за да отворите или изтеглите пълния PDF.",
      sectionSummary: "Резюме",
      sectionExperience: "Опит",
      sectionEducation: "Образование",
      sectionSkills: "Технически умения",
      sectionProjects: "Избрани проекти",
      sectionCertifications: "Сертификати",
      summaryBio:
        "Студент по софтуерно инженерство с практически опит в изграждането на AI приложения, MCP конектори и мащабируеми бекенд интеграции. Завърших стаж по програма Erasmus+, разработвайки продукционна AI платформа с TypeScript, PostgreSQL/Supabase и LLM API като единствен разработчик.",
    },
  },
};
