import { configureStore } from '@reduxjs/toolkit';
import addProductReducer  from './addProductCartSlice';

const store = configureStore({
  reducer: {
    addProduct: addProductReducer,
  },
});

export default store;

