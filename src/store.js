import { configureStore } from '@reduxjs/toolkit'
import React from 'react'
import { addToCart } from './addProductCartSlice'

export const store = configureStore({
  reducer: {
    addToCart: addToCart,
  },
});

export default store
