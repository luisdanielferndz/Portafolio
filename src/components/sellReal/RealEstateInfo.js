// components/RealEstatePromo.jsx
'use client'

export default function RealEstateInfo() {
  return (
    <section className="text-gray-400 bg-grayCream body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          {/* Texto a la izquierda */}
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">INMUEBLES IMPERIO</h2>
            <h1 className="text-white text-3xl title-font font-medium mb-4">
              Gestión Comercial & Real Estate
            </h1>
            <p className="leading-relaxed mb-4">
              Me dedico a la gestión de ventas y planificación comercial tanto para servicios como productos. Como CEO de Inmuebles Imperio, lidero procesos de asesoría y venta de propiedades con más de un año en el mercado. Ayudamos tanto a compradores como a vendedores durante todo el proceso.
            </p>
            <a
              href="https://tusitio-inmobiliario.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2 px-6 rounded transition"
            >
              Ver sitio de propiedades
            </a>
          </div>

          {/* Video vertical a la derecha */}
          <div className="lg:w-1/2 w-full lg:h-auto h-64 rounded overflow-hidden flex items-center justify-center bg-black">
            <video
              controls
              className="object-cover object-center rounded h-full w-full"
              src="/assets/vid.mp4" // Coloca el video en public/videos/
              poster="/images/video-poster.jpg" // Opcional: imagen previa
            />
          </div>
        </div>
      </div>
    </section>
  )
}
