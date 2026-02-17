'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollAnimation from './ScrollAnimation';
import { Send, MessageCircle, Loader2 } from 'lucide-react';

export default function CTAFinal() {
    const [formData, setFormData] = useState({
        nombre: '',
        celular: '',
        ciudad: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Build WhatsApp message with form data
        const message = `Hola, quiero inscribirme en el programa de bachillerato virtual.%0A%0ANombre: ${formData.nombre}%0ACelular: ${formData.celular}%0ACiudad: ${formData.ciudad}`;
        const whatsappUrl = `https://wa.me/573224649800?text=${message}`;

        // Small delay for UX feedback
        await new Promise((resolve) => setTimeout(resolve, 800));
        setIsSubmitting(false);
        setIsSubmitted(true);

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        // Reset form after a bit
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ nombre: '', celular: '', ciudad: '' });
        }, 3000);
    };

    return (
        <section
            id="inscripcion"
            className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary py-20 sm:py-28"
        >
            {/* Decorative elements */}
            <div className="absolute inset-0">
                <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-secondary/10 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <ScrollAnimation>
                    <div className="text-center">
                        <h2
                            className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            No dejes pasar más tiempo.{' '}
                            <span className="text-accent">Tu futuro comienza hoy.</span>
                        </h2>
                        <p className="mx-auto mb-12 max-w-2xl text-lg text-white/80">
                            Únete a cientos de colombianos que ya obtuvieron su diploma de
                            bachiller con IESAH.
                        </p>
                    </div>
                </ScrollAnimation>

                <ScrollAnimation delay={0.2}>
                    <div className="mx-auto max-w-lg rounded-3xl bg-white/10 p-8 backdrop-blur-md sm:p-10">
                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="py-8 text-center"
                            >
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp/20">
                                    <MessageCircle size={32} className="text-whatsapp" />
                                </div>
                                <h3
                                    className="mb-2 text-xl font-bold text-white"
                                    style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                    ¡Registro exitoso!
                                </h3>
                                <p className="text-white/80">
                                    Te estamos redirigiendo a WhatsApp para completar tu inscripción.
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="nombre"
                                        className="mb-2 block text-sm font-medium text-white/90"
                                    >
                                        Nombre completo
                                    </label>
                                    <input
                                        type="text"
                                        id="nombre"
                                        required
                                        value={formData.nombre}
                                        onChange={(e) =>
                                            setFormData({ ...formData, nombre: e.target.value })
                                        }
                                        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                                        placeholder="Tu nombre completo"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="celular"
                                        className="mb-2 block text-sm font-medium text-white/90"
                                    >
                                        Número de celular (WhatsApp)
                                    </label>
                                    <input
                                        type="tel"
                                        id="celular"
                                        required
                                        value={formData.celular}
                                        onChange={(e) =>
                                            setFormData({ ...formData, celular: e.target.value })
                                        }
                                        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                                        placeholder="Ej: 322 4649800"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="ciudad"
                                        className="mb-2 block text-sm font-medium text-white/90"
                                    >
                                        Ciudad
                                    </label>
                                    <input
                                        type="text"
                                        id="ciudad"
                                        required
                                        value={formData.ciudad}
                                        onChange={(e) =>
                                            setFormData({ ...formData, ciudad: e.target.value })
                                        }
                                        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                                        placeholder="Ej: Bogotá"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent py-4 text-lg font-bold text-primary-dark shadow-xl shadow-accent/30 transition-colors duration-200 hover:bg-accent-light disabled:opacity-70 disabled:cursor-not-allowed"
                                    style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                    {isSubmitting ? (
                                        <Loader2 size={20} className="animate-spin" />
                                    ) : (
                                        <Send size={20} />
                                    )}
                                    {isSubmitting ? 'Enviando...' : '¡QUIERO INSCRIBIRME!'}
                                </motion.button>
                            </form>
                        )}

                        <div className="mt-6 text-center">
                            <span className="text-sm text-white/60">
                                ¿Tienes dudas?{' '}
                            </span>
                            <a
                                href="https://wa.me/573224649800?text=Hola,%20quiero%20información%20sobre%20el%20programa%20de%20bachillerato%20virtual"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-whatsapp transition-colors hover:text-whatsapp/80"
                            >
                                <MessageCircle size={14} />
                                Escríbenos por WhatsApp
                            </a>
                        </div>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
