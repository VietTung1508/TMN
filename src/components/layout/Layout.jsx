import {useDispatch, useSelector} from 'react-redux'
import {Navigate, Outlet, useLocation} from 'react-router-dom'
import Sidebar from '../Sidebar'
import Navbar from '../Navbar'
import {Fragment, useRef} from 'react'
import {Transition} from '@headlessui/react'
import clsx from 'clsx'
import {IoClose} from 'react-icons/io5'
import {setOpenSidebar} from '../../redux/slices/authSlice'

const Layout = () => {
  const {user} = useSelector((state) => state.auth)
  console.log(user)

  const location = useLocation()

  return user ? (
    <div className='w-full h-screen flex flex-col md:flex-row'>
      {/* Sidebar (desktop) */}
      <div className='w-1/5 h-screen bg-white sticky top-0 hidden md:block'>
        <Sidebar />
      </div>

      {/* Sidebar (mobile) */}
      <MobileSidebar />

      {/* Main content area */}
      <div className='flex-1 flex flex-col h-screen'>
        {/* Navbar (fixed) */}
        <div className='shrink-0'>
          <Navbar />
        </div>

        {/* Scrollable Outlet content */}
        <div className='flex-1 overflow-y-auto p-5'>
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    <Navigate to='/login' state={{from: location}} replace />
  )
}

const MobileSidebar = () => {
  const {isSidebarOpen} = useSelector((state) => state.auth)
  const mobileMenuRef = useRef(null)
  const dispatch = useDispatch()

  const closeSidebar = () => {
    dispatch(setOpenSidebar(false))
  }

  return (
    <>
      <Transition
        show={isSidebarOpen}
        as={Fragment}
        enter='transition-opacity duration-700'
        enterFrom='opacity-x-10'
        enterTo='opacity-x-100'
        leave='transition-opacity duration-700'
        leaveFrom='opacity-x-100'
        leaveTo='opacity-x-0'
      >
        {(ref) => (
          <div
            ref={(node) => (mobileMenuRef.current = node)}
            className={clsx(
              'md:hidden w-full h-full bg-black/40 transition-all duration-700 transform ',
              isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
            )}
            onClick={() => closeSidebar()}
          >
            <div className='bg-white w-3/4 h-full'>
              <div className='w-full flex justify-end px-2 md:mt-5'>
                <button
                  onClick={() => closeSidebar()}
                  className='flex justify-end items-end z-99999 cursor-pointer'
                >
                  <IoClose size={25} />
                </button>
              </div>

              <div className='-mt-10'>
                <Sidebar />
              </div>
            </div>
          </div>
        )}
      </Transition>
    </>
  )
}

export default Layout
