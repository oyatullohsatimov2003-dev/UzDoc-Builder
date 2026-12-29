'use client';

import React from 'react';
import { DocLanguage, UserProfile } from '@/types/profile';
import { getTranslations } from '@/lib/i18n';
import { formatDateUz, generateTarjimaiHolParagraphs } from '@/lib/docGenerators';

interface Props {
  profile: UserProfile;
  lang: DocLanguage;
}

export default function TarjimaiHolPreview({ profile, lang }: Props) {
  const t = getTranslations(lang);
  const paragraphs = generateTarjimaiHolParagraphs(profile, lang);
  const today = formatDateUz(new Date().toISOString().slice(0, 10), lang);

  return (
    <div
      className="bg-white text-black text-[13px] leading-relaxed"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <h1 className="mb-6 text-center text-base font-bold uppercase tracking-wider">
        {t.tarjimaiHolLabels.title}
      </h1>

      <div className="space-y-3.5 text-justify">
        {paragraphs.map((p, i) => (
          <p key={i} className="indent-8">
            {p}
          </p>
        ))}
      </div>

      <div className="mt-14 flex items-center justify-between pt-4 text-[13px]">
        <div>
          <span className="font-medium">{today}</span>
        </div>
        <div className="text-right">
          <span className="inline-block w-32 border-b border-black"></span>
          <span className="ml-3 font-medium">
            {profile.personal.fullName || t.tarjimaiHolLabels.signature}
          </span>
        </div>
      </div>
    </div>
  );
}
