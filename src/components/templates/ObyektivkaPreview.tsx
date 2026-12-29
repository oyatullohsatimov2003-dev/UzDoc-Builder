'use client';

import React from 'react';
import { DocLanguage, UserProfile } from '@/types/profile';
import { getTranslations } from '@/lib/i18n';
import { formatDateUz } from '@/lib/docGenerators';

interface Props {
  profile: UserProfile;
  lang: DocLanguage;
}

export default function ObyektivkaPreview({ profile, lang }: Props) {
  const t = getTranslations(lang);
  const { personal, experience, relatives, settings } = profile;
  const isCompact = settings.obyektivka === 'compact';

  return (
    <div
      className={`bg-white text-black font-serif leading-snug ${
        isCompact ? 'text-[10.5px]' : 'text-[11.5px]'
      }`}
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      {/* Header + 3x4 Photo */}
      <div className="relative mb-3">
        <div className="pr-28 text-center">
          <h1 className="text-base font-bold tracking-wide uppercase">
            {t.obyektivkaLabels.title}
          </h1>
          <p className="mt-1 text-sm font-bold">
            {personal.fullName || '______________________________'}
          </p>
        </div>

        {/* 3x4 Photo Box */}
        <div className="absolute right-0 top-0 flex h-[112px] w-[84px] items-center justify-center overflow-hidden border border-black bg-slate-50">
          {personal.photoDataUrl ? (
            <img
              src={personal.photoDataUrl}
              alt="3x4"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-center text-[10px] text-slate-500">
              {t.obyektivkaLabels.photoPlaceholder}
            </span>
          )}
        </div>
      </div>

      {/* Top Info Grid */}
      <div className="min-h-[82px] pr-24">
        <p className="mb-1.5">
          {experience.length > 0 && experience[experience.length - 1].isCurrent
            ? `${experience[experience.length - 1].startDate} — ${
                experience[experience.length - 1].organization
              }, ${experience[experience.length - 1].position}`
            : personal.targetPosition || ''}
        </p>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1.5 border-t border-black pt-2">
        <div>
          <span className="font-bold">{t.obyektivkaLabels.birthDate}</span>{' '}
          {personal.birthDate ? formatDateUz(personal.birthDate, lang) : '___'}
        </div>
        <div>
          <span className="font-bold">{t.obyektivkaLabels.birthPlace}</span>{' '}
          {personal.birthPlace || '___'}
        </div>

        <div>
          <span className="font-bold">{t.obyektivkaLabels.nationality}</span>{' '}
          {personal.nationality || '___'}
        </div>
        <div>
          <span className="font-bold">{t.obyektivkaLabels.party}</span>{' '}
          {personal.partyMembership || '___'}
        </div>

        <div>
          <span className="font-bold">{t.obyektivkaLabels.education}</span>{' '}
          {personal.educationLevel || '___'}
        </div>
        <div>
          <span className="font-bold">{t.obyektivkaLabels.specialty}</span>{' '}
          {personal.specialty || '___'}
        </div>

        <div>
          <span className="font-bold">{t.obyektivkaLabels.degree}</span>{' '}
          {personal.academicDegree || '___'}
        </div>
        <div>
          <span className="font-bold">{t.obyektivkaLabels.academicTitle}</span>{' '}
          {personal.academicTitle || '___'}
        </div>

        <div>
          <span className="font-bold">{t.obyektivkaLabels.languages}</span>{' '}
          {personal.foreignLanguages || '___'}
        </div>
        <div>
          <span className="font-bold">{t.obyektivkaLabels.awards}</span>{' '}
          {personal.stateAwards || '___'}
        </div>

        <div className="col-span-2">
          <span className="font-bold">{t.obyektivkaLabels.deputy}</span>{' '}
          {personal.deputyStatus || '___'}
        </div>
      </div>

      {/* Work History */}
      <div className="mt-4">
        <h2 className="mb-1.5 text-center text-xs font-bold uppercase tracking-wide">
          {t.obyektivkaLabels.workHistory}
        </h2>
        {experience.length > 0 ? (
          <div className="space-y-1">
            {experience.map((ex) => (
              <div key={ex.id} className="grid grid-cols-[140px_1fr] gap-2">
                <span className="font-medium">
                  {ex.startDate || '___'} –{' '}
                  {ex.isCurrent ? t.obyektivkaLabels.present : ex.endDate || '___'}
                </span>
                <span>
                  {ex.organization}
                  {ex.position ? `, ${ex.position}` : ''}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400 italic">—</p>
        )}
      </div>

      {/* Relatives Table */}
      <div className="mt-5">
        <h2 className="mb-2 text-center text-xs font-bold">
          {personal.fullName ? `${personal.fullName}ning ` : ''}
          {t.obyektivkaLabels.relativesTitle}
        </h2>

        <table className="w-full border-collapse border border-black text-[10.5px]">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-black px-1.5 py-1 text-center font-bold">
                {t.obyektivkaLabels.relColRelation}
              </th>
              <th className="border border-black px-1.5 py-1 text-center font-bold">
                {t.obyektivkaLabels.relColName}
              </th>
              <th className="border border-black px-1.5 py-1 text-center font-bold">
                {t.obyektivkaLabels.relColBirth}
              </th>
              <th className="border border-black px-1.5 py-1 text-center font-bold">
                {t.obyektivkaLabels.relColJob}
              </th>
              <th className="border border-black px-1.5 py-1 text-center font-bold">
                {t.obyektivkaLabels.relColAddress}
              </th>
            </tr>
          </thead>
          <tbody>
            {relatives.length > 0 ? (
              relatives.map((rel) => (
                <tr key={rel.id}>
                  <td className="border border-black px-1.5 py-1 text-center">{rel.relation}</td>
                  <td className="border border-black px-1.5 py-1">{rel.fullName}</td>
                  <td className="border border-black px-1.5 py-1">{rel.birthYearAndPlace}</td>
                  <td className="border border-black px-1.5 py-1">{rel.jobAndPosition}</td>
                  <td className="border border-black px-1.5 py-1">{rel.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="border border-black px-2 py-3 text-center text-slate-400">
                  —
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
