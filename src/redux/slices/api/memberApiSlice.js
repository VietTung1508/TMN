import {apiSlice} from '../apiSlice'

const AUTH_URL = ''

export const memberApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMembers: builder.query({
      query: ({ page, perPage } = {page: 1, perPage: 8}) => ({
        url: `${AUTH_URL}/members`,
        params: {
          page,
          per_page: perPage,
        },
      }),
    }),
  }),
})

export const {useGetMembersQuery} = memberApiSlice
