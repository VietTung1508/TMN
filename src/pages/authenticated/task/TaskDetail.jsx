import moment from 'moment'
import {useState} from 'react'
import {FaBug, FaTasks, FaThumbsUp, FaUser} from 'react-icons/fa'
import {GrInProgress} from 'react-icons/gr'
import {MdOutlineDoneAll, MdOutlineMessage} from 'react-icons/md'
import {RxActivityLog} from 'react-icons/rx'
import {useParams} from 'react-router-dom'
import Tabs from '../../../components/Tab'
import Loading from '../../../components/Loader'
import Button from '../../../components/Button'
import TaskInfo from './componets/TaskInfo'
import {useGetTaskDetailQuery} from '../../../redux/slices/api/taskApiSlice'

const TABS = [
  {title: 'Task Detail', icon: <FaTasks />},
  {title: 'Activities/Timeline', icon: <RxActivityLog />},
]

const TASKTYPEICON = {
  commented: (
    <div className='w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center text-white'>
      <MdOutlineMessage />,
    </div>
  ),
  started: (
    <div className='w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white'>
      <FaThumbsUp size={20} />
    </div>
  ),
  assigned: (
    <div className='w-6 h-6 flex items-center justify-center rounded-full bg-gray-500 text-white'>
      <FaUser size={14} />
    </div>
  ),
  bug: (
    <div className='text-red-600'>
      <FaBug size={24} />
    </div>
  ),
  completed: (
    <div className='w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white'>
      <MdOutlineDoneAll size={24} />
    </div>
  ),
  'in progress': (
    <div className='w-8 h-8 flex items-center justify-center rounded-full bg-violet-600 text-white'>
      <GrInProgress size={16} />
    </div>
  ),
}

const act_types = [
  'Started',
  'Completed',
  'In Progress',
  'Commented',
  'Bug',
  'Assigned',
]

const TaskDetails = () => {
  const {id} = useParams()
  const {data: task, isLoading} = useGetTaskDetailQuery(id)
  const [selected, setSelected] = useState(0)

  if (isLoading) return <Loading />
  if (!task) return <p>No task found</p>

  return (
    <div className='w-full flex flex-col gap-3 mb-4 overflow-y-hidden'>
      <h1 className='text-2xl text-gray-600 font-bold'>{task?.title}</h1>

      <Tabs tabs={TABS} setSelected={setSelected}>
        {selected === 0 ? (
          <TaskInfo task={task} />
        ) : (
          <Activities activity={task.activities} />
        )}
      </Tabs>
    </div>
  )
}

const Activities = ({activity, id}) => {
  const [selected, setSelected] = useState(act_types[0])
  const [text, setText] = useState('')
  const isLoading = false

  const handleSubmit = async () => {}

  const Card = ({item}) => {
    return (
      <div className='flex space-x-4'>
        <div className='flex flex-col items-center'>
          <div className='w-10 h-10 flex items-center justify-center'>
            {TASKTYPEICON[item.type] ?? TASKTYPEICON['commented']}
          </div>
          <div className='w-full flex items-center'>
            <div className='w-0.5 bg-gray-300 h-full'></div>
          </div>
        </div>

        <div className='flex flex-col gap-y-1 mb-8'>
          <p className='font-semibold'>{item.user?.full_name}</p>

          <div className='text-gray-500 space-y-2'>
            <span className='capitalize'>{item.type.replace(/_/g, ' ')}</span>
            <span className='text-sm'>{moment(item.created_at).fromNow()}</span>
          </div>

          <p className='text-gray-700'>{item.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className='w-full flex gap-10 2xl:gap-20 min-h-screen px-10 py-8 bg-white shadow rounded-md justify-between overflow-y-auto'>
      <div className='w-full md:w-1/2'>
        <h4 className='text-gray-600 font-semibold text-lg mb-5'>Activities</h4>

        <div className='w-full'>
          {activity?.map((el, index) => (
            <Card
              key={index}
              item={el}
              isConnected={index < activity.length - 1}
            />
          ))}
        </div>
      </div>

      <div className='w-full md:w-1/3'>
        <h4 className='text-gray-600 font-semibold text-lg mb-5'>
          Add Activity
        </h4>
        <div className='w-full flex flex-wrap gap-5'>
          {act_types.map((item, index) => (
            <div key={item} className='flex gap-2 items-center'>
              <input
                type='checkbox'
                className='w-4 h-4'
                checked={selected === item ? true : false}
                onChange={(e) => setSelected(item)}
              />
              <p>{item}</p>
            </div>
          ))}
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='Type ......'
            className='bg-white w-full mt-10 border border-gray-300 outline-none p-4 rounded-md focus:ring-2 ring-blue-500'
          ></textarea>
          {isLoading ? (
            <Loading />
          ) : (
            <Button
              type='button'
              label='Submit'
              onClick={handleSubmit}
              className='bg-blue-600 text-white rounded'
            />
          )}
        </div>
      </div>
    </div>
  )
}
export default TaskDetails
