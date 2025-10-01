// Probar en hacer el componente con la foto de los libros en conjunto
'use client'
import Image from 'next/image'

const books = [
    {
      id: 1,
      title: 'Cien Años de Soledad',
      author: 'Gabriel García Márquez',
      coverSrc: '/assets/bookSV.jpeg',
      coverAlt: 'Portada de Cien Años de Soledad',
      description:
        'Una saga mítica de la familia Buendía, donde realidad y fantasía se entrelazan en el mítico pueblo de Macondo.',
    },
   
  ]
  

export default function Libro () {
    
    return (
        
        <div className="bg-grayCream py-16 font-luxury mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative w-full h-[500px] bg-gray-100 overflow-hidden">
                <Image
                  src={book.coverSrc}
                  alt={book.coverAlt}
                  fill
                  className="object-cover"
                />
              </div>
        </div>
    )





}