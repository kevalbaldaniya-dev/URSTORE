import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
    name: 'product_cart',
    initialState: {
        product: [], // List of items in the cart
        favourites: [], // List of items in favourites
        searchQuery: '', // Current search query input
    },
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.product.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.product.push({ ...action.payload, quantity: 1 });
            }
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.product.find(item => item.id === id);
            if (item) {
                item.quantity = quantity;
            }
        },
        removeFromCart: (state, action) => {
            state.product = state.product.filter(item => item.id !== action.payload);
        },
        addToFavourites: (state, action) => {
            const existingItem = state.favourites.find(item => item.id === action.payload.id);
            if (!existingItem) {
                state.favourites.push(action.payload);
            }
        },
        removeFromFavourites: (state, action) => {
            state.favourites = state.favourites.filter(item => item.id !== action.payload);
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        }
    },
})

export const { addToCart, updateQuantity, removeFromCart, addToFavourites, removeFromFavourites, setSearchQuery } = counterSlice.actions
export default counterSlice.reducer