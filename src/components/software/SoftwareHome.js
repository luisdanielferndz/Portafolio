// components/SoftwareHome.jsx
'use client'

import Image from 'next/image'

export default function SoftwareHome() {
  return (
    <section className="relative w-full h-screen text-white overflow-hidden">
      {/* Imagen de fondo */}
      <Image
        src="/assets/softw.jpg" // Coloca tu imagen en public/images/
        alt="Software section background"
        fill
        priority
        className="object-cover object-center z-0"
      />

      {/* Capa oscura para contraste */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Contenido principal */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
          💻 Bienvenido a mi sección de Software
        </h1>
        <p className="text-lg md:text-xl max-w-2xl text-gray-300">
          Aquí encontrarás los proyectos más técnicos y estructurados que he desarrollado. Desde lógica backend hasta componentes visuales reutilizables.
        </p>
        <div className="mt-8">
          <button className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded text-white font-medium transition">
            Explorar proyectos
          </button>
        </div>
      </div>
    </section>
  )
}
