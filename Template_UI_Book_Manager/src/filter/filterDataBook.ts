import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../store/slice";

const selectBooks = (state: RootState) => state.book.books;
const selectFilter = (state: RootState) => ({
    search: state.book.search,
    category: state.book.category,
    sortBy: state.book.sortBy,
    sortDir: state.book.sortDir
});

export const filterDataBook = createSelector(
    [selectBooks, selectFilter], (books, filters) => {
        let out = books.slice();
        const q = (filters.search ?? '').trim().toLowerCase();
        if (q) {
            out = out.filter(b=>(b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)));
        }
        if (filters.category !== 'all')
            out = out.filter(b => b.category === filters.category);
        out.sort((a, b) => {
            if(filters.sortBy === 'title'){
                const r = a.title.localeCompare(b.title);
                return filters.sortDir === 'asc' ? r : -r;
            } else {
                const r = a.year - b.year;
                return filters.sortDir === 'asc' ? r : -r;
            }
        })
        return out;
    }
)