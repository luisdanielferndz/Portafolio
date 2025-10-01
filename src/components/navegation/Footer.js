'use client';
import { useState, useRef } from 'react';

export default function Footer() {
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    formData.append('name', 'Portafolio Oficial');
    formData.append('_subject', 'Nuevo mensaje desde el Footer');
    formData.append('_captcha', 'false');

    try {
      await fetch('https://formsubmit.co/ajax/ldanielferndz@gmail.com', {
        method: 'POST',
        body: formData,
      });
      setSent(true);
      setTimeout(() => {
        formRef.current.reset();
        setSent(false);
      }, 4000);
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
    }
  };

  return (
    <footer className="text-gray-400 bg-gray-900 body-font font-luxury font-bold">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap md:text-left text-center order-first">
          {/* columnas informativas */}
          {[1, 2, 3].map((column, i) => (
            <div key={i} className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font font-bold text-xl text-white tracking-widest text-sm mb-3">
                CATEGORIES
              </h2>
              <nav className="list-none mb-10">
                {['Home', 'About Me', 'Real Estate', 'Software','Capital', 'Empire', 'Contact' ].map((link, j) => (
                  <li key={j}>
                    <a className="text-gray-400 hover:text-white cursor-pointer">{link}</a>
                  </li>
                ))}
              </nav>
            </div>
          ))}

          {/* formulario pequeño en el footer */}
          <div className="lg:w-1/4 md:w-1/2 w-full px-4">
            <h2 className="title-font font-medium text-white tracking-widest text-sm mb-3">
              MENSAJE RÁPIDO
            </h2>

            {!sent ? (
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-2">
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-gray-800 border border-gray-700 text-sm text-gray-100 py-2 px-3 focus:outline-none placeholder:text-gray-400"
                  placeholder="Tu correo"
                />
                <input
                  type="text"
                  name="message"
                  required
                  className="w-full bg-gray-800 border border-gray-700 text-sm text-gray-100 py-2 px-3 focus:outline-none placeholder:text-gray-400"
                  placeholder="Tu mensaje"
                />
                <button
                  type="submit"
                  className="bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 text-sm"
                >
                  Enviar
                </button>
              </form>
            ) : (
              <p className="text-sm text-green-400 mt-2 animate-fade-in">¡Gracias por tu mensaje! 📩</p>
            )}

            <p className="text-gray-500 text-sm mt-4 md:text-left text-center">
              Puedes escribirme directamente desde aquí. Te responderé pronto.
            </p>
          </div>
        </div>
      </div>

      {/* parte inferior del footer */}
      <div className="bg-gray-800 bg-opacity-75">
        <div className="container px-5 py-6 mx-auto flex items-center sm:flex-row flex-col">
          <a className="flex title-font font-medium items-center md:justify-start justify-center text-white">
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            <span className="ml-3 text-xl">LDFernández</span>
          </a>
          <p className="text-sm text-gray-400 sm:ml-6 sm:mt-0 mt-4">
            © 2020 LDF —
            <a
              href="https://twitter.com/knyttneve"
              className="text-gray-500 ml-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              @luisdanielferndz
            </a>
          </p>
          <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
            {/* íconos sociales */}
            {[1, 2, 3, 4].map((i) => (
              <a key={i} className="ml-3 text-gray-400 cursor-pointer">
                <svg
                  fill="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
