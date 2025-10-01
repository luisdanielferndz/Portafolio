// components/CenteredHero.jsx
'use client'

import Image from 'next/image'

export default function AboutVision() {
  return (
    <section className="bg-grayCream text-gray-600 body-font">
      <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
        {/* <div className="relative lg:w-2/6 md:w-3/6 w-5/6 h-[400px] mb-10">
          <Image
            src="https://dummyimage.com/720x600"
            alt="hero"
            fill
            className="object-cover object-center rounded"
          />
        </div> */}
        <div className="text-center lg:w-2/3 w-full">
          <h1 className="title-font text-4xl mb-4 font-medium text-gray-900">
            Microdosing synth tattooed vexillologist
          </h1>
          <p className="mb-8 leading-relaxed">
          Mi vida está inmersa en un proceso continuo de desarrollo personal. Me apasiona el crecimiento, el aprendizaje, el hecho de superarme incluso cuando el mundo dice que no puedo. Creo en vivir el presente con foco, pero siempre mirando el futuro con ambición.
          </p>
          <p className="mb-8 leading-relaxed">
          No trabajo para resultados rápidos, sino para construir impactos duraderos. Me esfuerzo en cada proyecto, en cada conversación, en cada cliente. Conecto con las personas porque sé que detrás de cada necesidad hay una historia. Y detrás de cada historia, hay una oportunidad para hacer algo grande.
          </p>
          {/* <div className="flex justify-center">
            <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
              Button
            </button>
            <button className="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">
              Button
            </button>
          </div> */}
        </div>
      </div>
    </section>
  )
}
