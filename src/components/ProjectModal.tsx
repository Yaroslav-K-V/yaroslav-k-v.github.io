import React, { useEffect, useRef } from "react";
import { Project, ProjectBadge } from "../types";
import { getLocalizedProjects } from "../data/projects";
import { X, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { VideoPreview } from "./VideoPreview";
import { useLanguage } from "../i18n/LanguageContext";
import { useModalScrollLock } from "../utils/modalScrollLock";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const { locale, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const activeProject = project
    ? getLocalizedProjects(locale).find((p) => p.slug === project.slug) ||
      project
    : null;

  const projectRef = useRef<Project | null>(null);
  projectRef.current = activeProject;
  const isOpen = Boolean(activeProject);

  useModalScrollLock(dialogRef, isOpen);

  // Scroll to top whenever a new project is selected
  useEffect(() => {
    if (project) {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }
  }, [project]);

  // Sync imperative <dialog> showModal() / close() with activeProject state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback for browsers that do not yet support closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleLightDismissFallback = (event: MouseEvent) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        if (event.target === dialog) {
          const rect = dialog.getBoundingClientRect();
          const isInDialog =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;
          if (!isInDialog) {
            dialog.close();
          }
        }
      }
    };

    dialog.addEventListener("click", handleLightDismissFallback);
    return () => {
      dialog.removeEventListener("click", handleLightDismissFallback);
    };
  }, []);

  const handleDialogClose = () => {
    if (projectRef.current !== null) {
      onCloseRef.current();
    }
  };

  const getStatusBadge = (badge: ProjectBadge) => {
    switch (badge) {
      case "Live Service":
        return {
          label: t.projects.statusLive,
          className: "bg-[#ee6018]/10 text-[#ee6018] border-[#ee6018]/30",
          dotClass: "bg-[#ee6018]",
        };
      case "In Progress":
        return {
          label: t.projects.statusInProgress,
          className: "bg-amber-500/10 text-amber-400 border-amber-500/30",
          dotClass: "bg-amber-500",
        };
      case "Open Source":
        return {
          label: t.projects.statusOpenSource,
          className: "bg-zinc-500/10 text-zinc-300 border-[#3d3a39]",
          dotClass: "bg-zinc-400",
        };
      default:
        return {
          label: String(badge).toUpperCase(),
          className: "bg-zinc-500/10 text-zinc-300 border-[#3d3a39]",
          dotClass: "bg-zinc-400",
        };
    }
  };

  const status = activeProject ? getStatusBadge(activeProject.badge) : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-title"
      {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
      onClose={handleDialogClose}
      className="m-0 mt-auto sm:m-auto w-full max-w-3xl max-h-[92dvh] sm:max-h-[88dvh] glass-panel text-bone !rounded-t-[14px] !rounded-b-none sm:!rounded-panel border border-stroke p-0 backdrop:bg-canvas/80 backdrop:backdrop-blur-xl open:flex open:flex-col overflow-hidden outline-none"
    >
      {activeProject && status && (
        <>
          <div className="shrink-0 flex items-start justify-between gap-4 px-4 sm:px-6 pt-4 sm:pt-5 pb-3 border-b border-stroke">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="project-title"
                  className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-chalk"
                >
                  {activeProject.title}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-control border font-mono text-[10px] ${status.className}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-[2px] ${status.dotClass}`}
                  />
                  {status.label}
                </span>
              </div>
              <p className="text-sm text-stone mt-1">
                {activeProject.subtitle}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="shrink-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 p-2 -mr-2 rounded-control text-granite hover:text-bone hover:bg-stroke/40 transition-colors"
              aria-label={t.modal.close}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto overscroll-none px-4 sm:px-6 py-5 space-y-5"
          >
            {(activeProject.video || activeProject.image) && (
              <VideoPreview
                src={activeProject.video ?? activeProject.image ?? ""}
                webm={activeProject.webm}
                poster={activeProject.image}
                alt={`${activeProject.video ? t.projects.demo : t.projects.screenshot} ${activeProject.title}`}
                playLabel={`${t.projects.playDemo} ${activeProject.title}`}
              />
            )}

            <p className="text-sm sm:text-base text-stone leading-relaxed">
              {activeProject.description}
            </p>

            {activeProject.features.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-granite">
                  {t.projects.keyFeatures}
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone leading-relaxed marker:text-granite">
                  {activeProject.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-granite">
                {t.projects.stackOverviewLabel}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {activeProject.tech.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded-control border border-stroke bg-canvas/60 text-xs font-mono text-stone"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {activeProject.note && (
              <p className="text-xs text-granite italic">
                {activeProject.note}
              </p>
            )}
          </div>

          <div className="shrink-0 flex flex-wrap items-center gap-2.5 px-4 sm:px-6 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] border-t border-stroke bg-canvas/70">
            {activeProject.url && (
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 [@media(pointer:coarse)]:min-h-[44px] rounded-control bg-bone text-canvas font-mono text-xs font-semibold hover:bg-chalk transition-colors"
              >
                <span>{t.modal.openService}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {activeProject.github && (
              <a
                href={activeProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 [@media(pointer:coarse)]:min-h-[44px] rounded-control border border-stroke bg-canvas/60 text-bone font-mono text-xs font-medium hover:bg-stroke/40 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>{t.modal.openGithub}</span>
              </a>
            )}
          </div>
        </>
      )}
    </dialog>
  );
};

export default ProjectModal;
