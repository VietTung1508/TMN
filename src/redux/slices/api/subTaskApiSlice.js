import {apiSlice} from '../apiSlice'

const TASK_URL = '/tasks'

export const subTaskApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET /api/tasks/{task}/sub-tasks
    getSubTasks: builder.query({
      query: (taskId) => ({
        url: `${TASK_URL}/${taskId}/sub-tasks`,
        method: 'GET',
      }),
      providesTags: (result, error, taskId) => [{type: 'SubTask', id: taskId}],
    }),

    // POST /api/tasks/{task}/sub-tasks
    createSubTask: builder.mutation({
      query: ({taskId, data}) => ({
        url: `${TASK_URL}/${taskId}/sub-tasks`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, {taskId}) => [
        {type: 'SubTask', id: taskId},
      ],
    }),

    // PUT /api/tasks/{task}/sub-tasks/{subTask}
    updateSubTask: builder.mutation({
      query: ({taskId, subTaskId, data}) => ({
        url: `${TASK_URL}/${taskId}/sub-tasks/${subTaskId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, {taskId}) => [
        {type: 'SubTask', id: taskId},
      ],
    }),

    // DELETE /api/tasks/{task}/sub-tasks/{subTask}
    deleteSubTask: builder.mutation({
      query: ({taskId, subTaskId}) => ({
        url: `${TASK_URL}/${taskId}/sub-tasks/${subTaskId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, {taskId}) => [
        {type: 'SubTask', id: taskId},
      ],
    }),
  }),
})

export const {
  useGetSubTasksQuery,
  useCreateSubTaskMutation,
  useUpdateSubTaskMutation,
  useDeleteSubTaskMutation,
} = subTaskApiSlice
