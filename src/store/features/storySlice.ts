
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StoryState {
  messages: string[];
}

const initialState: StoryState = {
  messages: [],
};

const storySlice = createSlice({
  name: 'story',
  initialState,
  reducers: {
    addStoryMessage: (state, action: PayloadAction<string>) => {
      state.messages.push(action.payload);
    },
    setStory: (state, action: PayloadAction<string[]>) => {
      state.messages = action.payload;
    },
  },
});

export const { addStoryMessage, setStory } = storySlice.actions;
export default storySlice.reducer;
