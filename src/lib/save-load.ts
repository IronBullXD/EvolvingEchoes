import localforage from 'localforage';
import { RootState } from '@/store/store';

const SAVE_GAME_KEY = 'evolving-echoes-save';

// Create a serializable version of the state
type SerializableGameState = {
  character: RootState['character'];
  story: RootState['story'];
};

export const saveGameState = async (state: RootState): Promise<void> => {
  try {
    const serializableState: SerializableGameState = {
      character: state.character,
      story: state.story,
    };
    await localforage.setItem(SAVE_GAME_KEY, serializableState);
    console.log('Game state saved.');
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
};

export const loadGameState = async (): Promise<SerializableGameState | null> => {
  try {
    const savedState = await localforage.getItem<SerializableGameState>(
      SAVE_GAME_KEY,
    );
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
};