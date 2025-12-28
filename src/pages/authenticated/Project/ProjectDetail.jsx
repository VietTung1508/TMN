import {useParams, useNavigate} from 'react-router-dom'
import {useEffect, useState} from 'react'
import {formatDate, BGS} from '../../../utils'
import {MdArrowBack, MdCalendarToday} from 'react-icons/md'
import {FaUserTie, FaUsers} from 'react-icons/fa'
import Title from '../../../components/Title'
import Button from '../../../components/Button'
import Loading from '../../../components/Loader'
import clsx from 'clsx'
import UserInfo from '../../../components/UserInfo'
import RelatedTasks from './componets/RelatedTask'
import {useGetProjectDetailQuery} from '../../../redux/slices/api/projectApiSlice'

const STATUS_STYLE = {
  active: 'bg-green-500',
  archived: 'bg-gray-400',
  completed: 'bg-blue-500',
}

const ProjectDetail = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const {data: projectDetail, isLoading: isLoadingProjectDetail} =
    useGetProjectDetailQuery(id)

  if (isLoadingProjectDetail)
    return (
      <div className='py-10'>
        <Loading />
      </div>
    )

  if (!projectDetail)
    return (
      <div className='py-10 text-center text-gray-600'>Project not found.</div>
    )

  return (
    <div className='w-full'>
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <div className='flex items-center gap-3'>
          <Button
            label='Back'
            icon={<MdArrowBack />}
            className='bg-gray-100 cursor-pointer text-gray-800 rounded-md flex items-center gap-2 flex-row-reverse'
            onClick={() => navigate(-1)}
          />
          <Title title={projectDetail?.name} />
        </div>

        <span
          className={clsx(
            'capitalize text-sm px-3 py-1 rounded-full text-white',
            STATUS_STYLE[projectDetail?.status]
          )}
        >
          {projectDetail?.status}
        </span>
      </div>

      {/* Info section */}
      <div className='grid md:grid-cols-3 gap-6 mb-10'>
        <div className='md:col-span-2 bg-white rounded-xl shadow p-5'>
          <h3 className='text-lg font-semibold mb-2'>Description</h3>
          <p className='text-gray-700 leading-relaxed'>
            {projectDetail?.description}
          </p>

          <div className='mt-6 grid sm:grid-cols-2 gap-4 text-sm text-gray-600'>
            <div className='flex items-center gap-2'>
              <MdCalendarToday className='text-gray-500' />
              <span>
                <b>Start Date:</b>{' '}
                {formatDate(new Date(projectDetail?.start_date))}
              </span>
            </div>
            <div className='flex items-center gap-2'>
              <MdCalendarToday className='text-gray-500' />
              <span>
                <b>End Date:</b> {formatDate(new Date(projectDetail?.end_date))}
              </span>
            </div>
          </div>
        </div>

        <div className='bg-white rounded-xl shadow p-5 flex flex-col gap-4'>
          <h3 className='text-lg font-semibold mb-2'>Project Overview</h3>
          <div className='flex items-center gap-2 text-gray-700'>
            <FaUserTie className='text-gray-500' />
            <div>
              <p className='text-sm'>Manager</p>
              <div
                className={clsx(
                  'w-8 h-8 rounded-full text-white flex items-center justify-center text-sm mt-1',
                  BGS[Math.floor(Math.random() * BGS.length)]
                )}
              >
                <UserInfo user={projectDetail?.manager} />
              </div>
            </div>
          </div>

          <div className='flex items-center gap-2 text-gray-700'>
            <FaUsers className='text-gray-500' />
            <div>
              <p className='text-sm'>Team Members</p>
              <div className='flex -space-x-2 mt-1'>
                {projectDetail?.members.slice(0, 5).map((member, i) => (
                  <div
                    key={i}
                    className={clsx(
                      'w-8 h-8 rounded-full text-white flex items-center justify-center text-sm border-2 border-white',
                      BGS[Math.floor(Math.random() * BGS.length)]
                    )}
                  >
                    <UserInfo user={member} />
                  </div>
                ))}
                {projectDetail?.members.length > 5 && (
                  <span className='text-xs text-gray-600 ml-2'>
                    +{projectDetail?.members.length - 5} more
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className='mt-2'>
            <p className='text-sm text-gray-500'>
              Total Members: {projectDetail?.members.length}
            </p>
          </div>
        </div>
      </div>

      <RelatedTasks />
    </div>
  )
}

export default ProjectDetail
