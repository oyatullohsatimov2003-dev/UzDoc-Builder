'use client';

import React, { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Download, FileText, ZoomIn, ZoomOut, Edit3, RotateCcw } from 'lucide-react';
import { useProfileStore } from '@/store/useProfileStore';
import { getTranslations } from '@/lib/i18n';
import { exportDocumentAsDocx } from '@/lib/exportDocx';
import { ObyektivkaTemplate, ResumeFont, ResumeTemplate, TarjimaiHolTemplate } from '@/types/profile';
import ObyektivkaPreview from './templates/ObyektivkaPreview';
import ResumePreview from './templates/ResumePreview';
import TarjimaiHolPreview from './templates/TarjimaiHolPreview';
import ArizaPreview from './templates/ArizaPreview';

const ACCENT_COLORS = ['#1e40af', '#0f766e', '#7c3aed', '#be123c', '#1e293b'];

export default function LivePreviewPanel() {
  const { profile, activeDoc, uiLang, docLang, updateSettings } = useProfileStore();
  const t = getTranslations(uiLang);
  const printRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.82);
  const [exportingDocx, setExportingDocx] = useState(false);
  const [editingBio, setEditingBio] = useState(false);

  const handlePrintPdf = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${profile.personal.fullName || 'Hujjat'}_${activeDoc}`,
    pageStyle: `
      @page { size: A4; margin: 14mm; }
      @media print {
        body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      }
    `,
  });

  const handleExportDocx = async () => {
    setExportingDocx(true);
    try {
      await exportDocumentAsDocx(profile, activeDoc, docLang);
    } finally {
      setExportingDocx(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-slate-100">
      {/* Template & Export Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
        {/* Template Options */}
        <div className="flex flex-wrap items-center gap-2">
          {activeDoc === 'obyektivka' && (
            <select
              value={profile.settings.obyektivka}
              onChange={(e) => updateSettings({ obyektivka: e.target.value as ObyektivkaTemplate })}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="standard">Standart rasmiy shakl</option>
              <option value="compact">Ixcham shakl</option>
            </select>
          )}

          {activeDoc === 'tarjimai_hol' && (
            <>
              <select
                value={profile.settings.tarjimai_hol}
                onChange={(e) =>
                  updateSettings({ tarjimai_hol: e.target.value as TarjimaiHolTemplate })
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
              >
                <option value="official">To‘liq rasmiy shakl</option>
                <option value="short">Qisqa shakl</option>
              </select>
              <button
                type="button"
                onClick={() => setEditingBio(!editingBio)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                  editingBio
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Edit3 className="h-3.5 w-3.5" />
                Matnni qo‘lda tahrirlash
              </button>
            </>
          )}

          {activeDoc === 'resume' && (
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={profile.settings.resume}
                onChange={(e) => updateSettings({ resume: e.target.value as ResumeTemplate })}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
              >
                <option value="modern">Zamonaviy (2 ustun)</option>
                <option value="classic">Klassik</option>
                <option value="minimalist">Minimalist</option>
                <option value="executive">Ijrochi (Executive)</option>
              </select>

              <select
                value={profile.settings.resumeFont}
                onChange={(e) => updateSettings({ resumeFont: e.target.value as ResumeFont })}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-700"
              >
                <option value="inter">Inter</option>
                <option value="roboto">Roboto</option>
                <option value="georgia">Georgia</option>
              </select>

              <div className="flex items-center gap-1 pl-1">
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => updateSettings({ resumeAccentColor: c })}
                    className={`h-5 w-5 rounded-full border-2 transition ${
                      profile.settings.resumeAccentColor === c
                        ? 'scale-110 border-slate-900'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c }}
                    title={c}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Zoom & Export Buttons */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1 sm:flex">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
              className="rounded p-0.5 text-slate-600 hover:bg-slate-200"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="w-10 text-center text-[11px] font-medium text-slate-600">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(2)))}
              className="rounded p-0.5 text-slate-600 hover:bg-slate-200"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportDocx}
            disabled={exportingDocx}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
          >
            <FileText className="h-3.5 w-3.5" />
            {t.actions.downloadDocx}
          </button>

          <button
            type="button"
            onClick={() => handlePrintPdf()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700"
          >
            <Download className="h-3.5 w-3.5" />
            {t.actions.downloadPdf}
          </button>
        </div>
      </div>

      {/* Optional Custom Tarjimai Hol Editor */}
      {activeDoc === 'tarjimai_hol' && editingBio && (
        <div className="border-b border-slate-200 bg-amber-50/70 p-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-medium text-amber-900">
              Tarjimai hol matnini erkin tahrirlash (bo‘sh qoldirsangiz avtomatik tuziladi):
            </span>
            {profile.settings.tarjimaiHolCustomText && (
              <button
                type="button"
                onClick={() => updateSettings({ tarjimaiHolCustomText: '' })}
                className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Avto-matnga qaytarish
              </button>
            )}
          </div>
          <textarea
            rows={4}
            className="w-full rounded-xl border border-amber-200 bg-white p-2.5 text-xs text-slate-800 focus:border-amber-400 focus:outline-none"
            placeholder="Avtomatik matnni o‘zgartirish uchun shu yerga yozing..."
            value={profile.settings.tarjimaiHolCustomText}
            onChange={(e) => updateSettings({ tarjimaiHolCustomText: e.target.value })}
          />
        </div>
      )}

      {/* A4 Paper Scroll Area */}
      <div className="flex-1 overflow-auto p-4 sm:p-6">
        <div
          className="mx-auto origin-top transition-transform duration-150"
          style={{
            width: '794px',
            transform: `scale(${zoom})`,
            marginBottom: `${(zoom - 1) * 1000}px`,
          }}
        >
          <div
            ref={printRef}
            className={`min-h-[1123px] w-[794px] bg-white shadow-lg ring-1 ring-slate-200 ${
              activeDoc === 'resume' && profile.settings.resume === 'modern' ? 'p-0' : 'p-12'
            }`}
          >
            {activeDoc === 'obyektivka' && <ObyektivkaPreview profile={profile} lang={docLang} />}
            {activeDoc === 'resume' && <ResumePreview profile={profile} lang={docLang} />}
            {activeDoc === 'tarjimai_hol' && (
              <TarjimaiHolPreview profile={profile} lang={docLang} />
            )}
            {activeDoc === 'ariza' && <ArizaPreview profile={profile} lang={docLang} />}
          </div>
        </div>
      </div>
    </div>
  );
}
