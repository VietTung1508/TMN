import clsx from 'clsx'
import {useState} from 'react'
import {
  MdAttachFile,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardDoubleArrowUp,
} from 'react-icons/md'
import {useSelector} from 'react-redux'
import {BGS, PRIOTITYSTYELS, TASK_TYPE, formatDate} from '../utils'
import TaskDialog from './task/TaskDialog'
import {BiMessageAltDetail} from 'react-icons/bi'
import {FaList} from 'react-icons/fa'
import UserInfo from './UserInfo'
import {IoMdAdd} from 'react-icons/io'
import AddSubTask from './task/AddSubTask'
import {useNavigate} from 'react-router-dom'
import {useGetSubTasksQuery} from '../redux/slices/api/subTaskApiSlice'

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
}

const TaskCard = ({task}) => {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const {data: subTasks} = useGetSubTasksQuery(task.id)
  return (
    <>
      <div className='w-full h-fit bg-white shadow-md p-4 rounded'>
        <div className='w-full flex justify-between'>
          <div
            className={clsx(
              'flex flex-1 gap-1 items-center text-sm font-medium',
              PRIOTITYSTYELS[task?.priority]
            )}
          >
            <span className='text-lg'>{ICONS[task?.priority]}</span>
            <span className='uppercase'>{task?.priority}</span>
          </div>

          <TaskDialog task={task} />
        </div>

        <>
          <div className='flex items-center gap-2 my-2'>
            <div
              className={clsx('w-4 h-4 rounded-full', TASK_TYPE[task.status])}
            />
            <h4
              onClick={() => navigate(`/task/${task.id}`)}
              className='line-clamp-1 text-black cursor-pointer'
            >
              {task?.title}
            </h4>
          </div>
          <span className='text-sm text-gray-600'>
            {formatDate(new Date(task?.date))}
          </span>
        </>

        <div className='w-full border-t border-gray-200 my-2' />
        <div className='flex items-center justify-between mb-2'>
          <div className='flex items-center gap-3'>
            <div className='flex gap-1 items-center text-sm text-gray-600'>
              <BiMessageAltDetail />
              <span>{task?.activities?.length}</span>
            </div>
            <div className='flex gap-1 items-center text-sm text-gray-600 '>
              <MdAttachFile />
              <span>{task?.assets?.length}</span>
            </div>
            <div className='flex gap-1 items-center text-sm text-gray-600 '>
              <FaList />
              <span>{subTasks?.length || 0}</span>
            </div>
          </div>

          <div className='space-x-2 flex items-center'>
            <div>{task.assignedTo ?? '-'}</div>
            <div className='flex flex-row-reverse'>
              <div
                className={clsx(
                  'w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1',
                  BGS[Math.floor(Math.random() * BGS.length)]
                )}
              >
                <UserInfo user={task.assignedTo} />
              </div>
            </div>
          </div>
        </div>

        {/* sub tasks */}
        {subTasks?.length > 0 ? (
          <div className='py-4 border-t border-gray-200'>
            <h5 className='text-base font-semibold text-black mb-2'>
              Sub Tasks
            </h5>
            {subTasks.slice(0, 3).map((subTask, index) => (
              <div key={index} className='mb-2 p-2 bg-gray-50 rounded'>
                <h6 className='text-sm line-clamp-1 text-black'>
                  {subTask.title}
                </h6>
                <div className='flex items-center justify-between mt-1'>
                  <span className='text-xs text-gray-600'>
                    {formatDate(new Date(subTask?.date))}
                  </span>
                  <span className='bg-blue-600/10 px-2 py-1 rounded-full text-blue-700 font-medium text-xs'>
                    {subTask.tag}
                  </span>
                </div>
              </div>
            ))}
            {subTasks.length > 3 && (
              <p className='text-xs text-gray-500 mt-2'>
                +{subTasks.length - 3} more sub tasks
              </p>
            )}
          </div>
        ) : (
          <div className='py-4 border-t border-gray-200'>
            <span className='text-gray-500'>No Sub Tasks</span>
          </div>
        )}

        <div className='w-full pb-2'>
          <button
            onClick={() => setOpen(true)}
            className='w-full flex gap-4 items-center text-sm text-gray-500 font-semibold disabled:cursor-not-allowed disabled::text-gray-300'
          >
            <IoMdAdd className='text-lg' />
            <span>ADD SUBTASK</span>
          </button>
        </div>
      </div>

      <AddSubTask open={open} setOpen={setOpen} id={task.id} />
    </>
  )
}

export default TaskCard
