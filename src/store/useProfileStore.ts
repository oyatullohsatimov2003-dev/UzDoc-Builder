import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ApplicationInfo,
  DocLanguage,
  DocumentType,
  EducationItem,
  ExperienceItem,
  PersonalInfo,
  RelativeItem,
  TemplateSettings,
  UserProfile,
} from '@/types/profile';
import { DEMO_PROFILE, EMPTY_PROFILE } from '@/lib/demoData';
import { transliterateProfile } from '@/lib/transliterate';

interface ProfileState {
  profile: UserProfile;
  activeDoc: DocumentType;
  uiLang: DocLanguage;
  docLang: DocLanguage;
  activeStep: number; // 0..5

  setActiveDoc: (doc: DocumentType) => void;
  setUiLang: (lang: DocLanguage) => void;
  setDocLang: (lang: DocLanguage) => void;
  setActiveStep: (step: number) => void;

  updatePersonal: (patch: Partial<PersonalInfo>) => void;
  updateApplication: (patch: Partial<ApplicationInfo>) => void;
  updateSettings: (patch: Partial<TemplateSettings>) => void;

  addEducation: (item: EducationItem) => void;
  updateEducation: (id: string, patch: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;

  addExperience: (item: ExperienceItem) => void;
  updateExperience: (id: string, patch: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;

  addRelative: (item: RelativeItem) => void;
  updateRelative: (id: string, patch: Partial<RelativeItem>) => void;
  removeRelative: (id: string) => void;

  setSkills: (skills: string[]) => void;

  convertProfileScript: (target: 'latn' | 'cyrl') => void;
  loadDemo: () => void;
  resetProfile: () => void;
  importProfile: (data: UserProfile) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: EMPTY_PROFILE,
      activeDoc: 'obyektivka',
      uiLang: 'uz-latn',
      docLang: 'uz-latn',
      activeStep: 0,

      setActiveDoc: (activeDoc) => set({ activeDoc }),
      setUiLang: (uiLang) => set({ uiLang }),
      setDocLang: (docLang) => set({ docLang }),
      setActiveStep: (activeStep) => set({ activeStep }),

      updatePersonal: (patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            personal: { ...state.profile.personal, ...patch },
          },
        })),

      updateApplication: (patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            application: { ...state.profile.application, ...patch },
          },
        })),

      updateSettings: (patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            settings: { ...state.profile.settings, ...patch },
          },
        })),

      addEducation: (item) =>
        set((state) => ({
          profile: {
            ...state.profile,
            education: [...state.profile.education, item],
          },
        })),

      updateEducation: (id, patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            education: state.profile.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          profile: {
            ...state.profile,
            education: state.profile.education.filter((e) => e.id !== id),
          },
        })),

      addExperience: (item) =>
        set((state) => ({
          profile: {
            ...state.profile,
            experience: [...state.profile.experience, item],
          },
        })),

      updateExperience: (id, patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            experience: state.profile.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          profile: {
            ...state.profile,
            experience: state.profile.experience.filter((e) => e.id !== id),
          },
        })),

      addRelative: (item) =>
        set((state) => ({
          profile: {
            ...state.profile,
            relatives: [...state.profile.relatives, item],
          },
        })),

      updateRelative: (id, patch) =>
        set((state) => ({
          profile: {
            ...state.profile,
            relatives: state.profile.relatives.map((r) => (r.id === id ? { ...r, ...patch } : r)),
          },
        })),

      removeRelative: (id) =>
        set((state) => ({
          profile: {
            ...state.profile,
            relatives: state.profile.relatives.filter((r) => r.id !== id),
          },
        })),

      setSkills: (skills) =>
        set((state) => ({
          profile: { ...state.profile, skills },
        })),

      convertProfileScript: (target) =>
        set((state) => ({
          profile: transliterateProfile(state.profile, target),
          docLang: target === 'cyrl' ? 'uz-cyrl' : 'uz-latn',
        })),

      loadDemo: () => set({ profile: DEMO_PROFILE }),
      resetProfile: () => set({ profile: EMPTY_PROFILE, activeStep: 0 }),
      importProfile: (data) => set({ profile: data }),
    }),
    {
      name: 'uzdoc-builder-storage',
    }
  )
);
