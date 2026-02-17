'use client';

import ScrollAnimation from './ScrollAnimation';
import { Target, Briefcase, Home, Globe, TrendingUp, GraduationCap } from 'lucide-react';

const audiences = [
    {
        icon: Target,
        text: 'Dejaste el colegio y quieres retomar tus estudios',
    },
    {
        icon: Briefcase,
        text: 'Trabajas y no tienes tiempo para estudiar de forma presencial',
    },
    {
        icon: Home,
        text: 'Prefieres estudiar desde la comodidad de tu casa',
    },
    {
        icon: Globe,
        text: 'Vives fuera de Colombia o en zonas sin acceso a educación presencial',
    },
    {
        icon: TrendingUp,
        text: 'Necesitas el título de bachiller para conseguir un mejor empleo',
    },
    {
        icon: GraduationCap,
        text: 'Quieres entrar a la universidad o al SENA',
    },
];

export default function Audience() {
    return (
        <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <ScrollAnimation>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2
                            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Este programa es para ti si...
                        </h2>
                        <p className="text-lg text-text-light">
                            No importa tu edad, ubicación o situación. IESAH se adapta a tu vida.
                        </p>
                    </div>
                </ScrollAnimation>

                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {audiences.map((item, index) => (
                        <ScrollAnimation key={index} delay={index * 0.1}>
                            <div className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-secondary/30 hover:shadow-lg cursor-pointer">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                                    <item.icon size={24} />
                                </div>
                                <p className="text-base font-medium leading-relaxed text-text">
                                    {item.text}
                                </p>
                            </div>
                        </ScrollAnimation>
                    ))}
                </div>

                <ScrollAnimation delay={0.4}>
                    <div className="mt-12 text-center">
                        <a
                            href="#inscripcion"
                            className="cursor-pointer inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-bold text-primary-dark shadow-lg shadow-accent/20 transition-all duration-200 hover:bg-accent-light hover:shadow-xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Comienza tu inscripción ahora
                        </a>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
