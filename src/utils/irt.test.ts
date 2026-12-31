import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_QUESTIONS, STIMULUS_GROUPS, TOTAL_GROUPS, TOTAL_QUESTIONS } from '../data/questions';
import type { OptionLetter } from '../types/quiz';
import { calculateIrtReport, estimateThetaMAP, probability2PL } from './irt';

test('question bank strictly preserves PDF structure: 30 questions, 7 groups, 4-4-4-5-4-4-5', () => {
  assert.equal(TOTAL_QUESTIONS, 30);
  assert.equal(TOTAL_GROUPS, 7);

  const numbers = ALL_QUESTIONS.map((q) => q.number);
  const expectedNumbers = Array.from({ length: 30 }, (_, i) => i + 1);
  assert.deepEqual(numbers, expectedNumbers);

  const groupCounts = STIMULUS_GROUPS.map(
    (g) => ALL_QUESTIONS.filter((q) => q.groupId === g.id).length
  );
  assert.deepEqual(groupCounts, [4, 4, 4, 5, 4, 4, 5]);

  // Verify Teks 2 preserves quantitative scientific graph
  const teks2 = STIMULUS_GROUPS.find((g) => g.id === 2);
  assert.ok(teks2?.graph, 'Teks 2 must include a scientific graph stimulus');
  assert.equal(teks2.stimulusType, 'passage-and-graph');

  // Verify header & footer motivations are unique across all 7 groups
  const headers = new Set(STIMULUS_GROUPS.map((g) => g.headerMotivation));
  const footers = new Set(STIMULUS_GROUPS.map((g) => g.footerMotivation));
  assert.equal(headers.size, 7);
  assert.equal(footers.size, 7);
});

test('every question has 5 options A-E, valid answer key, and full dual explanations', () => {
  for (const q of ALL_QUESTIONS) {
    assert.deepEqual(
      q.options.map((o) => o.letter),
      ['A', 'B', 'C', 'D', 'E'],
      `Question ${q.number} options must be A-E`
    );
    assert.ok(['A', 'B', 'C', 'D', 'E'].includes(q.correctAnswer));
    assert.ok(q.irt.a > 0.5 && q.irt.a < 2.5);
    assert.ok(q.irt.b >= -2.5 && q.irt.b <= 2.5);
    assert.ok(q.explanationFormal.coreProblem.length > 20);
    assert.ok(q.explanationFormal.conclusion.length > 10);
    assert.ok(q.explanationFast.trick.length > 15);
    assert.ok(q.explanationFast.keywords.length >= 2);
    for (const letter of ['A', 'B', 'C', 'D', 'E'] as OptionLetter[]) {
      assert.ok(
        q.explanationFormal.optionBreakdown[letter].length > 10,
        `Question ${q.number} missing breakdown for option ${letter}`
      );
    }
  }
});

test('IRT 2PL probability respects theta and difficulty ordering', () => {
  assert.equal(probability2PL(0, 1.2, 0), 0.5);
  assert.ok(probability2PL(1.0, 1.2, 0) > 0.5);
  assert.ok(probability2PL(-1.0, 1.2, 0) < 0.5);
});

test('IRT 2PL report yields exact 200 for 0/30, 800 for 30/30, and low score for few correct', () => {
  const emptyReport = calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, {});
  assert.equal(emptyReport.scaledScore, 200);
  assert.equal(emptyReport.correctCount, 0);
  assert.equal(emptyReport.wrongCount, 0);
  assert.equal(emptyReport.unansweredCount, 30);

  const allCorrectAnswers: Record<number, OptionLetter> = {};
  for (const q of ALL_QUESTIONS) {
    allCorrectAnswers[q.number] = q.correctAnswer;
  }
  const fullReport = calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, allCorrectAnswers);
  assert.equal(fullReport.scaledScore, 800);
  assert.equal(fullReport.correctCount, 30);
  assert.equal(fullReport.accuracyPercent, 100);

  // Only 2 easy correct answers must NOT yield inflated score
  const twoAnswers: Record<number, OptionLetter> = {
    1: ALL_QUESTIONS[0].correctAnswer,
    10: ALL_QUESTIONS[9].correctAnswer,
  };
  const lowReport = calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, twoAnswers);
  assert.ok(
    lowReport.scaledScore < 320,
    `Expected score < 320 for 2/30 easy items, got ${lowReport.scaledScore}`
  );
  assert.equal(lowReport.unansweredCount, 28);
});

test('IRT 2PL rewards harder/high-discrimination items strictly higher than easy items', () => {
  const sortedByDifficulty = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easiestTen: Record<number, OptionLetter> = {};
  const hardestTen: Record<number, OptionLetter> = {};

  sortedByDifficulty.slice(0, 10).forEach((q) => {
    easiestTen[q.number] = q.correctAnswer;
  });
  sortedByDifficulty.slice(-10).forEach((q) => {
    hardestTen[q.number] = q.correctAnswer;
  });

  const easyReport = calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, easiestTen);
  const hardReport = calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, hardestTen);

  assert.equal(easyReport.correctCount, 10);
  assert.equal(hardReport.correctCount, 10);
  assert.ok(
    hardReport.theta > easyReport.theta,
    `Expected hard theta (${hardReport.theta}) > easy theta (${easyReport.theta})`
  );
  assert.ok(
    hardReport.scaledScore > easyReport.scaledScore,
    `Expected hard score (${hardReport.scaledScore}) > easy score (${easyReport.scaledScore})`
  );
});

test('IRT 2PL score is monotonically non-decreasing as correct answers increase', () => {
  const answers: Record<number, OptionLetter> = {};
  let prevScore = 200;
  for (const q of ALL_QUESTIONS) {
    answers[q.number] = q.correctAnswer;
    const report = calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, answers);
    assert.ok(
      report.scaledScore >= prevScore,
      `Score dropped from ${prevScore} to ${report.scaledScore} at question ${q.number}`
    );
    prevScore = report.scaledScore;
  }
  assert.equal(prevScore, 800);
});

test('MAP estimation converges smoothly with bounded standard error', () => {
  const responses = ALL_QUESTIONS.map((q, idx) => ({
    a: q.irt.a,
    b: q.irt.b,
    isCorrect: idx % 2 === 0,
  }));
  const { theta, standardError } = estimateThetaMAP(responses);
  assert.ok(Number.isFinite(theta));
  assert.ok(standardError > 0 && standardError < 1);
});
