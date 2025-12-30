import React, {useState, useEffect} from 'react'
import {DialogTitle} from '@headlessui/react'
import {useForm} from 'react-hook-form'
import ModalWrapper from '../../../../components/ModalWrapper'
import Textbox from '../../../../components/Textbox'
import SelectList from '../../../../components/SelectList'
import Button from '../../../../components/Button'
import MultiSelect from '../../../../components/MultilSelect'
import {useGetMembersQuery} from '../../../../redux/slices/api/memberApiSlice'
import {toast} from 'sonner'

const STATUS_LIST = ['active', 'archived', 'completed']

const UpdateProject = ({open, setOpen, project, updateProject}) => {
  const {
    register,
    handleSubmit,
    formState: {errors},
    reset,
    setValue,
  } = useForm()

  const [status, setStatus] = useState(project?.status || STATUS_LIST[0])
  const [memberIds, setMemberIds] = useState(
    project?.members?.map((m) => m.id) || []
  )
  const {data: members, isLoading: isLoadingMembers} = useGetMembersQuery()

  useEffect(() => {
    if (project) {
      setValue('name', project.name)
      setValue('description', project.description)
      setValue('start_date', project.start_date?.split('T')[0])
      setValue('end_date', project.end_date?.split('T')[0])
      setStatus(project.status)
      setMemberIds(project.members?.map((m) => m.id) || [])
    }
  }, [project, setValue])

  const submitHandler = async (data) => {
    const body = {
      name: data.name,
      description: data.description,
      status,
      start_date: data.start_date,
      end_date: data.end_date,
      member_ids: memberIds,
    }

    try {
      await updateProject({id: project.id, data: body}).unwrap()
      toast.success('Project updated successfully!')
      setOpen(false)
      reset()
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  return (
    <ModalWrapper open={open} setOpen={setOpen}>
      <form onSubmit={handleSubmit(submitHandler)}>
        <DialogTitle
          as='h2'
          className='text-base font-bold leading-6 text-gray-900 mb-4'
        >
          UPDATE PROJECT
        </DialogTitle>

        <div className='mt-2 flex flex-col gap-6'>
          <Textbox
            placeholder='Project Name'
            type='text'
            name='name'
            label='Project Name'
            className='w-full rounded'
            register={register('name', {required: 'Project name is required'})}
            error={errors.name ? errors.name.message : ''}
          />

          <Textbox
            placeholder='Project Description'
            type='text'
            name='description'
            label='Description'
            className='w-full rounded'
            register={register('description', {
              required: 'Description is required',
            })}
            error={errors.description ? errors.description.message : ''}
          />

          <SelectList
            label='Project Status'
            lists={STATUS_LIST}
            selected={status}
            setSelected={setStatus}
          />

          <div className='flex gap-4'>
            <Textbox
              placeholder='Start Date'
              type='date'
              name='start_date'
              label='Start Date'
              className='w-full rounded'
              register={register('start_date', {
                required: 'Start date is required',
              })}
              error={errors.start_date ? errors.start_date.message : ''}
            />

            <Textbox
              placeholder='End Date'
              type='date'
              name='end_date'
              label='End Date'
              className='w-full rounded'
              register={register('end_date', {
                required: 'End date is required',
              })}
              error={errors.end_date ? errors.end_date.message : ''}
            />
          </div>

          {/* Multiple Select for Members */}
          <MultiSelect
            options={members}
            selected={memberIds}
            onChange={setMemberIds}
            placeholder='Project Members'
            loading={isLoadingMembers}
          />

          <div className='bg-gray-50 py-6 sm:flex sm:flex-row-reverse gap-4'>
            <Button
              label='Update'
              type='submit'
              className='bg-blue-600 px-8 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto'
            />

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

export default UpdateProject
