import { UserProfile } from '@/types/profile';

const CYRILLIC_TO_LATIN: Record<string, string> = {
  а: 'a', А: 'A',
  б: 'b', Б: 'B',
  в: 'v', В: 'V',
  г: 'g', Г: 'G',
  д: 'd', Д: 'D',
  ж: 'j', Ж: 'J',
  з: 'z', З: 'Z',
  и: 'i', И: 'I',
  й: 'y', Й: 'Y',
  к: 'k', К: 'K',
  л: 'l', Л: 'L',
  м: 'm', М: 'M',
  н: 'n', Н: 'N',
  о: 'o', О: 'O',
  п: 'p', П: 'P',
  р: 'r', Р: 'R',
  с: 's', С: 'S',
  т: 't', Т: 'T',
  у: 'u', У: 'U',
  ф: 'f', Ф: 'F',
  х: 'x', Х: 'X',
  ц: 'ts', Ц: 'Ts',
  ч: 'ch', Ч: 'Ch',
  ш: 'sh', Ш: 'Sh',
  щ: 'sh', Щ: 'Sh',
  ъ: '’', Ъ: '’',
  ы: 'i', Ы: 'I',
  ь: '', Ь: '',
  э: 'e', Э: 'E',
  ю: 'yu', Ю: 'Yu',
  я: 'ya', Я: 'Ya',
  ё: 'yo', Ё: 'Yo',
  ў: 'o‘', Ў: 'O‘',
  қ: 'q', Қ: 'Q',
  ғ: 'g‘', Ғ: 'G‘',
  ҳ: 'h', Ҳ: 'H',
};

const VOWELS_CYR = 'аеёиоуўэюяАЕЁИОУЎЭЮЯ';

export function cyrillicToLatin(text: string): string {
  if (!text) return '';
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const prev = i > 0 ? text[i - 1] : '';
    const next = i < text.length - 1 ? text[i + 1] : '';

    // Handle Е/е: word start or after vowel/ь/ъ -> ye/Ye, otherwise e/E
    if (ch === 'е' || ch === 'Е') {
      const isStart = i === 0 || !/[а-яА-ЯўқғҳЎҚҒҲёЁ]/.test(prev);
      const afterVowelOrSign = VOWELS_CYR.includes(prev) || prev === 'ъ' || prev === 'ь' || prev === 'Ъ' || prev === 'Ь';
      if (isStart || afterVowelOrSign) {
        result += ch === 'Е' ? (next && next === next.toUpperCase() && /[А-Я]/.test(next) ? 'YE' : 'Ye') : 'ye';
      } else {
        result += ch === 'Е' ? 'E' : 'e';
      }
      continue;
    }

    // Handle Ц/ц: word start or after consonant -> s, after vowel -> ts
    if (ch === 'ц' || ch === 'Ц') {
      const afterVowel = VOWELS_CYR.includes(prev);
      if (afterVowel) {
        result += ch === 'Ц' ? 'Ts' : 'ts';
      } else {
        result += ch === 'Ц' ? 'S' : 's';
      }
      continue;
    }

    if (CYRILLIC_TO_LATIN[ch] !== undefined) {
      result += CYRILLIC_TO_LATIN[ch];
    } else {
      result += ch;
    }
  }
  return result;
}

const LATIN_SINGLE_TO_CYR: Record<string, string> = {
  a: 'а', A: 'А',
  b: 'б', B: 'Б',
  d: 'д', D: 'Д',
  e: 'е', E: 'Е',
  f: 'ф', F: 'Ф',
  g: 'г', G: 'Г',
  h: 'ҳ', H: 'Ҳ',
  i: 'и', I: 'И',
  j: 'ж', J: 'Ж',
  k: 'к', K: 'К',
  l: 'л', L: 'Л',
  m: 'м', M: 'М',
  n: 'н', N: 'Н',
  o: 'о', O: 'О',
  p: 'п', P: 'П',
  q: 'қ', Q: 'Қ',
  r: 'р', R: 'Р',
  s: 'с', S: 'С',
  t: 'т', T: 'Т',
  u: 'у', U: 'У',
  v: 'в', V: 'В',
  x: 'х', X: 'Х',
  y: 'й', Y: 'Й',
  z: 'з', Z: 'З',
  '’': 'ъ', "'": 'ъ', 'ʻ': 'ъ', '‘': 'ъ',
};

const APOSTROPHES = new Set(["'", '‘', '’', 'ʻ', '`', 'ʼ']);

export function latinToCyrillic(text: string): string {
  if (!text) return '';
  let result = '';
  let i = 0;

  while (i < text.length) {
    const ch = text[i];
    const next = i + 1 < text.length ? text[i + 1] : '';
    const next2 = i + 2 < text.length ? text[i + 2] : '';
    const prev = i > 0 ? text[i - 1] : '';

    // o', o‘, g', g‘
    if ((ch === 'o' || ch === 'O') && APOSTROPHES.has(next)) {
      result += ch === 'O' ? 'Ў' : 'ў';
      i += 2;
      continue;
    }
    if ((ch === 'g' || ch === 'G') && APOSTROPHES.has(next)) {
      result += ch === 'G' ? 'Ғ' : 'ғ';
      i += 2;
      continue;
    }

    // Digraphs: sh, ch, yo, yu, ya, ye, ts (only when not separated by apostrophe like s'h)
    const pair = (ch + next).toLowerCase();
    const isUpper = ch === ch.toUpperCase() && ch !== ch.toLowerCase();
    const isBothUpper = isUpper && next === next.toUpperCase() && next !== next.toLowerCase();

    if (pair === 'sh') {
      result += isBothUpper ? 'Ш' : isUpper ? 'Ш' : 'ш';
      i += 2;
      continue;
    }
    if (pair === 'ch') {
      result += isBothUpper ? 'Ч' : isUpper ? 'Ч' : 'ч';
      i += 2;
      continue;
    }
    if (pair === 'yo') {
      // Avoid turning "yo‘q" into "ё‘q" -> check next2 is not apostrophe
      if (!APOSTROPHES.has(next2)) {
        result += isUpper ? 'Ё' : 'ё';
        i += 2;
        continue;
      }
    }
    if (pair === 'yu') {
      result += isUpper ? 'Ю' : 'ю';
      i += 2;
      continue;
    }
    if (pair === 'ya') {
      result += isUpper ? 'Я' : 'я';
      i += 2;
      continue;
    }
    if (pair === 'ye') {
      result += isUpper ? 'Е' : 'е';
      i += 2;
      continue;
    }
    if (pair === 'ts') {
      result += isUpper ? 'Ц' : 'ц';
      i += 2;
      continue;
    }

    // 'e' / 'E' at word start -> 'э' / 'Э'
    if (ch === 'e' || ch === 'E') {
      const isWordStart = i === 0 || !/[a-zA-Z'‘’ʻ`]/.test(prev);
      if (isWordStart) {
        result += ch === 'E' ? 'Э' : 'э';
        i += 1;
        continue;
      }
    }

    if (LATIN_SINGLE_TO_CYR[ch] !== undefined) {
      result += LATIN_SINGLE_TO_CYR[ch];
    } else {
      result += ch;
    }
    i += 1;
  }

  return result;
}

export function convertScript(text: string, target: 'latn' | 'cyrl'): string {
  return target === 'cyrl' ? latinToCyrillic(text) : cyrillicToLatin(text);
}

export function transliterateProfile(profile: UserProfile, target: 'latn' | 'cyrl'): UserProfile {
  const cv = (s: string) => convertScript(s, target);
  return {
    ...profile,
    personal: {
      ...profile.personal,
      fullName: cv(profile.personal.fullName),
      birthPlace: cv(profile.personal.birthPlace),
      nationality: cv(profile.personal.nationality),
      partyMembership: cv(profile.personal.partyMembership),
      educationLevel: cv(profile.personal.educationLevel),
      specialty: cv(profile.personal.specialty),
      academicDegree: cv(profile.personal.academicDegree),
      academicTitle: cv(profile.personal.academicTitle),
      foreignLanguages: cv(profile.personal.foreignLanguages),
      stateAwards: cv(profile.personal.stateAwards),
      deputyStatus: cv(profile.personal.deputyStatus),
      militaryStatus: cv(profile.personal.militaryStatus),
      maritalStatus: cv(profile.personal.maritalStatus),
      address: cv(profile.personal.address),
      targetPosition: cv(profile.personal.targetPosition),
      summary: cv(profile.personal.summary),
    },
    education: profile.education.map((ed) => ({
      ...ed,
      institution: cv(ed.institution),
      facultyOrSpecialty: cv(ed.facultyOrSpecialty),
      degree: cv(ed.degree),
    })),
    experience: profile.experience.map((ex) => ({
      ...ex,
      endDate: ex.isCurrent ? (target === 'cyrl' ? 'ҳозирги вақтгача' : 'hozirgi vaqtgacha') : cv(ex.endDate),
      organization: cv(ex.organization),
      position: cv(ex.position),
      responsibilities: cv(ex.responsibilities),
    })),
    relatives: profile.relatives.map((rel) => ({
      ...rel,
      relation: cv(rel.relation),
      fullName: cv(rel.fullName),
      birthYearAndPlace: cv(rel.birthYearAndPlace),
      jobAndPosition: cv(rel.jobAndPosition),
      address: cv(rel.address),
    })),
    skills: profile.skills.map(cv),
    application: {
      ...profile.application,
      recipientTitle: cv(profile.application.recipientTitle),
      recipientName: cv(profile.application.recipientName),
      organizationName: cv(profile.application.organizationName),
      positionApplied: cv(profile.application.positionApplied),
      reason: cv(profile.application.reason),
      customTitle: cv(profile.application.customTitle),
      customBody: cv(profile.application.customBody),
    },
    settings: {
      ...profile.settings,
      tarjimaiHolCustomText: cv(profile.settings.tarjimaiHolCustomText),
    },
  };
}
