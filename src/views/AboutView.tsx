import React from "react";
import { motion } from "framer-motion";
import { experience } from "../data/experience";
import { getSkillGroups, getCertifications } from "../data/skills";
import { contactsData } from "../data/contacts";
import { useLanguage } from "../i18n/LanguageContext";

const SectionTitle: React.FC<{ index: string; children: React.ReactNode }> = ({
  index,
  children,
}) => (
  <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-chalk border-b border-stroke pb-2 flex items-center gap-2">
    <span className="text-signal">{index} ·</span>
    <span>{children}</span>
  </h2>
);

export const AboutView: React.FC = () => {
  const { locale, t } = useLanguage();
  const skillGroups = getSkillGroups(locale);
  const certs = getCertifications(locale);
  const job = t.about.milestones.grenergy;
  const edu = t.about.milestones.university;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="space-y-12 max-w-4xl"
    >
      {/* Header + summary */}
      <section className="space-y-5">
        <div>
          <span className="text-xs font-mono text-granite">
            {t.about.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-chalk mt-1">
            Yaroslav Krupoder
          </h1>
          <p className="text-base sm:text-lg text-stone mt-1">
            {t.home.roleTitle}
          </p>
        </div>
        <p className="text-sm sm:text-base text-stone leading-relaxed">
          {t.cvModal.summaryBio}
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="p-3 rounded-panel border border-stroke bg-surface/60">
            <dt className="font-mono text-[11px] uppercase text-granite">
              {t.about.infoLocationLabel}
            </dt>
            <dd className="text-bone mt-1">{t.about.infoLocationValue}</dd>
            <dd className="text-stone text-xs mt-0.5">
              {t.about.infoLocationSub}
            </dd>
          </div>
          <div className="p-3 rounded-panel border border-stroke bg-surface/60 sm:col-span-2">
            <dt className="font-mono text-[11px] uppercase text-granite">
              {t.about.spokenLanguagesLabel.replace(/:\s*$/, "")}
            </dt>
            <dd className="text-bone mt-1">{t.about.spokenLanguagesValue}</dd>
          </div>
        </dl>
      </section>

      {/* Experience */}
      <section className="space-y-4">
        <SectionTitle index="01">{t.cvModal.sectionExperience}</SectionTitle>
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-base font-bold text-chalk">
              {job.role}
              <span className="font-normal text-stone">
                {" "}
                · {job.organization}
              </span>
            </h3>
            <span className="font-mono text-xs text-granite">{job.period}</span>
          </div>
          <div className="text-sm text-stone">
            {job.program} · {job.location}
            {experience[0]?.link && (
              <>
                {" · "}
                <a
                  href={experience[0].link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal hover:underline"
                >
                  {experience[0].link.text} ↗
                </a>
              </>
            )}
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone leading-relaxed marker:text-granite">
            {job.highlights.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="space-y-4">
        <SectionTitle index="02">{t.cvModal.sectionEducation}</SectionTitle>
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-base font-bold text-chalk">
              {edu.role}
              <span className="font-normal text-stone">
                {" "}
                · {edu.organization}
              </span>
            </h3>
            <span className="font-mono text-xs text-granite">{edu.period}</span>
          </div>
          <p className="text-sm text-stone">{edu.location}</p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone leading-relaxed marker:text-granite">
            {edu.highlights.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technical skills */}
      <section className="space-y-4">
        <SectionTitle index="03">{t.cvModal.sectionSkills}</SectionTitle>
        <dl className="space-y-3">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4"
            >
              <dt className="font-mono text-xs text-bone pt-0.5">
                {group.title}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-control border border-stroke bg-surface/60 text-xs font-mono text-stone"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Certifications */}
      <section className="space-y-4">
        <SectionTitle index="04">
          {t.cvModal.sectionCertifications}
        </SectionTitle>
        <ul className="space-y-3">
          {certs.map((cert) => (
            <li
              key={`${cert.provider}-${cert.title}`}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
            >
              <div className="text-sm">
                <span className="text-chalk font-semibold">{cert.title}</span>
                <span className="text-stone"> · {cert.provider}</span>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 font-mono text-xs text-signal hover:underline"
                  >
                    {t.about.viewCredential} ↗
                  </a>
                )}
              </div>
              <span className="font-mono text-xs text-granite">
                {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <a
          href={contactsData.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[44px] px-4 rounded-control border border-stroke bg-surface hover:border-graphite text-sm font-mono text-bone transition-colors"
        >
          {t.cvModal.downloadPdf} ↗
        </a>
      </section>
    </motion.div>
  );
};

export default AboutView;
