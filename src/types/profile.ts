export type DocLanguage = 'uz-latn' | 'uz-cyrl' | 'ru';

export type DocumentType = 'obyektivka' | 'resume' | 'tarjimai_hol' | 'ariza';

export type ObyektivkaTemplate = 'standard' | 'compact';
export type TarjimaiHolTemplate = 'official' | 'short';
export type ResumeTemplate = 'classic' | 'modern' | 'minimalist' | 'executive';
export type ArizaType =
  | 'ishga_qabul'
  | 'tatil'
  | 'ishdan_boshash'
  | 'maosh_lavozim'
  | 'talaba'
  | 'erkin';

export type ResumeFont = 'inter' | 'georgia' | 'roboto';

export interface PersonalInfo {
  fullName: string;
  photoDataUrl: string; // Base64 3x4 cropped (with optional white bg)
  birthDate: string; // e.g., 1996-05-14
  birthPlace: string; // e.g., Toshkent shahri, Chilonzor tumani
  nationality: string; // e.g., O‘zbek
  partyMembership: string; // e.g., Yo‘q / O‘zLiDeP a'zosi
  educationLevel: string; // e.g., Oliy
  specialty: string; // e.g., Dasturiy injiniring
  academicDegree: string; // e.g., Yo‘q
  academicTitle: string; // e.g., Yo‘q
  foreignLanguages: string; // e.g., Rus tili (erkin), Ingliz tili (B2)
  stateAwards: string; // e.g., Yo‘q
  deputyStatus: string; // e.g., Yo‘q
  militaryStatus: string; // e.g., Harbiy xizmatni o‘tagan / Zaxiradagi ofitser / O‘tamagan
  maritalStatus: string; // e.g., Oilali, 2 nafar farzandi bor / Bo‘ydoq
  phone: string;
  email: string;
  address: string;
  targetPosition: string; // Resume & Obyektivka header
  summary: string; // Resume "O'zim haqimda"
}

export interface EducationItem {
  id: string;
  startYear: string;
  endYear: string;
  institution: string;
  facultyOrSpecialty: string;
  degree: string; // Bakalavr, Magistr, O‘rta maxsus
}

export interface ExperienceItem {
  id: string;
  startDate: string; // e.g. 2021-03 or 2021
  endDate: string; // e.g. 2024-08 or "hozirgi vaqtgacha"
  isCurrent: boolean;
  organization: string;
  position: string;
  responsibilities: string; // Used in Resume
}

export interface RelativeItem {
  id: string;
  relation: string; // Otasi, Onasi, Turmush o‘rtog‘i, O‘g‘li, Qizi, Akasi, Opasi, Ukasi, Singlisi
  fullName: string;
  birthYearAndPlace: string;
  jobAndPosition: string;
  address: string;
}

export interface ApplicationInfo {
  type: ArizaType;
  recipientTitle: string; // e.g., "TechSoft Solutions" MChJ direktori
  recipientName: string; // e.g., A.A. Rahimovga
  organizationName: string;
  positionApplied: string; // For ishga_qabul / maosh_lavozim
  startDate: string; // For ishga_qabul / tatil / ishdan_boshash
  endDate: string; // For tatil
  leaveDays: string; // For tatil
  reason: string; // For erkin / talaba / maosh_lavozim
  customTitle: string; // For erkin
  customBody: string; // For erkin
  applicationDate: string; // YYYY-MM-DD
}

export interface TemplateSettings {
  obyektivka: ObyektivkaTemplate;
  tarjimai_hol: TarjimaiHolTemplate;
  resume: ResumeTemplate;
  resumeAccentColor: string;
  resumeFont: ResumeFont;
  tarjimaiHolCustomText: string; // Empty means auto-generated from profile
}

export interface UserProfile {
  personal: PersonalInfo;
  education: EducationItem[];
  experience: ExperienceItem[];
  relatives: RelativeItem[];
  skills: string[];
  application: ApplicationInfo;
  settings: TemplateSettings;
}
