import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-primary-dark py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Logo & Description */}
                    <div>
                        <img
                            src="https://iesah.com/pluginfile.php/1/theme_academi/logo/1770138152/logo_iesah.jpg"
                            alt="IESAH Logo"
                            className="mb-4 h-12 w-auto brightness-0 invert"
                        />
                        <p className="max-w-xs text-sm leading-relaxed text-white/60">
                            Institución Educativa San Agustín de Hipona. Programa de validación de bachillerato 100% online aprobado por el Ministerio de Educación Nacional.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3
                            className="mb-4 text-sm font-bold uppercase tracking-wider text-accent"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Contacto
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="tel:+573224649800"
                                    className="flex cursor-pointer items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    <Phone size={16} className="shrink-0 text-secondary" />
                                    +57 322 4649800
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:info@iesah.com"
                                    className="flex cursor-pointer items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    <Mail size={16} className="shrink-0 text-secondary" />
                                    info@iesah.com
                                </a>
                            </li>
                            <li>
                                <span className="flex items-center gap-3 text-sm text-white/70">
                                    <MapPin size={16} className="shrink-0 text-secondary" />
                                    Bogotá, Colombia
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3
                            className="mb-4 text-sm font-bold uppercase tracking-wider text-accent"
                            style={{ fontFamily: 'var(--font-heading)' }}
                        >
                            Legal
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="#"
                                    className="cursor-pointer text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    Política de privacidad
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="cursor-pointer text-sm text-white/70 transition-colors hover:text-white"
                                >
                                    Términos y condiciones
                                </a>
                            </li>
                        </ul>
                        <p className="mt-6 text-xs text-white/40">
                            Título de bachiller emitido por el ICFES — Gobierno de Colombia
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-white/10 pt-8 text-center">
                    <p className="text-sm text-white/50">
                        © {new Date().getFullYear()} Institución Educativa San Agustín de Hipona. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
