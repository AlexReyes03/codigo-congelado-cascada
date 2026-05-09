import { motion } from 'framer-motion';
import { topicLabels, topicOrder } from '../utils/topicLabels.js';

// 5 (¡Buen trabajo!) -> 75 in mockup. Build a per-topic verdict from the
// player's answers: ✓ all correct, ~ partial, ✗ none correct, — not seen.
function summarizeTopics(answers) {
  const buckets = {};
  for (const t of topicOrder) buckets[t] = { right: 0, total: 0 };
  for (const a of answers) {
    if (!buckets[a.topic]) continue;
    buckets[a.topic].total += 1;
    if (a.correct) buckets[a.topic].right += 1;
  }
  return topicOrder.map((t) => {
    const { right, total } = buckets[t];
    if (total === 0) return { topic: t, status: 'none', right, total };
    if (right === total) return { topic: t, status: 'all', right, total };
    if (right === 0) return { topic: t, status: 'wrong', right, total };
    return { topic: t, status: 'partial', right, total };
  });
}

function topicChipStyle(status) {
  switch (status) {
    case 'all':
      return 'bg-primary-soft text-primary border-primary/30';
    case 'partial':
      return 'bg-surface-2 text-text-primary border-border';
    case 'wrong':
      return 'bg-wrong/15 text-wrong border-wrong/30';
    default:
      return 'bg-transparent text-text-secondary border-border';
  }
}

function topicMark(status) {
  switch (status) {
    case 'all':
      return '✓';
    case 'partial':
      return '~';
    case 'wrong':
      return '✗';
    default:
      return '—';
  }
}

export default function ResultScreen({ state, onPlayAgain, onLeaderboard }) {
  const correct = state.answers.filter((a) => a.correct).length;
  const wrong = state.answers.filter((a) => !a.correct).length;
  const answered = state.answers.length;
  const totalChallenges = state.challenges.length;
  const accuracy =
    answered > 0 ? Math.round((correct / answered) * 100) : 0;

  const summary = summarizeTopics(state.answers);
  const firstName = state.playerName.split(' ')[0] || state.playerName;

  const ranOutOfAttempts = state.attempts <= 0;
  const heading = ranOutOfAttempts
    ? `¡Sigue intentándolo, ${firstName}!`
    : `¡Buen trabajo, ${firstName}!`;
  const subline = ranOutOfAttempts
    ? `Completaste ${correct} de ${totalChallenges} retos antes de quedarte sin intentos.`
    : `Completaste ${correct} de ${totalChallenges} retos en esta partida.`;

  return (
    <div className="space-y-6">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-text-secondary">
        Pantalla 3 — Resultado final
      </p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="rounded-card border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col items-center text-center">
          <ScoreRing score={state.score} />
          <h2 className="mt-4 text-2xl font-semibold text-text-primary">
            {heading}
          </h2>
          <p className="mt-2 text-text-secondary">{subline}</p>
        </div>

        <div className="mt-6 rounded-card border border-border bg-surface-2/40 p-5 sm:p-6">
          <div className="flex items-center justify-around gap-2 text-center">
            <Stat value={correct} label="aciertos" tone="primary" />
            <span className="h-10 w-px bg-border" aria-hidden="true" />
            <Stat value={wrong} label="errores" tone="wrong" />
            <span className="h-10 w-px bg-border" aria-hidden="true" />
            <Stat value={`${accuracy}%`} label="precisión" />
          </div>

          <div className="my-5 h-px bg-border/70" />

          <div className="flex flex-wrap gap-2">
            {summary.map((s) => (
              <span
                key={s.topic}
                className={
                  'rounded-full border px-3 py-1 text-xs ' +
                  topicChipStyle(s.status)
                }
              >
                {topicLabels[s.topic]} {topicMark(s.status)}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-text-secondary">Áreas a reforzar</p>
        </div>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-text-primary transition-colors hover:border-primary hover:bg-primary/5"
          >
            <span className="mr-2">↻</span> Jugar de nuevo
          </button>
          <button
            type="button"
            onClick={onLeaderboard}
            className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-text-primary transition-colors hover:border-primary hover:bg-primary/5"
          >
            <span className="mr-2">🏆</span> Ver tabla de puntajes
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ value, label, tone }) {
  const color =
    tone === 'primary'
      ? 'text-primary'
      : tone === 'wrong'
      ? 'text-wrong'
      : 'text-text-primary';
  return (
    <div className="flex flex-1 flex-col items-center">
      <span className={`text-2xl font-semibold sm:text-3xl ${color}`}>{value}</span>
      <span className="mt-1 text-xs text-text-secondary">{label}</span>
    </div>
  );
}

function ScoreRing({ score }) {
  // Cap visualization at 150 for stroke math; bonus rounds can push past 100.
  const max = 150;
  const pct = Math.min(1, score / max);
  const r = 42;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);

  return (
    <div className="relative h-28 w-28">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle
          cx="50"
          cy="50"
          r={r}
          stroke="#2A2E38"
          strokeWidth="6"
          fill="none"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          stroke="#1D9E75"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold text-primary">{score}</span>
        <span className="text-[11px] uppercase tracking-wider text-text-secondary">
          puntos
        </span>
      </div>
    </div>
  );
}
