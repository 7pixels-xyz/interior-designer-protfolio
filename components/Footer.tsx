"use client";

import { motion } from "motion/react";

const navLinks = ["Projects", "Studio", "Services"];

export default function Footer() {
    return (
        <footer id="about" className="border-t border-white/10 bg-[#0A0A0A] py-12 md:py-16 px-5 sm:px-6">
            <div className="max-w-6xl mx-auto">

                {/* About / CTA strip */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-14 max-w-2xl"
                >
                    <p className="text-xs font-sans font-normal tracking-[0.4em] uppercase text-[#D4AF37] mb-4">
                        About the Studio
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F5F5F5] mb-4 sm:mb-5 leading-snug">
                        Designs by Shourya
                    </h2>
                    <p className="font-sans font-light text-[#9CA3AF] text-sm leading-7">
                        Founded by Shouray Deol, Designs by Shourya brings passion and precision
                        to every interior. With a keen eye for detail and a love for blending
                        aesthetics with functionality, Shouray creates spaces that truly resonate
                        with each client&apos;s lifestyle. From modern minimalism to warm, inviting
                        interiors, the studio crafts environments where beauty meets purpose.
                    </p>
                </motion.div>

                {/* Contact + Nav grid */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                    {/* Contact info */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex flex-col gap-5"
                    >
                        <p className="text-xs font-sans font-normal tracking-[0.3em] uppercase text-[#9CA3AF] mb-1">
                            Get In Touch
                        </p>

                        {/* Email */}
                        <a
                            href="mailto:designsbyshouray@gmail.com"
                            className="group flex items-center gap-3 text-sm font-sans font-light text-[#F5F5F5] hover:text-[#D4AF37] transition-colors duration-300"
                        >
                            <span className="text-[#D4AF37]">✉</span>
                            <span>designsbyshouray@gmail.com</span>
                        </a>

                        {/* Phone */}
                        <a
                            href="tel:+919805600843"
                            className="group flex items-center gap-3 text-sm font-sans font-light text-[#F5F5F5] hover:text-[#D4AF37] transition-colors duration-300"
                        >
                            <span className="text-[#D4AF37]">☎</span>
                            <span>+91 98056 00843</span>
                        </a>

                        {/* Instagram */}
                        <a
                            href="https://www.instagram.com/designsbyshouray/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 text-sm font-sans font-light text-[#F5F5F5] hover:text-[#D4AF37] transition-colors duration-300"
                        >
                            <svg className="text-[#D4AF37]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                            </svg>
                            <span>@designsbyshouray</span>
                        </a>
                    </motion.div>

                    {/* Nav links */}
                    <motion.nav
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                        className="flex flex-col gap-4"
                    >
                        <p className="text-xs font-sans font-normal tracking-[0.3em] uppercase text-[#9CA3AF] mb-1">
                            Navigate
                        </p>
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="font-sans text-sm font-light text-[#9CA3AF] hover:text-[#F5F5F5] transition-colors duration-300"
                            >
                                {link}
                            </a>
                        ))}
                    </motion.nav>

                    {/* CTA block */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="flex flex-col gap-4"
                    >
                        <p className="text-xs font-sans font-normal tracking-[0.3em] uppercase text-[#9CA3AF] mb-1">
                            Start a Project
                        </p>
                        <a
                            href="mailto:designsbyshouray@gmail.com"
                            className="inline-flex items-center gap-3 px-7 py-3 rounded-full border border-[#D4AF37] text-[#D4AF37] text-sm font-normal tracking-[0.05em] uppercase hover:bg-[#D4AF37]/10 transition-all duration-300"
                        >
                            Inquire Now
                        </a>
                    </motion.div>
                </div>

                {/* Bottom bar */}
                <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div>
                        <p className="font-serif text-lg tracking-wide text-[#F5F5F5]">
                            Designs by Shourya
                        </p>
                        <p className="font-sans text-xs font-light text-[#9CA3AF]/60 mt-1">
                            Engineered for excellence.
                        </p>
                    </div>
                    <p className="font-sans text-xs font-light text-[#9CA3AF]/50 tracking-wide">
                        © {new Date().getFullYear()} Designs by Shourya. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
