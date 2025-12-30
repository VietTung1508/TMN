import {useEffect, useState} from 'react'
import {FaList} from 'react-icons/fa'
import {
  MdAttachFile,
  MdGridView,
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardDoubleArrowUp,
} from 'react-icons/md'
import {useNavigate, useParams} from 'react-router-dom'
import Loading from '../../../components/Loader'
import Title from '../../../components/Title'
import {IoMdAdd} from 'react-icons/io'
import Tabs from '../../../components/Tab'
import BoardView from '../../../components/BoardView'
import AddTask from '../../../components/task/AddTask'
import Table from '../../../components/Table'
import TaskTitle from '../../../components/TaskTitle'
import clsx from 'clsx'
import {BGS, formatDate, PRIOTITYSTYELS} from '../../../utils'
import {BiMessageAltDetail} from 'react-icons/bi'
import UserInfo from '../../../components/UserInfo'
import Button from '../../../components/Button'
import {
  useGetTasksQuery,
  useDeleteTaskMutation,
} from '../../../redux/slices/api/taskApiSlice'
import ConfirmatioDialog from '../../../components/Dialogs'

const LISTS = ['TO_DO', 'IN_PROGRESS', 'COMPLETED']

const TABS = [
  {title: 'Board View', icon: <MdGridView />},
  {title: 'List View', icon: <FaList />},
]

const TASK_TYPE = {
  todo: 'bg-blue-600',
  'in progress': 'bg-yellow-600',
  completed: 'bg-green-600',
}

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
}

const Tasks = () => {
  const navigate = useNavigate()
  const params = useParams()
  const {data: tasks, error, isLoading} = useGetTasksQuery()
  const [deleteTask] = useDeleteTaskMutation()
  const taskColumns = [
    {
      key: 'title',
      label: 'Task Title',
      render: (task) => (
        <div className='flex items-center gap-2'>
          <div
            className={clsx('w-4 h-4 rounded-full', TASK_TYPE[task.status])}
          />
          <p className='w-full line-clamp-2 text-base text-black'>
            {task.title}
          </p>
        </div>
      ),
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (task) => (
        <div className='flex gap-1 items-center'>
          <span className={clsx('text-lg', PRIOTITYSTYELS[task.priority])}>
            {ICONS[task.priority]}
          </span>
          <span className='capitalize line-clamp-1'>
            {task.priority} Priority
          </span>
        </div>
      ),
    },
    {
      key: 'date',
      label: 'Created At',
      render: (task) => (
        <span className='text-sm text-gray-600'>
          {formatDate(new Date(task.date))}
        </span>
      ),
    },
    {
      key: 'assets',
      label: 'Assets',
      render: (task) => (
        <div className='flex items-center gap-3'>
          <div className='flex gap-1 items-center text-sm text-gray-600'>
            <BiMessageAltDetail /> <span>{task.activities?.length}</span>
          </div>
          <div className='flex gap-1 items-center text-sm text-gray-600'>
            <MdAttachFile /> <span>{task.assets?.length}</span>
          </div>
          <div className='flex gap-1 items-center text-sm text-gray-600'>
            <FaList /> <span>0/{task.subTasks?.length}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'assignedTo',
      label: 'Assigned To',
      render: (task) => (
        <div
          className={clsx(
            'w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1',
            BGS[Math.floor(Math.random() * BGS.length)]
          )}
        >
          <UserInfo user={task.assignedTo} />
        </div>
      ),
    },
  ]
  const [paramsApi, setParamsApi] = useState({
    page: 1,
    perPage: 6,
  })

  const [preselectedStage, setPreselectedStage] = useState(LISTS[0])
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [selectedTask, setSelectedTask] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const handleParamsChange = (newParams) => {
    setParamsApi((prev) => ({...prev, ...newParams}))
  }

  const deleteHandler = async () => {
    try {
      await deleteTask(selectedId).unwrap()
      setOpenDialog(false)
      setSelectedId(null)
    } catch (error) {
      console.error('Failed to delete task:', error)
    }
  }

  return isLoading ? (
    <div className='py-10'>
      <Loading />
    </div>
  ) : (
    <div className='w-full'>
      <div className='flex items-center justify-between mb-4'>
        <Title title={status ? `${status} Tasks` : 'Tasks'} />

        {!status && (
          <Button
            onClick={() => setOpen(true)}
            label='Create Task'
            icon={<IoMdAdd className='text-lg' />}
            className='flex flex-row-reverse gap-1 items-center bg-blue-600 text-white rounded-md py-2 2xl:py-2.5'
          />
        )}
      </div>

      <Tabs tabs={TABS} setSelected={setSelected}>
        {!status && (
          <div className='w-full flex justify-between gap-4 md:gap-x-12 py-4'>
            <TaskTitle
              label='To Do'
              className={TASK_TYPE.todo}
              onAddClick={() => {
                setPreselectedStage('TO_DO')
                setOpen(true)
              }}
            />
            <TaskTitle
              label='In Progress'
              className={TASK_TYPE['in progress']}
              onAddClick={() => {
                setPreselectedStage('IN_PROGRESS')
                setOpen(true)
              }}
            />
            <TaskTitle
              label='Completed'
              className={TASK_TYPE.completed}
              onAddClick={() => {
                setPreselectedStage('COMPLETED')
                setOpen(true)
              }}
            />
          </div>
        )}

        {selected !== 1 ? (
          <BoardView tasks={tasks.data} />
        ) : (
          <div className='w-full'>
            <Table
              columns={taskColumns}
              data={tasks?.data}
              onEdit={(item) => {
                setSelectedTask(item)
                setOpenEdit(true)
              }}
              onDelete={(id) => {
                setSelectedId(id)
                setOpenDialog(true)
              }}
              currentPage={paramsApi.page}
              perPage={paramsApi.perPage}
              totalItems={tasks?.data.length}
              onPageChange={handleParamsChange}
              onRowClick={(row) => {
                navigate(`/task/${row.id}`)
              }}
            />
          </div>
        )}
      </Tabs>

      <AddTask
        open={open}
        setOpen={setOpen}
        preselectedStage={preselectedStage}
      />

      <ConfirmatioDialog
        open={openDialog}
        setOpen={setOpenDialog}
        msg='Are you sure you want to delete this task?'
        onClick={deleteHandler}
      />
    </div>
  )
}

export default Tasks
