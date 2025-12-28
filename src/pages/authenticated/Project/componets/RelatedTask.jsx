import dayjs from 'dayjs'
import {tasks} from '../../../../assets/data'
import {useNavigate} from 'react-router-dom'

const RelatedTasks = () => {
  const navigate = useNavigate()
  return (
    <div className='bg-white rounded-xl shadow p-5'>
      <h3 className='text-lg font-semibold mb-3'>Related Tasks</h3>

      <div className='space-y-4'>
        {tasks.map((task) => (
          <div
            key={task._id}
            className='border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition'
            onClick={() => navigate(`/task/${task._id}`)}
          >
            <div className='flex items-center justify-between'>
              <h4 className='font-medium text-gray-800 truncate'>
                {task.title}
              </h4>
              <span
                className={`text-xs px-2 py-1 rounded-full capitalize ${
                  task.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : task.status === 'in progress'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {task.status}
              </span>
            </div>

            <div className='text-sm text-gray-500 mt-1'>
              Due: {dayjs(task.date).format('DD/MM/YYYY')}
            </div>

            <div className='flex items-center gap-2 mt-2'>
              <img
                src={
                  task.assignedTo?.email
                    ? `https://api.dicebear.com/7.x/initials/svg?seed=${task.assignedTo.name}`
                    : ''
                }
                alt={task.assignedTo?.name}
                className='w-6 h-6 rounded-full'
              />
              <span className='text-sm text-gray-700'>
                {task.assignedTo?.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RelatedTasks
