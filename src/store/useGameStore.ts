import { create } from 'zustand';

import { planAiTurn } from '@/game/ai/planner';
import { applyAction, createInitialGameState } from '@/game/core/engine';
import type { AttackTarget, GameState } from '@/game/core/types';

interface GameStore {
  gameState: GameState;
  selectedAttackerId: string | null;
  isAiThinking: boolean;
  startNewMatch: () => void;
  playCard: (cardInstanceId: string) => void;
  selectAttacker: (attackerId: string | null) => void;
  attackTarget: (target: AttackTarget) => void;
  endTurn: () => void;
}

const AI_STEP_DELAY = 700;

export const useGameStore = create<GameStore>((set, get) => {
  const runAiTurn = () => {
    const queuedActions = planAiTurn(get().gameState);

    if (queuedActions.length === 0) {
      set({ isAiThinking: false });
      return;
    }

    const step = (index: number) => {
      const action = queuedActions[index];

      set((store) => ({
        gameState: applyAction(store.gameState, action),
        selectedAttackerId: null,
      }));

      const latest = get().gameState;
      if (latest.winner || index >= queuedActions.length - 1) {
        set({ isAiThinking: false });
        return;
      }

      window.setTimeout(() => step(index + 1), AI_STEP_DELAY);
    };

    window.setTimeout(() => step(0), AI_STEP_DELAY);
  };

  return {
    gameState: createInitialGameState(),
    selectedAttackerId: null,
    isAiThinking: false,
    startNewMatch: () =>
      set({
        gameState: createInitialGameState(),
        selectedAttackerId: null,
        isAiThinking: false,
      }),
    playCard: (cardInstanceId) =>
      set((store) => ({
        gameState: applyAction(store.gameState, {
          type: 'PLAY_CARD',
          playerId: 'player',
          cardInstanceId,
        }),
      })),
    selectAttacker: (attackerId) =>
      set((store) => ({
        selectedAttackerId: store.selectedAttackerId === attackerId ? null : attackerId,
      })),
    attackTarget: (target) => {
      const { selectedAttackerId } = get();

      if (!selectedAttackerId) {
        return;
      }

      set((store) => ({
        gameState: applyAction(store.gameState, {
          type: 'ATTACK',
          playerId: 'player',
          attackerId: selectedAttackerId,
          target,
        }),
        selectedAttackerId: null,
      }));
    },
    endTurn: () => {
      set((store) => ({
        gameState: applyAction(store.gameState, {
          type: 'END_TURN',
          playerId: 'player',
        }),
        selectedAttackerId: null,
        isAiThinking: true,
      }));

      const stateAfterEnd = get().gameState;
      if (stateAfterEnd.winner || stateAfterEnd.turn.currentPlayer !== 'ai') {
        set({ isAiThinking: false });
        return;
      }

      runAiTurn();
    },
  };
});
