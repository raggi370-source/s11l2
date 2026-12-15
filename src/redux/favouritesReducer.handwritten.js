// PASSO 1 · Il reducer scritto a mano (non usato dallo store).
// È quello che createSlice genera per noi in favouritesSlice.js:
// stesse azioni, stesso stato, ma con action type e copie immutabili scritti a mano.

export const ADD_FAVOURITE = 'favourites/addFavourite'
export const REMOVE_FAVOURITE = 'favourites/removeFavourite'

export const addFavourite = (company) => ({ type: ADD_FAVOURITE, payload: company })
export const removeFavourite = (company) => ({ type: REMOVE_FAVOURITE, payload: company })

const initialState = { list: [] }

const favouritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_FAVOURITE:
      if (state.list.includes(action.payload)) return state
      return { ...state, list: [...state.list, action.payload] }
    case REMOVE_FAVOURITE:
      return { ...state, list: state.list.filter((fav) => fav !== action.payload) }
    default:
      return state
  }
}

export default favouritesReducer
