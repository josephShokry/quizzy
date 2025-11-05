import { configureStore } from '@reduxjs/toolkit'
import GameSlice from './GameSlice'


export const store = configureStore({
  reducer: {
    game: GameSlice.reducer
  }
})

export type RootState = ReturnType<typeof store.getState>;
