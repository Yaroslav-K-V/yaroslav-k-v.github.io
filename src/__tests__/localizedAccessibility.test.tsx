import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { VideoPreview } from "../components/VideoPreview";
import { ModalLoader, RouteLoader } from "../components/RouteLoader";
import { ContactsView } from "../views/ContactsView";
import { ProjectsView } from "../views/ProjectsView";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../data/projects";
import { Locale, translations } from "../i18n/translations";
import { useLanguage } from "../i18n/LanguageContext";

vi.mock("../i18n/LanguageContext", () => ({
  useLanguage: vi.fn(),
}));

const expected = {
  en: {
    selectLanguage: "Select language:",
    toggleMenu: "Toggle menu",
    footer: "GitHub profile",
    linkedin: "LinkedIn profile",
    copyResume: "Copy direct link to resume",
    repository: "View GitHub repository",
    service: "Visit live service",
    copyEmail: "Copy Email",
    downloadCv: "Download CV",
    play: "Play demo: Example",
    image: "Screenshot: Example",
    loadingView: "Loading view",
    loading: "Loading...",
  },
  ua: {
    selectLanguage: "Вибрати мову:",
    toggleMenu: "Перемкнути меню",
    footer: "Профіль GitHub",
    linkedin: "Профіль LinkedIn",
    copyResume: "Скопіювати пряме посилання на резюме",
    repository: "Переглянути репозиторій GitHub",
    service: "Відвідати сайт проєкту",
    copyEmail: "Скопіювати Email",
    downloadCv: "Завантажити CV",
    play: "Відтворити демо: Example",
    image: "Знімок екрана: Example",
    loadingView: "Завантаження сторінки",
    loading: "Завантаження...",
  },
  bg: {
    selectLanguage: "Избор на език:",
    toggleMenu: "Превключване на менюто",
    footer: "Профил в GitHub",
    linkedin: "Профил в LinkedIn",
    copyResume: "Копирайте директната връзка към автобиографията",
    repository: "Преглед на GitHub хранилището",
    service: "Посетете сайта на проекта",
    copyEmail: "Копирайте имейл адреса",
    downloadCv: "Изтеглете CV",
    play: "Пуснете демото: Example",
    image: "Екранна снимка: Example",
    loadingView: "Зареждане на страницата",
    loading: "Зареждане...",
  },
} satisfies Record<Locale, Record<string, string>>;

describe.each(["en", "ua", "bg"] as const)(
  "localized accessible interface (%s)",
  (locale) => {
    beforeEach(() => {
      vi.mocked(useLanguage).mockReturnValue({
        locale,
        setLocale: vi.fn(),
        t: translations[locale],
      });
    });

    it("renders localized navigation and footer labels", () => {
      const nav = renderToStaticMarkup(
        <Navbar currentRoute="welcome" onNavigate={vi.fn()} />,
      );
      const footer = renderToStaticMarkup(<Footer />);
      expect(nav).toContain(expected[locale].selectLanguage);
      expect(nav).toContain(`aria-label="${expected[locale].toggleMenu}"`);
      expect(footer).toContain(`aria-label="${expected[locale].footer}"`);
      expect(footer).toContain(`aria-label="${expected[locale].linkedin}"`);
      expect(nav).toContain(`title="${expected[locale].copyEmail} (`);
      expect(nav).toContain(`title="${expected[locale].downloadCv}"`);
    });

    it("uses localized labels in project views and contact actions", () => {
      vi.stubGlobal("window", {
        matchMedia: () => ({ matches: true }),
        location: { search: "" },
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      });
      try {
        const projectView = renderToStaticMarkup(
          <ProjectsView onSelectProject={vi.fn()} />,
        );
        const modal = renderToStaticMarkup(
          <ProjectModal project={projects[0]} onClose={vi.fn()} />,
        );
        const contacts = renderToStaticMarkup(<ContactsView />);
        expect(projectView).toContain(`title="${expected[locale].service}"`);
        expect(projectView).toContain(`title="${expected[locale].repository}"`);
        expect(projectView).toContain(
          `aria-label="${expected[locale].play.replace("Example", projects[0].title)}"`,
        );
        expect(modal).toContain(
          `aria-label="${expected[locale].play.replace("Example", projects[0].title)}"`,
        );
        expect(contacts).toContain(`title="${expected[locale].copyResume}"`);
      } finally {
        vi.unstubAllGlobals();
      }
    });

    it("renders localized media labels and loading announcements", () => {
      vi.stubGlobal("window", {
        matchMedia: () => ({ matches: true }),
      });
      try {
        const video = renderToStaticMarkup(
          <VideoPreview
            src="/example.mp4"
            alt={`${translations[locale].projects.demo} Example`}
            playLabel={`${translations[locale].projects.playDemo} Example`}
          />,
        );
        const image = renderToStaticMarkup(
          <VideoPreview
            src="/example.png"
            alt={`${translations[locale].projects.screenshot} Example`}
          />,
        );
        expect(video).toContain(`aria-label="${expected[locale].play}"`);
        expect(image).toContain(`alt="${expected[locale].image}"`);
        expect(renderToStaticMarkup(<RouteLoader />)).toContain(
          expected[locale].loadingView,
        );
        expect(renderToStaticMarkup(<ModalLoader />)).toContain(
          expected[locale].loading,
        );
      } finally {
        vi.unstubAllGlobals();
      }
    });
  },
);
