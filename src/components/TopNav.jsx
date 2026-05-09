// Top tab strip from the mockups. Shows the four phases as pill buttons.
// Acts as a passive progress indicator: highlights the active phase but does
// not let the user skip ahead (game flow controls navigation).

const TABS = [
  { key: 'register', label: '1 · Registro' },
  { key: 'playing', label: '2 · Reto' },
  { key: 'result', label: '3 · Resultado' },
  { key: 'leaderboard', label: '4 · Tabla de puntajes' },
];

export default function TopNav({ phase }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {TABS.map((t) => {
          const active = t.key === phase;
          return (
            <span
              key={t.key}
              className={
                'rounded-xl border px-3 py-2 text-sm transition-colors sm:px-4 ' +
                (active
                  ? 'border-text-primary/40 bg-surface-2 text-text-primary'
                  : 'border-border bg-transparent text-text-primary/90')
              }
            >
              {t.label}
            </span>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Más opciones"
        className="hidden h-9 w-9 items-center justify-center rounded-xl border border-border text-text-secondary hover:text-text-primary sm:flex"
      >
        <span className="text-lg leading-none">···</span>
      </button>
    </div>
  );
}
