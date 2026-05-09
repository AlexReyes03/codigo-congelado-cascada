import { useMemo, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TopNav from './components/TopNav.jsx';
import RegisterScreen from './components/RegisterScreen.jsx';
import ChallengeScreen from './components/ChallengeScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import { useGameReducer } from './hooks/useGameReducer.js';

export default function App() {
  const { state, actions, leaderboard } = useGameReducer();
  const [boardEntries, setBoardEntries] = useState(() => leaderboard.load());
  const [currentRunStamp, setCurrentRunStamp] = useState(null);

  // When the player reaches 'result', the reducer's effect persists their run.
  // Snapshot a stamp so the leaderboard can highlight that exact entry.
  useEffect(() => {
    if (state.phase === 'result' && state.playerName && currentRunStamp == null) {
      setCurrentRunStamp({
        name: state.playerName,
        score: state.score,
        // ts is set inside the reducer's persistence effect; refresh entries
        // shortly after so we pick up the actual stored ts value.
      });
    }
    if (state.phase === 'register') {
      setCurrentRunStamp(null);
    }
  }, [state.phase, state.playerName, state.score, currentRunStamp]);

  // Reload the leaderboard from storage whenever we move to result/leaderboard.
  useEffect(() => {
    if (state.phase === 'result' || state.phase === 'leaderboard') {
      // Defer one tick so the reducer's persistence effect has flushed.
      const id = setTimeout(() => setBoardEntries(leaderboard.load()), 50);
      return () => clearTimeout(id);
    }
  }, [state.phase, leaderboard]);

  // After the leaderboard is loaded, locate the player's most recent entry
  // (matching name + score) so we can highlight it precisely.
  const highlightedRun = useMemo(() => {
    if (!currentRunStamp) return null;
    const matching = boardEntries
      .filter(
        (e) =>
          e.name === currentRunStamp.name && e.score === currentRunStamp.score,
      )
      .sort((a, b) => (b.ts ?? 0) - (a.ts ?? 0));
    return matching[0] || null;
  }, [boardEntries, currentRunStamp]);

  return (
    <div className="min-h-full bg-bg text-text-primary">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        <TopNav phase={state.phase} />

        <main className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={state.phase}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {state.phase === 'register' && (
                <RegisterScreen onStart={actions.start} />
              )}

              {state.phase === 'playing' && (
                <ChallengeScreen
                  state={state}
                  onAnswer={actions.answer}
                  onNext={actions.next}
                  onEndEarly={actions.endEarly}
                />
              )}

              {state.phase === 'result' && (
                <ResultScreen
                  state={state}
                  onPlayAgain={actions.reset}
                  onLeaderboard={actions.goLeaderboard}
                />
              )}

              {state.phase === 'leaderboard' && (
                <Leaderboard
                  entries={boardEntries}
                  currentRun={highlightedRun}
                  onPlayAgain={actions.reset}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
