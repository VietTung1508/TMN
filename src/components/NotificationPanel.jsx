import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from '@headlessui/react'
import moment from 'moment'
import {Fragment, useState} from 'react'
import {IoIosNotificationsOutline} from 'react-icons/io'
import {Link} from 'react-router-dom'
import {notifications} from '../assets/data'

const NotificationPanel = () => {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  //  const { data, refetch } = useGetNotificationsQuery();
  //  const [markAsRead] = useMarkNotiAsReadMutation();

  const readHandler = (type, id) => {
    // For now, just log. In real app, call API to mark as read
    console.log('Mark as read:', type, id)
  }

  const viewHandler = (item) => {
    // Navigate to notification page or mark as read
    console.log('View notification:', item)
  }

  const callsToAction = [
    {name: 'Cancel', href: '#', icon: ''},
    {
      name: 'Mark All Read',
      href: '#',
      icon: '',
      onClick: () => readHandler('all', ''),
    },
  ]

  return (
    <>
      <Popover className='relative'>
        <PopoverButton className='inline-flex items-center outline-none'>
          <div className='w-8 h-8 flex items-center justify-center text-gray-800 relative'>
            <IoIosNotificationsOutline className='text-2xl' />
            {notifications?.filter((n) => !n.isRead).length > 0 && (
              <span className='absolute text-center top-0 right-1 text-sm text-white font-semibold w-4 h-4 rounded-full bg-red-600'>
                {notifications?.filter((n) => !n.isRead).length}
              </span>
            )}
          </div>
        </PopoverButton>

        <Transition
          as={Fragment}
          enter='transition ease-out duration-200'
          enterFrom='opacity-0 translate-y-1'
          enterTo='opacity-100 translate-y-0'
          leave='transition ease-in duration-150'
          leaveFrom='opacity-100 translate-y-0'
          leaveTo='opacity-0 translate-y-1'
        >
          <PopoverPanel className='absolute -right-16 md:-right-2 z-10 mt-5 flex w-screen max-w-max  px-4'>
            {({close}) =>
              notifications?.length > 0 && (
                <div className='w-screen max-w-md flex-auto overflow-hidden rounded-3xl bg-white text-sm leading-6 shadow-lg ring-1 ring-gray-900/5'>
                  <div className='p-4'>
                    {notifications?.slice(0, 5).map((item, index) => (
                      <div
                        key={item.id + index}
                        className='group relative flex gap-x-4 rounded-lg p-4 hover:bg-gray-50'
                      >
                        <div
                          className='cursor-pointer'
                          onClick={() => viewHandler(item)}
                        >
                          <div className='flex items-center gap-3 font-semibold text-gray-900 capitalize'>
                            <p> {item.title}</p>
                            <span className='text-xs font-normal lowercase'>
                              {moment(item.date).fromNow()}
                            </span>
                          </div>
                          <p className='line-clamp-1 mt-1 text-gray-600'>
                            {item.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className='grid grid-cols-2 divide-x bg-gray-50'>
                    {callsToAction.map((item) => (
                      <Link
                        key={item.name}
                        onClick={
                          item?.onClick ? () => item.onClick() : () => close()
                        }
                        className='flex items-center justify-center gap-x-2.5 p-3 font-semibold text-blue-600 hover:bg-gray-100'
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            }
          </PopoverPanel>
        </Transition>
      </Popover>
    </>
  )
}

export default NotificationPanel
