// components/TestimonialsSection.jsx
'use client'

import Image from 'next/image'

export default function TestimonialSellReal() {
  const testimonials = [
    {
      quote:
        "Synth chartreuse iPhone lomo cray raw denim brunch everyday carry neutra before they sold out fixie 90's microdosing. Tacos pinterest fanny pack venmo, post-ironic heirloom try-hard pabst authentic iceland.",
      name: 'Holden Caulfield',
      role: 'UI DEVELOPER',
      image: 'https://dummyimage.com/106x106',
    },
    {
      quote:
        "Synth chartreuse iPhone lomo cray raw denim brunch everyday carry neutra before they sold out fixie 90's microdosing. Tacos pinterest fanny pack venmo, post-ironic heirloom try-hard pabst authentic iceland.",
      name: 'Alper Kamu',
      role: 'DESIGNER',
      image: 'https://dummyimage.com/107x107',
    },
  ]

  return (
    <section className="text-gray-400 bg-gray-900 body-font">
      <div className="container px-5 py-24 mx-auto">
        <h1 className="text-3xl font-medium title-font text-white mb-12 text-center">
          Testimonials
        </h1>
        <div className="flex flex-wrap -m-4">
          {testimonials.map((t, i) => (
            <div key={i} className="p-4 md:w-1/2 w-full">
              <div className="h-full bg-gray-800 bg-opacity-40 p-8 rounded">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="block w-5 h-5 text-gray-500 mb-4"
                  viewBox="0 0 975.036 975.036"
                >
                  <path d="M925.036 57.197h-304c...z"></path>
                </svg>
                <p className="leading-relaxed mb-6">{t.quote}</p>
                <a className="inline-flex items-center">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                  <span className="flex-grow flex flex-col pl-4">
                    <span className="title-font font-medium text-white">{t.name}</span>
                    <span className="text-gray-500 text-sm">{t.role}</span>
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
