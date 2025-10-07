
import localforage from 'localforage';
import { RootState } from '@/store/store';

const SAVE_GAME_KEY = 'evolving-echoes-save';

export const saveGameState = async (state: RootState): Promise<void> => {
  try {
    await localforage.setItem(SAVE_GAME_KEY, state);
    console.log('Game state saved.');
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
};

export const loadGameState = async (): Promise<RootState | null> => {
  try {
    const savedState = await localforage.getItem<RootState>(SAVE_GAME_KEY);
    console.log('Game state loaded.');
    return savedState;
  } catch (error) {
    console.error('Failed to load game state:', error);
    return null;
  }
};

export const deleteGameState = async (): Promise<void> => {
    try {
        await localforage.removeItem(SAVE_GAME_KEY);
        console.log('Game state deleted.');
    } catch (error) {
        console.error('Failed to delete game state:', error);
    }
}
