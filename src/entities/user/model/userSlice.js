import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { shopApi } from '../../../shared/api/shopApi'

export const fetchCurrentUser = createAsyncThunk(
  'user/fetchCurrent',
  async (_, { signal }) => shopApi.getCurrentUser({ signal }),
)

const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.data = action.payload
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        if (action.meta.aborted) {
          state.status = 'idle'
          return
        }

        state.status = 'failed'
        state.error = action.error.message ?? 'Не удалось загрузить пользователя'
      })
  },
})

export const selectUser = (state) => state.user.data
export const selectUserStatus = (state) => state.user.status
export const selectUserError = (state) => state.user.error

export default userSlice.reducer
