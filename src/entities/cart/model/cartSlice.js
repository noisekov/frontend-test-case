import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit'
import { shopApi } from '../../../shared/api/shopApi'

export const checkout = createAsyncThunk(
  'cart/checkout',
  async (_, { getState, signal }) => {
    const items = selectCartItems(getState())
    return shopApi.createOrder(items, { signal })
  },
  {
    condition: (_, { getState }) => {
      const { items, checkoutStatus } = getState().cart
      return items.length > 0 && checkoutStatus !== 'loading'
    },
  },
)

const initialState = {
  items: [],
  checkoutStatus: 'idle',
  checkoutError: null,
  lastOrderId: null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      if (state.checkoutStatus === 'loading') return

      const product = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }

      state.checkoutStatus = 'idle'
      state.checkoutError = null
      state.lastOrderId = null
    },
    removeFromCart: (state, action) => {
      if (state.checkoutStatus === 'loading') return

      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    updateCartItemQuantity: (state, action) => {
      if (state.checkoutStatus === 'loading') return

      const { id, quantity } = action.payload
      const item = state.items.find((cartItem) => cartItem.id === id)

      if (item && Number.isInteger(quantity) && quantity > 0) {
        item.quantity = quantity
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkout.pending, (state) => {
        state.checkoutStatus = 'loading'
        state.checkoutError = null
      })
      .addCase(checkout.fulfilled, (state, action) => {
        state.items = []
        state.checkoutStatus = 'succeeded'
        state.lastOrderId = action.payload.orderId
      })
      .addCase(checkout.rejected, (state, action) => {
        if (action.meta.aborted) {
          state.checkoutStatus = 'idle'
          return
        }

        state.checkoutStatus = 'failed'
        state.checkoutError = action.error.message ?? 'Не удалось оформить заказ'
      })
  },
})

export const { addToCart, removeFromCart, updateCartItemQuantity } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectCartSummary = createSelector([selectCartItems], (items) =>
  items.reduce(
    (summary, item) => {
      summary.itemCount += item.quantity
      summary.totalPrice += item.price * item.quantity
      return summary
    },
    { itemCount: 0, totalPrice: 0 },
  ),
)
export const selectCheckoutStatus = (state) => state.cart.checkoutStatus
export const selectCheckoutError = (state) => state.cart.checkoutError
export const selectLastOrderId = (state) => state.cart.lastOrderId

export default cartSlice.reducer
