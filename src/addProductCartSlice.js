import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  quantity: 0,
  totalAmount: 0,
};

const addProductCartSlice = createSlice({
  name: 'addProduct',
  initialState,
  reducers: {
    addToCart: (state, action) => {
        var existingItem = state.items.find(item => item.id === action.payload.id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            state.items.push(action.payload);
        }
        alert(`Product Items: ${JSON.stringify(state.items)}`);        
    }
  },
});

export const { addToCart } = addProductCartSlice.actions;

export default addProductCartSlice.reducer;