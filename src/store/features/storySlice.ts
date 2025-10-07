
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { story } from '@/lib/story-data';

interface StoryChoice {
  text: string;
  next: string;
}

interface StoryState {
  currentText: string;
  choices: StoryChoice[];
  history: string[];
}

const startNode = story.start;

const initialState: StoryState = {
  currentText: startNode.text,
  choices: startNode.choices,
  history: [startNode.text],
};

const storySlice = createSlice({
  name: 'story',
  initialState,
  reducers: {
    makeChoice: (state, action: PayloadAction<string>) => {
      const nextNodeKey = action.payload;
      const nextNode = story[nextNodeKey as keyof typeof story];

      if (nextNode) {
        state.currentText = nextNode.text;
        state.choices = nextNode.choices;
        state.history.push(nextNode.text);
      }
    },
  },
});

export const { makeChoice } = storySlice.actions;
export default storySlice.reducer;
