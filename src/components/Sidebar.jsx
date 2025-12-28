import React from 'react'
import {
  MdDashboard,
  MdOutlineAddTask,
  MdOutlinePendingActions,
  MdSettings,
  MdTaskAlt,
  MdCached,
  MdFolderOpen,
  MdCircleNotifications,
} from 'react-icons/md'
import {FaTasks, FaTrashAlt, FaUsers} from 'react-icons/fa'
import {useDispatch, useSelector} from 'react-redux'
import {Link, useLocation} from 'react-router-dom'
import {setOpenSidebar} from '../redux/slices/authSlice'
import clsx from 'clsx'
import {BiUser} from 'react-icons/bi'

const linkData = [
  {
    label: 'Dashboard',
    link: 'dashboard',
    icon: <MdDashboard />,
  },
  {
    label: 'Tasks',
    link: 'task',
    icon: <FaTasks />,
  },
  {
    label: 'Member',
    link: 'member',
    icon: <BiUser />,
  },
  {
    label: 'Sprint',
    link: 'sprint',
    icon: <MdCached />,
  },
  {
    label: 'Projects',
    link: 'projects',
    icon: <MdFolderOpen />,
  },
  {
    label: 'Notification',
    link: 'notification',
    icon: <MdCircleNotifications />,
  },
]

const Sidebar = () => {
  const {user} = useSelector((state) => state.auth)

  const dispatch = useDispatch()
  const location = useLocation()

  const path = location.pathname.split('/')[1]

  //   const sidebarLinks = user?.isManager ? linkData : linkData.slice(0, 5)
  const sidebarLinks = linkData

  const closeSidebar = () => {
    dispatch(setOpenSidebar(false))
  }

  const NavLink = ({el}) => {
    return (
      <Link
        to={el.link}
        onClick={closeSidebar}
        className={clsx(
          'w-full lg:w-3/4 flex gap-2 px-3 py-2 rounded-full items-center text-gray-800 text-base hover:bg-[#2564ed2d]',
          path === el.link.split('/')[0] ? 'bg-blue-400 text-neutral-100' : ''
        )}
      >
        {el.icon}
        <span className='hover:text-[#2564ed]'>{el.label}</span>
      </Link>
    )
  }
  return (
    <div className='w-full  h-full flex flex-col gap-6 p-5'>
      <h1 className='flex gap-1 items-center'>
        <p className='bg-blue-600 p-2 rounded-full'>
          <MdOutlineAddTask className='text-white text-2xl font-black' />
        </p>
        <span className='text-2xl font-bold text-black'>TM3 Management</span>
      </h1>

      <div className='flex-1 flex flex-col gap-y-5 py-8'>
        {sidebarLinks.map((link) => (
          <NavLink el={link} key={link.label} />
        ))}
      </div>

      <Link to={'/settings'}>
        <button className='w-full flex gap-2 p-2 items-center text-lg text-gray-800'>
          <MdSettings />
          <span>Settings</span>
        </button>
      </Link>
    </div>
  )
}

export default Sidebar
