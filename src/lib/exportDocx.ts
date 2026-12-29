import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { saveAs } from 'file-saver';
import { DocLanguage, DocumentType, UserProfile } from '@/types/profile';
import { getTranslations } from './i18n';
import { formatDateUz, generateArizaBody, generateTarjimaiHolParagraphs } from './docGenerators';

function dataUrlToUint8Array(dataUrl: string): Uint8Array | null {
  try {
    const base64 = dataUrl.split(',')[1];
    if (!base64) return null;
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

const NO_BORDER = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

const THIN_BORDER = {
  top: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
  left: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
  right: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
};

function buildObyektivkaDoc(profile: UserProfile, lang: DocLanguage): Document {
  const t = getTranslations(lang);
  const { personal, experience, relatives } = profile;
  const photoBytes = personal.photoDataUrl ? dataUrlToUint8Array(personal.photoDataUrl) : null;

  const headerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: NO_BORDER,
            width: { size: 78, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: t.obyektivkaLabels.title, bold: true, size: 28, font: 'Times New Roman' }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 100, after: 140 },
                children: [
                  new TextRun({
                    text: personal.fullName || '__________________________',
                    bold: true,
                    size: 24,
                    font: 'Times New Roman',
                  }),
                ],
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: personal.targetPosition || '',
                    size: 22,
                    font: 'Times New Roman',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            borders: photoBytes ? NO_BORDER : THIN_BORDER,
            width: { size: 22, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: photoBytes
                  ? [
                      new ImageRun({
                        data: photoBytes,
                        transformation: { width: 85, height: 113 },
                        type: 'jpg',
                      }),
                    ]
                  : [
                      new TextRun({
                        text: t.obyektivkaLabels.photoPlaceholder,
                        size: 18,
                        font: 'Times New Roman',
                      }),
                    ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const infoPairs: Array<[string, string, string, string]> = [
    [
      t.obyektivkaLabels.birthDate,
      personal.birthDate ? formatDateUz(personal.birthDate, lang) : '___',
      t.obyektivkaLabels.birthPlace,
      personal.birthPlace || '___',
    ],
    [
      t.obyektivkaLabels.nationality,
      personal.nationality || '___',
      t.obyektivkaLabels.party,
      personal.partyMembership || '___',
    ],
    [
      t.obyektivkaLabels.education,
      personal.educationLevel || '___',
      t.obyektivkaLabels.specialty,
      personal.specialty || '___',
    ],
    [
      t.obyektivkaLabels.degree,
      personal.academicDegree || '___',
      t.obyektivkaLabels.academicTitle,
      personal.academicTitle || '___',
    ],
    [
      t.obyektivkaLabels.languages,
      personal.foreignLanguages || '___',
      t.obyektivkaLabels.awards,
      personal.stateAwards || '___',
    ],
  ];

  const infoTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: infoPairs.map(
      ([l1, v1, l2, v2]) =>
        new TableRow({
          children: [
            new TableCell({
              borders: NO_BORDER,
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({
                  spacing: { before: 60, after: 60 },
                  children: [
                    new TextRun({ text: `${l1} `, bold: true, size: 21, font: 'Times New Roman' }),
                    new TextRun({ text: v1, size: 21, font: 'Times New Roman' }),
                  ],
                }),
              ],
            }),
            new TableCell({
              borders: NO_BORDER,
              width: { size: 50, type: WidthType.PERCENTAGE },
              children: [
                new Paragraph({
                  spacing: { before: 60, after: 60 },
                  children: [
                    new TextRun({ text: `${l2} `, bold: true, size: 21, font: 'Times New Roman' }),
                    new TextRun({ text: v2, size: 21, font: 'Times New Roman' }),
                  ],
                }),
              ],
            }),
          ],
        })
    ),
  });

  const relHeaderRow = new TableRow({
    children: [
      t.obyektivkaLabels.relColRelation,
      t.obyektivkaLabels.relColName,
      t.obyektivkaLabels.relColBirth,
      t.obyektivkaLabels.relColJob,
      t.obyektivkaLabels.relColAddress,
    ].map(
      (col) =>
        new TableCell({
          borders: THIN_BORDER,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: col, bold: true, size: 19, font: 'Times New Roman' })],
            }),
          ],
        })
    ),
  });

  const relRows =
    relatives.length > 0
      ? relatives.map(
          (r) =>
            new TableRow({
              children: [r.relation, r.fullName, r.birthYearAndPlace, r.jobAndPosition, r.address].map(
                (val) =>
                  new TableCell({
                    borders: THIN_BORDER,
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: val || '—', size: 19, font: 'Times New Roman' })],
                      }),
                    ],
                  })
              ),
            })
        )
      : [
          new TableRow({
            children: [
              new TableCell({
                borders: THIN_BORDER,
                columnSpan: 5,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new TextRun({ text: '—', size: 19, font: 'Times New Roman' })],
                  }),
                ],
              }),
            ],
          }),
        ];

  return new Document({
    sections: [
      {
        children: [
          headerTable,
          new Paragraph({ text: '', spacing: { before: 120 } }),
          infoTable,
          new Paragraph({
            spacing: { before: 80, after: 140 },
            children: [
              new TextRun({ text: `${t.obyektivkaLabels.deputy} `, bold: true, size: 21, font: 'Times New Roman' }),
              new TextRun({ text: personal.deputyStatus || '___', size: 21, font: 'Times New Roman' }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 160, after: 100 },
            children: [
              new TextRun({ text: t.obyektivkaLabels.workHistory, bold: true, size: 22, font: 'Times New Roman' }),
            ],
          }),
          ...(experience.length > 0
            ? experience.map(
                (ex) =>
                  new Paragraph({
                    spacing: { before: 40, after: 40 },
                    children: [
                      new TextRun({
                        text: `${ex.startDate || '___'} – ${
                          ex.isCurrent ? t.obyektivkaLabels.present : ex.endDate || '___'
                        }   `,
                        bold: true,
                        size: 21,
                        font: 'Times New Roman',
                      }),
                      new TextRun({
                        text: `${ex.organization}${ex.position ? `, ${ex.position}` : ''}`,
                        size: 21,
                        font: 'Times New Roman',
                      }),
                    ],
                  })
              )
            : [new Paragraph({ text: '—' })]),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 240, after: 120 },
            children: [
              new TextRun({
                text: `${personal.fullName ? personal.fullName + 'ning ' : ''}${t.obyektivkaLabels.relativesTitle}`,
                bold: true,
                size: 22,
                font: 'Times New Roman',
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [relHeaderRow, ...relRows],
          }),
        ],
      },
    ],
  });
}

function buildTarjimaiHolDoc(profile: UserProfile, lang: DocLanguage): Document {
  const t = getTranslations(lang);
  const paragraphs = generateTarjimaiHolParagraphs(profile, lang);
  const today = formatDateUz(new Date().toISOString().slice(0, 10), lang);

  return new Document({
    sections: [
      {
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 },
            children: [
              new TextRun({ text: t.tarjimaiHolLabels.title, bold: true, size: 28, font: 'Times New Roman' }),
            ],
          }),
          ...paragraphs.map(
            (p) =>
              new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                indent: { firstLine: 720 },
                spacing: { after: 160, line: 320 },
                children: [new TextRun({ text: p, size: 24, font: 'Times New Roman' })],
              })
          ),
          new Paragraph({
            spacing: { before: 500 },
            children: [
              new TextRun({ text: `${today}                                        `, size: 24, font: 'Times New Roman' }),
              new TextRun({
                text: `___________   ${profile.personal.fullName || t.tarjimaiHolLabels.signature}`,
                size: 24,
                font: 'Times New Roman',
              }),
            ],
          }),
        ],
      },
    ],
  });
}

function buildArizaDoc(profile: UserProfile, lang: DocLanguage): Document {
  const t = getTranslations(lang);
  const { application, personal } = profile;
  const body = generateArizaBody(profile, lang);
  const dateStr = formatDateUz(application.applicationDate, lang);

  return new Document({
    sections: [
      {
        children: [
          new Paragraph({
            indent: { left: 4500 },
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: application.recipientTitle || '_____________________',
                bold: true,
                size: 24,
                font: 'Times New Roman',
              }),
            ],
          }),
          new Paragraph({
            indent: { left: 4500 },
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: application.recipientName || '_____________________',
                bold: true,
                size: 24,
                font: 'Times New Roman',
              }),
            ],
          }),
          new Paragraph({
            indent: { left: 4500 },
            spacing: { after: 400 },
            children: [
              new TextRun({
                text: `${personal.address ? personal.address + 'da yashovchi ' : ''}${
                  personal.fullName || '________________'
                }${lang === 'ru' ? '' : 'dan'}`,
                size: 24,
                font: 'Times New Roman',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 280 },
            children: [
              new TextRun({ text: t.arizaLabels.title, bold: true, size: 28, font: 'Times New Roman' }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { firstLine: 720 },
            spacing: { after: 600, line: 340 },
            children: [new TextRun({ text: body, size: 24, font: 'Times New Roman' })],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: `${dateStr}                                        `, size: 24, font: 'Times New Roman' }),
              new TextRun({
                text: `___________   ${personal.fullName || t.arizaLabels.signature}`,
                size: 24,
                font: 'Times New Roman',
              }),
            ],
          }),
        ],
      },
    ],
  });
}

function buildResumeDoc(profile: UserProfile, lang: DocLanguage): Document {
  const t = getTranslations(lang);
  const { personal, education, experience, skills } = profile;

  const children: Array<Paragraph | Table> = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun({ text: personal.fullName || 'F.I.Sh.', bold: true, size: 36, font: 'Calibri' })],
    }),
  ];

  if (personal.targetPosition) {
    children.push(
      new Paragraph({
        spacing: { after: 120 },
        children: [
          new TextRun({ text: personal.targetPosition, bold: true, size: 24, color: '1E40AF', font: 'Calibri' }),
        ],
      })
    );
  }

  const contactLine = [personal.phone, personal.email, personal.address].filter(Boolean).join('  |  ');
  if (contactLine) {
    children.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: contactLine, size: 20, color: '475569', font: 'Calibri' })],
      })
    );
  }

  if (personal.summary) {
    children.push(
      new Paragraph({
        spacing: { before: 120, after: 80 },
        children: [
          new TextRun({ text: t.resumeLabels.summary.toUpperCase(), bold: true, size: 22, color: '1E40AF', font: 'Calibri' }),
        ],
      }),
      new Paragraph({
        spacing: { after: 180 },
        children: [new TextRun({ text: personal.summary, size: 21, font: 'Calibri' })],
      })
    );
  }

  if (experience.length > 0) {
    children.push(
      new Paragraph({
        spacing: { before: 140, after: 80 },
        children: [
          new TextRun({ text: t.resumeLabels.experience.toUpperCase(), bold: true, size: 22, color: '1E40AF', font: 'Calibri' }),
        ],
      })
    );
    for (const ex of experience) {
      children.push(
        new Paragraph({
          spacing: { before: 60 },
          children: [
            new TextRun({ text: `${ex.position} — ${ex.organization}`, bold: true, size: 22, font: 'Calibri' }),
            new TextRun({
              text: `  (${ex.startDate} – ${ex.isCurrent ? t.resumeLabels.present : ex.endDate})`,
              size: 20,
              color: '64748B',
              font: 'Calibri',
            }),
          ],
        })
      );
      if (ex.responsibilities) {
        children.push(
          new Paragraph({
            spacing: { after: 100 },
            children: [new TextRun({ text: ex.responsibilities, size: 20, font: 'Calibri' })],
          })
        );
      }
    }
  }

  if (education.length > 0) {
    children.push(
      new Paragraph({
        spacing: { before: 140, after: 80 },
        children: [
          new TextRun({ text: t.resumeLabels.education.toUpperCase(), bold: true, size: 22, color: '1E40AF', font: 'Calibri' }),
        ],
      })
    );
    for (const ed of education) {
      children.push(
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({ text: ed.institution, bold: true, size: 21, font: 'Calibri' }),
            new TextRun({
              text: ` — ${ed.facultyOrSpecialty} (${ed.startYear}–${ed.endYear})`,
              size: 20,
              font: 'Calibri',
            }),
          ],
        })
      );
    }
  }

  if (skills.length > 0) {
    children.push(
      new Paragraph({
        spacing: { before: 140, after: 80 },
        children: [
          new TextRun({ text: t.resumeLabels.skills.toUpperCase(), bold: true, size: 22, color: '1E40AF', font: 'Calibri' }),
        ],
      }),
      new Paragraph({
        children: [new TextRun({ text: skills.join('  •  '), size: 21, font: 'Calibri' })],
      })
    );
  }

  return new Document({ sections: [{ children }] });
}

export async function exportDocumentAsDocx(
  profile: UserProfile,
  docType: DocumentType,
  lang: DocLanguage
) {
  let doc: Document;
  switch (docType) {
    case 'obyektivka':
      doc = buildObyektivkaDoc(profile, lang);
      break;
    case 'tarjimai_hol':
      doc = buildTarjimaiHolDoc(profile, lang);
      break;
    case 'ariza':
      doc = buildArizaDoc(profile, lang);
      break;
    case 'resume':
      doc = buildResumeDoc(profile, lang);
      break;
  }

  const blob = await Packer.toBlob(doc);
  const safeName = (profile.personal.fullName || 'hujjat').replace(/\s+/g, '_');
  saveAs(blob, `${safeName}_${docType}.docx`);
}
