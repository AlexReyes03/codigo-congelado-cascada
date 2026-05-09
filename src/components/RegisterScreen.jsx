import { useState } from 'react';
import { motion } from 'framer-motion';

function BugIcon({ className = '' }) {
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
      <path d="M8 2l1.5 1.5" />
      <path d="M16 2l-1.5 1.5" />
      <path d="M9 7a3 3 0 016 0" />
      <rect x="6" y="8" width="12" height="12" rx="6" />
      <path d="M12 12v8" />
      <path d="M6 12H3" />
      <path d="M21 12h-3" />
      <path d="M5 18l-2 2" />
      <path d="M19 18l2 2" />
      <path d="M5 9L3 7" />
      <path d="M19 9l2-2" />
    </svg>
  );
}

export default function RegisterScreen({ onStart }) {
  const [name, setName] = useState('');

  const trimmed = name.trim();
  const canStart = trimmed.length >= 2;

  function handleSubmit(e) {
    e.preventDefault();
    if (!canStart) return;
    onStart(trimmed);
  }

  return (
    <div className="space-y-6">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-text-secondary">
        Pantalla 1 — Registro
      </p>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="rounded-card border border-border bg-surface p-8 sm:p-10"
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <BugIcon className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-semibold text-text-primary sm:text-4xl">
            Bug Hunter
          </h1>
          <p className="mt-3 max-w-md text-text-secondary">
            Encuentra el error en el código y elige la corrección correcta para
            sumar puntos.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-card border border-border bg-surface-2/40 p-5 sm:p-6"
        >
          <div className="flex items-center justify-around gap-2 text-center">
            <Stat value="5" label="intentos" />
            <span className="h-10 w-px bg-border" aria-hidden="true" />
            <Stat value="+15" label="pts por acierto" />
            <span className="h-10 w-px bg-border" aria-hidden="true" />
            <Stat value="100" label="pts → bonus" />
          </div>

          <div className="my-6 h-px bg-border/70" />

          <label className="block text-sm text-text-secondary" htmlFor="player-name">
            Tu nombre
          </label>
          <input
            id="player-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ana López"
            autoComplete="off"
            className="mt-2 w-full rounded-xl border border-border bg-transparent px-4 py-3 text-lg text-text-primary placeholder:text-text-secondary/70 focus:border-primary"
          />

          <button
            type="submit"
            disabled={!canStart}
            className="mt-5 w-full rounded-xl border border-border bg-transparent px-4 py-3 text-text-primary transition-colors hover:border-primary hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span className="mr-2">▷</span> Iniciar juego
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Temas: variables · condicionales · ciclos · funciones
        </p>
      </motion.div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="flex flex-1 flex-col items-center">
      <span className="text-2xl font-semibold text-text-primary sm:text-3xl">
        {value}
      </span>
      <span className="mt-1 text-xs text-text-secondary">{label}</span>
    </div>
  );
}
