'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MessageCircle, CheckCircle, Monitor, Award, Users, Video } from 'lucide-react';

const badges = [
    { icon: Monitor, label: '100% Virtual' },
    { icon: Award, label: 'Diploma Oficial' },
    { icon: Users, label: '+500 Graduados' },
    { icon: Video, label: 'Clases en Vivo' },
];

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary pt-20">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/5 blur-2xl" />
            </div>

            <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="flex-1 text-center lg:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm"
                    >
                        <CheckCircle size={16} className="text-accent" />
                        Aprobado por el Ministerio de Educación
                    </motion.div>

                    <h1
                        className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
                        style={{ fontFamily: 'var(--font-heading)' }}
                    >
                        Termina tu bachillerato{' '}
                        <span className="text-accent">100% online</span>, a tu ritmo,
                        desde casa
                    </h1>

                    <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl mx-auto lg:mx-0">
                        Clases virtuales en vivo con profesores reales. Diploma oficial
                        válido en Colombia y el mundo.
                    </p>

                    <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                        <motion.a
                            href="#inscripcion"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="cursor-pointer inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-lg font-bold text-primary-dark shadow-xl shadow-accent/30 transition-colors duration-200 hover:bg-accent-light"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            ¡INSCRÍBETE AHORA!
                        </motion.a>

                        <motion.a
                            href="https://wa.me/573224649800?text=Hola,%20quiero%20información%20sobre%20el%20programa%20de%20bachillerato%20virtual"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-whatsapp-dark"
                        >
                            <MessageCircle size={20} />
                            Hablar con un asesor
                        </motion.a>
                    </div>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="relative flex-1"
                >
                    <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl lg:max-w-lg">
                        <Image
                            src="/hero-student.png"
                            alt="Estudiante feliz estudiando desde casa con su laptop"
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                    {/* Floating badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="absolute -bottom-4 -left-4 rounded-2xl bg-white px-5 py-3 shadow-xl sm:-bottom-6 sm:-left-6"
                    >
                        <p className="text-sm font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                            🎓 +500 Graduados
                        </p>
                        <p className="text-xs text-text-light">en toda Colombia</p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Badge Strip */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="relative border-t border-white/10 bg-white/5 backdrop-blur-sm"
            >
                <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-4 sm:gap-8">
                    {badges.map((badge, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center gap-3 text-white"
                        >
                            <badge.icon size={20} className="text-accent" />
                            <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                                {badge.label}
                            </span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
