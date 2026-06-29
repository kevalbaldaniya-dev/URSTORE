import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../Reducer/cnt_cart'
import productCartReducer from '../Reducer/product_cart'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    product_cart: productCartReducer,
  },
})
