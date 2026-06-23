"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
    { label: "Projects", href: "#portfolio" },
    { label: "Studio", href: "#about" },
    { label: "Services", href: "#services" },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-10 py-5 transition-all duration-700">
                {/* Logo */}
                <a
                    href="#"
                    className="font-serif text-base md:text-lg tracking-wide text-[#F5F5F5] z-10 whitespace-nowrap"
                >
                    Designs by Shourya
                </a>

                {/* Center Nav – Desktop */}
                <AnimatePresence>
                    {scrolled ? (
                        <motion.nav
                            key="glass-nav"
                            initial={{ opacity: 0, y: -10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.96 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="hidden lg:flex items-center gap-8 px-8 py-3 rounded-full bg-[#121212]/60 backdrop-blur-xl border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_4px_30px_rgba(0,0,0,0.5)]"
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-xs font-sans font-normal tracking-[0.15em] uppercase text-[#9CA3AF] hover:text-[#F5F5F5] transition-colors duration-300"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </motion.nav>
                    ) : (
                        <nav key="transparent-nav" className="hidden lg:flex items-center gap-10">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-xs font-sans font-normal tracking-[0.15em] uppercase text-[#9CA3AF] hover:text-[#F5F5F5] transition-colors duration-300"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    )}
                </AnimatePresence>

                {/* CTA + Mobile Hamburger */}
                <div className="flex items-center gap-4 z-10">
                    <Button variant="outline" href="mailto:designsbyshouray@gmail.com" className="hidden lg:inline-flex text-xs py-2 px-5">
                        Inquire
                    </Button>
                    {/* Mobile hamburger */}
                    <button
                        className="lg:hidden flex flex-col gap-[5px] p-1"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className={cn("block w-6 h-px bg-[#F5F5F5] transition-all duration-300", menuOpen && "rotate-45 translate-y-[6px]")} />
                        <span className={cn("block w-6 h-px bg-[#F5F5F5] transition-all duration-300", menuOpen && "opacity-0")} />
                        <span className={cn("block w-6 h-px bg-[#F5F5F5] transition-all duration-300", menuOpen && "-rotate-45 -translate-y-[6px]")} />
                    </button>
                </div>
            </header>

            {/* Mobile menu overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 lg:hidden"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="font-serif text-3xl text-[#F5F5F5] hover:text-[#D4AF37] transition-colors duration-300"
                            >
                                {link.label}
                            </a>
                        ))}
                        <Button variant="outline" href="mailto:designsbyshouray@gmail.com">Inquire</Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
