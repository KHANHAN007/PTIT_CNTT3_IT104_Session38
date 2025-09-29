import type { Book } from "./../../utils/types";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    books: [] as Book[],
    loading: false,
    error: null as string | null,
    search: '',
    category: 'all',
    sortBy: 'title' as 'title' | 'year',
    sortDir: 'asc' as 'asc' | 'desc'
}

export const fetchBooks = createAsyncThunk('books/fetchBooks', async () => {
    try {
        const res = await axios.get<Book[]>('http://localhost:8080/books');
        return res.data;
    } catch (error) {
        throw Error('Failed to fetch books');
    }
})

export const deleteBook = createAsyncThunk('books/deleteBook', async (id: string) => {
    await axios.delete('http://localhost:8080/books/' + id);
    return id;
})

export const addBook = createAsyncThunk('books/addBook', async (data: Book) => {
    await axios.post('http://localhost:8080/books', data);
    return data;
})

export const updateBook = createAsyncThunk('books/updateBook', async (data: Book) => {
    await axios.put('http://localhost:8080/books/' + data.id, data);
    return data;
})
const bookMnSlice = createSlice({
    name: "bookManagement",
    initialState,
    reducers: {
        setSearch(state, action) {
            state.search = action.payload;
        },
        setCategory(state, action) {
            state.category = action.payload;
        },
        setSort(state, action) {
            state.sortBy = action.payload.by;
            state.sortDir = action.payload.dir;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchBooks.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchBooks.fulfilled, (state, action) => {
                state.loading = false;
                state.books = action.payload;
            })
            .addCase(addBook.fulfilled, (state, action) => {
                state.books = [...state.books, action.payload];
            })
            .addCase(deleteBook.fulfilled, (state, action) => {
                state.books = state.books.filter(b => b.id !== action.payload);
            })
            .addCase(updateBook.fulfilled, (state, action) => {
                state.books = state.books.map(b => b.id === action.payload.id ? action.payload : b);
            })
    }
});
export const { setSearch, setCategory, setSort } = bookMnSlice.actions;
export default bookMnSlice.reducer;