import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'
import {logout, setToken} from '../slices/authSlice'

const API_URL = import.meta.env.VITE_APP_BASE_URL + '/api'

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, {getState}) => {
    const token = getState().auth.token
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    return headers
  },
})

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions)

  if (result?.error?.status === 401) {
    console.warn('Access token expired, attempting token refresh...')

    const state = api.getState()
    const user = state.auth.user
    const refreshToken = state.auth.refresh_token

    if (!user?.email || !refreshToken) {
      console.error('Missing refresh info, logging out.')
      api.dispatch(logout())
      return result
    }

    const refreshResult = await baseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
        body: {
          email: user.email,
          refresh_token: refreshToken,
        },
      },
      api,
      extraOptions
    )

    if (refreshResult?.data?.accessToken) {
      const newToken = refreshResult.data.accessToken

      // Update Redux and persist new token
      api.dispatch(setToken(newToken))
      localStorage.setItem('token', newToken)

      // Retry original failed request
      result = await baseQuery(args, api, extraOptions)
    } else {
      console.error('Token refresh failed, logging out.')
      api.dispatch(logout())
    }
  }

  return result
}

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Sprint', 'Project'],
  endpoints: (builder) => ({}),
})
