import {apiSlice} from '../apiSlice'

const AUTH_URL = ''

export const taskApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createTask: builder.mutation({
      query: (data) => ({
        url: `${AUTH_URL}/tasks`,
        method: 'POST',
        body: data,
      }),
    }),

    getTasks: builder.query({
      query: () => ({
        url: `${AUTH_URL}/tasks`,
        method: 'GET',
      }),
    }),

    getTaskDetail: builder.query({
      query: (id) => ({
        url: `${AUTH_URL}/tasks/${id}`,
        method: 'GET',
      }),
    }),

    updateTask: builder.mutation({
      query: ({id, ...body}) => ({
        url: `${AUTH_URL}/tasks/${id}`,
        method: 'PUT',
        body,
      }),
    }),

    deleteTask: builder.mutation({
      query: (id) => ({
        url: `${AUTH_URL}/tasks/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
})

export const {
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useGetTaskDetailQuery,
  useGetTasksQuery,
  useUpdateTaskMutation,
} = taskApiSlice
