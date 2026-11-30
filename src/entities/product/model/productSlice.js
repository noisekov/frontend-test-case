import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { shopApi } from '../../../shared/api/shopApi'

export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { signal }) => shopApi.getProducts({ signal }),
)

const initialState = {
  items: [],
  status: 'idle',
  error: null,
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        if (action.meta.aborted) {
          state.status = 'idle'
          return
        }

        state.status = 'failed'
        state.error = action.error.message ?? 'Не удалось загрузить товары'
      })
  },
})

export const selectProducts = (state) => state.products.items
export const selectProductsStatus = (state) => state.products.status
export const selectProductsError = (state) => state.products.error

export default productSlice.reducer
