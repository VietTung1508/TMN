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
      providesTags: (result, error, {sprintId}) => [
        {type: 'Sprint', id: sprintId},
      ],
    }),

    updateSrpintProject: builder.mutation({
      query: ({projectId, sprintId, data}) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints/${sprintId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, {projectId, sprintId}) => [
        {type: 'Sprint', id: projectId},
        {type: 'Sprint', id: sprintId},
      ],
    }),

    deleteSrpintProject: builder.mutation({
      query: ({projectId, sprintId}) => ({
        url: `${AUTH_URL}/projects/${projectId}/sprints/${sprintId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, {projectId, sprintId}) => [
        {type: 'Sprint', id: projectId},
        {type: 'Sprint', id: sprintId},
      ],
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
