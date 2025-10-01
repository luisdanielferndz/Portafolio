'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'


export default function AboutMe() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="bg-white">

      <div className="relative isolate px-6 pt-14 lg:px-8">

        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            {/* <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              Announcing our next round of funding.{' '}
              <a href="#" className="font-semibold text-indigo-600">
                <span aria-hidden="true" className="absolute inset-0" />
                Read more <span aria-hidden="true">&rarr;</span>
              </a>
            </div> */}
          </div>
          <div className="text-center">
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
              Conoce un poco de mi historia
            </h1>
            <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            Soy Daniel Fernández, ingeniero de software, emprendedor y agente inmobiliario. Pero más allá de los títulos, soy alguien que ha hecho de sus pasiones un camino para ayudar a otros a crecer. Creo en las soluciones integrales, esas que conectan lo técnico con lo humano, lo estratégico con lo emocional. Durante los últimos años, me he dedicado a construir sistemas digitales, liderar procesos comerciales, asesorar clientes y superar límites. Hoy, mi propósito es claro: usar mi conocimiento, experiencia y energía para proyectar ideas reales y convertirlas en resultados palpables.
            </p>
            
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
        
        </div>
      </div>
    </div>
  )
}
