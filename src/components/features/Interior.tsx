"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SPACES = [
    {
        name: "白木のカウンター",
        description: "店主の包丁さばきを目の前で愉しめる、特等席。一枚板の檜（ひのき）の香りが、心地よい緊張感を和らげます。",
        image: "/assets/images/interior-counter.png",
        type: "Counter",
    },
    {
        name: "個室「静寂」",
        description: "坪庭を望む、堀りごたつ式の完全個室。ご接待や記念日など、大切な方とのお食事に最適です。",
        image: "/assets/images/interior-private.png",
        type: "Private Room",
    },
];

export function Interior() {
    return (
        <section id="interior" className="py-24 md:py-40 bg-bg-secondary relative">
            <div className="container mx-auto px-6">
                <SectionTitle title="空間と誂え" subtitle="Interior" className="mb-16" />

                <div className="grid grid-cols-1 gap-24">
                    {SPACES.map((space, index) => (
                        <div
                            key={space.name}
                            className={cn(
                                "flex flex-col md:flex-row gap-8 md:gap-16 items-center",
                                index % 2 === 1 ? "md:flex-row-reverse" : ""
                            )}
                        >
                            <div className="w-full md:w-3/5 aspect-[4/3] relative shadow-lg overflow-hidden group">
                                <Image
                                    src={space.image}
                                    alt={space.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="w-full md:w-2/5 flex flex-col items-start md:items-start text-left md:text-left">
                                <span className="text-brand-gold font-serif-en tracking-widest text-sm mb-2">{space.type}</span>
                                <h3 className="text-2xl font-serif-jp text-text-primary mb-6 border-b border-border-light pb-4 w-full">
                                    {space.name}
                                </h3>
                                <p className="font-serif-jp text-text-primary leading-loose">
                                    {space.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
