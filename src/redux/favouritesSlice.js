import { createSlice } from '@reduxjs/toolkit'

// PASSO 2 · createSlice genera reducer e action creator.
// Confrontala con favouritesReducer.handwritten.js (passo 1): stesso comportamento.
const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: { list: [] },
  reducers: {
    addFavourite: (state, action) => {
      // Immer: push "muta" la bozza, Redux Toolkit produce comunque un nuovo stato
      if (!state.list.includes(action.payload)) state.list.push(action.payload)
    },
    removeFavourite: (state, action) => {
      state.list = state.list.filter((fav) => fav !== action.payload)
    },
  },
})

// action type generati: 'favourites/addFavourite', 'favourites/removeFavourite'
export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer
