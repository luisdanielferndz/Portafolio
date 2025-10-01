
'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function AboutHome() {
  const data = [
    { imgelink: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&q=80' },
    { imgelink: 'https://images.unsplash.com/photo-1432462770865-65b70566d673?auto=format&q=80' },
    { imgelink: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&q=80' },
    { imgelink: 'https://images.unsplash.com/photo-1518623489648-a173ef7824f3?auto=format&q=80' },
    { imgelink: 'https://images.unsplash.com/photo-1682407186023-12c70a4a35e0?auto=format&q=80' },
  ]

  const [active, setActive] = useState(data[0].imgelink)

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Fondo principal */}
      <Image
        src={active}
        alt="imagen destacada"
        fill
        className="object-cover object-center z-0"
        priority
      />

      {/* Capa oscura para contrastar miniaturas */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Miniaturas flotantes en la parte inferior */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-6xl px-4">
        <div className="flex justify-center gap-4 overflow-x-auto scrollbar-hide">
          {data.map(({ imgelink }, index) => (
            <div
              key={index}
              className={`relative h-20 w-32 flex-shrink-0 rounded-lg border-2 ${
                active === imgelink ? 'border-white' : 'border-transparent'
              } transition duration-200 ease-in-out`}
              onClick={() => setActive(imgelink)}
            >
              <Image
                src={imgelink}
                alt={`thumbnail-${index}`}
                fill
                className="rounded-lg object-cover object-center cursor-pointer hover:opacity-80"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
