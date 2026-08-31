import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RecipiType } from "../../types/Recipe";

type savedRecipiState = {
    savedRecipes : RecipiType[];
}

const initialState : savedRecipiState =  {
    savedRecipes : []
}

export const counterSlice = createSlice({
  name: 'saved_recipes',
  initialState,
  reducers: {
    addOrRemove: (state, action : PayloadAction<RecipiType>) => {
        if (state.savedRecipes.some(rec => rec.id === action.payload.id)) {
            state.savedRecipes = state.savedRecipes.filter((item) => item.id !== action.payload.id)
        } else {
            state.savedRecipes.push(action.payload);
        }
    },
    remove: (state, action : PayloadAction<number>) => {
        state.savedRecipes = state.savedRecipes.filter((item) => item.id !== action.payload)
    }
  },
})

// Action creators are generated for each case reducer function
export const { addOrRemove, remove } = counterSlice.actions

export default counterSlice.reducer
