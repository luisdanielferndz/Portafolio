// components/SoftwareSection.jsx
'use client'

import { useState } from 'react'
import Image from 'next/image'

const cardsPerPage = 4

const contentData = [
  {
    title: 'Chichen Itza',
    subtitle: 'SUBTITLE',
    image: 'https://dummyimage.com/720x400',
    description:
      'Fingerstache flexitarian street art 8-bit waistcoat. Distillery hexagon disrupt edison bulbche.',
  },
  {
    title: 'Colosseum Roma',
    subtitle: 'SUBTITLE',
    image: 'https://dummyimage.com/721x401',
    description:
      'Fingerstache flexitarian street art 8-bit waistcoat. Distillery hexagon disrupt edison bulbche.',
  },
  {
    title: 'Great Pyramid of Giza',
    subtitle: 'SUBTITLE',
    image: 'https://dummyimage.com/722x402',
    description:
      'Fingerstache flexitarian street art 8-bit waistcoat. Distillery hexagon disrupt edison bulbche.',
  },
  {
    title: 'San Francisco',
    subtitle: 'SUBTITLE',
    image: 'https://dummyimage.com/723x403',
    description:
      'Fingerstache flexitarian street art 8-bit waistcoat. Distillery hexagon disrupt edison bulbche.',
  },
  
  // Agrega más elementos si deseas probar más páginas
]

export default function SoftwarePrjct() {
  const [activePage, setActivePage] = useState(1)
  const totalPages = Math.ceil(contentData.length / cardsPerPage)

  const paginatedContent = contentData.slice(
    (activePage - 1) * cardsPerPage,
    activePage * cardsPerPage
  )

  const nextPage = () => {
    if (activePage < totalPages) setActivePage(activePage + 1)
  }

  const prevPage = () => {
    if (activePage > 1) setActivePage(activePage - 1)
  }

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        {/* Encabezado */}
        <div className="flex flex-wrap w-full mb-20">
          <div className="lg:w-1/2 w-full mb-6 lg:mb-0">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-grayCream">
              Pitchfork Kickstarter Taxidermy
            </h1>
            <div className="h-1 w-20 bg-indigo-500 rounded"></div>
          </div>
          <p className="lg:w-1/2 w-full leading-relaxed text-gray-500">
            Whatever cardigan tote bag tumblr hexagon brooklyn asymmetrical gentrify, subway tile poke farm-to-table.
            Franzen you probably haven't heard of them man bun deep jianbing selfies heirloom prism food truck ugh squid
            celiac humblebrag.
          </p>
        </div>

        {/* Tarjetas */}
        <div className="flex flex-wrap -m-4">
          {paginatedContent.map((item, index) => (
            <div key={index} className="xl:w-1/4 md:w-1/2 p-4">
              <div className="bg-gray-100 p-6 rounded-lg">
                <div className="relative w-full h-40 mb-6">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="rounded object-cover object-center"
                  />
                </div>
                <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">
                  {item.subtitle}
                </h3>
                <h2 className="text-lg text-gray-900 font-medium title-font mb-4">{item.title}</h2>
                <p className="leading-relaxed text-base">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Paginación */}
        <div className="flex items-center justify-center mt-12 gap-6">
          <button
            onClick={prevPage}
            disabled={activePage === 1}
            className="border border-gray-400 text-gray-300 px-4 py-2 rounded hover:bg-gray-100 disabled:opacity-50 hover:text-gray-800"
          >
            ←
          </button>
          <p className="text-grayCream text-sm">
            Página <span className="font-semibold">{activePage}</span> de{' '}
            <span className="font-semibold">{totalPages}</span>
          </p>
          <button
            onClick={nextPage}
            disabled={activePage === totalPages}
            className="border border-gray-400 text-gray-300 px-4 py-2 rounded hover:bg-gray-100 disabled:opacity-50 hover:text-gray-800"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
