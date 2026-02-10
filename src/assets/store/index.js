import { configureStore } from '@reduxjs/toolkit'
import contactSlice from './contact/ContactSlice.js'

export const store = configureStore({
    reducer: {
      users: contactSlice,
    },
})

