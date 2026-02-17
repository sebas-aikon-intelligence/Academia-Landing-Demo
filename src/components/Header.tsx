'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { href: '#beneficios', label: 'Beneficios' },
    { href: '#como-funciona', label: 'Cómo funciona' },
    { href: '#testimonios', label: 'Testimonios' },
    { href: '#faq', label: 'Preguntas frecuentes' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg'
                : 'bg-transparent'
                }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between sm:h-20">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 cursor-pointer">
                        <img
                            src="https://iesah.com/pluginfile.php/1/theme_academi/logo/1770138152/logo_iesah.jpg"
                            alt="IESAH - Institución Educativa San Agustín de Hipona"
                            className="h-10 w-auto sm:h-12"
                        />
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`cursor-pointer text-sm font-medium transition-colors duration-200 ${isScrolled ? 'text-primary hover:text-secondary' : 'text-white hover:text-accent'}`}
                                style={{ fontFamily: 'var(--font-heading)' }}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#inscripcion"
                            className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-200 hover:shadow-lg ${isScrolled ? 'bg-accent text-primary-dark hover:bg-accent-light' : 'border-2 border-white text-white hover:bg-white/10'}`}
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Inscríbete
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={`cursor-pointer rounded-lg p-2 transition-colors md:hidden ${isScrolled ? 'text-primary hover:bg-surface' : 'text-white hover:bg-white/10'}`}
                        aria-label="Abrir menú"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-gray-100 bg-white md:hidden"
                    >
                        <nav className="flex flex-col gap-1 px-4 py-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="cursor-pointer rounded-lg px-4 py-3 text-sm font-medium text-text transition-colors hover:bg-surface hover:text-secondary"
                                    style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#inscripcion"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mt-2 cursor-pointer rounded-full bg-accent px-6 py-3 text-center text-sm font-bold text-primary-dark transition-all hover:bg-accent-light"
                                style={{ fontFamily: 'var(--font-heading)' }}
                            >
                                ¡Inscríbete Ahora!
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
