import {apiSlice} from '../apiSlice'

const AUTH_URL = '/auth'

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/login`,
        method: 'POST',
        body: data,
      }),
    }),

    getUser: builder.query({
      query: () => ({
        url: `${AUTH_URL}/me`,
        method: 'GET',
      }),
    }),

    register: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/register`,
        method: 'POST',
        body: data,
      }),
    }),

    logout: builder.mutation({
      query: () => ({
        url: `${AUTH_URL}/logout`,
        method: 'POST',
      }),
    }),
  }),
})

export const {useLoginMutation, useRegisterMutation, useLogoutMutation, useGetUserQuery} =
  authApiSlice
