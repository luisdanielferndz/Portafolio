
'use client'

import Image from 'next/image'

export default function Gallery() {
  return (
    <section className="text-gray-600 font-luxury body-font bg-white">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">
        <div className="flex w-full mb-20 flex-wrap">
          <h1 className="sm:text-3xl text-2xl font-medium title-font text-gray-900 lg:w-1/3 lg:mb-0 mb-4">
            Master Cleanse Reliac Heirloom
          </h1>
          <p className="lg:pl-6 lg:w-2/3 mx-auto leading-relaxed text-base">
            Whatever cardigan tote bag tumblr hexagon brooklyn asymmetrical gentrify,
            subway tile poke farm-to-table. Franzen you probably haven't heard of them
            man bun deep jianbing selfies heirloom.
          </p>
        </div>
        <div className="flex flex-wrap md:-m-2 -m-1">
          <div className="flex flex-wrap w-1/2">
            <div className="md:p-2 p-1 w-1/2">
              <Image
                src="/assets/realState.jpg"
                alt="gallery"
                width={500}
                height={300}
                className="w-full h-full object-cover object-center block"
              />
            </div>
            <div className="md:p-2 p-1 w-1/2">
              <Image
                src="/assets/code.jpg"
                alt="gallery"
                width={501}
                height={301}
                className="w-full h-full object-cover object-center block"
              />
            </div>
            <div className="md:p-2 p-1 w-full">
              <Image
                src="/assets/real2.jpg"
                alt="gallery"
                width={600}
                height={360}
                className="w-full h-full object-cover object-center block"
              />
            </div>
          </div>
          <div className="flex flex-wrap w-1/2">
            <div className="md:p-2 p-1 w-full">
              <Image
                src="/assets/code2.jpg"
                alt="gallery"
                width={601}
                height={361}
                className="w-full h-full object-cover object-center block"
              />
            </div>
            <div className="md:p-2 p-1 w-1/2">
              <Image
                src="/assets/venta2.jpg"
                alt="gallery"
                width={502}
                height={302}
                className="w-full h-full object-cover object-center block"
              />
            </div>
            <div className="md:p-2 p-1 w-1/2">
              <Image
                src="/assets/ventas.jpg"
                alt="gallery"
                width={503}
                height={303}
                className="w-full h-full object-cover object-center block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
