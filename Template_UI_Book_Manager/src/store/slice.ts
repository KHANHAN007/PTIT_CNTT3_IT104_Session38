import { configureStore } from "@reduxjs/toolkit";
import bookMnSlice from "./slice/bookMnSlice";
const store=configureStore({
    reducer: {
        book: bookMnSlice
    }
})

export type RootState=ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store;