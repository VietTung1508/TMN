import {useEffect, useState, Fragment} from 'react'
import {FaList} from 'react-icons/fa'
import {MdGridView, MdOutlineCalendarToday} from 'react-icons/md'
import {IoMdAdd} from 'react-icons/io'
import {useNavigate} from 'react-router-dom'
import Loading from '../../../components/Loader'
import Title from '../../../components/Title'
import Tabs from '../../../components/Tab'
import Table from '../../../components/Table'
import clsx from 'clsx'
import Button from '../../../components/Button'
import dayjs from 'dayjs'
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Transition,
} from '@headlessui/react'

import {useGetProjectsQuery} from '../../../redux/slices/api/projectApiSlice'
import {
  useCreateSrpintProjectMutation,
  useGetSrpintsProjectQuery,
} from '../../../redux/slices/api/sprintApiSlice'
import AddSprint from './components/AddSprint'
import {useSelector} from 'react-redux'

const TABS = [
  {title: 'Board View', icon: <MdGridView />},
  {title: 'List View', icon: <FaList />},
]

const STATUS_COLORS = {
  active: 'bg-blue-600',
  completed: 'bg-green-600',
  cancelled: 'bg-red-600',
  planned: 'bg-yellow-600',
}

const Sprints = () => {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState(0)
  const [open, setOpen] = useState(false)
  const {user} = useSelector((state) => state.auth)

  const {data: projectData, isLoading: loadingProjects} = useGetProjectsQuery()
  const [createSprint] = useCreateSrpintProjectMutation()
  const [selectedProject, setSelectedProject] = useState(null)

  const {data: sprintApiData, isLoading: loadingSprints} =
    useGetSrpintsProjectQuery(selectedProject?.id, {
      skip: !selectedProject,
    })

  const [paramsApi, setParamsApi] = useState({
    page: 1,
    perPage: 6,
  })

  const handleParamsChange = (newParams) => {
    setParamsApi((prev) => ({...prev, ...newParams}))
  }

  useEffect(() => {
    if (projectData?.data?.length && !selectedProject) {
      setSelectedProject(projectData.data[0])
    }
  }, [projectData])

  const sprintColumns = [
    {
      key: 'name',
      label: 'Sprint Name',
      render: (sprint) => (
        <div className='flex items-center gap-2'>
          <div
            className={clsx(
              'w-4 h-4 rounded-full',
              STATUS_COLORS[sprint.status]
            )}
          />
          <p className='w-full line-clamp-2 text-base text-black'>
            {sprint.name}
          </p>
        </div>
      ),
    },
    {
      key: 'start_date',
      label: 'Start Date',
      render: (sprint) => (
        <div className='flex items-center gap-1 text-gray-700'>
          <MdOutlineCalendarToday className='text-sm' />
          <span>{dayjs(sprint.start_date).format('DD/MM/YYYY')}</span>
        </div>
      ),
    },
    {
      key: 'end_date',
      label: 'End Date',
      render: (sprint) => (
        <div className='flex items-center gap-1 text-gray-700'>
          <MdOutlineCalendarToday className='text-sm' />
          <span>{dayjs(sprint.end_date).format('DD/MM/YYYY')}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (sprint) => (
        <span
          className={clsx('capitalize text-sm font-medium px-2 py-1 rounded', {
            'bg-blue-100 text-blue-700': sprint.status === 'active',
            'bg-green-100 text-green-700': sprint.status === 'completed',
            'bg-red-100 text-red-700': sprint.status === 'cancelled',
            'bg-yellow-100 text-yellow-700': sprint.status === 'planned',
          })}
        >
          {sprint.status}
        </span>
      ),
    },
  ]

  return (
    <div className='w-full'>
      <div className='flex items-center justify-between mb-4'>
        <Title title='Sprints' />
        <Button
          onClick={() => setOpen(true)}
          label='Create Sprint'
          icon={<IoMdAdd className='text-lg' />}
          className='flex flex-row-reverse gap-1 items-center bg-blue-600 text-white rounded-md py-2 2xl:py-2.5'
        />
      </div>

      <div className='mb-4 w-60'>
        <Listbox value={selectedProject} onChange={setSelectedProject}>
          <div className='relative'>
            <ListboxButton className='relative w-full cursor-pointer rounded-lg bg-white py-2 pl-3 pr-10 text-left border border-blue-500 shadow-sm'>
              <span className='block truncate'>
                {selectedProject ? selectedProject.name : 'Select project'}
              </span>
            </ListboxButton>

            <Transition
              as={Fragment}
              leave='transition ease-in duration-100'
              leaveFrom='opacity-100'
              leaveTo='opacity-0'
            >
              <ListboxOptions className='absolute mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white shadow-lg border border-blue-500 z-20'>
                {projectData?.data?.map((proj) => (
                  <ListboxOption
                    key={proj.id}
                    value={proj}
                    disabled={proj.manager_id !== user.user.id}
                    className={({active, disabled}) =>
                      `
                  cursor-pointer select-none py-2 px-3
                  ${disabled ? 'opacity-40 cursor-not-allowed' : ''}
                  ${
                    !disabled && active
                      ? 'bg-blue-600 text-white'
                      : !disabled
                      ? 'text-gray-900'
                      : ''
                  }
                `
                    }
                  >
                    {proj.name}
                  </ListboxOption>
                ))}
              </ListboxOptions>
            </Transition>
          </div>
        </Listbox>
      </div>

      <Tabs tabs={TABS} setSelected={setSelectedTab}>
        {selectedTab !== 1 ? (
          loadingSprints ? (
            <Loading />
          ) : sprintApiData?.data?.length === 0 ? (
            <div className='w-full py-10 flex flex-col items-center justify-center text-gray-500'>
              <p className='text-lg font-medium'>No sprints found</p>
              <p className='text-sm'>Create a sprint to get started</p>
            </div>
          ) : (
            <div className='grid md:grid-cols-2 xl:grid-cols-3 gap-4'>
              {sprintApiData?.data?.map((sprint) => (
                <div
                  key={sprint.id}
                  className='p-4 bg-white rounded-xl shadow-sm border hover:shadow-md cursor-pointer transition'
                  onClick={() =>
                    navigate(
                      `/sprint/${sprint.id}?projectId=${selectedProject?.id}`
                    )
                  }
                >
                  <div className='flex justify-between items-center mb-2'>
                    <h3 className='font-semibold text-gray-800 line-clamp-1'>
                      {sprint.name}
                    </h3>
                    <span
                      className={clsx('text-xs font-medium px-2 py-1 rounded', {
                        'bg-blue-100 text-blue-700': sprint.status === 'active',
                        'bg-green-100 text-green-700':
                          sprint.status === 'completed',
                        'bg-red-100 text-red-700':
                          sprint.status === 'cancelled',
                        'bg-yellow-100 text-yellow-700':
                          sprint.status === 'planned',
                      })}
                    >
                      {sprint.status.toUpperCase()}
                    </span>
                  </div>

                  <div className='flex justify-between text-sm text-gray-600'>
                    <div className='flex flex-col gap-1'>
                      <p className='text-green-500'>Started</p>
                      {dayjs(sprint.start_date).format('DD/MM/YYYY')}
                    </div>
                    <div className='flex flex-col gap-1'>
                      <p className='text-red-500'>Ended</p>
                      {dayjs(sprint.end_date).format('DD/MM/YYYY')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className='w-full'>
            {loadingSprints ? (
              <Loading />
            ) : (
              <Table
                columns={sprintColumns}
                data={sprintApiData?.data || []}
                currentPage={paramsApi.page}
                perPage={paramsApi.perPage}
                totalItems={sprintApiData?.data?.length || 0}
                onPageChange={handleParamsChange}
                onRowClick={(row) =>
                  navigate(`/sprint/${row.id}?projectId=${selectedProject?.id}`)
                }
              />
            )}
          </div>
        )}
      </Tabs>
      <AddSprint
        open={open}
        setOpen={setOpen}
        projectId={selectedProject?.id ?? projectData?.data[0].id}
        createSprint={createSprint}
      />
    </div>
  )
}

export default Sprints
