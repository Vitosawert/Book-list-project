import { createSlice } from '@reduxjs/toolkit'
import type { IBook } from '../../models/IBook'

interface BookState {
  books: IBook[]
  isLoading: boolean
}

const initialState: BookState = {
  books: [],
  isLoading: false,
}

export const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.books.push(action.payload)
    },
  },
})

export const { addBook } = bookSlice.actions

export default bookSlice.reducer
