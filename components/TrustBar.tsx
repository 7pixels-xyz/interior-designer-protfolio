"use client";

import { motion } from "motion/react";

const publications = [
    "ARCHITECTURAL DIGEST",
    "VOGUE LIVING",
    "DEZEEN",
    "WALLPAPER*",
    "AD PRO",
];

export default function TrustBar() {
    return (
        <section className="py-8 md:py-12 px-5 sm:px-6 border-t border-b border-white/5 overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-xs font-sans font-normal tracking-[0.4em] uppercase text-[#9CA3AF]"
                >
                    Featured In
                </motion.p>
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
                    {publications.map((pub, i) => (
                        <motion.span
                            key={pub}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                            className="font-sans text-xs md:text-sm font-light tracking-[0.25em] uppercase text-[#9CA3AF]/50 hover:text-[#9CA3AF]/80 transition-colors duration-300 cursor-default select-none"
                        >
                            {pub}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
}
