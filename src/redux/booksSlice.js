import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// 1. Creiamo l'azione asincrona che fa la fetch
export const fetchBooks = createAsyncThunk('books/fetch', async () => {
  const response = await fetch('https://example.com')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json() // Questo diventa action.payload in fulfilled
})

const booksSlice = createSlice({
  name: 'books',
  // 2. Stato iniziale con i 3 campi tipici di una chiamata API
  initialState: {
    items: [],
    isLoading: false,
    errore: null,
  },
  reducers: {},
  // 3. extraReducers ascolta i 3 momenti automatici di fetchBooks
  extraReducers: (builder) => {
    builder
      // Mentre la fetch è in corso:
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true
        state.errore = null
      })
      // Quando la fetch va a buon fine:
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload // Salviamo i libri ricevuti
      })
      // Quando la fetch fallisce (rete giù o errore HTTP):
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false
        state.errore = action.error.message // Salviamo il messaggio d'errore
      })
  },
})

export default booksSlice.reducer
