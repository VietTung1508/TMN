import {useState} from 'react'
import {toast} from 'sonner'
import ConfirmatioDialog from './Dialogs'
import {BiPencil, BiTrash} from 'react-icons/bi'
import ReactPaginate from 'react-paginate'

const Table = ({
  columns,
  data,
  onEdit,
  onDelete,
  onRowClick, // ✅ new prop
  currentPage = 1,
  perPage = 10,
  totalItems = 0,
  onPageChange,
}) => {
  const [openDialog, setOpenDialog] = useState(false)
  const [selected, setSelected] = useState(null)

  const pageCount = Math.ceil(totalItems / perPage)

  const handleDeleteClick = (id) => {
    setSelected(id)
    setOpenDialog(true)
  }

  const handleConfirmDelete = () => {
    if (onDelete && selected) {
      onDelete(selected)
      toast.success('Item deleted successfully!')
    }
    setOpenDialog(false)
  }

  const handlePageChange = ({selected}) => {
    if (onPageChange) {
      onPageChange(selected + 1)
    }
  }

  return (
    <>
      <div className='bg-white px-2 md:px-4 pt-4 pb-9 shadow-md rounded'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='border-b border-gray-300'>
              <tr className='text-left text-black'>
                {columns.map((col) => (
                  <th key={col.key} className='py-2'>
                    {col.label}
                  </th>
                ))}
                {(onEdit || onDelete) && (
                  <th className='py-2 text-right'>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {data && data.length > 0 ? (
                data.map((item, index) => (
                  <tr
                    key={index}
                    className='border-b border-gray-200 text-gray-600 hover:bg-gray-300/10 cursor-pointer'
                    onClick={() => onRowClick && onRowClick(item)} // ✅ trigger callback
                  >
                    {columns.map((col) => (
                      <td key={col.key} className='py-2'>
                        {col.render ? col.render(item) : item[col.key]}
                      </td>
                    ))}

                    {(onEdit || onDelete) && (
                      <td
                        className='py-2 flex gap-2 md:gap-4 justify-end'
                        onClick={(e) => e.stopPropagation()} // ✅ prevent row click firing when editing/deleting
                      >
                        {onEdit && (
                          <BiPencil
                            className='text-blue-600 hover:text-blue-500 text-sm md:text-base cursor-pointer'
                            onClick={() => onEdit(item)}
                          />
                        )}
                        {onDelete && (
                          <BiTrash
                            className='text-red-700 hover:text-red-500 text-sm md:text-base cursor-pointer'
                            onClick={() => handleDeleteClick(item._id)}
                          />
                        )}
                      </td>
                    )}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length + (onEdit || onDelete ? 1 : 0)}
                    className='text-center text-gray-500 py-4'
                  >
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pageCount > 1 && (
          <div className='flex justify-center mt-6'>
            <ReactPaginate
              breakLabel='...'
              pageRangeDisplayed={3}
              marginPagesDisplayed={1}
              pageCount={pageCount}
              onPageChange={handlePageChange}
              containerClassName='flex items-center space-x-2'
              pageLinkClassName='h-8 w-8 flex items-center justify-center border border-gray-300 rounded-md text-sm hover:bg-gray-100'
              activeLinkClassName='bg-blue-500 text-white border-blue-500'
              breakClassName='text-gray-500 mx-1'
              disabledLinkClassName='opacity-50 cursor-not-allowed'
              forcePage={currentPage - 1}
            />
          </div>
        )}
      </div>

      {/* Confirmation dialog */}
      <ConfirmatioDialog
        open={openDialog}
        setOpen={setOpenDialog}
        onClick={handleConfirmDelete}
      />
    </>
  )
}

export default Table
