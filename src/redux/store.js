import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice'
import { useReducer,cardreduce } from 'react'

// le chiavi dell'oggetto reducer sono le sezioni dello stato: state.favourites
export const store = configureStore({
  reducer: { favourites: favouritesReducer },
})

const store = {
  card:cardreduce,
  user:useReducer
}
export default store