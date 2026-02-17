'use client';

import Image from 'next/image';
import ScrollAnimation from './ScrollAnimation';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'María González',
        age: 36,
        city: 'Medellín',
        image: '/testimonial-maria.png',
        quote:
            'Tenía 35 años y pensé que nunca terminaría mi bachillerato. Gracias a IESAH, ahora tengo mi diploma y conseguí un mejor trabajo. ¡Gracias!',
    },
    {
        name: 'Carlos Ramírez',
        age: 28,
        city: 'Bogotá',
        image: '/testimonial-carlos.png',
        quote:
            'Trabajo de día y estudio de noche. La flexibilidad de IESAH fue perfecta para mí. Los profesores siempre estuvieron disponibles.',
    },
    {
        name: 'Laura Mejía',
        age: 42,
        city: 'Cali',
        image: '/testimonial-laura.png',
        quote:
            'Como mamá de dos hijos, necesitaba algo que se adaptara a mis tiempos. IESAH me permitió estudiar mientras cuidaba a mi familia.',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonios" className="bg-surface py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <ScrollAnimation>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2
                            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Lo que dicen nuestros{' '}
                            <span className="text-accent">estudiantes graduados</span>
                        </h2>
                        <p className="text-lg text-text-light">
                            Historias reales de personas que transformaron su vida con IESAH.
                        </p>
                    </div>
                </ScrollAnimation>

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <ScrollAnimation key={index} delay={index * 0.15}>
                            <div className="relative flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl">
                                {/* Quote Icon */}
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                                    <Quote size={20} className="text-accent" />
                                </div>

                                {/* Quote Text */}
                                <p className="mb-6 flex-1 text-base italic leading-relaxed text-text">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                                        <Image
                                            src={testimonial.image}
                                            alt={`Foto de ${testimonial.name}`}
                                            fill
                                            className="object-cover"
                                            sizes="56px"
                                        />
                                    </div>
                                    <div>
                                        <p
                                            className="text-sm font-bold text-primary"
                                            style={{ fontFamily: 'var(--font-heading)' }}
                                        >
                                            {testimonial.name}
                                        </p>
                                        <p className="text-sm text-text-light">
                                            {testimonial.age} años, {testimonial.city}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>

                <ScrollAnimation delay={0.4}>
                    <div className="mt-14 text-center">
                        <a
                            href="#inscripcion"
                            className="cursor-pointer inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-bold text-primary-dark shadow-lg shadow-accent/20 transition-all duration-200 hover:bg-accent-light hover:shadow-xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Únete a nuestros graduados
                        </a>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
