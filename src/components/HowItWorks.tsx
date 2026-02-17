'use client';

import ScrollAnimation from './ScrollAnimation';
import { ClipboardEdit, MonitorPlay, BookOpen, GraduationCap } from 'lucide-react';

const steps = [
    {
        icon: ClipboardEdit,
        number: '01',
        title: 'Inscríbete',
        description:
            'Completa el formulario de inscripción con tus datos básicos. Un asesor te contactará en menos de 24 horas.',
    },
    {
        icon: MonitorPlay,
        number: '02',
        title: 'Accede a la plataforma',
        description:
            'Recibe tus credenciales para ingresar a nuestra aula virtual con todos los materiales de estudio.',
    },
    {
        icon: BookOpen,
        number: '03',
        title: 'Estudia a tu ritmo',
        description:
            'Avanza en los módulos con clases grabadas, material descargable y clases en vivo con profesores.',
    },
    {
        icon: GraduationCap,
        number: '04',
        title: 'Obtén tu diploma',
        description:
            'Una vez completes el programa y presentes la prueba ICFES, recibirás tu diploma oficial de bachiller.',
    },
];

export default function HowItWorks() {
    return (
        <section id="como-funciona" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <ScrollAnimation>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2
                            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Tu camino hacia el diploma en{' '}
                            <span className="text-accent">4 simples pasos</span>
                        </h2>
                        <p className="text-lg text-text-light">
                            Un proceso simple y guiado para que obtengas tu título de bachiller.
                        </p>
                    </div>
                </ScrollAnimation>

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <ScrollAnimation key={index} delay={index * 0.15}>
                            <div className="relative flex flex-col items-center text-center">
                                {/* Connector Line (desktop) */}
                                {index < steps.length - 1 && (
                                    <div className="absolute right-0 top-12 hidden h-0.5 w-full translate-x-1/2 bg-gradient-to-r from-secondary/40 to-secondary/10 lg:block" />
                                )}

                                {/* Step Number + Icon */}
                                <div className="relative mb-6">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-primary-light text-white shadow-xl shadow-primary/20">
                                        <step.icon size={36} />
                                    </div>
                                    <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary-dark shadow-md" style={{ fontFamily: 'var(--font-heading)' }}>
                                        {step.number}
                                    </div>
                                </div>

                                <h3
                                    className="mb-3 text-lg font-bold text-primary"
                                    style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-text-light">
                                    {step.description}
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
                            Iniciar mi inscripción ahora
                        </a>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
