'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollAnimation from './ScrollAnimation';
import { ChevronDown } from 'lucide-react';

const faqs = [
    {
        question: '¿Cuáles son los requisitos para inscribirme?',
        answer:
            'Solo necesitas tener 16 años cumplidos (o cumplirlos antes de graduarte), documento de identidad y ganas de terminar tu bachillerato. No importa cuántos años hayas dejado de estudiar.',
    },
    {
        question: '¿El diploma es válido y legal?',
        answer:
            'Sí. El diploma de bachiller que obtienes es emitido por el Gobierno Nacional a través del ICFES y es válido para entrar a cualquier universidad, al SENA o para cualquier empleo en Colombia y el exterior (puede apostillarse).',
    },
    {
        question: '¿Cuánto tiempo toma terminar el bachillerato?',
        answer:
            'Depende de tu dedicación. Puedes avanzar a tu ritmo. Muchos estudiantes completan el programa en 6 meses con dedicación constante.',
    },
    {
        question: '¿Necesito presentar el examen ICFES?',
        answer:
            'Sí, para obtener tu diploma de bachiller por validación debes presentar y aprobar el examen Saber 11 del ICFES (se presenta en marzo o agosto de cada año). Te preparamos con simulacros y material de estudio.',
    },
    {
        question: '¿Qué pasa si tengo dudas durante el estudio?',
        answer:
            'Contamos con clases en vivo programadas con profesores y también tutores disponibles por WhatsApp y correo para resolver cualquier inquietud.',
    },
    {
        question: '¿Cuánto cuesta el programa?',
        answer:
            'Contáctanos para conocer los planes de pago disponibles. Tenemos opciones flexibles que se adaptan a tu presupuesto. Escríbenos por WhatsApp para recibir información detallada.',
    },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 last:border-b-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:text-secondary"
            >
                <span
                    className="text-base font-semibold text-text sm:text-lg"
                    style={{ fontFamily: 'var(--font-heading)' }}
                >
                    {faq.question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="shrink-0 text-secondary"
                >
                    <ChevronDown size={20} />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-base leading-relaxed text-text-light">
                            {faq.answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function FAQ() {
    return (
        <section id="faq" className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                <ScrollAnimation>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2
                            className="mb-4 text-3xl font-bold text-primary sm:text-4xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Preguntas frecuentes
                        </h2>
                        <p className="text-lg text-text-light">
                            Resolvemos tus dudas para que puedas tomar la mejor decisión.
                        </p>
                    </div>
                </ScrollAnimation>

                <div className="mt-12 rounded-2xl bg-surface p-6 sm:p-8">
                    {faqs.map((faq, index) => (
                        <ScrollAnimation key={index} delay={index * 0.08}>
                            <FAQItem faq={faq} index={index} />
                        </ScrollAnimation>
                    ))}
                </div>
            </div>
        </section>
    );
}
