
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './features/counterSlice';
import characterReducer from './features/characterSlice';
import storyReducer from './features/storySlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      counter: counterReducer,
      character: characterReducer,
      story: storyReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
