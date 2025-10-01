

'use client'

import Image from 'next/image'

const technologies = [
  { name: 'Python', icon: '/assets/Py.png' },
  { name: 'Django', icon: '/assets/dj.png' },
  { name: 'React', icon: '/assets/r.png' },
  { name: 'Java', icon: '/assets/Jv.png' },
  { name: 'Python', icon: '/assets/pytn.png' }, 
  { name: 'React', icon: '/assets/r.png' },
  { name: 'Java', icon: '/assets/Jv.png' },
  // Puedes añadir más íconos en /public/icons/
]

export default function SoftwareDev() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        {/* Título */}
        <div className="flex flex-col text-center w-full mb-16">
          <h1 className="text-5xl font-medium title-font mb-4 text-grayCream">
            Tecnologías que uso
          </h1>
        </div>

        {/* Íconos flotantes */}
        <div className="flex flex-wrap justify-center gap-48">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative w-32 h-32">
                <Image
                  src={tech.icon}
                  alt={tech.name}
                  fill
                //   className="object-contain transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_#03002F]"
                className="object-contain transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_#3B82F6]"

                />
              </div>
              <span className="mt-4 text-sm text-grayCream font-medium">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
