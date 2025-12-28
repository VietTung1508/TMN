import {apiSlice} from '../apiSlice'

const AUTH_URL = ''

export const sprintApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createSrpintProject: builder.mutation({
      query: ({projectId, data}) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, {projectId}) => [
        {type: 'Sprint', id: projectId},
      ],
    }),

    getSrpintsProject: builder.query({
      query: (projectId) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints`,
        method: 'GET',
      }),
      providesTags: (result, error, arg) => [{type: 'Sprint', id: arg}],
    }),

    getSrpintDetailProject: builder.query({
      query: ({projectId, sprintId}) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints/${sprintId}`,
        method: 'GET',
      }),
    }),

    updateSrpintProject: builder.mutation({
      query: ({}) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints/${sprintId}`,
        method: 'PUT',
      }),
    }),

    deleteSrpintProject: builder.mutation({
      query: ({}) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints/${sprintId}`,
        method: 'DELETE',
      }),
    }),
  }),
})

export const {
  useCreateSrpintProjectMutation,
  useDeleteSrpintProjectMutation,
  useGetSrpintDetailProjectQuery,
  useGetSrpintsProjectQuery,
  useUpdateSrpintProjectMutation,
} = sprintApiSlice
