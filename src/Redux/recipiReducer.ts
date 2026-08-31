    import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

    export const getRecipeAsync: any = createAsyncThunk (
        'getRecipe',
        async () => {
            const requestOptions = {
                method: 'GET',
                headers: { 'Content-Type': 'application/json'}  
            }

            const resp = await fetch("https://dummyjson.com/recipes", requestOptions);
            if (resp.ok) {
                const response = await resp.json();
                return response
            }
        }
    )

    export const getSearchedRecipeAsync: any = createAsyncThunk (
        'getSearchedRecipe',
        async (search : string) => {
            const requestOptions = {
                method: 'GET',
                headers: { 'Content-Type': 'application/json'}  
            }

            const resp = await fetch(`https://dummyjson.com/recipes/search?q=${search}`, requestOptions);
            if (resp.ok) {
                const response = await resp.json();
                return response
            }
        }
    )



    export const RecipiSlice = createSlice ({
        name: 'recipes',
        initialState: { recipies: [] },
        reducers: {},
        extraReducers: (builder) => {
            builder.addCase(getRecipeAsync.fulfilled, (state: any, {payload}) => {
                state.recipies = payload.recipes;
            });

            builder.addCase(getSearchedRecipeAsync.fulfilled, (state: any, {payload}) => {
                state.recipies = payload.recipes;
            });
            
        }
    })

    export default RecipiSlice.reducer;