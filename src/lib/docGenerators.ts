import { DocLanguage, UserProfile } from '@/types/profile';
import { convertScript } from './transliterate';

export function formatDateUz(iso: string, lang: DocLanguage): string {
  if (!iso) return '___.___.20__';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const [y, m, d] = parts;
  if (lang === 'ru') return `${d}.${m}.${y} г.`;
  if (lang === 'uz-cyrl') return `${y}-йил ${d}.${m}`;
  return `${y}-yil ${d}.${m}`;
}

export function generateTarjimaiHolParagraphs(profile: UserProfile, lang: DocLanguage): string[] {
  const { personal, education, experience, relatives, settings } = profile;

  if (settings.tarjimaiHolCustomText.trim()) {
    return settings.tarjimaiHolCustomText.split('\n').filter((p) => p.trim().length > 0);
  }

  const name = personal.fullName || '______________________';
  const birthDate = formatDateUz(personal.birthDate, lang);
  const birthPlace = personal.birthPlace || '______________________';
  const nat = personal.nationality || 'o‘zbek';

  if (lang === 'ru') {
    const p1 = `Я, ${name}, родился(ась) ${birthDate} в ${birthPlace}. По национальности — ${nat.toLowerCase()}.`;
    const p2 =
      education.length > 0
        ? education
            .map(
              (ed) =>
                `В ${ed.startYear || '____'}–${ed.endYear || '____'} годах обучался(ась) в ${
                  ed.institution || 'учебном заведении'
                } по специальности «${ed.facultyOrSpecialty || '___'}» (${ed.degree}).`
            )
            .join(' ')
        : `Образование — ${personal.educationLevel || 'высшее'}, специальность — ${
            personal.specialty || '___'
          }.`;
    const p3 =
      experience.length > 0
        ? 'Трудовая деятельность: ' +
          experience
            .map(
              (ex) =>
                `с ${ex.startDate || '___'} по ${
                  ex.isCurrent ? 'настоящее время' : ex.endDate || '___'
                } — ${ex.position || 'должность'} в ${ex.organization || 'организации'}`
            )
            .join('; ') +
          '.'
        : 'В настоящее время трудовую деятельность не начинал(а).';
    const p4 = `Семейное положение: ${personal.maritalStatus || '___'}. Отношение к воинской службе: ${
      personal.militaryStatus || '___'
    }.`;
    const p5 =
      relatives.length > 0
        ? 'Близкие родственники: ' +
          relatives
            .map(
              (r) =>
                `${r.relation.toLowerCase()} — ${r.fullName} (${r.birthYearAndPlace}, ${r.jobAndPosition})`
            )
            .join('; ') +
          '.'
        : '';
    const p6 = `К уголовной ответственности не привлекался(ась), под судом и следствием не находился(ась). Проживаю по адресу: ${
      personal.address || '___'
    }.`;
    return [p1, p2, p3, p4, p5, p6].filter(Boolean);
  }

  // Uzbek Latin (then convert to Cyrillic if lang === 'uz-cyrl')
  const paras: string[] = [];
  paras.push(
    `Men, ${name}, ${birthDate}da ${birthPlace}da tug‘ilganman. Millatim — ${nat.toLowerCase()}.`
  );

  if (education.length > 0) {
    const eduText = education
      .map(
        (ed) =>
          `${ed.startYear || '____'}–${ed.endYear || '____'}-yillarda ${
            ed.institution || 'o‘quv yurti'
          }da «${ed.facultyOrSpecialty || '___'}» yo‘nalishi (${ed.degree}) bo‘yicha tahsil olganman.`
      )
      .join(' ');
    paras.push(eduText);
  } else if (personal.specialty || personal.educationLevel) {
    paras.push(
      `Ma’lumotim — ${personal.educationLevel || 'oliy'}, mutaxassisligim — ${
        personal.specialty || '___'
      }.`
    );
  }

  if (settings.tarjimai_hol === 'official' && experience.length > 0) {
    const expText =
      'Mehnat faoliyatim davomida: ' +
      experience
        .map(
          (ex) =>
            `${ex.startDate || '___'}dan ${
              ex.isCurrent ? 'hozirgi vaqtgacha' : (ex.endDate || '___') + 'gacha'
            } ${ex.organization || 'tashkilot'}da ${ex.position || 'lavozim'} lavozimida ishlaganman`
        )
        .join('; ') +
      '.';
    paras.push(expText);
  }

  paras.push(
    `Oilaviy ahvolim: ${personal.maritalStatus || '___'}. Harbiy xizmatga munosabatim: ${
      personal.militaryStatus || '___'
    }.`
  );

  if (settings.tarjimai_hol === 'official' && relatives.length > 0) {
    const relText =
      'Yaqin qarindoshlarim: ' +
      relatives
        .map(
          (r) =>
            `${r.relation.toLowerCase()} — ${r.fullName} (${r.birthYearAndPlace}, ${r.jobAndPosition})`
        )
        .join('; ') +
      '.';
    paras.push(relText);
  }

  paras.push(
    `Sudlanmaganman, javobgarlikka tortilmaganman. Hozirda ${
      personal.address || '___'
    } manzilida yashayman. Telefon: ${personal.phone || '___'}.`
  );

  return lang === 'uz-cyrl' ? paras.map((p) => convertScript(p, 'cyrl')) : paras;
}

export function generateArizaBody(profile: UserProfile, lang: DocLanguage): string {
  const { application } = profile;
  const pos = application.positionApplied || '________________';
  const start = formatDateUz(application.startDate, lang);
  const days = application.leaveDays || '15';
  const reason = application.reason || 'shaxsiy sabablarga ko‘ra';

  if (lang === 'ru') {
    switch (application.type) {
      case 'ishga_qabul':
        return `Прошу Вас принять меня на работу на должность «${pos}» с ${start}. К заявлению прилагаю необходимые документы.`;
      case 'tatil':
        return `Прошу Вас предоставить мне ежегодный оплачиваемый трудовой отпуск продолжительностью ${days} календарных дней с ${start}.`;
      case 'ishdan_boshash':
        return `Прошу Вас уволить меня с занимаемой должности по собственному желанию с ${start} (${reason}).`;
      case 'maosh_lavozim':
        return `Прошу Вас рассмотреть вопрос о переводе меня на должность «${pos}» / пересмотре заработной платы с ${start} в связи с ${reason}.`;
      case 'talaba':
        return `Прошу Вас рассмотреть мое обращение по учебному вопросу (${reason}) с ${start}.`;
      case 'erkin':
        return application.customBody || 'Прошу Вас рассмотреть данное заявление и оказать содействие.';
    }
  }

  let text = '';
  switch (application.type) {
    case 'ishga_qabul':
      text = `Meni ${start}dan boshlab «${pos}» lavozimiga ishga qabul qilishingizni so‘rayman. Arizaga tegishli hujjatlar ilova qilinadi.`;
      break;
    case 'tatil':
      text = `Menga ${start}dan boshlab ${days} kalendar kuni muddatga navbatdagi mehnat ta’tiliga chiqishimga ruxsat berishingizni so‘rayman.`;
      break;
    case 'ishdan_boshash':
      text = `Meni ${start}dan boshlab egallab turgan lavozimimdan o‘z xohishimga binoan (${reason}) ishdan bo‘shatishingizni so‘rayman.`;
      break;
    case 'maosh_lavozim':
      text = `Meni ${start}dan boshlab «${pos}» lavozimiga o‘tkazishingizni / oylik maoshimni qayta ko‘rib chiqishingizni (${reason}) so‘rayman.`;
      break;
    case 'talaba':
      text = `Menga ${reason} munosabati bilan ${start}dan tegishli tartibda ruxsat berishingizni so‘rayman.`;
      break;
    case 'erkin':
      text = application.customBody || 'Ushbu arizamni ko‘rib chiqishingizni so‘rayman.';
      break;
  }

  return lang === 'uz-cyrl' ? convertScript(text, 'cyrl') : text;
}
