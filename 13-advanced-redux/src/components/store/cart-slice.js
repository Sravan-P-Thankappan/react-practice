import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
        totalQuantity: 0,
        changed: false
    },
    reducers: {

        replaceCart(state, action) {
            state.items = action.payload?.items ?? [];
            state.totalQuantity = action.payload?.totalQuantity ?? 0
        },

        addToCart(state, action) {
            const item = action.payload;
            const existingItemIndex = state.items.findIndex((product) => product.id === item.id);
            state.totalQuantity++;
            state.changed = true;
            if (existingItemIndex === -1) {
                const newItem = { id: item.id, name: item.title, price: item.price, quantity: 1, totalPrice: item.price }
                state.items.push(newItem);
            } else {
                const existingItem = state.items[existingItemIndex];
                existingItem.quantity++;
                existingItem.totalPrice = existingItem.totalPrice + item.price;
            }
        },

        removeFromCart(state, action) {
            const id = action.payload;
            const existingItem = state.items.find(item => item.id === id);
            state.totalQuantity--;
            state.changed = true;

            if (existingItem.quantity === 1) {
                state.items = state.items.filter(item => item.id !== id);
            } else {
                existingItem.quantity--;
                existingItem.totalPrice = existingItem.totalPrice - existingItem.price;
            }
        }
    }
});




export const cartActions = cartSlice.actions;

export default cartSlice;