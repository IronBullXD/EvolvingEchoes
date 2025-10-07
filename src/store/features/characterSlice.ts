import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Character } from '@/lib/game-types';

interface CharacterState {
  data: Character | null;
  isLoading: boolean;
}

const initialState: CharacterState = {
  data: null,
  isLoading: true,
};

const characterSlice = createSlice({
  name: 'character',
  initialState,
  reducers: {
    setCharacter: (state, action: PayloadAction<Character>) => {
      state.data = action.payload;
      state.isLoading = false;
    },
    clearCharacter: (state) => {
      state.data = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setCharacter, clearCharacter, setLoading } =
  characterSlice.actions;
export default characterSlice.reducer;
