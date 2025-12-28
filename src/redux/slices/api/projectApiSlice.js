import {apiSlice} from '../apiSlice'

const AUTH_URL = ''

export const projectApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createProject: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/projects`,
        method: 'POST',
        body: data,
      }),
    }),

    getProjects: builder.query({
      query: () => ({
        url: `${AUTH_URL}/projects`,
        method: 'GET',
      }),
    }),

    getProjectDetail: builder.query({
      query: (id) => ({
        url: `${AUTH_URL}/projects/${id}`,
        method: 'GET',
      }),
    }),

    updateProject: builder.mutation({
      query: (id) => ({
        url: `${AUTH_URL}/projects/${id}`,
        method: 'PUT',
      }),
    }),

    deleteProject: builder.mutation({
      query: (id) => ({
        url: `${AUTH_URL}/projects/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
})

export const {
  useCreateProjectMutation,
  useDeleteProjectMutation,
  useGetProjectDetailQuery,
  useGetProjectsQuery,
  useUpdateProjectMutation,
} = projectApiSlice
