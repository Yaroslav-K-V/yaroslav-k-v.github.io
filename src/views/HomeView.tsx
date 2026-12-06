import React from "react";
import { PageRoute, Project } from "../types";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { getLocalizedProjects } from "../data/projects";
import { contactsData } from "../data/contacts";

interface HomeViewProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject?: (project: Project) => void;
}

const FEATURED_SLUGS = ["meetbadi", "home-management", "unitra"];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  const { locale, t } = useLanguage();
  const localizedProjects = getLocalizedProjects(locale);
  const featuredProjects = FEATURED_SLUGS.map((slug) =>
    localizedProjects.find((p) => p.slug === slug),
  ).filter((p): p is Project => Boolean(p));

  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenProject = (project: Project) => {
    if (onSelectProject) {
      onSelectProject(project);
    } else {
      go("projects");
    }
  };

  return (
    <div className="space-y-14 max-w-4xl">
      {/* Hero */}
      <section className="pt-4 sm:pt-10 space-y-5">
        <p className="font-mono text-xs text-granite">Yaroslav Krupoder</p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-chalk leading-[1.1]">
          {t.home.roleTitle}
        </h1>
        <p className="text-base sm:text-lg text-stone leading-relaxed">
          {t.cvModal.summaryBio}
        </p>
        <p className="font-mono text-xs text-granite">{t.home.stackLine}</p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={contactsData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-control bg-bone text-canvas font-mono text-sm font-semibold hover:bg-chalk transition-colors"
          >
            <span>{t.cvModal.downloadPdf}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => go("contacts")}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-control border border-stroke bg-surface hover:border-graphite text-bone font-mono text-sm transition-colors"
          >
            {t.home.btnContacts}
          </button>
          <button
            type="button"
            onClick={() => go("about")}
            className="inline-flex items-center px-2 py-2.5 min-h-[44px] font-mono text-sm text-stone hover:text-bone transition-colors"
          >
            {t.home.btnAbout} →
          </button>
        </div>
      </section>

      {/* Selected projects */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-stroke pb-2">
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-chalk">
            {t.home.featuredTitle}
          </h2>
          <button
            type="button"
            onClick={() => go("projects")}
            className="font-mono text-xs text-signal hover:underline"
          >
            {t.home.viewAllProjects}
          </button>
        </div>

        <ul className="space-y-3">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <button
                type="button"
                onClick={() => handleOpenProject(project)}
                className="w-full text-left p-4 rounded-panel border border-stroke bg-surface/60 hover:border-graphite transition-colors space-y-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-bold text-chalk">
                    {project.title}
                  </span>
                  <span className="font-mono text-[11px] text-granite">
                    {project.tech.slice(0, 4).join(" · ")}
                  </span>
                </div>
                <p className="text-sm text-stone leading-relaxed">
                  {project.subtitle}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default HomeView;
