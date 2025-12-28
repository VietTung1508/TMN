import {useState} from 'react'
import {IoMdAdd} from 'react-icons/io'
import clsx from 'clsx'
import Button from '../../../components/Button'
import Table from '../../../components/Table'
import Title from '../../../components/Title'
import {toast} from 'sonner'
import ConfirmatioDialog, {UserAction} from '../../../components/Dialogs'
import AddUser from '../../../components/AddUser'
import {getInitials} from '../../../utils'
import {useNavigate} from 'react-router-dom'
import {useGetMembersQuery} from '../../../redux/slices/api/memberApiSlice'

const Users = () => {
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  const [openAction, setOpenAction] = useState(false)
  const [selected, setSelected] = useState(null)

  const [params, setParams] = useState({
    page: 1,
    perPage: 6,
  })

  const {
    data: members,
    error,
    isLoading,
    isFetching,
  } = useGetMembersQuery({
    page: params.page,
    perPage: params.perPage,
  })

  const users = members?.data ?? []
  const totalItems = members?.total ?? 0

  const handleEdit = (user) => {
    setSelected(user)
    setOpen(true)
  }

  const handleDelete = (id) => {
    toast.success('User deleted successfully!')
  }

  const handleParamsChange = (page) => {
    setParams((prev) => ({
      ...prev,
      page,
    }))
  }

  const columns = [
    {
      key: 'full_name',
      label: 'Full Name',
      render: (user) => (
        <div className='flex items-center gap-3'>
          <div className='w-9 h-9 rounded-full text-white flex items-center justify-center text-sm bg-blue-700'>
            <span className='text-xs md:text-sm text-center'>
              {getInitials(user.full_name)}
            </span>
          </div>
          {user.full_name}
        </div>
      ),
    },
    {
      key: 'title',
      label: 'Title',
      render: (user) => user.title ?? '—',
    },
    {key: 'email', label: 'Email'},
    {key: 'role', label: 'Role'},
    {
      key: 'is_active',
      label: 'Active',
      render: (user) => (
        <span
          className={clsx(
            'w-fit px-4 py-1 rounded-full text-sm',
            user.is_active ? 'bg-blue-200' : 'bg-gray-200'
          )}
        >
          {user.is_active ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ]

  if (isLoading) {
    return <div className='p-6'>Loading members...</div>
  }

  if (error) {
    toast.error('Failed to load members')
    return null
  }

  return (
    <>
      <div className='w-full md:px-1 px-0 mb-6'>
        <div className='flex items-center justify-between mb-8'>
          <Title title='Team Members' />
          <Button
            label='Add New User'
            icon={<IoMdAdd className='text-lg' />}
            className='flex flex-row-reverse gap-1 items-center bg-blue-600 text-white rounded-md 2xl:py-2.5'
            onClick={() => setOpen(true)}
          />
        </div>

        <Table
          columns={columns}
          data={users}
          onEdit={handleEdit}
          onDelete={handleDelete}
          currentPage={params.page}
          perPage={params.perPage}
          totalItems={totalItems}
          onPageChange={handleParamsChange}
          loading={isFetching}
        />
      </div>

      {/* Add User Dialog */}
      <AddUser
        open={open}
        setOpen={setOpen}
        userData={selected}
        key={new Date().getTime().toString()}
      />

      {/* Confirmation Dialog */}
      <ConfirmatioDialog
        open={openDialog}
        setOpen={setOpenDialog}
        onClick={() => handleDelete(selected?.id)}
      />

      {/* User Action Dialog */}
      <UserAction
        open={openAction}
        setOpen={setOpenAction}
        onClick={() => console.log('Action executed')}
      />
    </>
  )
}

export default Users
