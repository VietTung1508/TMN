import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Transition,
} from '@headlessui/react'
import {Fragment, useEffect, useState} from 'react'
import {BsChevronExpand} from 'react-icons/bs'
import clsx from 'clsx'
import {getInitials} from '../../utils'
import {MdCheck} from 'react-icons/md'
import {useGetMembersQuery} from '../../redux/slices/api/memberApiSlice'

const UserList = ({setTeam, team}) => {
  const {data: membersData, isLoading, error} = useGetMembersQuery()
  const [selectedUsers, setSelectedUsers] = useState([])

  const handleChange = (selected) => {
    setSelectedUsers(selected)
    setTeam(selected?.map((u) => u.id))
  }

  useEffect(() => {
    if (!membersData?.data) return
    if (!team || team.length < 1) {
      setSelectedUsers([membersData.data[0]])
      setTeam([membersData.data[0].id])
    } else {
      const selectedFromTeam = membersData.data.filter((m) =>
        team.includes(m.id)
      )
      setSelectedUsers(selectedFromTeam)
    }
  }, [membersData, team, setTeam])

  if (isLoading) return <p>Loading members...</p>
  if (error) return <p className='text-red-500'>Failed to load members</p>

  return (
    <div>
      <p className='text-gray-700'>Assign Task To:</p>
      <Listbox value={selectedUsers} onChange={handleChange} multiple>
        <div className='relative mt-1'>
          <ListboxButton className='relative w-full cursor-default rounded bg-white pl-3 pr-10 text-left px-3 py-2.5 border border-gray-300 sm:text-sm'>
            <span className='block truncate'>
              {selectedUsers?.map((user) => user.full_name).join(', ')}
            </span>
            <span className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2'>
              <BsChevronExpand className='h-5 w-5 text-gray-400' />
            </span>
          </ListboxButton>

          <Transition
            as={Fragment}
            leave='transition ease-in duration-100'
            leaveFrom='opacity-100'
            leaveTo='opacity-0'
          >
            <ListboxOptions className='z-50 absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm'>
              {membersData.data.map((user) => (
                <ListboxOption
                  key={user.id}
                  className={({active}) =>
                    `relative cursor-default select-none py-2 pl-10 pr-4 ${
                      active ? 'bg-amber-100 text-amber-900' : 'text-gray-900'
                    }`
                  }
                  value={user}
                >
                  {({selected}) => (
                    <>
                      <div
                        className={clsx(
                          'flex items-center gap-2 truncate',
                          selected ? 'font-medium' : 'font-normal'
                        )}
                      >
                        <div className='w-6 h-6 rounded-full text-white flex items-center justify-center bg-violet-600'>
                          <span className='text-center text-[10px]'>
                            {getInitials(user.full_name)}
                          </span>
                        </div>
                        <span>{user.full_name}</span>
                      </div>
                      {selected && (
                        <span className='absolute inset-y-0 left-0 flex items-center pl-3 text-amber-600'>
                          <MdCheck className='h-5 w-5' />
                        </span>
                      )}
                    </>
                  )}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </Transition>
        </div>
      </Listbox>
    </div>
  )
}

export default UserList
