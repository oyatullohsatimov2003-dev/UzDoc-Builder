'use client';

import React from 'react';
import { DocLanguage, UserProfile } from '@/types/profile';
import { getTranslations } from '@/lib/i18n';
import { formatDateUz, generateArizaBody } from '@/lib/docGenerators';

interface Props {
  profile: UserProfile;
  lang: DocLanguage;
}

export default function ArizaPreview({ profile, lang }: Props) {
  const t = getTranslations(lang);
  const { application, personal } = profile;
  const body = generateArizaBody(profile, lang);
  const dateStr = formatDateUz(application.applicationDate, lang);

  return (
    <div
      className="bg-white text-black text-[13.5px] leading-relaxed"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      {/* Top-Right Recipient Block */}
      <div className="ml-auto mb-12 w-[56%] space-y-1 text-left">
        <p className="font-bold">
          {application.recipientTitle || '___________________________'}
        </p>
        <p className="font-bold">
          {application.recipientName || '___________________________'}
        </p>
        <p className="pt-2">
          {personal.address ? `${personal.address}da yashovchi ` : ''}
          <span className="font-semibold">{personal.fullName || '______________________'}</span>
          {lang === 'ru' ? '' : 'dan'}
        </p>
        {personal.phone && (
          <p className="text-xs text-slate-700">Tel: {personal.phone}</p>
        )}
      </div>

      {/* Title */}
      <h1 className="mb-6 text-center text-base font-bold uppercase tracking-widest">
        {t.arizaLabels.title}
      </h1>

      {/* Body */}
      <p className="indent-10 text-justify leading-7">{body}</p>

      {/* Bottom Date & Signature */}
      <div className="mt-16 flex items-center justify-between pt-4">
        <div>{dateStr}</div>
        <div className="text-right">
          <span className="inline-block w-28 border-b border-black"></span>
          <span className="ml-3 font-medium">
            {personal.fullName || t.arizaLabels.signature}
          </span>
        </div>
      </div>
    </div>
  );
}
