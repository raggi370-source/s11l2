import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  // 1. Nome identificativo della slice
  name: 'user',
  
  // 2. Stato iniziale SOLO di questa fetta
  initialState: { name: '' },
  
  // 3. Funzioni che modificano lo stato
  reducers: {
    setName: (state, action) => {
      // action.payload contiene il nome passato al dispatch (es. 'Marco')
      state.name = action.payload
    },
    clearName: (state) => {
      // Riporta il nome a stringa vuota (non serve action.payload)
      state.name = ''
    },
  },
})

// 4. Esportiamo le azioni (da usare nei componenti con dispatch)
export const { setName, clearName } = userSlice.actions

// 5. Esportiamo il reducer (da collegare dentro store.js)
export default userSlice.reducer
