import Image from 'next/image';
import Link from 'next/link';

const testimonials = [
  {
    id: 1,
    title: 'Boost your conversion rate',
    href: '#',
    description:
      'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
    date: 'Mar 16, 2020',
    datetime: '2020-03-16',
    category: { title: 'Marketing', href: '#' },
    author: {
      name: 'Grant Cardone',
      role: 'Founder Cardone Capital / CTO',
      href: '#',
      imageUrl:
        '/portafolio/public/assets/rostro.jpg',
    },
  },
  {
    id: 2,
    title: 'Boost your conversion rate',
    href: '#',
    description:
      'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
    date: 'Mar 16, 2020',
    datetime: '2020-03-16',
    category: { title: 'Marketing', href: '#' },
    author: {
      name: 'Andrew Tate',
      role: 'Multimillonario / CTO',
      href: '#',
      imageUrl:
        '',
    },
  },
  {
    id: 3,
    title: 'Boost your conversion rate',
    href: '#',
    description:
      'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel. Iusto corrupti dicta.',
    date: 'Mar 16, 2020',
    datetime: '2020-03-16',
    category: { title: 'Marketing', href: '#' },
    author: {
      name: 'Elon Musk',
      role: 'Founder Tesla   / CTO',
      href: '#',
      imageUrl:
        '/assets/foto1.png',
    },
  },
];

export default function TestimonialHero() {
  return (
    <div className="bg-aa py-24 sm:py-32 font-luxury">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
            Testimonials
          </h2>
          <p className="mt-2 text-lg/8 text-gray-600">
            Lo que dicen nuestros clientes sobre nuestros servicios.
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="flex max-w-xl flex-col items-start justify-between">
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={testimonial.datetime} className="text-gray-500">
                  {testimonial.date}
                </time>
                <Link
                  href={testimonial.category.href}
                  className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                >
                  {testimonial.category.title}
                </Link>
              </div>
              <div className="group relative">
                <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                  <Link href={testimonial.href}>
                    <span className="absolute inset-0" />
                    {testimonial.title}
                  </Link>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm/6 text-gray-600">{testimonial.description}</p>
              </div>
              <div className="relative mt-8 flex items-center gap-x-4">
                <Image
                  src={testimonial.author.imageUrl}
                  alt={`Foto de perfil de ${testimonial.author.name}`}
                  width={40}
                  height={40}
                  className="rounded-full bg-gray-50"
                  priority={testimonial.id === 1} // Prioriza la primera imagen
                />
                <div className="text-sm/6">
                  <p className="font-semibold text-gray-900">
                    <Link href={testimonial.author.href}>
                      <span className="absolute inset-0" />
                      {testimonial.author.name}
                    </Link>
                  </p>
                  <p className="text-gray-600">{testimonial.author.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}