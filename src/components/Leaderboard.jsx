import { motion } from 'framer-motion';

function TrophyIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v5a5 5 0 01-10 0V4z" />
      <path d="M17 5h2a2 2 0 010 4h-2" />
      <path d="M7 5H5a2 2 0 000 4h2" />
    </svg>
  );
}

// Show the top 5 entries with the current player highlighted. If the player's
// run ranks below the top 5, append it as a 6th highlighted row so they can
// still see their position.
export default function Leaderboard({ entries, currentRun, onPlayAgain }) {
  const sorted = [...entries].sort((a, b) => b.score - a.score);
  const top = sorted.slice(0, 5);

  let currentRank = -1;
  let currentEntry = null;

  if (currentRun) {
    // Match by reference-ish: same name + score + ts to disambiguate.
    currentRank = sorted.findIndex(
      (e) =>
        e.name === currentRun.name &&
        e.score === currentRun.score &&
        e.ts === currentRun.ts,
    );
    if (currentRank !== -1) {
      currentEntry = sorted[currentRank];
    }
  }

  const showOverflowRow =
    currentEntry && currentRank >= 5 ? { entry: currentEntry, rank: currentRank } : null;

  return (
    <div className="space-y-6">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-text-secondary">
        Pantalla 4 — Tabla de mejores resultados
      </p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="rounded-card border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">
              Mejores resultados
            </h2>
            <p className="mt-1 text-text-secondary">
              Top jugadores — Bug Hunter
            </p>
          </div>
          <TrophyIcon className="h-7 w-7 text-amber-400" />
        </div>

        <ol className="mt-6 rounded-card border border-border bg-surface-2/40 p-3 sm:p-4">
          {top.map((e, i) => (
            <Row
              key={`${e.name}-${e.ts ?? i}-${i}`}
              rank={i + 1}
              entry={e}
              isCurrent={
                currentEntry &&
                e.name === currentEntry.name &&
                e.score === currentEntry.score &&
                e.ts === currentEntry.ts
              }
              isLast={i === top.length - 1 && !showOverflowRow}
            />
          ))}
          {showOverflowRow && (
            <Row
              rank={showOverflowRow.rank + 1}
              entry={showOverflowRow.entry}
              isCurrent
              isLast
            />
          )}
        </ol>

        <button
          type="button"
          onClick={onPlayAgain}
          className="mt-6 w-full rounded-xl border border-border bg-transparent px-4 py-3 text-text-primary transition-colors hover:border-primary hover:bg-primary/5"
        >
          <span className="mr-2">↻</span> Jugar de nuevo
        </button>
      </motion.div>
    </div>
  );
}

function Row({ rank, entry, isCurrent, isLast }) {
  return (
    <li
      className={
        'grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-xl px-3 py-3 sm:px-4 ' +
        (isCurrent ? 'bg-primary-soft text-primary' : 'text-text-primary') +
        (!isLast ? ' border-b border-border/60' : '')
      }
    >
      <span
        className={
          'text-sm ' +
          (isCurrent ? 'text-primary/80' : 'text-text-secondary')
        }
      >
        {rank}
      </span>
      <span
        className={
          'truncate text-base font-medium ' +
          (isCurrent ? 'text-primary' : 'text-text-primary')
        }
      >
        {entry.name}
      </span>
      <span className="flex items-center gap-3">
        {entry.bonus && (
          <span
            className={
              'rounded-full px-2 py-0.5 text-xs ' +
              (isCurrent
                ? 'bg-white/60 text-primary'
                : 'bg-primary-soft text-primary')
            }
          >
            Ronda bonus
          </span>
        )}
        {isCurrent && (
          <span className="text-xs uppercase tracking-wider text-primary/70">
            Tú
          </span>
        )}
        <span
          className={
            'text-base font-semibold ' +
            (isCurrent ? 'text-primary' : 'text-primary')
          }
        >
          {entry.score}
        </span>
      </span>
    </li>
  );
}
