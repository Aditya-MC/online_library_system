import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: 1, title: "Atomic Habits", author: "James Clear", category: "Self-Help" },
    { id: 2, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction" },
    { id: 3, title: "Ikigai", author: "Héctor García", category: "Self-Help" },
    { id: 4, title: "Harry Potter", author: "J.K. Rowling", category: "Fantasy" },
    { id: 5, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Finance" },
    { id: 6, title: "Sapiens", author: "Yuval Noah Harari", category: "History" },
  ],
};


const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(book) {
        return {
          payload: {
            id: nanoid(),
            ...book,
          },
        };
      },
    },
    removeBook(state, action) {
      state.items = state.items.filter((book) => book.id !== action.payload);
    },
  },
});

export const { addBook, removeBook } = booksSlice.actions;
export default booksSlice.reducer;
