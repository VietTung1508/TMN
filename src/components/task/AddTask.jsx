import React, {useEffect, useState} from 'react'
import ModalWrapper from '../ModalWrapper'
import {DialogTitle} from '@headlessui/react'
import Textbox from '../Textbox'
import {useForm} from 'react-hook-form'
import UserList from './UserList'
import SelectList from '../SelectList'
import {BiImages} from 'react-icons/bi'
import Button from '../Button'
import {AiOutlineClose} from 'react-icons/ai'
import {useNavigate} from 'react-router-dom'
import {useGetSrpintsProjectQuery} from '../../redux/slices/api/sprintApiSlice'
import {useGetProjectsQuery} from '../../redux/slices/api/projectApiSlice'
import {
  useCreateTaskMutation,
  useGetTaskDetailQuery,
  useUpdateTaskMutation,
} from '../../redux/slices/api/taskApiSlice'

const LISTS = ['TO_DO', 'IN_PROGRESS', 'COMPLETED']
const PRIORITY = ['HIGH', 'MEDIUM', 'NORMAL', 'LOW']

const AddTask = ({
  open,
  setOpen,
  preselectedStage,
  isEdit = false,
  taskId = null,
}) => {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setValue,
    formState: {errors},
  } = useForm()

  const [team, setTeam] = useState([])
  const [stage, setStage] = useState(preselectedStage || LISTS[0])
  const [priority, setPriority] = useState(PRIORITY[2])

  const [projectId, setProjectId] = useState(null)
  const [sprintId, setSprintId] = useState(null)

  const [assets, setAssets] = useState([])
  const [previewAssets, setPreviewAssets] = useState([])
  const [uploading, setUploading] = useState(false)

  const {data: projects} = useGetProjectsQuery()
  const {data: taskDetail, isFetching: loadingTask} = useGetTaskDetailQuery(
    taskId,
    {
      skip: !isEdit || !taskId,
    }
  )
  const {data: sprints, refetch: refetchSprints} = useGetSrpintsProjectQuery(
    projectId,
    {
      skip: !projectId,
    }
  )

  const [updateTaskMutation] = useUpdateTaskMutation()
  const [createTask] = useCreateTaskMutation()

  useEffect(() => {
    if (isEdit && taskDetail) {
      const t = taskDetail
      console.log(t)

      setProjectId(t.project_id)
      setSprintId(t.sprint_id)
      setStage(t.status)
      setPriority(t.priority)
      setTeam(t.assignedTo ? [t.assignedTo] : [])

      setValue('title', t.title)
      setValue('date', t.date)
    }
  }, [isEdit, taskDetail])

  useEffect(() => {
    if (!projectId) return

    if (!isEdit) {
      setSprintId(null)
    }

    refetchSprints()
  }, [projectId])

  useEffect(() => {
    if (open && preselectedStage) {
      setStage(preselectedStage)
    }
  }, [open, preselectedStage])

  const handleSelect = (e) => {
    const files = Array.from(e.target.files)
    setAssets(files)

    const previews = files.map((file) => URL.createObjectURL(file))
    setPreviewAssets(previews)
  }

  const removeAsset = (index) => {
    const newAssets = [...assets]
    const newPreviews = [...previewAssets]

    newAssets.splice(index, 1)
    URL.revokeObjectURL(newPreviews[index])
    newPreviews.splice(index, 1)

    setAssets(newAssets)
    setPreviewAssets(newPreviews)
  }

  useEffect(() => {
    return () => {
      previewAssets.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [previewAssets])

  const submitHandler = async (data) => {
    const payload = {
      project_id: Number(projectId),
      sprint_id: Number(sprintId),
      title: data.title,
      date: data.date,
      priority,
      status: stage,
      assigned_to: team.length > 0 ? Number(team[0].id) : 0,
    }

    try {
      if (isEdit && taskId) {
        await updateTaskMutation({id: taskId, ...payload}).unwrap()
      } else {
        await createTask(payload).unwrap()
      }

      setOpen(false)
    } catch (err) {
      console.error(err)
    }
  }

  const selectedProjectObj =
    projects?.data
      .map((p) => ({label: p.name, value: p.id}))
      .find((p) => p.value === projectId) || null

  return (
    <ModalWrapper open={open} setOpen={setOpen}>
      <form onSubmit={handleSubmit(submitHandler)}>
        <DialogTitle
          as='h2'
          className='text-base font-bold leading-6 text-gray-900 mb-4'
        >
          ADD TASK
        </DialogTitle>

        <div className='mt-2 flex flex-col gap-6'>
          <SelectList
            label='Project'
            lists={
              projects?.data.map((p) => ({label: p.name, value: p.id})) || []
            }
            selected={selectedProjectObj}
            setSelected={(item) => setProjectId(item.value)}
          />

          {projectId && (
            <>
              {sprints?.data?.length > 0 ? (
                <SelectList
                  label='Sprint'
                  lists={sprints.data.map((s) => ({
                    label: s.name,
                    value: s.id,
                  }))}
                  selected={
                    sprints.data
                      .map((s) => ({label: s.name, value: s.id}))
                      .find((s) => s.value === sprintId) || null
                  }
                  setSelected={(item) => setSprintId(item.value)}
                />
              ) : (
                <div className='flex flex-col gap-2 mt-2'>
                  <span className='text-red-500 text-xs'>
                    This project has no sprints. Please create a sprint first
                    before creating task!
                  </span>
                  <div className='flex gap-2'>
                    <button
                      type='button'
                      className='text-sm bg-blue-500 px-4 py-2 text-white rounded-sm cursor-pointer'
                      onClick={() => navigate('/sprint')}
                    >
                      Create a sprint
                    </button>
                    <button
                      type='button'
                      className='text-gray-700 text-sm underline cursor-pointer'
                      onClick={() => setProjectId(null)}
                    >
                      Choose another project
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          <Textbox
            placeholder='Task Title'
            name='title'
            label='Task Title'
            className='w-full rounded'
            register={register('title', {required: 'Title is required'})}
            error={errors.title?.message}
          />

          <UserList setTeam={setTeam} team={team} />

          <div className='flex gap-4'>
            <SelectList
              label='Task Status'
              lists={LISTS}
              selected={stage}
              setSelected={setStage}
            />

            <Textbox
              placeholder='Date'
              type='date'
              name='date'
              label='Task Date'
              className='w-full rounded'
              register={register('date', {required: 'Date is required'})}
              error={errors.date?.message}
            />
          </div>

          <div className='flex gap-4'>
            <SelectList
              label='Priority Level'
              lists={PRIORITY}
              selected={priority}
              setSelected={setPriority}
            />

            <div className='w-full flex flex-col items-center justify-center mt-4'>
              {previewAssets.length === 0 && (
                <label
                  className='flex items-center gap-1 text-base text-ascent-2 hover:text-ascent-1 cursor-pointer my-4'
                  htmlFor='imgUpload'
                >
                  <input
                    type='file'
                    className='hidden'
                    id='imgUpload'
                    onChange={handleSelect}
                    accept='.jpg, .png, .jpeg'
                    multiple
                  />
                  <BiImages />
                  <span>Add Assets</span>
                </label>
              )}

              {previewAssets.length > 0 && (
                <div className='mt-2 flex flex-wrap gap-2'>
                  {previewAssets.map((src, index) => (
                    <div
                      key={index}
                      className='relative w-20 h-20 border rounded overflow-hidden'
                    >
                      <img
                        src={src}
                        alt=''
                        className='w-full h-full object-cover'
                      />
                      <button
                        type='button'
                        className='absolute top-0 right-0 bg-black bg-opacity-50 text-white rounded-bl px-1 text-xs'
                        onClick={() => removeAsset(index)}
                      >
                        <AiOutlineClose />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className='bg-gray-50 py-6 sm:flex sm:flex-row-reverse gap-4'>
            {uploading ? (
              <span className='text-sm py-2 text-red-500'>
                Uploading assets
              </span>
            ) : (
              <Button
                label='Submit'
                type='submit'
                className='bg-blue-600 px-8 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto'
              />
            )}

            <Button
              type='button'
              className='bg-white px-5 text-sm font-semibold text-gray-900 sm:w-auto'
              onClick={() => setOpen(false)}
              label='Cancel'
            />
          </div>
        </div>
      </form>
    </ModalWrapper>
  )
}

export default AddTask
