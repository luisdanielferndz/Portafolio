// components/BooksSection.jsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'

const books = [
  {
    id: 1,
    title: 'Los Senderos de la Vida',
    author: 'Luis Daniel Fernández',
    coverSrc: '/assets/bookSV.jpeg',
    coverAlt: 'Portada de Los Senderos de la Vida',
    description:
      'Una saga mítica de la familia Buendía, donde realidad y fantasía se entrelazan en el mítico pueblo de Macondo.',
  },
  {
    id: 2,
    title: 'Diario de un Emprendedor',
    author: 'Luis Daniel Fernández',
    coverSrc: '/assets/bookDE.jpeg',
    coverAlt: 'Portada de Diario de un Emprendedor',
    description:
      'Un pequeño príncipe viaja de planeta en planeta aprendiendo sobre la vida, la soledad y el amor.',
  },
  
  {
    id: 3,
    title: 'El Arte de estar Solo',
    author: 'Luis Daniel Fernández',
    coverSrc: '/assets/bookAS.png',
    coverAlt: 'Portada de El Arte de estar Solo',
    description:
      'En un estado totalitario vigilado por el Gran Hermano, Winston lucha por mantener su libertad interior.',
  },
]

export default function Books() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  const openModal = (book) => {
    setSelected(book)
    setOpen(true)
  }

  const closeModal = () => {
    setOpen(false)
    setSelected(null)
  }

  return (
    <section className="bg-grayCream py-16 font-luxury">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Mis Libros</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {books.map((book) => (
            <div
              key={book.id}
              onClick={() => openModal(book)}
              className="cursor-pointer group"
            >
              <div className="relative w-full h-[500px] bg-gray-100 overflow-hidden">
                <Image
                  src={book.coverSrc}
                  alt={book.coverAlt}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-800">
                {book.title}
              </h3>
              <p className="text-sm text-gray-500">{book.author}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal con descripción ampliada */}
      <Dialog open={open} onClose={closeModal} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/30" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="bg-white rounded-lg max-w-2xl w-full p-8 relative shadow-xl">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Cerrar"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
            {selected && (
              <>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {selected.title}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {selected.description}
                </p>
              </>
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </section>
  )
}
