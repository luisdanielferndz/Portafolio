'use client'

import Image from 'next/image'

export default function AboutMeUniv() {
  return (
    <section className="bg-grayCream text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          <Image
            src="/assets/nene.jpg"
            alt="ecommerce"
            width={400}
            height={400}
            className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded"
          />
          <div className="lg:w-1/2 w-full  text-2xl lg:pl-10 lg:py-6 mt-6 lg:mt-0">
            {/* <h2 className="text-sm title-font text-gray-500 tracking-widest">
              BRAND NAME
            </h2> */}
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
              Durante mis inicios
            </h1>
            
            <p className="mb-8 leading-relaxed">
            Nací en Imías, un pequeño pueblo al sur de Guantánamo, Cuba. Mi infancia fue humilde, pero llena de riqueza emocional: valores, esfuerzo, creatividad y curiosidad. Desde muy pequeño me apasionaba aprender —me fascinaban la ciencia, la física, los animales, los ecosistemas. Era inquieto, observador, siempre buscando entender el “por qué” detrás de las cosas.

            </p>
            <p className="mb-8 leading-relaxed">El ajedrez fue mi deporte desde joven y una gran escuela de vida: aprendí a pensar con estrategia, a anticiparme, a luchar contra la adversidad. A pesar de mi baja estatura y las limitaciones que otros pudieran señalar, nunca me rendí. En la universidad alcancé junto a mi equipo 3 medallas de oro y 1 de bronce en torneos, demostrando que el tamaño no define la fuerza de tu mente ni tu propósito.</p>

           
          </div>
        </div>
      </div>
    </section>
  )
}
