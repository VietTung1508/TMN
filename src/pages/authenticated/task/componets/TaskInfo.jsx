import clsx from 'clsx'
import {getInitials, PRIOTITYSTYELS, TASK_TYPE} from '../../../../utils'
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardDoubleArrowUp,
} from 'react-icons/md'
import {PiEmpty} from 'react-icons/pi'

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
}

const bgColor = {
  high: 'bg-red-200',
  medium: 'bg-yellow-200',
  low: 'bg-blue-200',
}

const TaskInfo = ({task}) => {
  return (
    <div className='w-full flex flex-col md:flex-row gap-5 2xl:gap-8 bg-white shadow-md p-8 overflow-y-auto'>
      <div className='w-full md:w-1/2 space-y-8'>
        <div className='flex items-center gap-5'>
          <div
            className={clsx(
              'flex gap-1 items-center text-base font-semibold px-3 py-1 rounded-full',
              PRIOTITYSTYELS[task.priority.toLowerCase()],
              bgColor[task.priority.toLowerCase()]
            )}
          >
            <span className='text-lg'>
              {ICONS[task.priority.toLowerCase()]}
            </span>
            <span className='uppercase'>{task.priority}</span>
          </div>

          <div className='flex items-center gap-2'>
            <div
              className={clsx('w-4 h-4 rounded-full', TASK_TYPE[task.status])}
            />
            <span className='text-black uppercase'>{task.status}</span>
          </div>
        </div>

        <p className='text-gray-500'>
          Created At: {new Date(task.created_at).toDateString()}
        </p>

        <div className='flex items-center gap-8 p-4 border-y border-gray-200'>
          <div className='space-x-2'>
            <span className='font-semibold'>Assets :</span>
            <span>{task.assets?.length}</span>
          </div>

          <span className='text-gray-400'>|</span>

          <div className='space-x-2'>
            <span className='font-semibold'>Sub-Task :</span>
            <span>{task.sub_tasks?.length}</span>
          </div>
        </div>

        <div className='space-y-4 py-6'>
          <p className='text-gray-600 font-semibold test-sm'>CREATED BY</p>
          <div className='flex gap-4 items-center border-t border-gray-200 pt-4'>
            <div className='w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center'>
              {getInitials(task.creator.full_name)}
            </div>
            <div>
              <p className='text-lg font-semibold'>{task.creator.full_name}</p>
              <span className='text-gray-500'>{task.creator.title}</span>
            </div>
          </div>
        </div>

        <div className='space-y-4 py-6'>
          <p className='text-gray-500 font-semibold text-sm'>SUB-TASKS</p>

          {task.sub_tasks.length ? (
            <div className='space-y-8'>
              {task.sub_tasks.map((el, idx) => (
                <div key={idx} className='flex gap-3'>
                  <div className='w-10 h-10 flex items-center justify-center rounded-full bg-violet-50'>
                    <MdTaskAlt className='text-violet-600' size={26} />
                  </div>

                  <div className='space-y-1'>
                    <span className='text-sm text-gray-500'>
                      {new Date(el.created_at).toDateString()}
                    </span>

                    <p className='text-gray-700'>{el.title}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className='text-gray-500'>No sub tasks</p>
          )}
        </div>
      </div>

      <div className='w-full md:w-1/2 space-y-8 md:border-l md:border-gray-400 md:pl-10'>
        <p className='text-lg font-semibold'>ASSETS</p>

        {task.assets.length ? (
          <ImageModalGallery images={task.assets} titles={task.title} />
        ) : (
          <div className='text-center flex flex-col items-center space-y-5'>
            <PiEmpty className='w-10 h-10' />
            <p>No assets for this task</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskInfo
