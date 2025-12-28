import {Fragment, useState} from 'react'
import {DialogTitle} from '@headlessui/react'
import {FaTimes, FaArrowLeft, FaArrowRight} from 'react-icons/fa'
import ModalWrapper from './ModalWrapper'

export default function ImageModalGallery({images = [], titles = []}) {
  const [open, setOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const openModal = (index) => {
    setSelectedIndex(index)
    setOpen(true)
  }

  const closeModal = () => setOpen(false)

  const showPrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const showNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className='w-full'>
      <div className='w-full flex flex-wrap gap-1'>
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={titles[index] || 'Image'}
            onClick={() => openModal(index)}
            className='flex-1 min-w-0 basis-[calc(50%-0.25rem)] rounded h-28 md:h-36 2xl:h-52 cursor-pointer object-cover transition-all duration-700 hover:scale-101'
          />
        ))}
      </div>

      {/* Modal */}
      <ModalWrapper open={open} setOpen={closeModal}>
        <div className='relative flex flex-col items-center justify-center'>
          <DialogTitle as='h3' className='sr-only'>
            {titles[selectedIndex] || 'Image Preview'}
          </DialogTitle>

          <img
            src={images[selectedIndex]}
            alt={titles[selectedIndex] || 'Preview'}
            className='max-h-[80vh] object-contain rounded'
          />

          {/* Navigation buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={showPrev}
                className='absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70'
              >
                <FaArrowLeft />
              </button>
              <button
                onClick={showNext}
                className='absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70'
              >
                <FaArrowRight />
              </button>
            </>
          )}

          {/* Close button */}
          <button
            onClick={closeModal}
            className='absolute top-2 right-2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70'
          >
            <FaTimes />
          </button>
        </div>
      </ModalWrapper>
    </div>
  )
}
