import React, {useState} from 'react'
import {FaBell, FaCheck, FaCheckDouble} from 'react-icons/fa'
import moment from 'moment'
import Title from '../../../components/Title'
import {notifications} from '../../../assets/data'
import clsx from 'clsx'

const Notification = () => {
  const [notifs, setNotifs] = useState(notifications)

  const markAsRead = (id) => {
    setNotifs(
      notifs.map((notif) =>
        notif.id === id ? {...notif, isRead: true} : notif
      )
    )
  }

  const markAllAsRead = () => {
    setNotifs(notifs.map((notif) => ({...notif, isRead: true})))
  }

  const unreadCount = notifs.filter((n) => !n.isRead).length

  return (
    <div className='w-full'>
      <div className='flex items-center justify-between mb-4'>
        <Title title='Notifications' />
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700'
          >
            <FaCheckDouble />
            Mark All as Read
          </button>
        )}
      </div>

      <div className='space-y-4'>
        {notifs.length === 0 ? (
          <div className='text-center py-10'>
            <FaBell className='mx-auto text-4xl text-gray-400 mb-4' />
            <p className='text-gray-500'>No notifications</p>
          </div>
        ) : (
          notifs.map((notification) => (
            <div
              key={notification.id}
              className={clsx(
                'p-4 rounded-lg border-l-4 shadow-sm',
                notification.isRead
                  ? 'bg-white border-gray-300'
                  : 'bg-blue-50 border-blue-500'
              )}
            >
              <div className='flex items-start justify-between'>
                <div className='flex-1'>
                  <div className='flex items-center gap-2 mb-2'>
                    <h3 className='font-semibold text-gray-900'>
                      {notification.title}
                    </h3>
                    {!notification.isRead && (
                      <span className='bg-blue-500 text-white text-xs px-2 py-1 rounded-full'>
                        New
                      </span>
                    )}
                  </div>
                  <p className='text-gray-700 mb-2'>{notification.message}</p>
                  <div className='flex items-center gap-4 text-sm text-gray-500'>
                    <span>{moment(notification.date).fromNow()}</span>
                    <span className='capitalize bg-gray-100 px-2 py-1 rounded'>
                      {notification.type}
                    </span>
                  </div>
                </div>
                {!notification.isRead && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className='text-blue-600 hover:text-blue-800'
                    title='Mark as read'
                  >
                    <FaCheck />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Notification
