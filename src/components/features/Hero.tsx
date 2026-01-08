"use client";

import { motion } from "framer-motion";
import { NewsList } from "./NewsList";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative w-full overflow-hidden flex flex-col md:block md:h-screen" id="hero">
            {/* Mobile: Image Area Wrapper */}
            <div className="relative h-[85vh] w-full md:absolute md:inset-0 md:h-full">
                <Image
                    src="/assets/images/hero.png"
                    alt="Seasonal Kaiseki Cuisine"
                    fill
                    className="object-cover object-center"
                    priority
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/30 md:bg-black/20" />

                {/* Catchphrase - Centered in the Image Area */}
                <div className="absolute inset-0 flex items-center justify-center md:items-center md:container md:mx-auto md:justify-start md:px-6 md:pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-white text-vertical md:ml-20 lg:ml-32 drop-shadow-lg"
                    >
                        <h2 className="text-4xl md:text-6xl font-serif-jp font-bold tracking-[0.2em] leading-loose whitespace-nowrap h-[400px]">
                            四季を味わう、<br />
                            <span className="mt-8 block">大人の隠れ家。</span>
                        </h2>
                    </motion.div>
                </div>
            </div>

            {/* News List - Flow on Mobile, Absolute on Desktop */}
            <div className="relative z-10 w-full bg-bg-primary md:bg-transparent md:absolute md:bottom-20 md:right-0 md:w-auto md:pointer-events-none py-8 md:py-0">
                <div className="container mx-auto px-4 md:px-6 flex justify-center md:justify-end">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                        className="w-full max-w-md md:w-auto md:pointer-events-auto"
                    >
                        {/* Card style on both mobile and desktop */}
                        <NewsList className="w-full bg-white/90 backdrop-blur-sm border border-border-light shadow-sm" />
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator - Desktop Only */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce hidden md:block">
                <span className="text-xs font-serif-en tracking-widest">SCROLL</span>
            </div>
        </section>
    );
}
