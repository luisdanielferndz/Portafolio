// components/TimelineSection.jsx
'use client'

export default function SoftwEstruct() {
  const steps = [
    {
      icon: (
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      ),
      title: 'Shooting Stars',
      desc: 'VHS cornhole pop-up, try-hard 8-bit iceland helvetica. Kinfolk bespoke try-hard cliche palo santo offal.',
    },
    {
      icon: (
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      ),
      title: 'The Catalyzer',
      desc: 'VHS cornhole pop-up, try-hard 8-bit iceland helvetica. Kinfolk bespoke try-hard cliche palo santo offal.',
    },
    {
      icon: (
        <>
          <circle cx="12" cy="5" r="3" />
          <path d="M12 22V8M5 12H2a10 10 0 0020 0h-3" />
        </>
      ),
      title: 'The 400 Blows',
      desc: 'VHS cornhole pop-up, try-hard 8-bit iceland helvetica. Kinfolk bespoke try-hard cliche palo santo offal.',
    },
    {
      icon: (
        <>
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </>
      ),
      title: 'Neptune',
      desc: 'VHS cornhole pop-up, try-hard 8-bit iceland helvetica. Kinfolk bespoke try-hard cliche palo santo offal.',
    },
  ]

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto flex flex-wrap">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex relative ${
              index === steps.length - 1 ? 'pb-10' : 'pb-20'
            } sm:items-center md:w-2/3 mx-auto pt-10`}
          >
            {/* Vertical line */}
            <div className="h-full w-6 absolute inset-0 flex items-center justify-center">
              <div className="h-full w-1 bg-gray-200 pointer-events-none"></div>
            </div>

            {/* Step number */}
            <div className="flex-shrink-0 w-6 h-6 rounded-full mt-10 sm:mt-0 inline-flex items-center justify-center bg-indigo-500 text-white relative z-10 title-font font-medium text-sm">
              {index + 1}
            </div>

            {/* Content */}
            <div className="flex-grow md:pl-8 pl-6 flex sm:items-center items-start flex-col sm:flex-row">
              <div className="flex-shrink-0 w-24 h-24 bg-indigo-100 text-indigo-500 rounded-full inline-flex items-center justify-center">
                <svg
                  className="w-12 h-12"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  {step.icon}
                </svg>
              </div>
              <div className="flex-grow sm:pl-6 mt-6 sm:mt-0">
                <h2 className="font-medium title-font text-gray-900 mb-1 text-xl">
                  {step.title}
                </h2>
                <p className="leading-relaxed">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
