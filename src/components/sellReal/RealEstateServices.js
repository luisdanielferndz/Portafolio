// components/RealEstateServices.jsx
'use client'

export default function RealEstateServices() {
  const services = [
    {
      title: 'Venta y renta de inmuebles',
      category: 'REAL ESTATE',
      description:
        'Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.',
      views: '1.2K',
      comments: '6',
    },
    {
      title: 'Asesoramiento personalizado',
      category: 'REAL ESTATE',
      description:
        'Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.',
      views: '1.2K',
      comments: '6',
    },
    {
      title: 'Acompañamos a cada cliente en todo el proceso, de inicio a cierre',
      category: 'REAL ESTATE',
      description:
        'Photo booth fam kinfolk cold-pressed sriracha leggings jianbing microdosing tousled waistcoat.',
      views: '1.2K',
      comments: '6',
    },
  ]

  return (
    <section className="text-gray-400 bg-grayCream body-font">
      <div className="container px-5 py-24 mx-auto">
        {/* Enunciado principal */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-semibold text-white">
            Servicios de Bienes Raíces
          </h1>
        </div>

        {/* Tarjetas */}
        <div className="flex flex-wrap -m-4">
          {services.map((service, index) => (
            <div key={index} className="p-4 lg:w-1/3">
              <div className="h-full bg-gray-800 bg-opacity-40 px-8 pt-16 pb-24 rounded-lg overflow-hidden text-center relative">
                <h2 className="tracking-widest text-xs title-font font-medium text-gray-500 mb-1">
                  {service.category}
                </h2>
                <h1 className="title-font sm:text-2xl text-xl font-medium text-white mb-3">
                  {service.title}
                </h1>
                <p className="leading-relaxed mb-3">{service.description}</p>
                <a className="text-indigo-400 inline-flex items-center cursor-pointer">
                  Learn More
                  <svg
                    className="w-4 h-4 ml-2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5l7 7-7 7"></path>
                  </svg>
                </a>
                <div className="text-center mt-2 leading-none flex justify-center absolute bottom-0 left-0 w-full py-4">
                  <span className="text-gray-500 mr-3 inline-flex items-center leading-none text-sm pr-3 py-1 border-r-2 border-gray-700 border-opacity-50">
                    <svg
                      className="w-4 h-4 mr-1"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    {service.views}
                  </span>
                  <span className="text-gray-500 inline-flex items-center leading-none text-sm">
                    <svg
                      className="w-4 h-4 mr-1"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                    </svg>
                    {service.comments}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
