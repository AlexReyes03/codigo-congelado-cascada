import { useReducer, useEffect, useCallback } from 'react';
import { getNormalRound, getBonusRound } from '../data/questions.js';

const STORAGE_KEY = 'bug-hunter:leaderboard';
const SEED_LEADERBOARD = [
  { name: 'Carlos M.', score: 120, bonus: true },
  { name: 'Sofía R.', score: 105, bonus: false },
  { name: 'Diego P.', score: 90, bonus: false },
  { name: 'Marcos V.', score: 60, bonus: false },
];

const STARTING_ATTEMPTS = 5;
const POINTS_PER_CORRECT = 15;
const BONUS_THRESHOLD = 100;

function buildInitialState() {
  return {
    phase: 'register', // 'register' | 'playing' | 'result' | 'leaderboard'
    playerName: '',
    score: 0,
    attempts: STARTING_ATTEMPTS,
    currentChallengeIndex: 0,
    answers: [], // [{ id, topic, correct, optionIndex }]
    challenges: getNormalRound(),
    bonusUnlocked: false,
    inBonus: false,
    lastAnswer: null, // { correct, optionIndex } — used for instant UI feedback
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      return {
        ...buildInitialState(),
        phase: 'playing',
        playerName: action.name.trim(),
      };
    }

    case 'ANSWER': {
      const { optionIndex } = action;
      const challenge = state.challenges[state.currentChallengeIndex];
      const correct = optionIndex === challenge.correctIndex;

      // In bonus rounds wrong answers do NOT cost an attempt.
      const attemptsAfter =
        correct || state.inBonus ? state.attempts : state.attempts - 1;

      const scoreAfter = correct ? state.score + POINTS_PER_CORRECT : state.score;

      const answers = [
        ...state.answers,
        {
          id: challenge.id,
          topic: challenge.topic,
          correct,
          optionIndex,
          difficulty: challenge.difficulty,
        },
      ];

      return {
        ...state,
        score: scoreAfter,
        attempts: attemptsAfter,
        answers,
        lastAnswer: { correct, optionIndex },
      };
    }

    case 'NEXT_CHALLENGE': {
      const nextIndex = state.currentChallengeIndex + 1;
      const reachedBonusThreshold =
        state.score >= BONUS_THRESHOLD && !state.bonusUnlocked;

      // Out of attempts -> defeat (only relevant outside bonus).
      if (state.attempts <= 0 && !state.inBonus) {
        return { ...state, phase: 'result', lastAnswer: null };
      }

      // Finished current challenge set.
      if (nextIndex >= state.challenges.length) {
        if (reachedBonusThreshold && !state.inBonus) {
          // Promote into bonus round.
          return {
            ...state,
            challenges: getBonusRound(),
            currentChallengeIndex: 0,
            bonusUnlocked: true,
            inBonus: true,
            lastAnswer: null,
          };
        }
        return { ...state, phase: 'result', lastAnswer: null };
      }

      return {
        ...state,
        currentChallengeIndex: nextIndex,
        lastAnswer: null,
      };
    }

    case 'END_EARLY': {
      return { ...state, phase: 'result', lastAnswer: null };
    }

    case 'GO_TO_LEADERBOARD': {
      return { ...state, phase: 'leaderboard' };
    }

    case 'RESET': {
      return buildInitialState();
    }

    default:
      return state;
  }
}

function loadLeaderboard() {
  if (typeof window === 'undefined') return SEED_LEADERBOARD;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_LEADERBOARD;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SEED_LEADERBOARD;
    return parsed;
  } catch {
    return SEED_LEADERBOARD;
  }
}

function saveLeaderboard(entries) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // ignore quota errors
  }
}

export function useGameReducer() {
  const [state, dispatch] = useReducer(reducer, undefined, buildInitialState);

  // Persist the player's run when they reach the result screen.
  useEffect(() => {
    if (state.phase !== 'result') return;
    if (!state.playerName) return;
    const existing = loadLeaderboard();
    const next = [
      ...existing,
      {
        name: state.playerName,
        score: state.score,
        bonus: state.bonusUnlocked,
        ts: Date.now(),
      },
    ];
    saveLeaderboard(next);
  }, [state.phase, state.playerName, state.score, state.bonusUnlocked]);

  const start = useCallback((name) => dispatch({ type: 'START_GAME', name }), []);
  const answer = useCallback(
    (optionIndex) => dispatch({ type: 'ANSWER', optionIndex }),
    [],
  );
  const next = useCallback(() => dispatch({ type: 'NEXT_CHALLENGE' }), []);
  const endEarly = useCallback(() => dispatch({ type: 'END_EARLY' }), []);
  const goLeaderboard = useCallback(
    () => dispatch({ type: 'GO_TO_LEADERBOARD' }),
    [],
  );
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  return {
    state,
    actions: { start, answer, next, endEarly, goLeaderboard, reset },
    constants: {
      STARTING_ATTEMPTS,
      POINTS_PER_CORRECT,
      BONUS_THRESHOLD,
    },
    leaderboard: {
      load: loadLeaderboard,
    },
  };
}
