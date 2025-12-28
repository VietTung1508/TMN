import {apiSlice} from '../apiSlice'

const AUTH_URL = ''

export const memberApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMembers: builder.query({
      query: ({page, perPage}) => ({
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
