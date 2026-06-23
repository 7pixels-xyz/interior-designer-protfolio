"use client";

import Image from "next/image";
import { motion } from "motion/react";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import { ArrowUpRight } from "lucide-react";

const projects = [
    {
        title: "The Blackwood Residence",
        location: "Notting Hill, London",
        type: "Residential",
        image: "/portfolio-1.png",
        imageAlt: "Penthouse living room with marble fireplace and city views",
    },
    {
        title: "Éclat Dining",
        location: "Mayfair, London",
        type: "Hospitality",
        image: "/portfolio-2.png",
        imageAlt: "Candlelit dining room with sculptural chandelier",
    },
    {
        title: "The Onyx Sanctuary",
        location: "Palm Jumeirah, Dubai",
        type: "Residential",
        image: "/portfolio-3.png",
        imageAlt: "Dark luxury bathroom with stone freestanding bathtub",
    },
    {
        title: "Ashford Private Library",
        location: "Cotswolds, UK",
        type: "Residential",
        image: "/portfolio-4.png",
        imageAlt: "Dark luxury home library with rolling ladder",
    },
    {
        title: "Horizon Sky Lounge",
        location: "DIFC, Dubai",
        type: "Commercial",
        image: "/portfolio-5.png",
        imageAlt: "Rooftop terrace lounge overlooking city skyline",
    },
    {
        title: "Verdant Kitchen",
        location: "Chelsea, London",
        type: "Residential",
        image: "/portfolio-6.png",
        imageAlt: "Minimalist sage green Japandi kitchen",
    },
];

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-16 md:py-24 px-5 sm:px-6 bg-[#0A0A0A]">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-14 text-center"
                >
                    <p className="text-xs font-sans font-normal tracking-[0.4em] uppercase text-[#9CA3AF] mb-4">
                        Our Work
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5]">
                        Selected Works
                    </h2>
                </motion.div>

                {/* 3-column grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: (i % 3) * 0.1, ease: "easeOut" }}
                        >
                            <LiquidGlassCard className="group cursor-pointer hover:border-white/10 transition-all duration-500">
                                {/* 16:9 image */}
                                <div className="relative w-full aspect-video overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.imageAlt}
                                        fill
                                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] will-change-transform"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        quality={80}
                                    />
                                    {/* View overlay on hover */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0 flex items-center gap-2 bg-[#D4AF37] text-[#0A0A0A] px-4 py-2 rounded-full text-xs font-normal tracking-wider uppercase">
                                            View Project <ArrowUpRight size={14} />
                                        </div>
                                    </div>
                                </div>

                                {/* Card content */}
                                <div className="p-5">
                                    <h3 className="font-serif text-lg text-[#F5F5F5] mb-1 leading-snug">
                                        {project.title}
                                    </h3>
                                    <p className="font-sans text-xs font-light text-[#9CA3AF] tracking-wide">
                                        {project.location} &nbsp;·&nbsp; {project.type}
                                    </p>
                                </div>
                            </LiquidGlassCard>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="mt-14 flex justify-center"
                >
                    <a
                        href="#"
                        className="inline-flex items-center gap-3 font-sans text-sm font-normal tracking-[0.12em] uppercase text-[#D4AF37] hover:gap-5 transition-all duration-300 group"
                    >
                        View All Projects
                        <span className="w-8 h-px bg-[#D4AF37] inline-block transition-all duration-300 group-hover:w-12" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
