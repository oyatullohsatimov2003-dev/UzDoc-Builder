import { DocLanguage } from '@/types/profile';

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  privacyBadge: string;
  docs: {
    obyektivka: string;
    resume: string;
    tarjimai_hol: string;
    ariza: string;
  };
  actions: {
    demoFill: string;
    reset: string;
    exportJson: string;
    importJson: string;
    downloadPdf: string;
    downloadDocx: string;
    toCyrillic: string;
    toLatin: string;
    add: string;
    remove: string;
    prev: string;
    next: string;
    editMode: string;
    previewMode: string;
    uploadPhoto: string;
    cropPhoto: string;
    whiteBg: string;
    apply: string;
    cancel: string;
  };
  steps: {
    personal: string;
    education: string;
    experience: string;
    relatives: string;
    skills: string;
    application: string;
  };
  obyektivkaLabels: {
    title: string;
    subtitle: string;
    birthDate: string;
    birthPlace: string;
    nationality: string;
    party: string;
    education: string;
    specialty: string;
    degree: string;
    academicTitle: string;
    languages: string;
    awards: string;
    deputy: string;
    workHistory: string;
    relativesTitle: string;
    relColRelation: string;
    relColName: string;
    relColBirth: string;
    relColJob: string;
    relColAddress: string;
    photoPlaceholder: string;
    present: string;
  };
  resumeLabels: {
    summary: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
    contact: string;
    present: string;
  };
  tarjimaiHolLabels: {
    title: string;
    signature: string;
    date: string;
  };
  arizaLabels: {
    to: string;
    from: string;
    title: string;
    signature: string;
  };
}

const UZ_LATN: Translations = {
  appTitle: 'UzDoc Builder',
  appSubtitle: 'Obyektivka, Resume, Tarjimai hol va Ariza konstruktori',
  privacyBadge: '100% maxfiy — ma’lumotlar faqat qurilmangizda saqlanadi',
  docs: {
    obyektivka: 'Obyektivka',
    resume: 'Resume / CV',
    tarjimai_hol: 'Tarjimai hol',
    ariza: 'Ariza',
  },
  actions: {
    demoFill: 'Namuna bilan to‘ldirish',
    reset: 'Tozalash',
    exportJson: 'Zaxira (JSON)',
    importJson: 'Tiklash (JSON)',
    downloadPdf: 'PDF yuklash',
    downloadDocx: 'Word (.docx)',
    toCyrillic: 'Kirillga o‘girish',
    toLatin: 'Lotinga o‘girish',
    add: 'Qo‘shish',
    remove: 'O‘chirish',
    prev: 'Orqaga',
    next: 'Keyingi',
    editMode: 'Tahrirlash',
    previewMode: 'Ko‘rish (A4)',
    uploadPhoto: '3×4 rasm yuklash',
    cropPhoto: 'Rasmni kesish',
    whiteBg: 'Fonni oq qilish',
    apply: 'Saqlash',
    cancel: 'Bekor qilish',
  },
  steps: {
    personal: 'Shaxsiy ma’lumotlar',
    education: 'Ta’lim',
    experience: 'Mehnat faoliyati',
    relatives: 'Yaqin qarindoshlar',
    skills: 'Ko‘nikmalar va xulosa',
    application: 'Ariza parametrlari',
  },
  obyektivkaLabels: {
    title: 'MA’LUMOTNOMA',
    subtitle: '(Obyektivka)',
    birthDate: 'Tug‘ilgan yili:',
    birthPlace: 'Tug‘ilgan joyi:',
    nationality: 'Millati:',
    party: 'Partiyaviyligi:',
    education: 'Ma’lumoti:',
    specialty: 'Ma’lumoti bo‘yicha mutaxassisligi:',
    degree: 'Ilmiy darajasi:',
    academicTitle: 'Ilmiy unvoni:',
    languages: 'Qaysi chet tillarini biladi:',
    awards: 'Davlat mukofotlari bilan taqdirlanganmi (qanaqa):',
    deputy: 'Xalq deputatlari respublika, viloyat, shahar va tuman Kengashi deputatimi yoki boshqa saylanadigan organlarning a’zosimi (to‘liq ko‘rsatilishi lozim):',
    workHistory: 'MEHNAT FAOLIYATI',
    relativesTitle: 'yaqin qarindoshlari haqida MA’LUMOT',
    relColRelation: 'Qarindoshligi',
    relColName: 'Familiyasi, ismi va otasining ismi',
    relColBirth: 'Tug‘ilgan yili va joyi',
    relColJob: 'Ish joyi va lavozimi',
    relColAddress: 'Turar joyi',
    photoPlaceholder: '3×4 rasm',
    present: 'hozirgi vaqtgacha',
  },
  resumeLabels: {
    summary: 'O‘zim haqimda',
    experience: 'Ish tajribasi',
    education: 'Ta’lim',
    skills: 'Ko‘nikmalar',
    languages: 'Tillar',
    contact: 'Aloqa',
    present: 'Hozirgacha',
  },
  tarjimaiHolLabels: {
    title: 'TARJIMAI HOL',
    signature: 'Imzo',
    date: 'Sana',
  },
  arizaLabels: {
    to: 'Kimga:',
    from: 'Kimdan:',
    title: 'ARIZA',
    signature: 'Imzo',
  },
};

const UZ_CYRL: Translations = {
  appTitle: 'UzDoc Builder',
  appSubtitle: 'Объективка, Резюме, Таржимаи ҳол ва Ариза конструктори',
  privacyBadge: '100% махфий — маълумотлар фақат қурилмангизда сақланади',
  docs: {
    obyektivka: 'Объективка',
    resume: 'Резюме / CV',
    tarjimai_hol: 'Таржимаи ҳол',
    ariza: 'Ариза',
  },
  actions: {
    demoFill: 'Намуна билан тўлдириш',
    reset: 'Тозалаш',
    exportJson: 'Захира (JSON)',
    importJson: 'Тиклаш (JSON)',
    downloadPdf: 'PDF юклаш',
    downloadDocx: 'Word (.docx)',
    toCyrillic: 'Кириллга ўгириш',
    toLatin: 'Лотинга ўгириш',
    add: 'Қўшиш',
    remove: 'Ўчириш',
    prev: 'Орқага',
    next: 'Кейинги',
    editMode: 'Таҳрирлаш',
    previewMode: 'Кўриш (A4)',
    uploadPhoto: '3×4 расм юклаш',
    cropPhoto: 'Расмни кесиш',
    whiteBg: 'Фонни оқ қилиш',
    apply: 'Сақлаш',
    cancel: 'Бекор қилиш',
  },
  steps: {
    personal: 'Шахсий маълумотлар',
    education: 'Таълим',
    experience: 'Меҳнат фаолияти',
    relatives: 'Яқин қариндошлар',
    skills: 'Кўникмалар ва хулоса',
    application: 'Ариза параметрлари',
  },
  obyektivkaLabels: {
    title: 'МАЪЛУМОТНОМА',
    subtitle: '(Объективка)',
    birthDate: 'Туғилган йили:',
    birthPlace: 'Туғилган жойи:',
    nationality: 'Миллати:',
    party: 'Партиявийлиги:',
    education: 'Маълумоти:',
    specialty: 'Маълумоти бўйича мутахассислиги:',
    degree: 'Илмий даражаси:',
    academicTitle: 'Илмий унвони:',
    languages: 'Қайси чет тилларини билади:',
    awards: 'Давлат мукофотлари билан тақдирланганми (қанақа):',
    deputy: 'Халқ депутатлари республика, вилоят, шаҳар ва туман Кенгаши депутатими ёки бошқа сайланадиган органларнинг аъзосими (тўлиқ кўрсатилиши лозим):',
    workHistory: 'МЕҲНАТ ФАОЛИЯТИ',
    relativesTitle: 'яқин қариндошлари ҳақида МАЪЛУМОТ',
    relColRelation: 'Қариндошлиги',
    relColName: 'Фамилияси, исми ва отасининг исми',
    relColBirth: 'Туғилган йили ва жойи',
    relColJob: 'Иш жойи ва лавозими',
    relColAddress: 'Турар жойи',
    photoPlaceholder: '3×4 расм',
    present: 'ҳозирги вақтгача',
  },
  resumeLabels: {
    summary: 'Ўзим ҳақимда',
    experience: 'Иш тажрибаси',
    education: 'Таълим',
    skills: 'Кўникмалар',
    languages: 'Тиллар',
    contact: 'Алоқа',
    present: 'Ҳозиргача',
  },
  tarjimaiHolLabels: {
    title: 'ТАРЖИМАИ ҲОЛ',
    signature: 'Имзо',
    date: 'Сана',
  },
  arizaLabels: {
    to: 'Кимга:',
    from: 'Кимдан:',
    title: 'АРИЗА',
    signature: 'Имзо',
  },
};

const RU: Translations = {
  appTitle: 'UzDoc Builder',
  appSubtitle: 'Конструктор объективки, резюме, автобиографии и заявлений',
  privacyBadge: '100% конфиденциально — данные хранятся только на вашем устройстве',
  docs: {
    obyektivka: 'Объективка',
    resume: 'Резюме / CV',
    tarjimai_hol: 'Автобиография',
    ariza: 'Заявление',
  },
  actions: {
    demoFill: 'Заполнить примером',
    reset: 'Очистить',
    exportJson: 'Бэкап (JSON)',
    importJson: 'Восстановить',
    downloadPdf: 'Скачать PDF',
    downloadDocx: 'Word (.docx)',
    toCyrillic: 'В кириллицу',
    toLatin: 'В латиницу',
    add: 'Добавить',
    remove: 'Удалить',
    prev: 'Назад',
    next: 'Далее',
    editMode: 'Редактор',
    previewMode: 'Просмотр (A4)',
    uploadPhoto: 'Загрузить фото 3×4',
    cropPhoto: 'Обрезать фото',
    whiteBg: 'Белый фон',
    apply: 'Сохранить',
    cancel: 'Отмена',
  },
  steps: {
    personal: 'Личные данные',
    education: 'Образование',
    experience: 'Трудовая деятельность',
    relatives: 'Близкие родственники',
    skills: 'Навыки и о себе',
    application: 'Параметры заявления',
  },
  obyektivkaLabels: {
    title: 'СПРАВКА-ОБЪЕКТИВКА',
    subtitle: '',
    birthDate: 'Год рождения:',
    birthPlace: 'Место рождения:',
    nationality: 'Национальность:',
    party: 'Партийность:',
    education: 'Образование:',
    specialty: 'Специальность по образованию:',
    degree: 'Ученая степень:',
    academicTitle: 'Ученое звание:',
    languages: 'Какими иностранными языками владеет:',
    awards: 'Награжден ли государственными наградами (какими):',
    deputy: 'Является ли депутатом народных депутатов или членом других выборных органов:',
    workHistory: 'ТРУДОВАЯ ДЕЯТЕЛЬНОСТЬ',
    relativesTitle: 'СВЕДЕНИЯ о близких родственниках',
    relColRelation: 'Степень родства',
    relColName: 'Фамилия, имя, отчество',
    relColBirth: 'Год и место рождения',
    relColJob: 'Место работы и должность',
    relColAddress: 'Место жительства',
    photoPlaceholder: 'Фото 3×4',
    present: 'по настоящее время',
  },
  resumeLabels: {
    summary: 'О себе',
    experience: 'Опыт работы',
    education: 'Образование',
    skills: 'Навыки',
    languages: 'Языки',
    contact: 'Контакты',
    present: 'По наст. время',
  },
  tarjimaiHolLabels: {
    title: 'АВТОБИОГРАФИЯ',
    signature: 'Подпись',
    date: 'Дата',
  },
  arizaLabels: {
    to: 'Кому:',
    from: 'От кого:',
    title: 'ЗАЯВЛЕНИЕ',
    signature: 'Подпись',
  },
};

export function getTranslations(lang: DocLanguage): Translations {
  if (lang === 'uz-cyrl') return UZ_CYRL;
  if (lang === 'ru') return RU;
  return UZ_LATN;
}
