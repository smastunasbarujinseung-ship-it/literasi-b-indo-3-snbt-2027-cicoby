import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverScreen } from './components/CoverScreen';
import type { NarratorController } from './components/NarratorBar';
import { QuizWorkspace } from './components/QuizWorkspace';
import { ResultsScreen } from './components/ResultsScreen';
import {
  ALL_QUESTIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
  getQuestionsByGroup,
} from './data/questions';
import type {
  AppMode,
  AppScreen,
  OptionLetter,
  QuestionItem,
  QuizState,
  SpeechSpeed,
  StimulusLanguage,
} from './types/quiz';
import { TOTAL_TRYOUT_SECONDS, calculateIrtReport } from './utils/irt';
import {
  SPEECH_RATE_MAP,
  buildFastExplanationSegments,
  buildFormalExplanationSegments,
  buildQuestionSegments,
  buildStimulusSegments,
  selectVoiceForLanguage,
  type NarrationSegment,
} from './utils/narrator';
import {
  clearQuizState,
  createInitialQuizState,
  loadQuizState,
  saveQuizState,
} from './utils/storage';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1' ? 'quiz' : 'cover';
  });

  const [quizState, setQuizState] = useState<QuizState>(() => {
    const loaded = loadQuizState();
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'tryout') {
      return { ...loaded, mode: 'tryout' };
    }
    return loaded;
  });

  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Narrator (Web Speech API) state
  const isSpeechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speechSpeed, setSpeechSpeed] = useState<SpeechSpeed>('normal');
  const [speechStatus, setSpeechStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [activeNarrationLabel, setActiveNarrationLabel] = useState('');
  const [activeNarrationLang, setActiveNarrationLang] =
    useState<StimulusLanguage>('id-ID');
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const segmentQueueRef = useRef<NarrationSegment[]>([]);
  const segmentIndexRef = useRef(0);
  const lastPlayedQueueRef = useRef<NarrationSegment[]>([]);
  const runIdRef = useRef(0);

  // Persist quiz state to localStorage
  useEffect(() => {
    saveQuizState(quizState);
  }, [quizState]);

  // Sync Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Load SpeechSynthesis voices
  useEffect(() => {
    if (!isSpeechSupported) return;
    const updateVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    updateVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSpeechSupported]);

  // Try Out countdown timer
  useEffect(() => {
    if (screen !== 'quiz' || quizState.mode !== 'tryout' || quizState.tryoutSubmitted) {
      return;
    }
    if (quizState.tryoutRemainingSeconds <= 0) {
      setQuizState((prev) => ({ ...prev, tryoutSubmitted: true }));
      setScreen('results');
      return;
    }
    const timerId = window.setInterval(() => {
      setQuizState((prev) => {
        if (prev.mode !== 'tryout' || prev.tryoutSubmitted) return prev;
        const nextSec = Math.max(0, prev.tryoutRemainingSeconds - 1);
        return { ...prev, tryoutRemainingSeconds: nextSec };
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [
    screen,
    quizState.mode,
    quizState.tryoutSubmitted,
    quizState.tryoutRemainingSeconds,
  ]);

  const stopNarration = useCallback(() => {
    runIdRef.current += 1;
    if (isSpeechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus('idle');
    setActiveNarrationLabel('');
  }, [isSpeechSupported]);

  const speakSegmentAt = useCallback(
    (index: number, runId: number, rateOverride?: number) => {
      if (!isSpeechSupported || runId !== runIdRef.current) return;
      const queue = segmentQueueRef.current;
      if (index >= queue.length) {
        setSpeechStatus('idle');
        setActiveNarrationLabel('');
        return;
      }

      const segment = queue[index];
      segmentIndexRef.current = index;
      setActiveNarrationLabel(segment.label);
      setActiveNarrationLang(segment.lang);

      const utterance = new SpeechSynthesisUtterance(segment.text);
      utterance.lang = segment.lang;
      utterance.rate = rateOverride ?? SPEECH_RATE_MAP[speechSpeed];
      utterance.pitch = 1;

      const matchedVoice = selectVoiceForLanguage(
        window.speechSynthesis.getVoices().length > 0
          ? window.speechSynthesis.getVoices()
          : voices,
        segment.lang
      );

      if (matchedVoice) {
        utterance.voice = matchedVoice;
        setVoiceNotice(null);
      } else if (segment.lang === 'id-ID') {
        setVoiceNotice(
          'Suara bahasa Indonesia belum terdeteksi di perangkat ini; peramban memakai mesin suara bahasa Indonesia bawaan (id-ID).'
        );
      } else {
        setVoiceNotice(null);
      }

      utterance.onend = () => {
        if (runId !== runIdRef.current) return;
        speakSegmentAt(index + 1, runId, rateOverride);
      };

      utterance.onerror = () => {
        if (runId !== runIdRef.current) return;
        setSpeechStatus('idle');
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSpeechSupported, speechSpeed, voices]
  );

  const playSegments = useCallback(
    (segments: NarrationSegment[]) => {
      if (!isSpeechSupported || segments.length === 0) return;
      runIdRef.current += 1;
      const thisRun = runIdRef.current;
      window.speechSynthesis.cancel();
      segmentQueueRef.current = segments;
      lastPlayedQueueRef.current = segments;
      segmentIndexRef.current = 0;
      setSpeechStatus('playing');
      speakSegmentAt(0, thisRun);
    },
    [isSpeechSupported, speakSegmentAt]
  );

  const pauseNarration = useCallback(() => {
    if (!isSpeechSupported) return;
    window.speechSynthesis.pause();
    setSpeechStatus('paused');
  }, [isSpeechSupported]);

  const resumeNarration = useCallback(() => {
    if (!isSpeechSupported) return;
    window.speechSynthesis.resume();
    setSpeechStatus('playing');
  }, [isSpeechSupported]);

  const replayNarration = useCallback(() => {
    if (lastPlayedQueueRef.current.length > 0) {
      playSegments(lastPlayedQueueRef.current);
    }
  }, [playSegments]);

  const handleSpeedChange = useCallback(
    (newSpeed: SpeechSpeed) => {
      setSpeechSpeed(newSpeed);
      if (speechStatus === 'playing' && segmentQueueRef.current.length > 0) {
        runIdRef.current += 1;
        const thisRun = runIdRef.current;
        window.speechSynthesis.cancel();
        speakSegmentAt(segmentIndexRef.current, thisRun, SPEECH_RATE_MAP[newSpeed]);
      }
    },
    [speechStatus, speakSegmentAt]
  );

  const currentGroup =
    STIMULUS_GROUPS[quizState.currentGroupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = useMemo(
    () => getQuestionsByGroup(currentGroup.id),
    [currentGroup.id]
  );

  const narrator: NarratorController = {
    isSupported: isSpeechSupported,
    status: speechStatus,
    activeLabel: activeNarrationLabel,
    activeLang: activeNarrationLang,
    speed: speechSpeed,
    voiceNotice,
    setSpeed: handleSpeedChange,
    pause: pauseNarration,
    resume: resumeNarration,
    stop: stopNarration,
    replay: replayNarration,
  };

  const handleStartMode = (mode: AppMode) => {
    stopNarration();
    setQuizState((prev) => ({
      ...prev,
      mode,
      tryoutSubmitted: mode === 'tryout' ? false : prev.tryoutSubmitted,
      tryoutRemainingSeconds:
        mode === 'tryout' && prev.mode !== 'tryout'
          ? TOTAL_TRYOUT_SECONDS
          : prev.tryoutRemainingSeconds,
    }));
    if (mode === 'tryout') {
      setOpenExplanations({});
    }
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchMode = (newMode: AppMode) => {
    stopNarration();
    setQuizState((prev) => ({
      ...prev,
      mode: newMode,
      tryoutRemainingSeconds:
        newMode === 'tryout' && prev.tryoutRemainingSeconds === 0
          ? TOTAL_TRYOUT_SECONDS
          : prev.tryoutRemainingSeconds,
    }));
    if (newMode === 'tryout') {
      setOpenExplanations({});
    }
  };

  const handleSelectAnswer = (questionNumber: number, option: OptionLetter) => {
    setQuizState((prev) => ({
      ...prev,
      activeQuestionNumber: questionNumber,
      answers: {
        ...prev.answers,
        [questionNumber]: option,
      },
    }));
  };

  const handleToggleFlag = (questionNumber: number) => {
    setQuizState((prev) => ({
      ...prev,
      flagged: {
        ...prev.flagged,
        [questionNumber]: !prev.flagged[questionNumber],
      },
    }));
  };

  const handleToggleExplanation = (questionNumber: number) => {
    if (quizState.mode === 'tryout' && !quizState.tryoutSubmitted) return;
    setOpenExplanations((prev) => ({
      ...prev,
      [questionNumber]: !prev[questionNumber],
    }));
  };

  const handleNavigateGroup = (groupIndex: number, targetQuestion?: number) => {
    if (groupIndex < 0 || groupIndex >= STIMULUS_GROUPS.length) return;
    stopNarration();
    const targetGroup = STIMULUS_GROUPS[groupIndex];
    const nextActiveQ = targetQuestion ?? targetGroup.questionRange[0];
    setQuizState((prev) => ({
      ...prev,
      currentGroupIndex: groupIndex,
      activeQuestionNumber: nextActiveQ,
    }));
    if (targetQuestion) {
      window.setTimeout(() => {
        const el = document.getElementById(`question-card-${targetQuestion}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if iframe/browser blocks fullscreen
    }
  };

  const handleConfirmReset = () => {
    stopNarration();
    clearQuizState();
    setQuizState(createInitialQuizState(quizState.mode));
    setOpenExplanations({});
    setShowResetModal(false);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unansweredNumbers = useMemo(
    () =>
      ALL_QUESTIONS.filter((q) => quizState.answers[q.number] === undefined).map(
        (q) => q.number
      ),
    [quizState.answers]
  );

  const handleFinishOrViewResults = () => {
    stopNarration();
    if (quizState.mode === 'tryout' && !quizState.tryoutSubmitted) {
      setShowSubmitModal(true);
      return;
    }
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmSubmitTryout = () => {
    setShowSubmitModal(false);
    setQuizState((prev) => ({ ...prev, tryoutSubmitted: true }));
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const irtReport = useMemo(
    () => calculateIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, quizState.answers),
    [quizState.answers]
  );

  const playQuestion = (q: QuestionItem) =>
    playSegments(buildQuestionSegments(q, currentGroup.language));

  return (
    <>
      {screen === 'cover' && (
        <CoverScreen
          answeredCount={Object.keys(quizState.answers).length}
          savedMode={quizState.mode}
          onStartMode={handleStartMode}
          onContinue={() => setScreen('quiz')}
        />
      )}

      {screen === 'quiz' && (
        <QuizWorkspace
          currentGroup={currentGroup}
          currentGroupIndex={quizState.currentGroupIndex}
          groupQuestions={groupQuestions}
          activeQuestionNumber={quizState.activeQuestionNumber}
          answers={quizState.answers}
          flagged={quizState.flagged}
          mode={quizState.mode}
          tryoutSubmitted={quizState.tryoutSubmitted}
          tryoutRemainingSeconds={quizState.tryoutRemainingSeconds}
          isFullscreen={isFullscreen}
          openExplanations={openExplanations}
          narrator={narrator}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onToggleExplanation={handleToggleExplanation}
          onNavigateGroup={handleNavigateGroup}
          onSetActiveQuestion={(qNum) =>
            setQuizState((prev) => ({ ...prev, activeQuestionNumber: qNum }))
          }
          onSwitchMode={handleSwitchMode}
          onToggleFullscreen={handleToggleFullscreen}
          onRequestReset={() => setShowResetModal(true)}
          onFinishOrViewResults={handleFinishOrViewResults}
          onGoHome={() => {
            stopNarration();
            setScreen('cover');
          }}
          onPlayStimulus={() => playSegments(buildStimulusSegments(currentGroup))}
          onPlayQuestion={playQuestion}
          onPlayFormal={(q) => playSegments(buildFormalExplanationSegments(q))}
          onPlayFast={(q) => playSegments(buildFastExplanationSegments(q))}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          report={irtReport}
          modeLabel={quizState.mode === 'tryout' ? 'Mode Try Out' : 'Mode Latihan'}
          onReviewPractice={() => {
            setQuizState((prev) => ({ ...prev, mode: 'practice' }));
            setScreen('quiz');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBackToCover={() => setScreen('cover')}
          onRequestReset={() => setShowResetModal(true)}
        />
      )}

      {/* Confirmation Modals */}
      <ConfirmModal
        open={showResetModal}
        title="Reset Seluruh Progres?"
        description={`Semua ${Object.keys(quizState.answers).length} jawaban tersimpan, penanda ragu-ragu, dan skor akan dihapus secara permanen. Kamu akan memulai kembali dari Teks 1.`}
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />

      <ConfirmModal
        open={showSubmitModal}
        title="Akhiri & Kumpulkan Try Out?"
        description="Setelah ujian dikumpulkan, estimasi skor IRT 2PL (200–800) akan langsung ditampilkan dan seluruh pembahasan akan dibuka."
        warningDetail={
          unansweredNumbers.length > 0
            ? `Peringatan: Masih ada ${unansweredNumbers.length} soal belum diisi (Nomor: ${unansweredNumbers.slice(0, 12).join(', ')}${unansweredNumbers.length > 12 ? ', ...' : ''}). Soal kosong akan dihitung salah dalam estimasi skor.`
            : 'Mantap! Seluruh 30 soal sudah terjawab.'
        }
        confirmLabel="Ya, Selesaikan Ujian"
        cancelLabel="Kembali Mengerjakan"
        variant="primary"
        onConfirm={handleConfirmSubmitTryout}
        onCancel={() => setShowSubmitModal(false)}
      />
    </>
  );
}
