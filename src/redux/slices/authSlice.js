import {createSlice} from '@reduxjs/toolkit'

const initialState = {
  user: localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo') ?? '')
    : null,

  isSidebarOpen: false,

  token: localStorage.getItem('token') || null,
  refreshToken: localStorage.getItem('refreshToken') || null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload
      localStorage.setItem('userInfo', JSON.stringify(action.payload))
    },

    setOpenSidebar: (state, action) => {
      state.isSidebarOpen = action.payload
    },
    setToken: (state, action) => {
      state.token = action.payload
      localStorage.setItem('token', action.payload)
    },

    setRefreshToken: (state, action) => {
      state.refreshToken = action.payload
      localStorage.setItem('refreshToken', action.payload)
    },

    logout: (state) => {
      state.user = null
      state.token = null
      state.refreshToken = null

      localStorage.removeItem('userInfo')
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
    },
  },
})

export const {
  setCredentials,
  logout,
  setOpenSidebar,
  setToken,
  setRefreshToken,
} = authSlice.actions

export default authSlice.reducer
