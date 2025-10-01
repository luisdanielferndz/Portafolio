import { CloudArrowUpIcon, LockClosedIcon, ServerIcon } from '@heroicons/react/20/solid'
import Image from 'next/image'


export default function AboutHeroContent() {
  return (
    <div className="font-luxury trelative isolate overflow-hidden bg-navy px-6 py-24 sm:py-32 lg:overflow-visible lg:px-0 ">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg
          aria-hidden="true"
          className="absolute top-0 left-[max(50%,25rem)] h-256 w-512 -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_top,white,transparent)] stroke-gray-200"
        >
          <defs>
            <pattern
              x="50%"
              y={-1}
              id="e813992c-7d03-4cc4-a2bd-151760b470a0"
              width={200}
              height={200}
              patternUnits="userSpaceOnUse"
            >
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          
        </svg>
      </div>
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-y-10">
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            <div className="lg:max-w-lg">
              {/* <p className="text-base/7 font-semibold text-indigo-600">¿Quién soy?</p> */}
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-grayCream sm:text-5xl">
              ¿Quién soy?
              </h1>
              <p className="mt-6 text-xl text-gray-500">
              Soy un desarrollador, ingeniero de software, emprendedor y agente inmobiliario. Me gradué como Ingeniero en la Universidad de las Ciencias Informáticas (UCI), y desde entonces me he dedicado a construir soluciones que integren tecnología, estrategia y propósito. Mi enfoque es multidisciplinario: creo en sistemas que funcionan, sí, pero también en relaciones que crecen, marcas que inspiran y procesos que transforman.
              </p>
            </div>
          </div>
        </div>
        <div className="-mt-12 -ml-12 p-12 lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-hidden">
          {/* <img
            alt=""
            // src="/assets/photo2.jpg"
            // src="/assets/IMG.jpg"
            src="/assets/fotof.jpg"
            className="w-3xl bg-gray-900 shadow-xl ring-1 ring-gray-400/10 sm:w-228"
          /> */}
           <Image
              src="/assets/IMG1.jpg"
              alt="Foto de perfil de Luis Daniel"
              width={350}
              height={350}
              className="shadow-xl ring-1 ring-white/10 object-cover"
            />
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mx-auto lg:grid lg:w-full lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="lg:pr-4">
            {/* <div className="max-w-xl text-xl text-gray-500 lg:max-w-lg">
              <p>
              Con más de 2 años desarrollando software, he diseñado plataformas digitales, componentes web y soluciones adaptadas a necesidades empresariales reales. Me apasiona la eficiencia, la arquitectura bien pensada, pero sobre todo la forma en que una buena herramienta digital puede mejorar vidas, escalar negocios o abrir oportunidades.
              </p>
              
              <p className="mt-8">
              Hace más de 3 años me lancé al mundo de las ventas. Y no hablo solo de cerrar tratos: hablo de conectar con personas, entender lo que buscan, estructurar propuestas que generen valor. He liderado equipos comerciales, dirigido estrategias de marketing y participado en múltiples capacitaciones en ventas, inversión y educación financiera.
              </p>
              <p className="mt-6">
              Como agente inmobiliario acreditado, con más de un año y medio en la gestión de propiedades y CEO de Inmuebles Imperio, he estado cara a cara con quienes buscan transformar su entorno: comprando un hogar, vendiendo un activo o invirtiendo con visión a futuro. Acompaño a mis clientes desde la asesoría inicial hasta la firma final, siempre con honestidad, claridad y visión comercial.
              </p>
              <p className="mt-6">
              Más allá de lo técnico y lo comercial, me impulsa el desarrollo personal. He participado en foros, cursos y comunidades que promueven el crecimiento integral. Me interesa la psicología, la comunicación efectiva, el trabajo en equipo — y cómo esas habilidades pueden convertir cualquier proyecto en algo grande. Creo firmemente en la posibilidad de lograr cosas extraordinarias cuando unimos visión, estrategia y voluntad.
              </p>
              <p className="mt-6">
              Trabajo pensando en el largo plazo, porque los mejores resultados no se improvisan: se construyen. Cada línea de código, cada reunión, cada propiedad gestionada tiene detrás una idea clara: ayudar a otros a avanzar con confianza y claridad.
              </p>
            </div> */}
            
            
          </div>
        </div>
      </div>
    </div>
  )
}
