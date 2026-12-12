import React, { useEffect, useMemo, useRef, useState } from "react";
import { contactsData } from "../data/contacts";
import { getLocalizedProjects } from "../data/projects";
import { getCertifications, getSkillGroups } from "../data/skills";
import { useLanguage } from "../i18n/LanguageContext";
import type { Project } from "../types";
import { useModalScrollLock } from "../utils/modalScrollLock";

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_MEDIA_QUERY = "(pointer: coarse), (max-width: 767px)";
const SELECTED_PROJECT_SLUGS = [
  "meetbadi",
  "hotspotguard",
  "home-management",
  "pyglow",
];

export const CvPreviewModal: React.FC<CvPreviewModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { locale, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [isMobileView, setIsMobileView] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
  });

  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useModalScrollLock(dialogRef, isOpen);

  // Detect mobile / coarse-pointer viewports to switch from iframe PDF to HTML CV summary
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_MEDIA_QUERY);
    const update = () => setIsMobileView(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => {
      mql.removeEventListener("change", update);
    };
  }, []);

  // Sync imperative <dialog> showModal() / close() with React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        requestAnimationFrame(() => closeButtonRef.current?.focus());
      }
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
    if (isOpenRef.current) {
      onCloseRef.current();
    }
  };

  const handleCopyCvLink = async () => {
    const url = `${window.location.origin}${contactsData.resumeUrl}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const skillMatrices = useMemo(() => getSkillGroups(locale), [locale]);

  const selectedProjects = useMemo(() => {
    const all = getLocalizedProjects(locale);
    return SELECTED_PROJECT_SLUGS.map((slug) =>
      all.find((p) => p.slug === slug),
    ).filter((p): p is Project => Boolean(p));
  }, [locale]);

  const certifications = useMemo(() => getCertifications(locale), [locale]);

  const experience = t.about.milestones.grenergy;
  const education = t.about.milestones.university;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cv-modal-title"
      {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
      onClose={handleDialogClose}
      onKeyDown={(event) => {
        if (event.key !== "Tab" || event.ctrlKey || event.metaKey) return;
        const dialog = dialogRef.current;
        if (!dialog) return;
        const controls = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
          ),
        ).filter(
          (element) =>
            element.tabIndex >= 0 &&
            element.getClientRects().length > 0 &&
            !element.closest("[inert], [hidden]"),
        );
        if (controls.length === 0) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        }
      }}
      className="m-auto w-[calc(100%-1.5rem)] max-w-4xl h-[88dvh] rounded-panel bg-surface text-bone border border-stroke shadow-2xl p-0 backdrop:bg-canvas/80 backdrop:backdrop-blur-md open:flex open:flex-col overflow-hidden"
    >
      {/* Top Action Header */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stroke bg-canvas/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-[2px] bg-signal" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              {t.cvModal.eyebrow}
            </span>
            <span className="px-2 py-0.5 rounded-control bg-surface border border-stroke font-mono text-[10px] text-granite">
              {t.cvModal.updatedBadge}
            </span>
          </div>
          <h2
            id="cv-modal-title"
            className="text-base sm:text-lg font-bold text-chalk tracking-tight mt-0.5"
          >
            {t.cvModal.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyCvLink}
            data-umami-event="modal-copy-cv-link"
            className="inline-flex items-center justify-center px-3 py-1.5 [@media(pointer:coarse)]:min-h-[44px] rounded-control border border-stroke bg-surface/80 hover:border-graphite text-xs font-mono text-stone hover:text-bone transition-colors"
          >
            {linkCopied ? t.cvModal.linkCopied : t.cvModal.copyLink}
          </button>
          <a
            href={contactsData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="modal-open-cv-tab"
            className="inline-flex items-center justify-center px-3 py-1.5 [@media(pointer:coarse)]:min-h-[44px] rounded-control border border-stroke bg-surface/80 hover:border-graphite text-xs font-mono text-stone hover:text-bone transition-colors"
          >
            {t.cvModal.openNewTab} ↗
          </a>
          <a
            href={contactsData.resumeUrl}
            download="Yaroslav_Krupoder_CV.pdf"
            data-umami-event="modal-download-cv"
            className="inline-flex items-center justify-center px-3.5 py-1.5 [@media(pointer:coarse)]:min-h-[44px] rounded-control bg-bone hover:bg-chalk text-canvas text-xs font-semibold transition-colors"
          >
            {t.cvModal.downloadPdf}
          </a>
          <form method="dialog">
            <button
              ref={closeButtonRef}
              type="submit"
              autoFocus
              className="inline-flex items-center justify-center px-2.5 py-1.5 [@media(pointer:coarse)]:min-h-[44px] [@media(pointer:coarse)]:min-w-[44px] rounded-control border border-stroke bg-canvas hover:border-graphite font-mono text-xs text-stone hover:text-bone transition-colors"
              aria-label={`${t.cvModal.close} [Esc]`}
            >
              <span className="hidden sm:inline">{t.cvModal.close} [Esc]</span>
              <span className="sm:hidden" aria-hidden="true">
                ✕
              </span>
            </button>
          </form>
        </div>
      </div>

      {/* Executive Quick-Facts Strip */}
      <div className="shrink-0 grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 sm:px-6 py-2.5 border-b border-stroke bg-surface/60 text-xs font-mono text-stone">
        <div className="truncate">
          <span className="text-granite">01 · </span>
          {t.cvModal.summaryExperience}
        </div>
        <div className="truncate">
          <span className="text-granite">02 · </span>
          {t.cvModal.summaryEducation}
        </div>
        <div className="truncate">
          <span className="text-granite">03 · </span>
          {t.cvModal.summaryStack}
        </div>
      </div>

      {isMobileView ? (
        <>
          {/* Mobile Scrollable HTML CV Summary */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-none p-4 space-y-5 bg-canvas">
            {/* Notice Banner */}
            <div className="p-3 rounded-control border border-signal/30 bg-signal/10 text-xs text-bone leading-relaxed">
              {t.cvModal.mobileSummaryNote}
            </div>

            {/* 01 · Summary */}
            <section className="space-y-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-1.5 flex items-center gap-2">
                <span className="text-signal">01 ·</span>
                <span>{t.cvModal.sectionSummary}</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone leading-relaxed">
                {t.cvModal.summaryBio}
              </p>
            </section>

            {/* 02 · Experience */}
            <section className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-1.5 flex items-center gap-2">
                <span className="text-signal">02 ·</span>
                <span>{t.cvModal.sectionExperience}</span>
              </h3>
              <div className="p-3.5 rounded-panel border border-stroke bg-surface/60 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-chalk">
                      {experience.role}
                    </div>
                    <div className="text-xs text-stone">
                      {experience.organization} · {experience.location}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-granite">
                    {experience.period}
                  </span>
                </div>
                <ul className="space-y-1.5 pt-1">
                  {experience.highlights.slice(0, 4).map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-stone leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-signal font-mono shrink-0">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 03 · Education */}
            <section className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-1.5 flex items-center gap-2">
                <span className="text-signal">03 ·</span>
                <span>{t.cvModal.sectionEducation}</span>
              </h3>
              <div className="p-3.5 rounded-panel border border-stroke bg-surface/60 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-chalk">
                      {education.role}
                    </div>
                    <div className="text-xs text-stone">
                      {education.organization} · {education.location}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-granite">
                    {education.period}
                  </span>
                </div>
                <ul className="space-y-1.5 pt-1">
                  {education.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-stone leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-signal font-mono shrink-0">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 04 · Technical Skills */}
            <section className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-1.5 flex items-center gap-2">
                <span className="text-signal">04 ·</span>
                <span>{t.cvModal.sectionSkills}</span>
              </h3>
              <div className="space-y-2.5">
                {skillMatrices.map((group) => {
                  const skills = group.skills;
                  return (
                    <div
                      key={group.id}
                      className="p-3 rounded-panel border border-stroke bg-surface/60 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-bone">
                          {group.title}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-control border border-stroke bg-canvas text-[11px] font-mono text-stone"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 05 · Selected Projects */}
            <section className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-1.5 flex items-center gap-2">
                <span className="text-signal">05 ·</span>
                <span>{t.cvModal.sectionProjects}</span>
              </h3>
              <div className="space-y-2.5">
                {selectedProjects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="p-3.5 rounded-panel border border-stroke bg-surface/60 space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-chalk">
                        {proj.title}
                      </span>
                      <span className="font-mono text-[10px] text-granite shrink-0">
                        {proj.badge}
                      </span>
                    </div>
                    <p className="text-xs text-stone leading-relaxed">
                      {proj.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2 py-0.5 rounded-control border border-stroke bg-canvas text-[11px] font-mono text-stone"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 · Certifications */}
            <section className="space-y-2.5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-1.5 flex items-center gap-2">
                <span className="text-signal">06 ·</span>
                <span>{t.cvModal.sectionCertifications}</span>
              </h3>
              <div className="space-y-2.5">
                {certifications.map((cert) => (
                  <div
                    key={`${cert.provider}-${cert.title}`}
                    className="p-3.5 rounded-panel border border-stroke bg-surface/60 space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-chalk">
                        {cert.title}
                      </span>
                      <span className="font-mono text-[10px] text-granite shrink-0">
                        {cert.date}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-stone">
                      {cert.provider}
                    </div>
                    <p className="text-xs text-granite leading-relaxed">
                      {cert.detail}
                    </p>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[44px] py-1 font-mono text-xs text-signal hover:underline"
                      >
                        <span>{t.about.viewCredential} ↗</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Mobile Prominent CTA Bar */}
          <div className="shrink-0 border-t border-stroke bg-canvas/95 px-4 pt-3 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))] flex items-center gap-2.5">
            <a
              href={contactsData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="modal-open-cv-tab"
              className="flex-1 inline-flex items-center justify-center min-h-[44px] px-3 py-2 rounded-control border border-stroke bg-surface hover:border-graphite text-xs font-mono text-bone transition-colors text-center"
            >
              {t.cvModal.openNewTab} ↗
            </a>
            <a
              href={contactsData.resumeUrl}
              download="Yaroslav_Krupoder_CV.pdf"
              data-umami-event="modal-download-cv"
              className="flex-1 inline-flex items-center justify-center min-h-[44px] px-3 py-2 rounded-control bg-bone hover:bg-chalk text-canvas text-xs font-semibold transition-colors text-center"
            >
              {t.cvModal.downloadPdf} (191 KB)
            </a>
          </div>
        </>
      ) : (
        /* Embedded PDF Viewer */
        <div className="flex-1 bg-canvas p-2 sm:p-3 overflow-hidden flex flex-col">
          {isOpen && (
            <iframe
              src={`${contactsData.resumeUrl}#view=FitH`}
              title={t.cvModal.title}
              className="w-full flex-1 rounded-control border border-stroke bg-canvas"
            />
          )}
        </div>
      )}
    </dialog>
  );
};
