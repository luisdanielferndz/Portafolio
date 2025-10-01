

'use client';
import { useState, useRef } from 'react';

const ContactForm = () => {
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);

    try {
      await fetch('https://formsubmit.co/ajax/ldanielferndz@gmail.com', {
        method: 'POST',
        body: formData,
      });

      setSent(true);
      setTimeout(() => {
        formRef.current.reset();
        setSent(false);
      }, 5000);
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
    }
  };

  return (
    <section className="min-h-screen bg-navy pt-20 px-4 font-luxury">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-white text-center text-5xl font-bold mb-4">Contáctame</h1>
        <h4 className="text-center text-gray-400 text-lg mb-6">Será un placer leerte</h4>

        {!sent ? (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6 transition-all duration-500 animate-fade-in"
          >
            <div className="flex flex-col gap-4 md:flex-row md:gap-6">
              <div className="relative flex-1">
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-[#192231] text-white p-6 peer placeholder-transparent focus:outline-none"
                  placeholder="Nombre"
                />
                <label className="absolute left-0 top-3 pl-6 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-focus:top-3 peer-focus:text-sm">
                  Nombre
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:gap-6">
              <div className="relative flex-1">
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-[#192231] text-white p-6 peer placeholder-transparent focus:outline-none"
                  placeholder="Correo"
                />
                <label className="absolute left-0 top-3 pl-6 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-focus:top-3 peer-focus:text-sm">
                  Correo
                </label>
              </div>

              <div className="relative flex-1">
                <input
                  type="text"
                  name="phone"
                  required
                  className="w-full bg-[#192231] text-white p-6 peer placeholder-transparent focus:outline-none"
                  placeholder="Teléfono"
                />
                <label className="absolute left-0 top-3 pl-6 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-focus:top-3 peer-focus:text-sm">
                  Teléfono
                </label>
              </div>
            </div>

            <div className="relative">
              <textarea
                name="message"
                required
                className="w-full bg-[#192231] text-white p-6 peer placeholder-transparent min-h-[15em] focus:outline-none"
                placeholder="Mensaje"
              ></textarea>
              <label className="absolute left-0 top-3 pl-6 text-gray-400 text-sm transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-focus:top-3 peer-focus:text-sm">
                Mensaje
              </label>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="bg-[#2A3441] text-white text-lg py-2 px-8 shadow-md hover:translate-y-1 hover:shadow-sm transition-all w-full md:w-auto"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center text-white animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">¡Gracias por tu mensaje! 🙌</h2>
            <p className="text-lg text-gray-300">Lo he recibido correctamente y te responderé lo antes posible.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactForm;

