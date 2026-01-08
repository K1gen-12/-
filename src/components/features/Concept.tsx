"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { motion } from "framer-motion";
import Image from "next/image";

export function Concept() {
    return (
        <section id="concept" className="py-24 md:py-40 bg-bg-secondary relative overflow-hidden">
            {/* Background Decor (Circle) */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-60 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start">

                    {/* Left: Title & Text (Vertical on Desktop) */}
                    <div className="flex-1 order-2 md:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <SectionTitle title="お祝い・おもてなし" subtitle="Hospitality" className="mb-8" />

                            <div className="flex flex-col md:flex-row-reverse gap-8 text-text-primary leading-loose tracking-wide">
                                <p className="md:text-vertical text-lg font-serif-jp">
                                    ハレの日を彩る、一期一会の味わい。<br className="hidden md:block" />
                                    お顔合わせ、ご長寿のお祝い、そして法要。<br className="hidden md:block" />
                                    なごみでは、人生の節目に寄り添うお料理をご用意しております。
                                </p>
                                <p className="md:text-vertical text-lg font-serif-jp text-text-secondary md:mt-12">
                                    毎朝市場で厳選した旬の魚介と、<br className="hidden md:block" />
                                    契約農家から届く新鮮な野菜を使用。<br className="hidden md:block" />
                                    出汁は、北海道産真昆布と枕崎産本枯節から<br className="hidden md:block" />
                                    丁寧に引く一番出汁のみを使用しています。
                                </p>
                                <p className="md:text-vertical text-lg font-serif-jp mt-8 md:mt-24 font-bold">
                                    「心づくしのおもてなし」で、<br className="hidden md:block" />
                                    記憶に残るひとときをお届けします。
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Image (Asymmetric) */}
                    <div className="flex-1 order-1 md:order-2 w-full">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative w-full aspect-[3/4] md:aspect-[4/5] max-w-md mx-auto md:ml-0 shadow-2xl"
                        >
                            <Image
                                src="/assets/images/hero.png" // Reusing hero for now, ideally unique concept image
                                alt="Chef preparing food"
                                fill
                                className="object-cover grayscale-[20%]"
                            />
                            {/* Image Decor */}
                            <div className="absolute -bottom-6 -right-6 w-full h-full border border-brand-gold opacity-30 -z-10" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
