// components/BlogHighlights.jsx
'use client'

import Image from 'next/image'

export default function AboutMeSkill() {
  const posts = [
    {
      id: 1,
      category: 'VENTAS',
      title: '✔️ Ventas y estrategia comercial (más de 26 millones de pesos gestionados)',
      description:
        'Live-edge letterpress cliche, salvia fanny pack humblebrag narwhal portland. VHS man braid palo santo hoodie brunch trust fund. Bitters hashtag waistcoat fashion axe chia unicorn. Plaid fixie chambray 90\'s, slow-carb etsy tumeric. Cray pug you probably haven\'t heard of them hexagon kickstarter craft beer pork chic.',
      views: '1.2K',
      comments: '6',
      author: {
        name: 'Holden Caulfield',
        role: 'UI DEVELOPER',
        image: 'https://dummyimage.com/104x104',
      },
    },
    {
      id:2,
      category: 'LIDERAZGO y COMUNICACIÓN',
      title: '✔️ Liderazgo y dirección de equipos de ventas',
      description:
        'Live-edge letterpress cliche, salvia fanny pack humblebrag narwhal portland. VHS man braid palo santo hoodie brunch trust fund. Bitters hashtag waistcoat fashion axe chia unicorn. Plaid fixie chambray 90\'s, slow-carb etsy tumeric.',
      views: '1.2K',
      comments: '6',
      author: {
        name: 'Alper Kamu',
        role: 'DESIGNER',
        image: 'https://dummyimage.com/103x103',
      },
      
    },
    {
      id: 3,
      category: 'SOFTWARE',
      title: '✔️ Desarrollo de software: diseño, arquitectura y programación moderna',
      description:
        'Live-edge letterpress cliche, salvia fanny pack humblebrag narwhal portland. VHS man braid palo santo hoodie brunch trust fund. Bitters hashtag waistcoat fashion axe chia unicorn. Plaid fixie chambray 90\'s, slow-carb etsy tumeric.',
      views: '1.2K',
      comments: '6',
      author: {
        name: 'Alper Kamu',
        role: 'DESIGNER',
        image: 'https://dummyimage.com/103x103',
      },
      
    },
    {
      id: 4,
      category: 'CREATIVIDAD',
      title: '✔️ Generación de ideas, visión de negocio y enfoque estructurado',
      description:
        'Live-edge letterpress cliche, salvia fanny pack humblebrag narwhal portland. VHS man braid palo santo hoodie brunch trust fund. Bitters hashtag waistcoat fashion axe chia unicorn. Plaid fixie chambray 90\'s, slow-carb etsy tumeric.',
      views: '1.2K',
      comments: '6',
      author: {
        name: 'Alper Kamu',
        role: 'DESIGNER',
        image: 'https://dummyimage.com/103x103',
      },
      
    },
  
  ]

  return (
    <section className="bg-grayCream text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap -m-12">
          {posts.map((post) => (
            <div key={post.id} className="p-12 md:w-1/2 flex flex-col items-start">
              <span className="inline-block py-1 px-2 rounded bg-indigo-50 text-indigo-500 text-xs font-medium tracking-widest">
                {post.category}
              </span>
              <h2 className="sm:text-3xl text-2xl title-font font-medium text-gray-900 mt-4 mb-4">
                {post.title}
              </h2>
              <p className="leading-relaxed mb-8">{post.description}</p>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
