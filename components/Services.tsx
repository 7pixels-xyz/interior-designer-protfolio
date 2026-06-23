"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";

const services = [
    {
        number: "01",
        label: "Residential",
        heading: "Curated Living Spaces",
        body: "We craft private residences that feel deeply personal — spaces where every surface, texture, and proportion has been deliberated thoughtfully. From modern minimalism to warm, inviting interiors, Designs by Shourya translates your vision into a living portrait of refinement and comfort.",
        image: "/service-residential.png",
        imageAlt: "Luxury bedroom with warm ambient lighting by Designs by Shourya",
    },
    {
        number: "02",
        label: "Commercial",
        heading: "Workspaces of Authority",
        body: "Your commercial environment is a physical declaration of your brand's ethos. We design offices, studios, and bespoke commercial spaces where aesthetics and functionality seamlessly blend — environments that perform as powerfully as they appear.",
        image: "/service-commercial.png",
        imageAlt: "Luxury executive office with floor-to-ceiling city views",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-16 md:py-24 px-5 sm:px-6 bg-[#0A0A0A]">
            <div className="max-w-6xl mx-auto">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 md:mb-20 text-center"
                >
                    <p className="text-xs font-sans font-normal tracking-[0.4em] uppercase text-[#9CA3AF] mb-4">
                        Our Expertise
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5]">
                        Aesthetics Meets Functionality
                    </h2>
                </motion.div>

                {/* Zig-zag service blocks */}
                <div className="flex flex-col gap-16 sm:gap-24 md:gap-36">
                    {services.map((service, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div
                                key={service.number}
                                className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-16 items-center`}
                            >
                                {/* Text block */}
                                <motion.div
                                    initial={{ opacity: 0, x: isEven ? -24 : 24 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="flex-1 flex flex-col justify-center"
                                >
                                    <p className="text-xs font-sans font-normal tracking-[0.35em] uppercase text-[#D4AF37] mb-5">
                                        {service.number} / {service.label}
                                    </p>
                                    <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F5F5F5] mb-4 sm:mb-5 leading-snug">
                                        {service.heading}
                                    </h3>
                                    <div className="w-12 border-t border-[#D4AF37]/50 mb-6" />
                                    <p className="font-sans font-light text-[#9CA3AF] leading-7 text-sm mb-8 max-w-md">
                                        {service.body}
                                    </p>
                                    <Button variant="outline" className="w-fit">
                                        View Process
                                    </Button>
                                </motion.div>

                                {/* Image block */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
                                    className="flex-1 w-full overflow-hidden rounded-xl will-change-transform"
                                >
                                    <div className="relative w-full aspect-video overflow-hidden rounded-xl group">
                                        <Image
                                            src={service.image}
                                            alt={service.imageAlt}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            quality={85}
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
