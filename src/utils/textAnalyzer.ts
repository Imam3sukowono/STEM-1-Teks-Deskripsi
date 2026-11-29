import { WritingDraft } from '../types/mpi';

export interface AnalysisResult {
  passed: boolean;
  foundAdjectives: string[];
  foundSenses: {
    penglihatan: boolean;
    penciuman: boolean;
    pendengaran: boolean;
    perabaan: boolean;
  };
  totalWords: number;
  feedbackMessages: string[];
  missingParts: string[];
}

const ADJECTIVE_LEXICON = [
  'keruh', 'jernih', 'luas', 'sempit', 'harum', 'busuk', 'lembut', 'kasar',
  'rindang', 'sunyi', 'cokelat', 'coklat', 'hijau', 'biru', 'abu', 'kotor',
  'bersih', 'licin', 'lembap', 'lembab', 'basah', 'kering', 'besar', 'kecil',
  'tinggi', 'pendek', 'panjang', 'lebar', 'pelan', 'deras', 'tenang', 'ramai',
  'sejuk', 'panas', 'dingin', 'asri', 'nyaman', 'memprihatinkan', 'liar',
  'menyengat', 'sedap', 'wangi', 'kusam', 'layu', 'segar', 'rapi', 'berantakan',
  'pekat', 'bening', 'terang', 'gelap', 'gelap', 'teduh', 'indah', 'rimbun',
];

const SENSE_KEYWORDS = {
  penglihatan: [
    'terlihat', 'tampak', 'warna', 'berwarna', 'melihat', 'cokelat', 'coklat',
    'hijau', 'jernih', 'keruh', 'mengambang', 'tersangkut', 'tumpukan', 'kusam',
  ],
  penciuman: [
    'bau', 'aroma', 'tercium', 'menyengat', 'busuk', 'harum', 'wangi', 'amis', 'asam',
  ],
  pendengaran: [
    'suara', 'terdengar', 'gemericik', 'sunyi', 'sepi', 'hening', 'bising', 'ramai', 'lirih', 'pelan',
  ],
  perabaan: [
    'terasa', 'kasar', 'licin', 'lembut', 'halus', 'basah', 'lembap', 'lembab', 'dingin', 'hangat', 'sejuk',
  ],
};

export function analyzeDescriptiveDraft(draft: WritingDraft): AnalysisResult {
  const missingParts: string[] = [];
  if (!draft.title.trim()) missingParts.push('Judul');
  if (draft.identifikasi.trim().split(/\s+/).filter(Boolean).length < 5) {
    missingParts.push('Identifikasi objek (minimal 1 kalimat pengenalan)');
  }
  if (draft.deskripsiBagian.trim().split(/\s+/).filter(Boolean).length < 12) {
    missingParts.push('Deskripsi bagian (minimal 2 kalimat terperinci)');
  }
  if (draft.penutup.trim().split(/\s+/).filter(Boolean).length < 5) {
    missingParts.push('Penutup atau kesan');
  }

  const combinedText = `${draft.identifikasi} ${draft.deskripsiBagian} ${draft.penutup}`.toLowerCase();
  const words = combinedText
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const foundAdjectives = Array.from(
    new Set(words.filter((w) => ADJECTIVE_LEXICON.includes(w)))
  );

  const foundSenses = {
    penglihatan: SENSE_KEYWORDS.penglihatan.some((k) => combinedText.includes(k)),
    penciuman: SENSE_KEYWORDS.penciuman.some((k) => combinedText.includes(k)),
    pendengaran: SENSE_KEYWORDS.pendengaran.some((k) => combinedText.includes(k)),
    perabaan: SENSE_KEYWORDS.perabaan.some((k) => combinedText.includes(k)),
  };

  const activeSenseCount = Object.values(foundSenses).filter(Boolean).length;
  const deskripsiWords = draft.deskripsiBagian.trim().split(/\s+/).filter(Boolean).length;

  const feedbackMessages: string[] = [];

  if (missingParts.length === 0 && activeSenseCount >= 2 && foundAdjectives.length >= 2 && deskripsiWords >= 15) {
    feedbackMessages.push('Bagus! Teksmu sudah menggambarkan objek dengan jelas.');
    feedbackMessages.push('Deskripsimu sudah memiliki gambaran objek yang jelas serta memadukan kata sifat dan pancaindra.');
  } else {
    if (missingParts.length === 0) {
      feedbackMessages.push('Deskripsimu sudah memiliki struktur yang lengkap.');
    } else {
      feedbackMessages.push(`Lengkapi bagian berikut: ${missingParts.join(', ')}.`);
    }

    if (activeSenseCount < 2) {
      feedbackMessages.push('Tambahkan detail yang dapat diamati menggunakan pancaindra (misalnya warna yang terlihat, bau yang tercium, suara, atau tekstur).');
    }

    if (foundAdjectives.length < 2) {
      feedbackMessages.push('Coba gunakan kata sifat agar objek lebih hidup (seperti keruh, cokelat, kasar, rindang, atau menyengat).');
    }

    if (deskripsiWords < 15) {
      feedbackMessages.push('Bagian deskripsi perlu lebih terperinci agar pembaca seolah-olah melihat langsung objekmu.');
    }
  }

  const passed =
    missingParts.length === 0 &&
    activeSenseCount >= 1 &&
    foundAdjectives.length >= 2 &&
    deskripsiWords >= 12;

  return {
    passed,
    foundAdjectives,
    foundSenses,
    totalWords: words.length,
    feedbackMessages,
    missingParts,
  };
}

export function evaluateQuizWritingSentence(text: string): {
  isValid: boolean;
  foundAdjectives: string[];
  hasObjectMention: boolean;
} {
  const cleaned = text.trim().toLowerCase();
  const words = cleaned
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const foundAdjectives = Array.from(
    new Set(words.filter((w) => ADJECTIVE_LEXICON.includes(w)))
  );

  const objectKeywords = [
    'sungai', 'air', 'batu', 'tanaman', 'daun', 'paku', 'pakis',
    'jembatan', 'tepi', 'pohon', 'kayu', 'aliran', 'siswa', 'anak',
  ];
  const hasObjectMention = objectKeywords.some((k) => cleaned.includes(k));
  const isValid = words.length >= 8 && hasObjectMention && foundAdjectives.length >= 1;

  return {
    isValid,
    foundAdjectives,
    hasObjectMention,
  };
}
