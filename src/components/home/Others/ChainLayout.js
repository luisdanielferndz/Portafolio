'use client'

import { useEffect, useState } from 'react'

export default function ChainLayout() {
  const [activeIdx, setActiveIdx] = useState(null)
  const [inactive, setInactive] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setInactive(false), 200)
    return () => clearTimeout(t)
  }, [])

  const handleElClick = (idx) => {
    if (activeIdx === idx) return
    setActiveIdx(idx)
  }

  const handleClose = (e) => {
    e.stopPropagation()
    setActiveIdx(null)
  }

  const sections = [
    {
      id: 1,
      title: 'Real Estate',
      description:
        'Te ayudo a encontrar la propiedad ideal y gestionar cada paso de la transacción.',
      imageUrl:
        '/assets/realState.jpg',
    },
    {
      id: 2,
      title: 'Desarrollo de Software',
      description:
        'Creo aplicaciones web y móviles a medida, con arquitecturas escalables.',
      imageUrl:
      '/assets/code.jpg',
    },
    {
      id: 3,
      title: 'Ventas',
      description:
        'Impulso tu crecimiento comercial con estrategias de venta y automación.',
      imageUrl:
      '/assets/ventas.jpg',
    },
    // {
    //   id: 4,
    //   title: 'Animación de Fotos',
    //   description:
    //     'Doy vida a tus imágenes con animaciones sutiles y atractivas.',
    //   imageUrl:
    //     'https://images.unsplash.com/photo-1547658719-da2b51169166?&auto=format&w=800',
    // },
    // {
    //   id: 5,
    //   title: 'Consultoría Técnica',
    //   description:
    //     'Asesoría en arquitectura de software y mejores prácticas de desarrollo.',
    //   imageUrl:
    //     'https://images.unsplash.com/photo-1587614382346-ac5ce068fe85?&auto=format&w=800',
    // },
  ]

  return (
    <>
    <h1 className="mt-2 text-4xl font-semibold tracking-tight text-center text-pretty font-luxury text-grayCream sm:text-5xl">
              Así que te ofresco...
              </h1>
    
    <div
      className={`cont ${
        inactive ? 's--inactive' : ''
      } ${activeIdx !== null ? 's--el-active' : ''}`}
    >
    

      <div className="cont__inner">
        {sections.map((section) => (
          <div
            key={section.id}
            className={`el ${activeIdx === section.id ? 's--active' : ''}`}
            onClick={() => handleElClick(section.id)}
          >
            <div className="el__overflow">
              <div className="el__inner">
                {/* Imagen de fondo */}
                <div
                  className="el__bg"
                  style={{ backgroundImage: `url(${section.imageUrl})` }}
                />

                {/* Título antes de expandir */}
                <div className="el__preview-cont">
                  <h2 className="el__heading">{section.title}</h2>
                </div>

                {/* Contenido al expandir: descripción + botón + close */}
                <div className="el__content">
                  <button
                    className="el__close-btn"
                    onClick={handleClose}
                    aria-label="Cerrar"
                  />
                  <p className="el__description">{section.description}</p>
                  <button className="el__btn">Saber más</button>
                </div>
              </div>
            </div>

            {/* Índice de sección */}
            <div className="el__index">
              <div className="el__index-back">{section.id}</div>
              <div className="el__index-front">
                <div
                  className="el__index-overlay"
                  data-index={section.id}
                >
                  {section.id}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Íconos sociales */}
      {/* <a
        href="https://dribbble.com/shots/2802024-Satellite-Website-Prototype"
        target="_blank"
        rel="noopener noreferrer"
        className="icon-link"
      >
        <img src="/assets/code.jpg" alt="Código" />
      </a>
      <a
        href="https://twitter.com/NikolayTalanov"
        target="_blank"
        rel="noopener noreferrer"
        className="icon-link icon-link--twitter"
      >
        <img
          src="https://cdn1.iconfinder.com/data/icons/logotypes/32/twitter-128.png"
          alt="Twitter"
        />
      </a> */}
    </div>
    </>
  )
}
