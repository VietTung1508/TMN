import {useState, useRef, useEffect} from 'react'
import {BiCheck, BiChevronDown} from 'react-icons/bi'

const MultiSelect = ({
  options,
  selected,
  onChange,
  placeholder = 'Select...',
}) => {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleSelect = (value) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value))
    } else {
      onChange([...selected, value])
    }
  }

  return (
    <div className='relative' ref={ref}>
      <label className='block text-sm font-medium text-gray-700 mb-1'>
        {placeholder}
      </label>

      <button
        type='button'
        onClick={() => setOpen(!open)}
        className='w-full flex justify-between items-center border border-gray-300 rounded-md p-2 text-sm bg-white'
      >
        <span className='truncate'>
          {selected.length > 0
            ? options.data
                .filter((opt) => selected.includes(opt.id))
                .map((opt) => opt.full_name)
                .join(', ')
            : placeholder}
        </span>
        <BiChevronDown size={16} />
      </button>

      {open && (
        <div className='absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-auto'>
          {options?.data?.map((option) => (
            <div
              key={option.id}
              className='flex items-center justify-between p-2 text-sm hover:bg-gray-100 cursor-pointer'
              onClick={() => toggleSelect(option.id)}
            >
              <span>
                {option.full_name} ({option.email})
              </span>

              {selected.includes(option.id) && (
                <BiCheck size={16} className='text-blue-600' />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MultiSelect
