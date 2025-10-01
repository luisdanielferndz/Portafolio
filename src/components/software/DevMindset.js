// components/DevMindset.jsx
'use client'

export default function DevMindset() {
  const principles = [
    {
      title: 'Claridad antes que complejidad',
      desc: 'Prefiero código explícito, simple y fácil de mantener, aunque implique unas líneas más.',
    },
    {
      title: 'Modularidad estratégica',
      desc: 'Organizo el código en piezas pequeñas reutilizables, lo que me permite escalar sin perder control.',
    },
    {
      title: 'Escalabilidad con visión',
      desc: 'Pienso desde el inicio en cómo crecerá cada proyecto, evitando bloqueos futuros.',
    },
    {
      title: 'Aprendizaje constante',
      desc: 'Exploro nuevas herramientas con criterio, integrándolas solo cuando tienen un propósito claro.',
    },
  ]

  return (
    <section className="text-gray-800 body-font">
      <div className="container px-5 py-24 mx-auto">
        {/* Título */}
        <div className="flex flex-col text-center w-full mb-16">
          <h1 className="sm:text-3xl text-2xl font-semibold title-font mb-4 text-gray-900">
            🧠 Mentalidad de Desarrollo
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-600">
            Esta es la forma en que pienso, planifico y ejecuto soluciones dentro del mundo del desarrollo.
          </p>
        </div>

        {/* Principios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((p, i) => (
            <div
              key={i}
              className="rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 bg-white group"
            >
              <h2 className="text-lg font-semibold mb-2 text-indigo-600 group-hover:text-indigo-700 transition">
                {p.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Proceso visual */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-center mb-6 text-gray-900">
            🔄 Mi Proceso de Trabajo
          </h2>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-700">
            <div className="px-4 py-2 bg-indigo-100 rounded-full shadow-sm">Idea</div>
            <div className="px-4 py-2 bg-indigo-100 rounded-full shadow-sm">Wireframes</div>
            <div className="px-4 py-2 bg-indigo-100 rounded-full shadow-sm">Stack técnico</div>
            <div className="px-4 py-2 bg-indigo-100 rounded-full shadow-sm">Prototipo</div>
            <div className="px-4 py-2 bg-indigo-100 rounded-full shadow-sm">Test & feedback</div>
            <div className="px-4 py-2 bg-indigo-100 rounded-full shadow-sm">Deploy & seguimiento</div>
          </div>
        </div>
      </div>
    </section>
  )
}
