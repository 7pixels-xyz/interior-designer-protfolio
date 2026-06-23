"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";

export default function Hero() {
    return (
        <section className="relative w-full bg-[#0A0A0A] overflow-hidden">
            {/*
        Mobile: full-screen height so image fills the viewport properly.
        Desktop (md+): strict 16:9 aspect ratio as designed.
      */}
            <div className="relative w-full min-h-[88svh] md:min-h-0 md:aspect-video overflow-hidden">
                <motion.div
                    className="absolute inset-0 will-change-transform"
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1.0 }}
                    transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <Image
                        src="/hero.png"
                        alt="Designs by Shourya – Luxury living room with panoramic views"
                        fill
                        className="object-cover object-center"
                        priority
                        quality={90}
                        sizes="100vw"
                    />
                </motion.div>

                {/* Dark gradient overlay — bottom fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent pointer-events-none" />
                {/* Dark gradient overlay — top fade for header readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-transparent to-transparent pointer-events-none" />

                {/* Centered content overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-5 sm:px-8 text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                        className="text-[10px] sm:text-xs font-sans font-normal uppercase tracking-[0.3em] text-[#D4AF37] mb-4 sm:mb-6"
                    >
                        Designs by Shourya · Founded by Shouray Deol
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
                        className="font-serif text-[2.2rem] sm:text-5xl md:text-6xl lg:text-8xl xl:text-[6.5rem] text-[#F5F5F5] leading-tight tracking-tight max-w-xs sm:max-w-2xl md:max-w-5xl"
                    >
                        Where Beauty Meets Purpose
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
                        className="mt-4 sm:mt-6 font-sans font-light text-sm md:text-base lg:text-lg text-[#9CA3AF] max-w-[280px] sm:max-w-md md:max-w-xl leading-relaxed"
                    >
                        Passion and precision in every interior — crafting spaces that truly resonate with your lifestyle.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.15, ease: "easeOut" }}
                        className="mt-7 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
                    >
                        <Button variant="solid" href="#portfolio">
                            View Our Work
                        </Button>
                        <Button variant="ghost" href="#services">
                            Our Services
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
