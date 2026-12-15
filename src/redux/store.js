import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice'

// le chiavi dell'oggetto reducer sono le sezioni dello stato: state.favourites
export const store = configureStore({
  reducer: { favourites: favouritesReducer },
})
