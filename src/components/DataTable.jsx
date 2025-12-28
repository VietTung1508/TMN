import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Transition,
} from '@headlessui/react'
import {MdKeyboardArrowDown, MdKeyboardArrowUp} from 'react-icons/md'

export const DataTable = ({
  title,
  headers,
  rows,
  renderRow,
  defaultOpen = false,
}) => {
  console.log(rows)
  return (
    <div className='w-full bg-white shadow-md rounded-lg p-4'>
      <Disclosure defaultOpen={defaultOpen}>
        {({open}) => (
          <>
            <DisclosureButton className='flex justify-between items-center w-full text-left'>
              <h3 className='text-lg font-semibold text-gray-700'>{title}</h3>
              {open ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
            </DisclosureButton>

            <Transition
              show={open}
              enter='transition duration-300 ease-out'
              enterFrom='opacity-0 -translate-y-1'
              enterTo='opacity-100 translate-y-0'
              leave='transition duration-200 ease-in'
              leaveFrom='opacity-100 translate-y-0'
              leaveTo='opacity-0 -translate-y-1'
            >
              <DisclosurePanel>
                <table className='w-full mt-4'>
                  <thead className='border-b border-gray-300 bg-gray-50'>
                    <tr className='text-left text-sm font-semibold text-gray-700'>
                      {headers.map((header, i) => (
                        <th key={i} className='py-2 px-3'>
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>{rows.map(renderRow)}</tbody>
                </table>
              </DisclosurePanel>
            </Transition>
          </>
        )}
      </Disclosure>
    </div>
  )
}
