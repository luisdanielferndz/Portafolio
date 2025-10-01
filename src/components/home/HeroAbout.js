import React from 'react'
import Image from 'next/image'
import {
  CloudArrowUpIcon,
  LockClosedIcon,
  ServerIcon,
} from '@heroicons/react/20/solid'

const features = [
  // {
  //   name: '💻 Desarrollo de sistemas únicos y estratégicos (web y más).',
  //   description:
  //     'Si lo que quieres es expandir tu negocio, te apoyo con ello, te ofrezco desde la creación de un sitio web adaptado a tus necesidades hasta soluciones informáticas dedicadas a cualquier situación que tengas en tu empresa.',
  //   icon: CloudArrowUpIcon,
  // },
  // {
  //   name: 'Comprar o vender propiedades con confianza.',
  //   description:
  //     'Como agente inmobiliario y CEO de Inmuebles Imperio, acompaño a mis clientes en todo el proceso: desde la búsqueda hasta el cierre. Gestionamos propiedades con visión comercial y asesoría honesta, brindando opciones que se alinean con las necesidades reales de quienes compran y las metas de quienes venden.',
  //   icon: LockClosedIcon,
  // },
  // {
  //   name: '📦 Potenciar tus ventas y expandir tu presencia comercial.',
  //   description:
  //     'Te ayudo a estructurar y optimizar tu proceso de ventas, tanto si eres marca personal como empresa. Desde la estrategia hasta la comunicación visual, mi enfoque busca resultados: más alcance, mejores conversiones, y un mensaje que conecte con tu audiencia real. Porque vender no se trata solo de producto, sino de propósito.',
  //   icon: ServerIcon,
  // },
]

export default function HeroAbout() {
  return (
    <section className="overflow-hidden bg-navy py-24 sm:py-32 font-luxury">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {/* Imagen */}
          <div className="relative">
            <Image
              src="/assets/fotob.jpg"
              // src="/assets/IMG1.jpg"
              alt="Foto de perfil de Luis Daniel"
              width={400}
              height={400}
              className="shadow-xl ring-1 ring-white/10 object-cover"
            />
          </div>
          
          {/* Texto y características */}
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-lg">
              <h2 className="text-base font-semibold text-indigo-400">
                Sobre mí
              </h2>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Hola, soy Daniel
              </p>
              <p className="mt-6 text-lg text-gray-300">
               Ayudo a marcas, personas y negocios a proyectarse con claridad, estrategia y diseño. Mi enfoque va más allá del código: conecto ideas con resultados tangibles, desde el desarrollo de software y sistemas hasta la gestión de ventas y propiedades.
               Ayudo a marcas, personas y negocios a proyectarse con claridad, estrategia y diseño. Mi enfoque va más allá del código: conecto ideas con resultados tangibles, desde el desarrollo de software y sistemas hasta la gestión de ventas y propiedades.
              </p>

              <dl className="mt-10 max-w-xl space-y-8 text-base text-gray-400 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-white">
                      <feature.icon
                        aria-hidden="true"
                        className="absolute top-1 left-1 h-5 w-5 text-indigo-400"
                      />
                      {feature.name}
                    </dt>{' '}
                    <dd className="inline">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  )
}
