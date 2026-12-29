'use client';

import React from 'react';
import { DocLanguage, UserProfile } from '@/types/profile';
import { getTranslations } from '@/lib/i18n';
import { Phone, Mail, MapPin } from 'lucide-react';

interface Props {
  profile: UserProfile;
  lang: DocLanguage;
}

export default function ResumePreview({ profile, lang }: Props) {
  const t = getTranslations(lang);
  const { personal, education, experience, skills, settings } = profile;
  const accent = settings.resumeAccentColor || '#1e40af';
  const variant = settings.resume;

  const fontFamily =
    settings.resumeFont === 'georgia'
      ? 'Georgia, serif'
      : settings.resumeFont === 'roboto'
      ? '"Roboto", Arial, sans-serif'
      : 'Inter, system-ui, sans-serif';

  // Template 2: Modern 2-Column
  if (variant === 'modern') {
    return (
      <div className="grid min-h-[960px] grid-cols-[220px_1fr] bg-white text-slate-800" style={{ fontFamily }}>
        {/* Left Sidebar */}
        <div className="p-6 text-white" style={{ backgroundColor: accent }}>
          {personal.photoDataUrl && (
            <div className="mb-5 flex justify-center">
              <img
                src={personal.photoDataUrl}
                alt="Profile"
                className="h-32 w-24 rounded-xl border-2 border-white/40 object-cover shadow-md"
              />
            </div>
          )}

          <div className="space-y-5 text-xs">
            <div>
              <h3 className="mb-2 border-b border-white/30 pb-1 text-[11px] font-bold uppercase tracking-wider">
                {t.resumeLabels.contact}
              </h3>
              <div className="space-y-1.5 text-white/90">
                {personal.phone && (
                  <p className="flex items-center gap-1.5">
                    <Phone className="h-3 w-3 shrink-0" />
                    <span>{personal.phone}</span>
                  </p>
                )}
                {personal.email && (
                  <p className="flex items-center gap-1.5 break-all">
                    <Mail className="h-3 w-3 shrink-0" />
                    <span>{personal.email}</span>
                  </p>
                )}
                {personal.address && (
                  <p className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                    <span>{personal.address}</span>
                  </p>
                )}
              </div>
            </div>

            {skills.length > 0 && (
              <div>
                <h3 className="mb-2 border-b border-white/30 pb-1 text-[11px] font-bold uppercase tracking-wider">
                  {t.resumeLabels.skills}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((sk) => (
                    <span key={sk} className="rounded-md bg-white/15 px-2 py-0.5 text-[11px]">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {personal.foreignLanguages && (
              <div>
                <h3 className="mb-2 border-b border-white/30 pb-1 text-[11px] font-bold uppercase tracking-wider">
                  {t.resumeLabels.languages}
                </h3>
                <p className="text-white/90 leading-relaxed">{personal.foreignLanguages}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Main Content */}
        <div className="p-7 space-y-5">
          <div className="border-b border-slate-200 pb-4">
            <h1 className="text-2xl font-bold text-slate-900">
              {personal.fullName || 'F.I.Sh.'}
            </h1>
            {personal.targetPosition && (
              <p className="mt-1 text-sm font-semibold" style={{ color: accent }}>
                {personal.targetPosition}
              </p>
            )}
          </div>

          {personal.summary && (
            <div>
              <h2 className="mb-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                {t.resumeLabels.summary}
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">{personal.summary}</p>
            </div>
          )}

          {experience.length > 0 && (
            <div>
              <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                {t.resumeLabels.experience}
              </h2>
              <div className="space-y-3.5">
                {experience.map((ex) => (
                  <div key={ex.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-slate-900">{ex.position}</h3>
                      <span className="shrink-0 text-[11px] text-slate-500">
                        {ex.startDate} – {ex.isCurrent ? t.resumeLabels.present : ex.endDate}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-slate-600">{ex.organization}</p>
                    {ex.responsibilities && (
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        {ex.responsibilities}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {education.length > 0 && (
            <div>
              <h2 className="mb-2.5 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                {t.resumeLabels.education}
              </h2>
              <div className="space-y-2.5">
                {education.map((ed) => (
                  <div key={ed.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xs font-bold text-slate-900">{ed.institution}</h3>
                      <span className="shrink-0 text-[11px] text-slate-500">
                        {ed.startYear} – {ed.endYear}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      {ed.facultyOrSpecialty} {ed.degree ? `(${ed.degree})` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Templates: Classic, Minimalist, Executive (Single Column variations)
  const isExecutive = variant === 'executive';
  const isMinimal = variant === 'minimalist';

  return (
    <div className="bg-white text-slate-800 space-y-5" style={{ fontFamily }}>
      {/* Header */}
      <div
        className={`flex items-start justify-between gap-5 pb-4 ${
          isExecutive ? 'border-b-4' : isMinimal ? '' : 'border-b-2'
        }`}
        style={{ borderColor: isMinimal ? 'transparent' : accent }}
      >
        <div>
          <h1
            className={`font-bold text-slate-900 ${
              isExecutive ? 'text-2xl uppercase tracking-wide' : 'text-2xl'
            }`}
          >
            {personal.fullName || 'F.I.Sh.'}
          </h1>
          {personal.targetPosition && (
            <p className="mt-1 text-sm font-semibold" style={{ color: accent }}>
              {personal.targetPosition}
            </p>
          )}
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600">
            {personal.phone && <span>{personal.phone}</span>}
            {personal.email && <span>{personal.email}</span>}
            {personal.address && <span>{personal.address}</span>}
          </div>
        </div>

        {personal.photoDataUrl && (
          <img
            src={personal.photoDataUrl}
            alt="Profile"
            className={`h-24 w-18 shrink-0 object-cover border border-slate-200 ${
              isMinimal ? 'rounded-full h-20 w-20' : 'rounded-lg'
            }`}
          />
        )}
      </div>

      {/* Summary */}
      {personal.summary && (
        <div>
          <h2
            className="mb-1.5 text-xs font-bold uppercase tracking-wider"
            style={{ color: accent }}
          >
            {t.resumeLabels.summary}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600">{personal.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div>
          <h2
            className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
            style={{ color: accent }}
          >
            {t.resumeLabels.experience}
          </h2>
          <div className="space-y-3">
            {experience.map((ex) => (
              <div key={ex.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xs font-bold text-slate-900">
                    {ex.position} — <span className="font-medium text-slate-600">{ex.organization}</span>
                  </h3>
                  <span className="shrink-0 text-[11px] text-slate-500">
                    {ex.startDate} – {ex.isCurrent ? t.resumeLabels.present : ex.endDate}
                  </span>
                </div>
                {ex.responsibilities && (
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    {ex.responsibilities}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div>
          <h2
            className="mb-2 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider"
            style={{ color: accent }}
          >
            {t.resumeLabels.education}
          </h2>
          <div className="space-y-2">
            {education.map((ed) => (
              <div key={ed.id} className="flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold text-slate-900">{ed.institution}</h3>
                  <p className="text-[11px] text-slate-600">
                    {ed.facultyOrSpecialty} {ed.degree ? `(${ed.degree})` : ''}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] text-slate-500">
                  {ed.startYear} – {ed.endYear}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills & Languages */}
      {(skills.length > 0 || personal.foreignLanguages) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.length > 0 && (
            <div>
              <h2
                className="mb-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: accent }}
              >
                {t.resumeLabels.skills}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}

          {personal.foreignLanguages && (
            <div>
              <h2
                className="mb-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: accent }}
              >
                {t.resumeLabels.languages}
              </h2>
              <p className="text-xs text-slate-600">{personal.foreignLanguages}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
