import { createSlice } from '@reduxjs/toolkit';
import React from 'react'

const addProductCartSlice = createSlice({
    name: 'cart',
    initialState:{items: [], totalQuantity: 0, totalAmount: 0},
    reducers: {
        addToCart: (state, action) => {
            alert(1)
            const newItem = action.payload;
            state.items.push(newItem);

            state.totalAmount += newItem.price;
            state.totalQuantity += 1;

            alert(`Current Cart Items: ${JSON.stringify(state.items)}`);
            alert(`Current Cart Total: ${JSON.stringify(state.totalAmount)}`);
            alert(`Current Cart Quantity: ${JSON.stringify(state.totalQuantity)}`);
        }
    },
});

export const { addToCart, removeFromCart, clearCart } = addProductCartSlice.actions;
export default addProductCartSlice.reducer;
