'use client';

import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Briefcase,
  Users,
  Sparkles,
  FileText,
  Plus,
  Trash2,
  Upload,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useProfileStore } from '@/store/useProfileStore';
import { getTranslations } from '@/lib/i18n';
import { ArizaType } from '@/types/profile';
import PhotoEditorModal from './PhotoEditorModal';

const SUGGESTED_SKILLS = [
  'Microsoft Office',
  'Excel',
  '1C Buxgalteriya',
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'SQL',
  'Loyihalarni boshqarish',
  'Muzokara olib borish',
  'Jamoada ishlash',
];

const RELATION_OPTIONS = [
  'Otasi',
  'Onasi',
  'Turmush o‘rtog‘i',
  'O‘g‘li',
  'Qizi',
  'Akasi',
  'Opasi',
  'Ukasi',
  'Singlisi',
];

export default function WizardForm() {
  const {
    profile,
    uiLang,
    activeStep,
    setActiveStep,
    updatePersonal,
    addEducation,
    updateEducation,
    removeEducation,
    addExperience,
    updateExperience,
    removeExperience,
    addRelative,
    updateRelative,
    removeRelative,
    setSkills,
    updateApplication,
  } = useProfileStore();

  const t = getTranslations(uiLang);
  const [rawPhoto, setRawPhoto] = useState<string | null>(null);
  const [skillInput, setSkillInput] = useState('');

  const steps = [
    { id: 0, label: t.steps.personal, icon: User },
    { id: 1, label: t.steps.education, icon: GraduationCap },
    { id: 2, label: t.steps.experience, icon: Briefcase },
    { id: 3, label: t.steps.relatives, icon: Users },
    { id: 4, label: t.steps.skills, icon: Sparkles },
    { id: 5, label: t.steps.application, icon: FileText },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddSkill = (skill: string) => {
    const cleaned = skill.trim();
    if (!cleaned || profile.skills.includes(cleaned)) return;
    setSkills([...profile.skills, cleaned]);
    setSkillInput('');
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition';
  const labelClass = 'mb-1 block text-xs font-medium text-slate-600';

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Step Navigation Pills */}
      <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-3">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {steps.map((s) => {
            const Icon = s.icon;
            const isActive = activeStep === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveStep(s.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>
                  {s.id + 1}. {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Body */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeStep === 0 && (
          <div className="space-y-4">
            {/* Photo Upload Row */}
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
              <div className="flex h-24 w-18 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                {profile.personal.photoDataUrl ? (
                  <img
                    src={profile.personal.photoDataUrl}
                    alt="3x4"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-center text-[11px] text-slate-400">3×4</span>
                )}
              </div>
              <div className="space-y-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700">
                  <Upload className="h-3.5 w-3.5" />
                  {t.actions.uploadPhoto}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
                {profile.personal.photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => updatePersonal({ photoDataUrl: '' })}
                    className="ml-2 inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t.actions.remove}
                  </button>
                )}
                <p className="text-[11px] text-slate-500">
                  3×4 formatga kesish va fonni oq qilish brauzerda bajariladi.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>F.I.Sh. (To‘liq)</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Karimov Azizbek Rustamovich"
                  value={profile.personal.fullName}
                  onChange={(e) => updatePersonal({ fullName: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Maqsadli lavozim / Kasb</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Dasturchi / Hisobchi / Menejer"
                  value={profile.personal.targetPosition}
                  onChange={(e) => updatePersonal({ targetPosition: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Tug‘ilgan sana</label>
                <input
                  type="date"
                  className={inputClass}
                  value={profile.personal.birthDate}
                  onChange={(e) => updatePersonal({ birthDate: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Tug‘ilgan joyi</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Toshkent shahri, Chilonzor tumani"
                  value={profile.personal.birthPlace}
                  onChange={(e) => updatePersonal({ birthPlace: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Telefon raqam</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="+998 90 123 45 67"
                  value={profile.personal.phone}
                  onChange={(e) => updatePersonal({ phone: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Email (Resume uchun)</label>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="name@example.uz"
                  value={profile.personal.email}
                  onChange={(e) => updatePersonal({ email: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Yashash manzili</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Toshkent shahri, Chilonzor tumani, 9-mavze, 14-uy"
                  value={profile.personal.address}
                  onChange={(e) => updatePersonal({ address: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Millati</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.nationality}
                  onChange={(e) => updatePersonal({ nationality: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Ma’lumoti</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Oliy / O‘rta maxsus"
                  value={profile.personal.educationLevel}
                  onChange={(e) => updatePersonal({ educationLevel: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Mutaxassisligi</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Dasturiy injiniring"
                  value={profile.personal.specialty}
                  onChange={(e) => updatePersonal({ specialty: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Chet tillari</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Rus tili (erkin), Ingliz tili (B2)"
                  value={profile.personal.foreignLanguages}
                  onChange={(e) => updatePersonal({ foreignLanguages: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Partiyaviyligi</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.partyMembership}
                  onChange={(e) => updatePersonal({ partyMembership: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Oilaviy ahvoli (Tarjimai hol uchun)</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.maritalStatus}
                  onChange={(e) => updatePersonal({ maritalStatus: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Ilmiy darajasi</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.academicDegree}
                  onChange={(e) => updatePersonal({ academicDegree: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Ilmiy unvoni</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.academicTitle}
                  onChange={(e) => updatePersonal({ academicTitle: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Davlat mukofotlari</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.stateAwards}
                  onChange={(e) => updatePersonal({ stateAwards: e.target.value })}
                />
              </div>

              <div>
                <label className={labelClass}>Deputatligi</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.deputyStatus}
                  onChange={(e) => updatePersonal({ deputyStatus: e.target.value })}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Harbiy xizmatga munosabati (Tarjimai hol uchun)</label>
                <input
                  type="text"
                  className={inputClass}
                  value={profile.personal.militaryStatus}
                  onChange={(e) => updatePersonal({ militaryStatus: e.target.value })}
                />
              </div>
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">{t.steps.education}</h3>
              <button
                type="button"
                onClick={() =>
                  addEducation({
                    id: `edu-${Date.now()}`,
                    startYear: '',
                    endYear: '',
                    institution: '',
                    facultyOrSpecialty: '',
                    degree: 'Bakalavr',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                <Plus className="h-3.5 w-3.5" />
                {t.actions.add}
              </button>
            </div>

            {profile.education.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-400">
                Hali ta’lim ma’lumoti qo‘shilmagan. Yuqoridagi &ldquo;{t.actions.add}&rdquo; tugmasini bosing.
              </div>
            )}

            {profile.education.map((edu, idx) => (
              <div key={edu.id} className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">#{idx + 1} Ta’lim</span>
                  <button
                    type="button"
                    onClick={() => removeEducation(edu.id)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>O‘quv yurti nomi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Toshkent axborot texnologiyalari universiteti"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Kirish yili</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="2018"
                      value={edu.startYear}
                      onChange={(e) => updateEducation(edu.id, { startYear: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Bitirish yili</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="2022"
                      value={edu.endYear}
                      onChange={(e) => updateEducation(edu.id, { endYear: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Yo‘nalish / Mutaxassislik</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Dasturiy injiniring"
                      value={edu.facultyOrSpecialty}
                      onChange={(e) => updateEducation(edu.id, { facultyOrSpecialty: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Darajasi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Bakalavr / Magistr"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeStep === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">{t.steps.experience}</h3>
              <button
                type="button"
                onClick={() =>
                  addExperience({
                    id: `exp-${Date.now()}`,
                    startDate: '',
                    endDate: '',
                    isCurrent: false,
                    organization: '',
                    position: '',
                    responsibilities: '',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                <Plus className="h-3.5 w-3.5" />
                {t.actions.add}
              </button>
            </div>

            {profile.experience.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-400">
                Mehnat faoliyati bo‘sh. Ish tajribangizni qo‘shing.
              </div>
            )}

            {profile.experience.map((exp, idx) => (
              <div key={exp.id} className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">#{idx + 1} Ish joyi</span>
                  <button
                    type="button"
                    onClick={() => removeExperience(exp.id)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Tashkilot nomi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="«UzDigital» MChJ"
                      value={exp.organization}
                      onChange={(e) => updateExperience(exp.id, { organization: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Lavozimi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Frontend dasturchi"
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Boshlagan vaqti (yil-oy)</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="2021-05"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tugatgan vaqti</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="2024-08"
                      disabled={exp.isCurrent}
                      value={exp.isCurrent ? t.obyektivkaLabels.present : exp.endDate}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                    />
                    <label className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={exp.isCurrent}
                        onChange={(e) =>
                          updateExperience(exp.id, {
                            isCurrent: e.target.checked,
                            endDate: e.target.checked ? t.obyektivkaLabels.present : '',
                          })
                        }
                        className="rounded border-slate-300 text-blue-600"
                      />
                      Hozirgi vaqtgacha ishlayman
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Asosiy vazifalar (Resume uchun)</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      placeholder="Loyihalarni ishlab chiqish, jamoa bilan ishlash..."
                      value={exp.responsibilities}
                      onChange={(e) => updateExperience(exp.id, { responsibilities: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeStep === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">{t.steps.relatives}</h3>
                <p className="text-xs text-slate-500">Obyektivka va Tarjimai hol uchun ishlatiladi</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  addRelative({
                    id: `rel-${Date.now()}`,
                    relation: 'Otasi',
                    fullName: '',
                    birthYearAndPlace: '',
                    jobAndPosition: '',
                    address: '',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                <Plus className="h-3.5 w-3.5" />
                {t.actions.add}
              </button>
            </div>

            {profile.relatives.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-400">
                Yaqin qarindoshlar qo‘shilmagan.
              </div>
            )}

            {profile.relatives.map((rel, idx) => (
              <div key={rel.id} className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">#{idx + 1} Qarindosh</span>
                  <button
                    type="button"
                    onClick={() => removeRelative(rel.id)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Qarindoshligi</label>
                    <select
                      className={inputClass}
                      value={rel.relation}
                      onChange={(e) => updateRelative(rel.id, { relation: e.target.value })}
                    >
                      {RELATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>F.I.Sh.</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Karimov Rustam Alimovich"
                      value={rel.fullName}
                      onChange={(e) => updateRelative(rel.id, { fullName: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Tug‘ilgan yili va joyi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="1968-yil, Toshkent shahri"
                      value={rel.birthYearAndPlace}
                      onChange={(e) => updateRelative(rel.id, { birthYearAndPlace: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Ish joyi va lavozimi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Nafaqada / Maktab o‘qituvchisi"
                      value={rel.jobAndPosition}
                      onChange={(e) => updateRelative(rel.id, { jobAndPosition: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Turar joyi</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Toshkent sh., Chilonzor tumani"
                      value={rel.address}
                      onChange={(e) => updateRelative(rel.id, { address: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeStep === 4 && (
          <div className="space-y-5">
            <div>
              <label className={labelClass}>O‘zim haqimda qisqacha xulosa (Resume uchun)</label>
              <textarea
                rows={4}
                className={inputClass}
                placeholder="5 yillik tajribaga ega mutaxassis..."
                value={profile.personal.summary}
                onChange={(e) => updatePersonal({ summary: e.target.value })}
              />
            </div>

            <div>
              <label className={labelClass}>Ko‘nikmalar (Skills)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Masalan: Excel, React, Buxgalteriya..."
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill(skillInput);
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => handleAddSkill(skillInput)}
                  className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
                >
                  {t.actions.add}
                </button>
              </div>

              {profile.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.skills.map((sk) => (
                    <span
                      key={sk}
                      className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 border border-blue-200"
                    >
                      {sk}
                      <button
                        type="button"
                        onClick={() => setSkills(profile.skills.filter((s) => s !== sk))}
                        className="text-blue-400 hover:text-blue-700"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4">
                <p className="mb-2 text-xs text-slate-500">Tezkor qo‘shish:</p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_SKILLS.filter((s) => !profile.skills.includes(s)).map((sk) => (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => handleAddSkill(sk)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600 hover:bg-slate-100"
                    >
                      + {sk}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeStep === 5 && (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Ariza turi</label>
              <select
                className={inputClass}
                value={profile.application.type}
                onChange={(e) => updateApplication({ type: e.target.value as ArizaType })}
              >
                <option value="ishga_qabul">1. Ishga qabul qilish to‘g‘risida</option>
                <option value="tatil">2. Mehnat ta’tiliga chiqish to‘g‘risida</option>
                <option value="ishdan_boshash">3. O‘z xohishi bilan ishdan bo‘shash</option>
                <option value="maosh_lavozim">4. Maosh oshirish / lavozim o‘zgartirish</option>
                <option value="talaba">5. Talaba / o‘qish bo‘yicha ariza</option>
                <option value="erkin">6. Erkin shakldagi rasmiy ariza</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Kimga (Tashkilot va rahbar lavozimi)</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="«TechSoft» MChJ direktori"
                  value={profile.application.recipientTitle}
                  onChange={(e) => updateApplication({ recipientTitle: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Rahbar F.I.Sh. (jo‘nalish kelishigida)</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="A.A. Rahimovga"
                  value={profile.application.recipientName}
                  onChange={(e) => updateApplication({ recipientName: e.target.value })}
                />
              </div>
              <div>
                <label className={labelClass}>Ariza sanasi</label>
                <input
                  type="date"
                  className={inputClass}
                  value={profile.application.applicationDate}
                  onChange={(e) => updateApplication({ applicationDate: e.target.value })}
                />
              </div>

              {(profile.application.type === 'ishga_qabul' ||
                profile.application.type === 'maosh_lavozim') && (
                <div>
                  <label className={labelClass}>Lavozim nomi</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Yetakchi mutaxassis"
                    value={profile.application.positionApplied}
                    onChange={(e) => updateApplication({ positionApplied: e.target.value })}
                  />
                </div>
              )}

              <div>
                <label className={labelClass}>Boshlanish / Kuchga kirish sanasi</label>
                <input
                  type="date"
                  className={inputClass}
                  value={profile.application.startDate}
                  onChange={(e) => updateApplication({ startDate: e.target.value })}
                />
              </div>

              {profile.application.type === 'tatil' && (
                <div>
                  <label className={labelClass}>Ta’til kunlari soni</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="15"
                    value={profile.application.leaveDays}
                    onChange={(e) => updateApplication({ leaveDays: e.target.value })}
                  />
                </div>
              )}

              {(profile.application.type === 'ishdan_boshash' ||
                profile.application.type === 'maosh_lavozim' ||
                profile.application.type === 'talaba') && (
                <div className="sm:col-span-2">
                  <label className={labelClass}>Sababi / Asos</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="oila sharoitim tufayli / yillik reja asosida"
                    value={profile.application.reason}
                    onChange={(e) => updateApplication({ reason: e.target.value })}
                  />
                </div>
              )}

              {profile.application.type === 'erkin' && (
                <div className="sm:col-span-2">
                  <label className={labelClass}>Ariza matni</label>
                  <textarea
                    rows={5}
                    className={inputClass}
                    placeholder="Menga ... bo‘yicha ruxsat berishingizni so‘rayman."
                    value={profile.application.customBody}
                    onChange={(e) => updateApplication({ customBody: e.target.value })}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Prev/Next */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3">
        <button
          type="button"
          disabled={activeStep === 0}
          onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          {t.actions.prev}
        </button>
        <span className="text-xs font-medium text-slate-500">
          {activeStep + 1} / {steps.length}
        </span>
        <button
          type="button"
          disabled={activeStep === steps.length - 1}
          onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
          className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-40"
        >
          {t.actions.next}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {rawPhoto && (
        <PhotoEditorModal
          imageSrc={rawPhoto}
          onSave={(dataUrl) => {
            updatePersonal({ photoDataUrl: dataUrl });
            setRawPhoto(null);
          }}
          onClose={() => setRawPhoto(null)}
          labels={t.actions}
        />
      )}
    </div>
  );
}
