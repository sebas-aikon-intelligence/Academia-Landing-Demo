'use client';

import ScrollAnimation from './ScrollAnimation';
import { Smartphone, Clock, Users, FileText, BarChart3, MessageSquare } from 'lucide-react';

const benefits = [
    {
        icon: Smartphone,
        title: '100% Online',
        description:
            'Estudia desde cualquier dispositivo: celular, tablet o computador. Sin desplazamientos.',
    },
    {
        icon: Clock,
        title: 'A tu ritmo',
        description:
            'Tú decides cuándo y cuánto estudiar. Ideal para personas que trabajan o tienen familia.',
    },
    {
        icon: Users,
        title: 'Clases en vivo',
        description:
            'Profesores reales te acompañan en clases virtuales programadas para resolver tus dudas.',
    },
    {
        icon: FileText,
        title: 'Diploma oficial',
        description:
            'Tu título de bachiller es emitido por el Gobierno Nacional y válido para universidades, SENA y empleos.',
    },
    {
        icon: BarChart3,
        title: 'Preparación ICFES',
        description:
            'Te preparamos con simulacros y material de estudio para obtener un excelente puntaje en tu prueba Saber 11.',
    },
    {
        icon: MessageSquare,
        title: 'Acompañamiento constante',
        description:
            'Tutores disponibles para guiarte en cada paso de tu proceso académico.',
    },
];

export default function Benefits() {
    return (
        <section id="beneficios" className="bg-surface py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <ScrollAnimation>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2
                            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            ¿Por qué estudiar en IESAH?
                        </h2>
                        <p className="text-lg text-text-light">
                            Te ofrecemos las herramientas y el acompañamiento para que logres tu diploma sin salir de casa.
                        </p>
                    </div>
                </ScrollAnimation>

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {benefits.map((benefit, index) => (
                        <ScrollAnimation key={index} delay={index * 0.1}>
                            <div className="group h-full rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                                    <benefit.icon size={28} />
                                </div>
                                <h3
                                    className="mb-3 text-xl font-bold text-primary"
                                    style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                    {benefit.title}
                                </h3>
                                <p className="text-base leading-relaxed text-text-light">
                                    {benefit.description}
                                </p>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>

                <ScrollAnimation delay={0.5}>
                    <div className="mt-14 text-center">
                        <a
                            href="#inscripcion"
                            className="cursor-pointer inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-bold text-primary-dark shadow-lg shadow-accent/20 transition-all duration-200 hover:bg-accent-light hover:shadow-xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            ¡Quiero inscribirme!
                        </a>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
