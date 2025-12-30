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
      providesTags: ['Project'],
    }),

    getProjectDetail: builder.query({
      query: (id) => ({
        url: `${AUTH_URL}/projects/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{type: 'Project', id}],
    }),

    updateProject: builder.mutation({
      query: ({id, data}) => ({
        url: `${AUTH_URL}/projects/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, {id}) => [
        {type: 'Project', id},
        'Project',
      ],
    }),

    deleteProject: builder.mutation({
      query: (id) => ({
        url: `${AUTH_URL}/projects/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        {type: 'Project', id},
        'Project',
      ],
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
