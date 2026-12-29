'use client';

import React, { useEffect, useState } from 'react';
import {
  FileText,
  UserCheck,
  Briefcase,
  ScrollText,
  FileSignature,
  ShieldCheck,
  Wand2,
  Trash2,
  DownloadCloud,
  UploadCloud,
  Languages,
  Eye,
  PenTool,
} from 'lucide-react';
import { useProfileStore } from '@/store/useProfileStore';
import { getTranslations } from '@/lib/i18n';
import { DocLanguage, DocumentType, UserProfile } from '@/types/profile';
import WizardForm from '@/components/WizardForm';
import LivePreviewPanel from '@/components/LivePreviewPanel';

export default function HomePage() {
  const {
    profile,
    activeDoc,
    uiLang,
    docLang,
    setActiveDoc,
    setUiLang,
    setDocLang,
    convertProfileScript,
    loadDemo,
    resetProfile,
    importProfile,
  } = useProfileStore();

  const [mounted, setMounted] = useState(false);
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    setMounted(true);
  }, []);

  const t = getTranslations(uiLang);

  const docTabs: Array<{ id: DocumentType; label: string; icon: React.ElementType }> = [
    { id: 'obyektivka', label: t.docs.obyektivka, icon: UserCheck },
    { id: 'resume', label: t.docs.resume, icon: Briefcase },
    { id: 'tarjimai_hol', label: t.docs.tarjimai_hol, icon: ScrollText },
    { id: 'ariza', label: t.docs.ariza, icon: FileSignature },
  ];

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uzdoc_profil_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProfile;
        if (parsed && parsed.personal && parsed.application) {
          importProfile(parsed);
        }
      } catch {
        alert('Noto‘g‘ri JSON fayl.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-100">
      {/* Top Header */}
      <header className="shrink-0 border-b border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          {/* Brand + Privacy Badge */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-slate-900 sm:text-base">{t.appTitle}</h1>
                <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200 md:inline-flex">
                  <ShieldCheck className="h-3 w-3" />
                  {t.privacyBadge}
                </span>
              </div>
              <p className="hidden text-xs text-slate-500 sm:block">{t.appSubtitle}</p>
            </div>
          </div>

          {/* Global Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Script Converter */}
            <button
              type="button"
              onClick={() => convertProfileScript(docLang === 'uz-cyrl' ? 'latn' : 'cyrl')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              title="Barcha kiritilgan ma’lumotlarni Lotin/Kirillga o‘girish"
            >
              <Languages className="h-3.5 w-3.5 text-blue-600" />
              <span className="hidden sm:inline">
                {docLang === 'uz-cyrl' ? t.actions.toLatin : t.actions.toCyrillic}
              </span>
            </button>

            {/* Language Selector */}
            <select
              value={docLang}
              onChange={(e) => {
                const l = e.target.value as DocLanguage;
                setDocLang(l);
                setUiLang(l);
              }}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="uz-latn">O‘zbek (Lotin)</option>
              <option value="uz-cyrl">Ўзбек (Кирилл)</option>
              <option value="ru">Русский</option>
            </select>

            {/* Demo Fill */}
            <button
              type="button"
              onClick={loadDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{t.actions.demoFill}</span>
            </button>

            {/* JSON Backup & Restore */}
            <button
              type="button"
              onClick={handleExportJson}
              className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:inline-flex"
              title={t.actions.exportJson}
            >
              <DownloadCloud className="h-3.5 w-3.5" />
            </button>
            <label
              className="hidden cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:inline-flex"
              title={t.actions.importJson}
            >
              <UploadCloud className="h-3.5 w-3.5" />
              <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
            </label>

            {/* Reset */}
            <button
              type="button"
              onClick={() => {
                if (confirm('Barcha kiritilgan ma’lumotlarni tozalaysizmi?')) {
                  resetProfile();
                }
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
              title={t.actions.reset}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Document Type Switcher Tabs */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-4 py-2">
          <div className="flex gap-1.5 overflow-x-auto">
            {docTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeDoc === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDoc(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Mobile View Switcher */}
          <div className="ml-2 flex shrink-0 rounded-xl border border-slate-200 bg-white p-0.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTab('edit')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${
                mobileTab === 'edit' ? 'bg-blue-600 text-white' : 'text-slate-600'
              }`}
            >
              <PenTool className="h-3 w-3" />
              {t.actions.editMode}
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${
                mobileTab === 'preview' ? 'bg-blue-600 text-white' : 'text-slate-600'
              }`}
            >
              <Eye className="h-3 w-3" />
              {t.actions.previewMode}
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[490px_1fr] xl:grid-cols-[540px_1fr]">
        <section
          className={`min-h-0 border-r border-slate-200 ${
            mobileTab === 'edit' ? 'block' : 'hidden lg:block'
          }`}
        >
          <WizardForm />
        </section>

        <section
          className={`min-h-0 ${
            mobileTab === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          <LivePreviewPanel />
        </section>
      </main>
    </div>
  );
}
