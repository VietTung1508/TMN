import React, {useState, useEffect} from 'react'
import {DialogTitle} from '@headlessui/react'
import {useForm} from 'react-hook-form'
import ModalWrapper from '../../../../components/ModalWrapper'
import Textbox from '../../../../components/Textbox'
import SelectList from '../../../../components/SelectList'
import Button from '../../../../components/Button'
import {toast} from 'sonner'

const STATUS_LIST = ['planned', 'active', 'completed', 'cancelled']

const UpdateSprint = ({open, setOpen, sprint, projectId, updateSprint}) => {
  const {
    register,
    handleSubmit,
    formState: {errors},
    reset,
    setValue,
  } = useForm()

  const [status, setStatus] = useState(sprint?.status || STATUS_LIST[0])

  useEffect(() => {
    if (sprint) {
      setValue('name', sprint.name)
      setValue('start_date', sprint.start_date?.split('T')[0]) // assuming date format
      setValue('end_date', sprint.end_date?.split('T')[0])
      setStatus(sprint.status)
    }
  }, [sprint, setValue])

  const submitHandler = async (data) => {
    const body = {
      name: data.name,
      start_date: data.start_date,
      end_date: data.end_date,
      status,
    }

    try {
      await updateSprint({
        projectId,
        sprintId: sprint.id,
        data: body,
      }).unwrap()
      toast.success('Sprint updated successfully!')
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
          UPDATE SPRINT
        </DialogTitle>

        <div className='mt-2 flex flex-col gap-6'>
          <Textbox
            placeholder='Sprint Name'
            type='text'
            name='name'
            label='Sprint Name'
            className='w-full rounded'
            register={register('name', {required: 'Sprint name is required'})}
            error={errors.name ? errors.name.message : ''}
          />

          <SelectList
            label='Sprint Status'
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

export default UpdateSprint
