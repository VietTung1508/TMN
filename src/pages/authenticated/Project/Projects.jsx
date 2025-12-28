import {useEffect, useState} from 'react'
import {FaList} from 'react-icons/fa'
import {MdGridView} from 'react-icons/md'
import {IoMdAdd} from 'react-icons/io'
import {useNavigate} from 'react-router-dom'
import Loading from '../../../components/Loader'
import Title from '../../../components/Title'
import Tabs from '../../../components/Tab'
import Table from '../../../components/Table'
import Button from '../../../components/Button'
import UserInfo from '../../../components/UserInfo'
import clsx from 'clsx'
import {BGS} from '../../../utils'
import dayjs from 'dayjs'
import AddProject from './componets/AddProject'
import {useGetProjectsQuery} from '../../../redux/slices/api/projectApiSlice'

const TABS = [
  {title: 'Grid View', icon: <MdGridView />},
  {title: 'List View', icon: <FaList />},
]

const STATUS_STYLE = {
  active: 'bg-green-500',
  archived: 'bg-gray-400',
  completed: 'bg-blue-500',
}

const Projects = () => {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(0)
  const [paramsApi, setParamsApi] = useState({page: 1, perPage: 6})
  const [totalItems, setTotalItems] = useState(0)
  const [open, setOpen] = useState(false)
  const {data: projectData, isLoading: isLoadingProjects} =
    useGetProjectsQuery()
  const projects = projectData?.data

  const projectColumns = [
    {
      key: 'name',
      label: 'Project Name',
      render: (project) => (
        <div className='flex items-center gap-2'>
          <div
            className={clsx(
              'w-3 h-3 rounded-full',
              STATUS_STYLE[project.status]
            )}
          />
          <p className='text-base font-medium text-black'>{project.name}</p>
        </div>
      ),
    },
    {
      key: 'manager',
      label: 'Manager',
      render: (project) => (
        <div
          className={clsx(
            'w-7 h-7 rounded-full text-white flex items-center justify-center text-sm',
            BGS[Math.floor(Math.random() * BGS.length)]
          )}
        >
          <UserInfo user={project?.manager} />
        </div>
      ),
    },
    {
      key: 'members',
      label: 'Members',
      render: (project) => (
        <div className='flex -space-x-1 items-center'>
          {(!project?.members || project.members.length === 0) && (
            <span className='text-xs text-gray-600 ml-2'>
              Currently no member on this project
            </span>
          )}

          {project?.members &&
            project.members.length > 0 &&
            project.members.slice(0, 3).map((member, i) => (
              <div
                key={i}
                className={clsx(
                  'w-7 h-7 rounded-full text-white flex items-center justify-center text-sm border-2 border-white',
                  BGS[Math.floor(Math.random() * BGS.length)]
                )}
              >
                <UserInfo user={member} />
              </div>
            ))}

          {project?.members && project.members.length > 3 && (
            <span className='text-xs text-gray-600 ml-2'>
              +{project.members.length - 3} more
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'start_date',
      label: 'Start Date',
      render: (project) => (
        <span className='text-sm text-gray-600'>
          {dayjs(project.start_date).format('DD/MM/YYYY')}
        </span>
      ),
    },
    {
      key: 'end_date',
      label: 'End Date',
      render: (project) => (
        <span className='text-sm text-gray-600'>
          {dayjs(project.end_date).format('DD/MM/YYYY')}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (project) => (
        <span
          className={clsx(
            'capitalize px-2 py-1 rounded-full text-white text-xs',
            STATUS_STYLE[project.status]
          )}
        >
          {project.status}
        </span>
      ),
    },
  ]

  const handleParamsChange = (newParams) => {
    setParamsApi((prev) => ({...prev, ...newParams}))
  }

  if (isLoadingProjects)
    return (
      <div className='py-10'>
        <Loading />
      </div>
    )

  return (
    <div className='w-full'>
      <div className='flex items-center justify-between mb-4'>
        <Title title='Projects' />

        <Button
          onClick={() => setOpen(true)}
          label='Create Project'
          icon={<IoMdAdd className='text-lg' />}
          className='flex flex-row-reverse gap-1 items-center bg-blue-600 text-white rounded-md py-2 2xl:py-2.5'
        />
      </div>

      <Tabs tabs={TABS} setSelected={setSelected}>
        {selected === 0 ? (
          <div className='grid sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-4'>
            {projects &&
              projects?.map((project) => (
                <div
                  key={project._id}
                  className='p-4 bg-white rounded-xl shadow hover:shadow-md transition cursor-pointer'
                  onClick={() => navigate(`/projects/${project.id}`)}
                >
                  <div className='flex items-center justify-between mb-2'>
                    <h3 className='font-semibold text-lg line-clamp-1'>
                      {project.name}
                    </h3>
                    <span
                      className={clsx(
                        'capitalize text-xs px-2 py-1 rounded-full text-white',
                        STATUS_STYLE[project.status]
                      )}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p className='text-sm text-gray-600 line-clamp-2 mb-3'>
                    {project.description}
                  </p>
                  <div className='flex items-center justify-between text-sm text-gray-600'>
                    <span>
                      {dayjs(project.start_date).format('DD/MM/YYYY')} - {''}
                      {dayjs(project.end_date).format('DD/MM/YYYY')}
                    </span>
                    <div className='flex gap-2 items-center'>
                      <span className='italic'>Manager:</span>
                      <div
                        className={clsx(
                          'w-7 h-7 rounded-full text-white flex items-center justify-center text-sm -mr-1',
                          BGS[Math.floor(Math.random() * BGS.length)]
                        )}
                      >
                        <UserInfo user={project?.manager} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className='w-full'>
            <Table
              columns={projectColumns}
              data={projects}
              currentPage={paramsApi.page}
              perPage={paramsApi.perPage}
              totalItems={totalItems}
              onPageChange={handleParamsChange}
              onRowClick={(row) => navigate(`/projects/${row._id}`)}
            />
          </div>
        )}
      </Tabs>

      <AddProject open={open} setOpen={setOpen} />
    </div>
  )
}

export default Projects
