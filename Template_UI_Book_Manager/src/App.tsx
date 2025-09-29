import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { Book } from './utils/types';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import BookSearchSortFilter from './components/BookSearchSortFilter';
import { Button } from '@mui/material';
import type { AppDispatch, RootState } from './store/slice';
import { addBook, deleteBook, fetchBooks, setCategory, setSearch, setSort, updateBook } from './store/slice/bookMnSlice';
import { filterDataBook } from './filter/filterDataBook';


const App: React.FC = () => {
  const books = useSelector((state: RootState) => state.book.books);
  const loading = useSelector((state: RootState) => state.book.loading);
  const dispatch = useDispatch<AppDispatch>();
  console.log('books from redux', books);
  const filteredBooks = useSelector(filterDataBook);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Partial<Book> | undefined>();
  const search = useSelector((state: RootState) => state.book.search);
  const category = useSelector((state: RootState) => state.book.category);
  const sortBy = useSelector((state: RootState) => state.book.sortBy);
  const sortDir = useSelector((state: RootState) => state.book.sortDir);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);
  const categories = useMemo(
    () => Array.from(new Set(books.map((b) => b.category))).sort(),
    [books],
  );

  const handleSubmit = (data: Book) => {
    if (data.id) {
      console.log('update book', data);
      dispatch(updateBook(data))
    } else {
      dispatch(addBook(data))
    }
    setOpenForm(false);
  };

  return (
    <div className="relative">
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">📚 Book Library Manager</h1>

        <Button
          variant="contained"
          onClick={() => {
            setEditing(undefined);
            setOpenForm(true);
          }}
        >
          Add Book
        </Button>

        <div className="mt-4">
          <BookSearchSortFilter
            search={search}
            category={category}
            sortBy={sortBy}
            sortDir={sortDir}
            categories={categories}
            onSearchChange={(q) => dispatch(setSearch(q))}
            onCategoryChange={(value) => dispatch(setCategory(value))}
            onSortChange={(by, dir) => {
              dispatch(setSort({ by, dir }));
            }}
            onClear={() => {
              dispatch(setSearch(''));
              dispatch(setCategory('all'));
              dispatch(setSort({ by: 'title', dir: 'asc' }));
            }}
          />
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="flex items-center justify-center p-8 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
            </div>
          )
            : <BookList
              books={filteredBooks}
              onEdit={(b) => {
                setEditing(b);
                setOpenForm(true);
              }}
              onDelete={(id) => confirm('Are you sure?') && dispatch(deleteBook(id))}
            />}
        </div>

        <BookForm
          open={openForm}
          initial={editing}
          onClose={() => setOpenForm(false)}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
};

export default App;
