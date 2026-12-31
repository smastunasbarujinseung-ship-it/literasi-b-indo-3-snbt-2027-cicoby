import type {
  GroupPerformance,
  IrtScoreReport,
  OptionLetter,
  QuestionItem,
  StimulusGroup,
} from '../types/quiz';

export const TOTAL_TRYOUT_SECONDS = Math.round(42.5 * 60); // 42,5 menit = 2550 detik sesuai PDF

/**
 * 2-Parameter Logistic (2PL) probability of a correct response.
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = Math.max(-25, Math.min(25, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Estimate latent ability (theta) using Maximum A Posteriori (MAP) with
 * standard normal prior N(0, 1) via Newton-Raphson iterations.
 */
export function estimateThetaMAP(
  responses: ReadonlyArray<{ a: number; b: number; isCorrect: boolean }>
): { theta: number; standardError: number } {
  if (responses.length === 0) {
    return { theta: 0, standardError: 1 };
  }

  let theta = 0;
  const maxIterations = 40;
  const tolerance = 1e-6;

  for (let iter = 0; iter < maxIterations; iter++) {
    let firstDerivative = -theta; // Prior N(0,1) derivative
    let secondDerivative = -1; // Prior N(0,1) second derivative

    for (const item of responses) {
      const p = probability2PL(theta, item.a, item.b);
      const u = item.isCorrect ? 1 : 0;
      firstDerivative += item.a * (u - p);
      secondDerivative -= item.a * item.a * p * (1 - p);
    }

    const step = firstDerivative / secondDerivative;
    const boundedStep = Math.max(-0.8, Math.min(0.8, step));
    theta -= boundedStep;
    theta = Math.max(-3.5, Math.min(3.5, theta));

    if (Math.abs(boundedStep) < tolerance) {
      break;
    }
  }

  let information = 1; // Prior information
  for (const item of responses) {
    const p = probability2PL(theta, item.a, item.b);
    information += item.a * item.a * p * (1 - p);
  }

  const standardError = 1 / Math.sqrt(Math.max(information, 1e-6));
  return { theta, standardError };
}

/**
 * Convert raw theta to the 200-800 scale anchored dynamically against
 * the all-wrong and all-right MAP boundaries for the exact question bank.
 */
export function thetaToScaledScore(
  theta: number,
  questions: ReadonlyArray<QuestionItem>
): number {
  if (questions.length === 0) return 200;

  const minBounds = estimateThetaMAP(
    questions.map((q) => ({ a: q.irt.a, b: q.irt.b, isCorrect: false }))
  ).theta;
  const maxBounds = estimateThetaMAP(
    questions.map((q) => ({ a: q.irt.a, b: q.irt.b, isCorrect: true }))
  ).theta;

  const span = Math.max(maxBounds - minBounds, 1e-6);
  const normalized = (theta - minBounds) / span;
  const scaled = 200 + normalized * 600;
  return Math.round(Math.max(200, Math.min(800, scaled)));
}

function getBandInfo(score: number): {
  label: string;
  interpretation: string;
} {
  if (score >= 700) {
    return {
      label: 'Sangat Siap · Zona Kompetitif PTN Top',
      interpretation:
        'Penalaran literasimu sangat tajam. Kamu mampu menembus teks analitis padat, membaca relasi antarargumen, dan menghindari jebakan pengecoh HOTS secara konsisten. Pertahankan ritme dan ketelitian saat menghadapi soal berdurasi panjang.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Kuat · Jalur Aman Menuju Target Tinggi',
      interpretation:
        'Fondasi literasi kritis dan kemampuan evaluasi buktimu sudah berada pada level solid. Dengan memantapkan kecepatan analisis pada teks ilmiah dan grafik kuantitatif, skormu sangat potensial menembus zona 700+.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Berkembang Baik · Potensi Naik Signifikan',
      interpretation:
        'Kamu sudah menangkap gagasan utama dan alur logika sebagian besar teks dengan baik. Tantangan utamanya masih pada pengecoh tipis yang menguji asumsi tersirat dan inferensi sebab-akibat. Teruskan latihan dengan pembahasan strategi cepat.',
    };
  }
  if (score >= 380) {
    return {
      label: 'Bertumbuh · Perlu Penguatan Strategi Baca',
      interpretation:
        'Ini adalah titik awal yang berharga untuk memetakan kekuatanmu. Fokuskan sesi berikutnya pada teknik mencari kata kunci, membedakan fakta tersurat vs opini, serta memahami hubungan kalimat sebelum langsung memilih jawaban.',
    };
  }
  return {
    label: 'Tahap Pemetaan Awal · Tetap Semangat Berlatih',
    interpretation:
      'Skor awal rendah bukan cerminan batas kemampuanmu. Gunakan Mode Latihan untuk membaca pembahasan formal dan strategi cepat per kelompok teks tanpa tekanan waktu. Setiap kesalahan yang dipahami sekarang adalah investasi kenaikan skor di UTBK-SNBT 2027.',
  };
}

/**
 * Compute full IRT 2PL score report from user answers.
 */
export function calculateIrtReport(
  questions: ReadonlyArray<QuestionItem>,
  groups: ReadonlyArray<StimulusGroup>,
  answers: Readonly<Record<number, OptionLetter>>
): IrtScoreReport {
  const responses = questions.map((q) => {
    const selected = answers[q.number];
    return {
      question: q,
      selected,
      isAnswered: selected !== undefined,
      isCorrect: selected === q.correctAnswer,
      a: q.irt.a,
      b: q.irt.b,
    };
  });

  const correctItems = responses.filter((r) => r.isCorrect);
  const wrongItems = responses.filter((r) => r.isAnswered && !r.isCorrect);
  const unansweredItems = responses.filter((r) => !r.isAnswered);

  const { theta, standardError } = estimateThetaMAP(
    responses.map((r) => ({ a: r.a, b: r.b, isCorrect: r.isCorrect }))
  );

  const scaledScore =
    correctItems.length === 0
      ? 200
      : correctItems.length === questions.length
        ? 800
        : thetaToScaledScore(theta, questions);

  const accuracyPercent =
    questions.length === 0
      ? 0
      : Math.round((correctItems.length / questions.length) * 100);

  const weightedDifficultyAvg =
    correctItems.length === 0
      ? 0
      : Number(
          (
            correctItems.reduce((acc, item) => acc + item.b, 0) /
            correctItems.length
          ).toFixed(2)
        );

  const groupBreakdown: GroupPerformance[] = groups.map((group) => {
    const groupResponses = responses.filter((r) => r.question.groupId === group.id);
    const correct = groupResponses.filter((r) => r.isCorrect).length;
    const wrong = groupResponses.filter((r) => r.isAnswered && !r.isCorrect).length;
    const unanswered = groupResponses.filter((r) => !r.isAnswered).length;
    const total = groupResponses.length;
    return {
      groupId: group.id,
      label: group.label,
      title: group.title,
      domain: group.domain,
      total,
      correct,
      wrong,
      unanswered,
      accuracyPercent: total === 0 ? 0 : Math.round((correct / total) * 100),
    };
  });

  const competencyMap = new Map<string, { total: number; correct: number }>();
  for (const r of responses) {
    const entry = competencyMap.get(r.question.competency) ?? { total: 0, correct: 0 };
    entry.total += 1;
    if (r.isCorrect) entry.correct += 1;
    competencyMap.set(r.question.competency, entry);
  }

  const competencyBreakdown = Array.from(competencyMap.entries())
    .map(([competency, data]) => ({
      competency,
      total: data.total,
      correct: data.correct,
      accuracyPercent: data.total === 0 ? 0 : Math.round((data.correct / data.total) * 100),
    }))
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  const weakestGroups = [...groupBreakdown]
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent)
    .slice(0, 2);

  const recommendations: string[] = [];

  if (unansweredItems.length > 0) {
    recommendations.push(
      `Masih ada ${unansweredItems.length} soal belum terjawab. Pada latihan berikutnya, biasakan memberi tanda ragu-ragu lalu kembali mengeliminasi dua opsi paling lemah agar tidak kehilangan peluang skor.`
    );
  }

  for (const wg of weakestGroups) {
    if (wg.accuracyPercent < 80) {
      recommendations.push(
        `Perkuat pemahaman pada ${wg.label} (${wg.domain}) yang akurasinya ${wg.accuracyPercent}%. Tinjau kembali pembahasan formal dan coba ulang pola penalaran tanpa terburu-buru.`
      );
    }
  }

  const weakestComp = competencyBreakdown[0];
  if (weakestComp && weakestComp.accuracyPercent < 85) {
    recommendations.push(
      `Kompetensi prioritas: "${weakestComp.competency}" (${weakestComp.correct}/${weakestComp.total} benar). Fokuslah memverifikasi setiap klaim langsung pada kalimat bukti di teks sebelum memutuskan jawaban.`
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Performa sangat merata di seluruh kelompok teks. Tantang dirimu dengan mengulang Mode Try Out menggunakan target waktu lebih ketat (35 menit) untuk menjaga ketahanan fokus.'
    );
  }

  const band = getBandInfo(scaledScore);

  return {
    scaledScore,
    theta: Number(theta.toFixed(2)),
    standardError: Number(standardError.toFixed(2)),
    totalQuestions: questions.length,
    correctCount: correctItems.length,
    wrongCount: wrongItems.length,
    unansweredCount: unansweredItems.length,
    accuracyPercent,
    weightedDifficultyAvg,
    bandLabel: band.label,
    interpretation: band.interpretation,
    recommendations,
    groupBreakdown,
    competencyBreakdown,
  };
}
