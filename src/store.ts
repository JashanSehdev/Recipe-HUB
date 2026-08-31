import { configureStore } from '@reduxjs/toolkit'
import savedRecipiReducer from './features/savedRecipes/savedRecipes'
import RecipiReducer from './Redux/recipiReducer'
export const store = configureStore({
  reducer: {
    saved_recipes: savedRecipiReducer,
    get_recipes : RecipiReducer
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
