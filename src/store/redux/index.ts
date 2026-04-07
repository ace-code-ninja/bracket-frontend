import { combineReducers, configureStore } from '@reduxjs/toolkit';

import matchesSlice from './slices/matches.slice';

const rootReducer = combineReducers({
  matches: matchesSlice,
});

export const setupStore = () => {
  return configureStore({
    reducer: rootReducer,
  });
};

export type RootState = ReturnType<typeof rootReducer>;
