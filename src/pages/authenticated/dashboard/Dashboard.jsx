'use client'

import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardDoubleArrowUp,
  MdChangeHistory,
  MdAdminPanelSettings,
} from 'react-icons/md'
import {FaNewspaper} from 'react-icons/fa'
import {FaArrowsToDot} from 'react-icons/fa6'
import moment from 'moment'
import clsx from 'clsx'
import {BGS, PRIOTITYSTYELS, TASK_TYPE, getInitials} from '../../../utils'
import UserInfo from '../../../components/UserInfo'
import {Chart} from '../../../components/Chart'
import {DataTable} from '../../../components/DataTable'
import {useGetTasksQuery} from '../../../redux/slices/api/taskApiSlice'
import { useDashboardQuery } from '../../../redux/slices/api/dashboardApiSlice'
import { useGetMembersQuery } from '../../../redux/slices/api/memberApiSlice'

const ICONS = {
  high: <MdKeyboardDoubleArrowUp />,
  medium: <MdKeyboardArrowUp />,
  low: <MdKeyboardArrowDown />,
}

const Dashboard = () => {
  const {data: tasks} = useGetTasksQuery()
  const {data: dashboardOverview} = useDashboardQuery()
  const { data: users } = useGetMembersQuery(undefined, {
  refetchOnMountOrArgChange: true,
})
  
  const stats = [
    {
      label: 'TOTAL TASK',
      total: dashboardOverview?.overview?.total_tasks || 0,
      icon: <FaNewspaper />,
      bg: 'bg-blue-700',
    },
    {
      label: 'COMPLETED TASK',
      total: dashboardOverview?.tasks_by_status?.COMPLETED || 0,
      icon: <MdAdminPanelSettings />,
      bg: 'bg-emerald-700',
    },
    {
      label: 'TASK IN PROGRESS',
      total: dashboardOverview?.tasks_by_status?.IN_PROGRESS || 0,
      icon: <MdChangeHistory />,
      bg: 'bg-amber-500',
    },
    {
      label: 'TODOS',
      total: dashboardOverview?.tasks_by_status?.TO_DO || 0,
      bg: 'bg-pink-700',
    },
  ]

  const renderTaskRow = (task, i) => (
    <tr
      key={i}
      className='border-b border-gray-200 hover:bg-gray-100/50 text-gray-700'
    >
      <td className='py-2 px-3 flex items-center gap-2'>
        <div className={clsx('w-3 h-3 rounded-full', TASK_TYPE[task.status])} />
        <p className='text-base text-black'>{task.title}</p>
      </td>
      <td className='py-2 px-3'>
        <div className='flex gap-1 items-center'>
          <span className={clsx('text-lg', PRIOTITYSTYELS[task.priority])}>
            {ICONS[task.priority]}
          </span>
          <span className='capitalize'>{task.priority}</span>
        </div>
      </td>
      <td className='py-2 px-3'>
        <div className='flex'>
          <div
            className={clsx(
              'w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1',
              BGS[Math.floor(Math.random() * BGS.length)]
            )}
          >
            <UserInfo user={task.assignedTo} />
          </div>
        </div>
      </td>
      <td className='py-2 px-3 hidden md:table-cell'>
        <span className='text-sm text-gray-500'>
          {moment(task?.date).fromNow()}
        </span>
      </td>
    </tr>
  )

  const renderUserRow = (user, i) => (
    <tr
      key={user?._id || i}
      className='border-b border-gray-200 hover:bg-gray-100/50 text-gray-700'
    >
      <td className='py-2 px-3'>
        <div className='flex items-center gap-3'>
          <div className='w-9 h-9 rounded-full bg-violet-700 text-white flex items-center justify-center text-sm'>
            {getInitials(user?.full_name)}
          </div>
          <div>
            <p className='font-medium'>{user.full_name}</p>
            <span className='text-xs text-gray-500'>{user?.role}</span>
          </div>
        </div>
      </td>
      <td className='py-2 px-3'>
        <span
          className={clsx(
            'px-3 py-1 rounded-full text-xs font-medium',
            user?.isActive
              ? 'bg-blue-100 text-blue-700'
              : 'bg-yellow-100 text-yellow-700'
          )}
        >
          {user?.isActive ? 'Active' : 'Disabled'}
        </span>
      </td>
      <td className='py-2 px-3 text-sm'>{moment(user?.createdAt).fromNow()}</td>
    </tr>
  )

  return (
    <div className='py-6 space-y-10'>
      {/* Summary Cards */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-5'>
        {stats.map(({icon, bg, label, total}, i) => (
          <div
            key={i}
            className='bg-white p-5 shadow-sm rounded-lg flex items-center justify-between'
          >
            <div>
              <p className='text-sm text-gray-600'>{label}</p>
              <p className='text-2xl font-semibold'>{total}</p>
            </div>
            <div
              className={clsx(
                'w-10 h-10 rounded-full flex items-center justify-center text-white',
                bg
              )}
            >
              {icon}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className='w-full bg-white p-4 rounded shadow-sm'>
        <h4 className='text-xl text-gray-700 font-semibold mb-4'>
          Chart by Priority
        </h4>
        <Chart data={dashboardOverview?.tasks_by_priority} />
      </div>

      {/* Tables */}
      <div className='flex flex-col md:flex-row gap-6'>
        <div className='w-full md:w-2/3'>
          <DataTable
            title='Recent Tasks'
            headers={['Task Title', 'Priority', 'Assigned To', 'Created At']}
            rows={tasks?.data ?? []}
            renderRow={renderTaskRow}
          />
        </div>
        <div className='w-full md:w-1/3'>
          <DataTable
            title='Users'
            headers={['Full Name', 'Status', 'Created At']}
            rows={users?.data ?? []}
            renderRow={renderUserRow}
            defaultOpen
          />
        </div>
      </div>

      {/* Recent Activities */}
      <div className='w-full bg-white p-4 rounded shadow-sm'>
        <h4 className='text-xl text-gray-700 font-semibold mb-4'>
          Recent Activities
        </h4>
        <div className='space-y-2'>
          {dashboardOverview?.recent_activities?.map((activity, i) => (
            <div key={i} className='flex items-center justify-between p-2 border-b'>
              <div>
                <p className='text-sm text-gray-600'>{activity.content}</p>
                <p className='text-xs text-gray-500'>{moment(activity.created_at).fromNow()}</p>
              </div>
              <div className='text-sm text-gray-500'>{activity.user?.name || 'Unknown'}</div>
            </div>
          )) || <p className='text-gray-500'>No recent activities</p>}
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className='w-full bg-white p-4 rounded shadow-sm'>
        <h4 className='text-xl text-gray-700 font-semibold mb-4'>
          Upcoming Deadlines
        </h4>
        <div className='space-y-2'>
          {dashboardOverview?.upcoming_deadlines?.map((deadline, i) => (
            <div key={i} className='flex items-center justify-between p-2 border-b'>
              <div>
                <p className='text-base font-medium'>{deadline.title}</p>
                <p className='text-sm text-gray-500'>Project: {deadline.project?.name || 'N/A'}</p>
              </div>
              <div className='text-sm text-gray-500'>{moment(deadline.date).format('MMM DD, YYYY')}</div>
            </div>
          )) || <p className='text-gray-500'>No upcoming deadlines</p>}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
