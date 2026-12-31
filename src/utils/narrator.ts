import type {
  QuestionItem,
  SpeechSpeed,
  StimulusGroup,
  StimulusLanguage,
} from '../types/quiz';

export interface NarrationSegment {
  text: string;
  lang: StimulusLanguage;
  label: string;
}

export const SPEECH_RATE_MAP: Record<SpeechSpeed, number> = {
  slow: 0.85,
  normal: 1.0,
  fast: 1.22,
};

/**
 * Pick the most natural available SpeechSynthesisVoice strictly matching the
 * target language so Indonesian text is never read with an English voice.
 */
export function selectVoiceForLanguage(
  voices: SpeechSynthesisVoice[],
  targetLang: StimulusLanguage
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;

  const prefix = targetLang === 'id-ID' ? 'id' : 'en';
  const exactMatches = voices.filter(
    (v) => v.lang.toLowerCase() === targetLang.toLowerCase()
  );
  const prefixMatches = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(prefix)
  );
  const candidates = exactMatches.length > 0 ? exactMatches : prefixMatches;

  if (candidates.length === 0) {
    return null;
  }

  // Prefer natural/neural/Google Indonesian or English voices when available
  const preferred = candidates.find((v) =>
    /google|natural|neural|gadis|ardi|damayanti|samantha|aria|microsoft/i.test(
      v.name
    )
  );
  return preferred ?? candidates[0];
}

/**
 * Build ordered narration segments for a stimulus passage, ensuring paragraphs
 * are read sequentially without skipping.
 */
export function buildStimulusSegments(group: StimulusGroup): NarrationSegment[] {
  const segments: NarrationSegment[] = [
    {
      text: `${group.label}. ${group.title}.`,
      lang: group.language,
      label: `${group.label} · Judul`,
    },
  ];

  group.paragraphs.forEach((paragraph, idx) => {
    segments.push({
      text: paragraph,
      lang: group.language,
      label: `${group.label} · Paragraf ${idx + 1}`,
    });
  });

  if (group.graph) {
    segments.push({
      text: `Grafik pendamping: ${group.graph.title}. Sumbu mendatar menyatakan ${group.graph.xLabel}, sumbu tegak menyatakan ${group.graph.yLabel}. ${group.graph.caption}`,
      lang: group.language,
      label: `${group.label} · Grafik`,
    });
  }

  return segments;
}

/**
 * Build ordered narration segments for a question stem and all 5 choices.
 */
export function buildQuestionSegments(
  question: QuestionItem,
  lang: StimulusLanguage = 'id-ID'
): NarrationSegment[] {
  const segments: NarrationSegment[] = [
    {
      text: `Soal nomor ${question.number}. ${question.prompt}`,
      lang,
      label: `Soal ${question.number}`,
    },
  ];

  question.options.forEach((option) => {
    segments.push({
      text: `Pilihan ${option.letter}. ${option.text}`,
      lang,
      label: `Soal ${question.number} · Pilihan ${option.letter}`,
    });
  });

  return segments;
}

/**
 * Build narration segments for formal explanation.
 */
export function buildFormalExplanationSegments(
  question: QuestionItem
): NarrationSegment[] {
  const e = question.explanationFormal;
  const optionTexts = (['A', 'B', 'C', 'D', 'E'] as const)
    .map((letter) => `Pilihan ${letter}: ${e.optionBreakdown[letter]}`)
    .join(' ');

  return [
    {
      text: `Pembahasan formal soal nomor ${question.number}. Identifikasi inti persoalan: ${e.coreProblem}`,
      lang: 'id-ID',
      label: `Pembahasan Formal ${question.number} · Inti`,
    },
    {
      text: `Analisis stimulus: ${e.stimulusAnalysis} Bukti kunci: ${e.keyEvidence}`,
      lang: 'id-ID',
      label: `Pembahasan Formal ${question.number} · Analisis`,
    },
    {
      text: `Evaluasi setiap pilihan jawaban. ${optionTexts}`,
      lang: 'id-ID',
      label: `Pembahasan Formal ${question.number} · Evaluasi Opsi`,
    },
    {
      text: `Alasan jawaban benar: ${e.correctReason} Kesimpulan akhir: ${e.conclusion}`,
      lang: 'id-ID',
      label: `Pembahasan Formal ${question.number} · Kesimpulan`,
    },
  ];
}

/**
 * Build narration segments for fast/gacor strategy explanation.
 */
export function buildFastExplanationSegments(
  question: QuestionItem
): NarrationSegment[] {
  const f = question.explanationFast;
  return [
    {
      text: `Strategi cepat soal nomor ${question.number}. Trik utama: ${f.trick}`,
      lang: 'id-ID',
      label: `Strategi Cepat ${question.number} · Trik`,
    },
    {
      text: `Kata kunci wajib: ${f.keywords.join(', ')}. Informasi penting: ${f.criticalInfo}`,
      lang: 'id-ID',
      label: `Strategi Cepat ${question.number} · Kata Kunci`,
    },
    {
      text: `Cara eliminasi: ${f.eliminationGuide} Strategi membaca: ${f.readingStrategy}`,
      lang: 'id-ID',
      label: `Strategi Cepat ${question.number} · Eliminasi`,
    },
    {
      text: `Kesalahan yang harus dihindari: ${f.commonPitfall}`,
      lang: 'id-ID',
      label: `Strategi Cepat ${question.number} · Waspada`,
    },
  ];
}
