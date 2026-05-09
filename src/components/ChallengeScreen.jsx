import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodeBlock from './CodeBlock.jsx';
import ProgressBar from './ProgressBar.jsx';
import LivesDisplay from './LivesDisplay.jsx';
import AnimatedScore from './AnimatedScore.jsx';
import { topicLabels } from '../utils/topicLabels.js';

const LETTER = ['A', 'B', 'C', 'D'];

export default function ChallengeScreen({ state, onAnswer, onNext, onEndEarly }) {
  const challenge = state.challenges[state.currentChallengeIndex];
  const totalChallenges = state.challenges.length;
  const levelLabel = state.currentChallengeIndex + 1;

  // Locked = an answer has been submitted; the player sees feedback before moving on.
  const locked = state.lastAnswer !== null;
  const [shakeKey, setShakeKey] = useState(0);

  // Trigger a shake on the wrong-answer card whenever a wrong answer arrives.
  useEffect(() => {
    if (state.lastAnswer && !state.lastAnswer.correct) {
      setShakeKey((k) => k + 1);
    }
  }, [state.lastAnswer]);

  function handlePick(i) {
    if (locked) return;
    onAnswer(i);
  }

  // Auto-advance after showing feedback so the flow stays snappy but readable.
  useEffect(() => {
    if (!locked) return;
    const t = setTimeout(() => onNext(), 1400);
    return () => clearTimeout(t);
  }, [locked, onNext]);

  return (
    <div className="space-y-6">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-text-secondary">
        Pantalla 2 — Reto en curso
      </p>

      <motion.div
        key={challenge.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="rounded-card border border-border bg-surface p-6 sm:p-8"
      >
        {/* Header: level + score */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-text-secondary">Nivel</p>
            <p className="mt-1 text-2xl font-semibold text-text-primary">
              <span>{levelLabel}</span>
              <span className="text-text-secondary"> / {totalChallenges}</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-text-secondary">Puntos</p>
            <p className="mt-1 text-2xl font-semibold text-text-primary">
              <AnimatedScore value={state.score} />
            </p>
          </div>
        </div>

        <div className="mt-4">
          <ProgressBar value={levelLabel} total={totalChallenges} />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <LivesDisplay remaining={state.attempts} total={5} />
          <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
            {topicLabels[challenge.topic] || challenge.topic}
            {state.inBonus && ' · Bonus'}
          </span>
        </div>

        {/* Question + code */}
        <div className="mt-6 rounded-card border border-border bg-surface-2/40 p-5 sm:p-6">
          <p className="text-sm text-text-primary/90">
            ¿Cuál es el error en este código?
          </p>
          <div className="mt-4">
            <CodeBlock code={challenge.code} />
          </div>

          <div className="my-5 h-px bg-border/70" />

          {/* Options */}
          <ul className="space-y-3">
            {challenge.options.map((opt, i) => {
              const isPicked = state.lastAnswer?.optionIndex === i;
              const isCorrectAnswer = i === challenge.correctIndex;
              const showAsCorrect =
                locked && (isCorrectAnswer || isPicked) && state.lastAnswer.correct
                  ? isPicked
                  : false;
              const showAsWrong = locked && isPicked && !state.lastAnswer.correct;
              const revealCorrect =
                locked && !state.lastAnswer.correct && isCorrectAnswer;

              const base =
                'flex items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors';
              const idle =
                'border-border bg-transparent text-text-primary hover:border-text-primary/40 hover:bg-surface-2/60';
              const correct =
                'border-primary/70 bg-primary/15 text-text-primary';
              const wrong =
                'border-wrong/70 bg-wrong/15 text-text-primary';
              const reveal =
                'border-primary/40 bg-primary/8 text-text-primary';

              const cls = showAsCorrect
                ? `${base} ${correct}`
                : showAsWrong
                ? `${base} ${wrong}`
                : revealCorrect
                ? `${base} ${reveal}`
                : `${base} ${idle}`;

              return (
                <li key={i}>
                  <motion.button
                    type="button"
                    onClick={() => handlePick(i)}
                    disabled={locked}
                    className={cls + ' w-full disabled:cursor-default'}
                    animate={
                      showAsWrong
                        ? { x: [0, -8, 8, -6, 6, -3, 3, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.5 }}
                    // re-trigger shake animation each wrong answer
                    key={`${i}-${showAsWrong ? shakeKey : 'idle'}`}
                  >
                    <span
                      className={
                        'flex h-7 w-7 flex-none items-center justify-center rounded-md border text-xs font-semibold ' +
                        (showAsCorrect || revealCorrect
                          ? 'border-primary/60 bg-primary/20 text-primary'
                          : showAsWrong
                          ? 'border-wrong/60 bg-wrong/20 text-wrong'
                          : 'border-border bg-surface-2 text-text-secondary')
                      }
                    >
                      {LETTER[i]}
                    </span>
                    <span className="font-mono text-sm sm:text-[15px]">
                      {opt}
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>

          {/* Explanation (only after answering) */}
          <AnimatePresence>
            {locked && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-lg border border-border bg-surface-2/60 px-4 py-3 text-sm text-text-secondary"
              >
                {challenge.explanation}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* End-early button mirrors the mockup's "Ver resultado final" CTA */}
        <button
          type="button"
          onClick={onEndEarly}
          className="mt-5 w-full rounded-xl border border-border bg-transparent px-4 py-3 text-text-primary transition-colors hover:border-primary hover:bg-primary/5"
        >
          Ver resultado final
        </button>
      </motion.div>
    </div>
  );
}
