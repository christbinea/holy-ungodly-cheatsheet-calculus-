import type {
  ContentBlock,
  PracticeMateri,
  PracticeQuestion,
  SimulationExamModule,
} from '../types/practice';
import { PRACTICE_QUESTIONS_PART_1 } from './practiceBankPart1';
import { PRACTICE_QUESTIONS_PART_2 } from './practiceBankPart2';
import { PRACTICE_QUESTIONS_PART_3 } from './practiceBankPart3';

const RIEMANN_SUM_FORMULAS: ContentBlock[] = [
  { type: 'text', text: 'Rumus jumlah yang biasa dilampirkan:' },
  {
    type: 'math',
    latex: String.raw`\sum_{i=1}^{n} i = \frac{n(n + 1)}{2}, \qquad \sum_{i=1}^{n} i^2 = \frac{n(n + 1)(2n + 1)}{6}, \qquad \sum_{i=1}^{n} i^3 = \left[\frac{n(n + 1)}{2}\right]^2`,
  },
];

const POLAR_AREA_FORMULA: ContentBlock[] = [
  {
    type: 'text',
    text: String.raw`Rumus yang dilampirkan pada lembar soal: $A = \frac{1}{2}\int r^2\,d\theta$.`,
  },
];

export const PRACTICE_MATERI: PracticeMateri[] = [
  { id: 1, number: '01', title: 'Antiturunan dan integral tak tentu dasar' },
  {
    id: 2,
    number: '02',
    title: 'Integral dengan substitusi',
    seeAlso: 'Lihat juga: substitusi pada integral tentu dikumpulkan di materi 8.',
  },
  {
    id: 3,
    number: '03',
    title: 'Integral parsial',
    seeAlso: 'Lihat juga: 8.3, 11.5, 13.5, dan 13.6 (parsial di dalam integral tentu).',
  },
  {
    id: 4,
    number: '04',
    title: 'Integral trigonometri',
    seeAlso: 'Lihat juga: 9.6 dan 13.8.',
  },
  {
    id: 5,
    number: '05',
    title: 'Substitusi trigonometri',
    seeAlso: 'Lihat juga: 8.3 dan 8.7.',
  },
  {
    id: 6,
    number: '06',
    title: 'Dekomposisi pecahan parsial',
    seeAlso: 'Lihat juga: 10.3(c) dan 11.7.',
  },
  {
    id: 7,
    number: '07',
    title: 'Integral tentu dengan definisi (jumlah Riemann)',
    attachedFormula: RIEMANN_SUM_FORMULAS,
    seeAlso: 'Lihat juga: 9.1(a).',
  },
  {
    id: 8,
    number: '08',
    title: 'Teorema Dasar Kalkulus dan sifat integral tentu',
  },
  {
    id: 9,
    number: '09',
    title: 'Nilai rata-rata dan TNR untuk integral',
  },
  {
    id: 10,
    number: '10',
    title: 'Integral tak wajar',
  },
  {
    id: 11,
    number: '11',
    title: 'Luas daerah bidang',
    seeAlso: 'Lihat juga: 13.3(a) untuk sketsa daerah dan titik potong.',
  },
  {
    id: 12,
    number: '12',
    title: 'Luas daerah polar',
    attachedFormula: POLAR_AREA_FORMULA,
  },
  {
    id: 13,
    number: '13',
    title: 'Volume benda putar',
    seeAlso: 'Lihat juga: 11.8(b) dan 11.9(c).',
  },
  {
    id: 14,
    number: '14',
    title: 'Panjang kurva',
  },
  {
    id: 15,
    number: '15',
    title: 'Luas permukaan benda putar',
    seeAlso: 'Lihat juga: 14.4(b), 14.5(b), dan 14.6(b).',
  },
];

export const ALL_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...PRACTICE_QUESTIONS_PART_1,
  ...PRACTICE_QUESTIONS_PART_2,
  ...PRACTICE_QUESTIONS_PART_3,
];

export const PRACTICE_QUESTION_MAP: ReadonlyMap<string, PracticeQuestion> = new Map(
  ALL_PRACTICE_QUESTIONS.map((q) => [q.id, q])
);

export const PRACTICE_MATERI_MAP: ReadonlyMap<number, PracticeMateri> = new Map(
  PRACTICE_MATERI.map((m) => [m.id, m])
);

/**
 * 5 Modul Simulasi berdasarkan Tahun UAS (mereferensikan ID soal yang persis sama
 * dengan Bank Soal di menu Latihan agar 100% identik tanpa duplikasi).
 */
export const SIMULATION_MODULES: SimulationExamModule[] = [
  {
    id: 'uas-gasal-25-26',
    yearLabel: '2025/2026',
    title: 'UAS Gasal 2025/2026',
    subtitle: '7 soal (No. 1–6 + No. 7 bonus)',
    durationMinutes: 120,
    totalPointsLabel: '100 poin + 5 bonus',
    attachedFormulas: RIEMANN_SUM_FORMULAS,
    items: [
      { examNumber: 'No. 1', questionId: 'q-6-3' },
      { examNumber: 'No. 2', questionId: 'q-9-1' },
      { examNumber: 'No. 3', questionId: 'q-11-6' },
      { examNumber: 'No. 4', questionId: 'q-11-5' },
      { examNumber: 'No. 5', questionId: 'q-13-8' },
      { examNumber: 'No. 6', questionId: 'q-15-2' },
      { examNumber: 'No. 7 (bonus)', questionId: 'q-8-8' },
    ],
  },
  {
    id: 'uas-genap-23-24',
    yearLabel: '2023/2024',
    title: 'UAS Genap 2023/2024',
    subtitle: '5 soal (No. 1–5)',
    durationMinutes: 120,
    totalPointsLabel: '105 poin',
    items: [
      { examNumber: 'No. 1', questionId: 'q-11-9' },
      { examNumber: 'No. 2', questionId: 'q-14-5' },
      { examNumber: 'No. 3', questionId: 'q-10-3' },
      { examNumber: 'No. 4', questionId: 'q-8-7' },
      { examNumber: 'No. 5', questionId: 'q-9-6' },
    ],
  },
  {
    id: 'uas-gasal-23-24',
    yearLabel: '2023/2024',
    title: 'UAS Gasal 2023/2024',
    subtitle: '6 soal (No. 1, 2, 3a, 3b, 4, 5)',
    durationMinutes: 120,
    totalPointsLabel: '100 poin',
    attachedFormulas: POLAR_AREA_FORMULA,
    items: [
      { examNumber: 'No. 1', questionId: 'q-11-8' },
      { examNumber: 'No. 2', questionId: 'q-14-4' },
      { examNumber: 'No. 3a', questionId: 'q-10-1' },
      { examNumber: 'No. 3b', questionId: 'q-10-2' },
      { examNumber: 'No. 4', questionId: 'q-12-1' },
      { examNumber: 'No. 5', questionId: 'q-9-5' },
    ],
  },
  {
    id: 'uas-gasal-22-23',
    yearLabel: '2022/2023',
    title: 'UAS Gasal 2022/2023',
    subtitle: '5 soal (No. 1–5)',
    durationMinutes: 120,
    totalPointsLabel: '100 poin',
    items: [
      { examNumber: 'No. 1', questionId: 'q-11-7' },
      { examNumber: 'No. 2', questionId: 'q-13-6' },
      { examNumber: 'No. 3', questionId: 'q-14-6' },
      { examNumber: 'No. 4', questionId: 'q-9-7' },
      { examNumber: 'No. 5', questionId: 'q-8-6' },
    ],
  },
  {
    id: 'uas-genap-20-21',
    yearLabel: '2020/2021',
    title: 'UAS Genap 2020/2021',
    subtitle: '11 entri (No. 1A, 1B, 2A–10B)',
    durationMinutes: 120,
    totalPointsLabel: '100 poin / paket',
    attachedFormulas: RIEMANN_SUM_FORMULAS,
    items: [
      { examNumber: 'No. 1A', questionId: 'q-1-1' },
      { examNumber: 'No. 1B', questionId: 'q-1-2' },
      { examNumber: 'No. 2A & 2B', questionId: 'q-1-3' },
      { examNumber: 'No. 3A & 3B', questionId: 'q-3-4' },
      { examNumber: 'No. 4A & 4B', questionId: 'q-4-4' },
      { examNumber: 'No. 5A & 5B', questionId: 'q-5-3' },
      { examNumber: 'No. 6A & 6B', questionId: 'q-6-4' },
      { examNumber: 'No. 7A & 7B', questionId: 'q-7-4' },
      { examNumber: 'No. 8A & 8B', questionId: 'q-9-4' },
      { examNumber: 'No. 9A & 9B', questionId: 'q-11-1' },
      { examNumber: 'No. 10A & 10B', questionId: 'q-13-7' },
    ],
  },
];
