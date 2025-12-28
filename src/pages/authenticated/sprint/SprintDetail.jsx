import React, {useState} from 'react'
import {useParams, useNavigate, useLocation} from 'react-router-dom'
import Button from '../../../components/Button'
import dayjs from 'dayjs'
import clsx from 'clsx'
import {GrEmptyCircle} from 'react-icons/gr'
import {BsArrowLeft} from 'react-icons/bs'
import {PRIOTITYSTYELS} from '../../../utils'
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardDoubleArrowUp,
} from 'react-icons/md'

import {useGetSrpintDetailProjectQuery} from '../../../redux/slices/api/sprintApiSlice'

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
}

const SprintDetail = () => {
  const {id: sprintId} = useParams()
  const location = useLocation()
  const navigate = useNavigate()

  const query = new URLSearchParams(location.search)
  const projectId = query.get('projectId')

  const [selected, setSelected] = useState(0)

  const {
    data: sprint,
    isLoading,
    isError,
  } = useGetSrpintDetailProjectQuery({
    projectId,
    sprintId,
  })

  if (isLoading) {
    return (
      <div className='p-6 text-center'>
        <p className='text-gray-600'>Loading sprint details...</p>
      </div>
    )
  }

  if (isError || !sprint) {
    return (
      <div className='p-6 text-center'>
        <p className='text-gray-600'>Sprint not found.</p>
        <Button
          label='Go Back'
          onClick={() => navigate(-1)}
          className='mt-4 bg-gray-200 text-gray-700'
        />
      </div>
    )
  }

  return (
    <div className='p-6 w-full'>
      <div className='flex items-center justify-between mb-6'>
        <div
          className='flex items-center gap-2 cursor-pointer'
          onClick={() => navigate('/sprint')}
        >
          <BsArrowLeft className='w-5 h-5 text-blue-500' />
          <p>Back to Sprint list</p>
        </div>
        <h1 className='text-2xl font-semibold'>{sprint.name}</h1>
      </div>

      <div className='bg-white p-5 rounded-2xl shadow mb-6'>
        <p className='text-gray-600 mb-2'>
          <span className='font-semibold'>Duration:</span>{' '}
          {dayjs(sprint.start_date).format('DD/MM/YYYY')} -{' '}
          {dayjs(sprint.end_date).format('DD/MM/YYYY')}
        </p>
        <p className='text-gray-700'>{sprint.goal}</p>
      </div>

      <div className='bg-white p-5 rounded-2xl shadow'>
        <h2 className='text-lg font-semibold mb-4'>Tasks</h2>

        {sprint.tasks?.length ? (
          sprint.tasks.map((task, index) => (
            <div
              key={task._id}
              className={`flex justify-between items-center py-2 px-3 rounded-lg cursor-pointer ${
                selected === index ? 'bg-blue-50' : ''
              }`}
              onClick={() => setSelected(index)}
            >
              <div className='flex flex-col items-start gap-2'>
                <div className='flex items-center gap-2'>
                  <div
                    className={clsx(
                      'flex gap-1 items-center text-base font-semibold px-3 py-1 rounded-full',
                      PRIOTITYSTYELS[task.priority]
                    )}
                  >
                    <span className='text-sm'>{ICONS[task.priority]}</span>
                    <span className='uppercase text-sm'>{task.priority}</span>
                  </div>

                  <span
                    className={`px-3 py-1 text-sm ${
                      task.status === 'done'
                        ? 'bg-green-100 text-green-700'
                        : task.status === 'in progress'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {task.status}
                  </span>
                </div>

                <span>{task.title}</span>
              </div>

              <Button
                label='View Task'
                onClick={() => navigate(`/task/${task._id}`)}
                className='mt-4 bg-blue-200 rounded-lg px-4 hover:bg-blue-100 cursor-pointer'
              />
            </div>
          ))
        ) : (
          <div className='flex flex-col items-center justify-center'>
            <GrEmptyCircle className='w-20 h-20 mb-4' />
            <p>This sprint currently doesn't have any task inside it</p>
            <Button
              label='Create Task'
              onClick={() => navigate(`/task`)}
              className='mt-4 bg-blue-200 rounded-lg px-6 hover:bg-blue-100 cursor-pointer'
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default SprintDetail
