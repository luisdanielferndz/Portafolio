// components/HeroSection.jsx
'use client'

import Image from 'next/image'

export default function AboutEntrepeurt() {
  return (
    <section className="bg-white text-gray-600 body-font">
      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
          Emprendimiento
            <br className="hidden lg:inline-block" />
            
          </h1>
          <p className="mb-8 leading-relaxed">
          Mi historia emprendedora empezó alrededor de 2022, ya estando en La Habana. Inicié en el mundo de las ventas, gestionando productos y liderando un equipo nacional de gestores para contenedores. Paralelamente, daba vida a mis ideas tecnológicas a través del desarrollo de software.
          </p>
          <p className="mb-8 leading-relaxed">
          Luego fundé Premium House, mi primer intento de digitalizar el mercado inmobiliario. Meses después, la experiencia me llevó a crear Inmuebles Imperio, una agencia desde la cual ofrecemos servicios de compra, venta y renta de propiedades a clientes de todo el mundo. Nuestro acompañamiento va desde la asesoría legal y calificación de inmuebles hasta el cierre del proceso, con un equipo comprometido y profesional.
          </p>
          <p className="mb-8 leading-relaxed">
          Pero mi emprendimiento no se queda ahí. También he impartido clases de programación, participado en la creación de sistemas financieros para empresas y desarrollado soluciones informáticas que responden a necesidades reales. En cada proyecto que toco, busco potenciar ideas y construir estructuras que ayuden a otros a crecer.
          </p>
          
          <div className="flex justify-center">
            <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
              Contactar
            </button>
            
          </div>
        </div>
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 relative h-96">
          <Image
            src="https://dummyimage.com/720x600"
            alt="hero"
            fill
            className="object-cover object-center rounded"
          />
        </div>
      </div>
    </section>
  )
}
