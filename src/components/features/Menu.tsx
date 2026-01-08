"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type MenuItem = {
    id: string;
    name: string;
    price: string;
    description: string;
    category: "lunch" | "dinner" | "drinks";
    image: string;
};

const MENU_ITEMS: MenuItem[] = [
    // Lunch
    {
        id: "l1",
        name: "季節の松花堂弁当",
        price: "3,800円",
        description: "旬の食材を少しずつ、彩り豊かに詰め込みました。お造り、天ぷら、煮物など、なごみの味を凝縮した人気のランチです。",
        category: "lunch",
        image: "/assets/images/menu-lunch.png",
    },
    {
        id: "l2",
        name: "特選海鮮丼",
        price: "2,500円",
        description: "毎朝市場から直送される新鮮な魚介を贅沢に使用。特製の胡麻醤油でお召し上がりください。",
        category: "lunch",
        image: "/assets/images/menu-lunch.png", // Reusing for demo
    },
    // Dinner
    {
        id: "d1",
        name: "季節の会席「なごみ」",
        price: "12,000円",
        description: "先付から甘味まで、全9品のスタンダードコース。四季の移ろいを皿の上に表現いたします。",
        category: "dinner",
        image: "/assets/images/menu-course.png",
    },
    {
        id: "d2",
        name: "特選和牛会席",
        price: "18,000円",
        description: "メインに厳選黒毛和牛の炭火焼きをご用意。とろけるような脂の甘みと、肉の旨味をご堪能ください。",
        category: "dinner",
        image: "/assets/images/menu-course.png",
    },
    // Drinks
    {
        id: "dr1",
        name: "日本酒ペアリング (3種)",
        price: "2,500円",
        description: "お料理に合わせて、利き酒師が厳選した日本酒を3種類ご提供いたします。",
        category: "drinks",
        image: "/assets/images/menu-sake.png",
    },
    {
        id: "dr2",
        name: "季節の果実酒",
        price: "800円〜",
        description: "自家製の梅酒や、旬の柑橘を使った果実酒など、女性にも人気のお飲み物です。",
        category: "drinks",
        image: "/assets/images/menu-sake.png",
    },
];

const TABS = [
    { id: "lunch", label: "昼の部" },
    { id: "dinner", label: "夜の部" },
    { id: "drinks", label: "お飲み物" },
] as const;

export function Menu() {
    const [activeTab, setActiveTab] = useState<"lunch" | "dinner" | "drinks">("lunch");
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

    const filteredItems = MENU_ITEMS.filter((item) => item.category === activeTab);

    return (
        <section id="menu" className="py-24 md:py-40 bg-bg-primary relative">
            <div className="container mx-auto px-6">
                <SectionTitle title="お品書き" subtitle="Menu" className="mb-16" />

                {/* Tabs */}
                <div className="flex justify-center mb-16 space-x-8 md:space-x-16 border-b border-border-light pb-4">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={cn(
                                "pb-4 text-lg font-serif-jp tracking-widest transition-colors relative",
                                activeTab === tab.id
                                    ? "text-brand-gold"
                                    : "text-text-secondary hover:text-text-primary"
                            )}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
                >
                    {filteredItems.map((item) => (
                        <motion.div
                            key={item.id}
                            layoutId={`card-${item.id}`}
                            onClick={() => setSelectedItem(item)}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden aspect-[16/9] mb-6 shadow-md">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                            </div>
                            <div className="flex justify-between items-baseline border-b border-dashed border-border-light pb-2 mb-3">
                                <h3 className="text-xl font-serif-jp text-text-primary">{item.name}</h3>
                                <span className="text-lg font-serif-en text-brand-gold tracking-wide">
                                    {item.price}
                                </span>
                            </div>
                            <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="mt-16 text-center">
                    <p className="text-xs text-text-muted mb-8">※表示価格は全て税込み・サービス料込みの価格です。写真はイメージです。</p>
                    <Button variant="outline" onClick={() => { }}>
                        WEB予約はこちら
                    </Button>
                </div>
            </div>

            {/* Detail Modal */}
            <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
                {selectedItem && (
                    <div className="bg-bg-primary p-0 md:flex max-w-4xl w-full bg-white shadow-xl overflow-hidden">
                        <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto">
                            <Image
                                src={selectedItem.image}
                                alt={selectedItem.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-8 md:w-1/2 flex flex-col justify-center bg-bg-primary">
                            <h3 className="text-2xl font-serif-jp mb-2 text-text-primary">{selectedItem.name}</h3>
                            <div className="w-12 h-0.5 bg-brand-gold mb-6" />
                            <p className="text-text-primary leading-loose mb-8 font-serif-jp">
                                {selectedItem.description}
                            </p>
                            <div className="mt-auto flex justify-between items-baseline">
                                <span className="text-text-muted text-sm">価格</span>
                                <span className="text-2xl font-serif-en text-brand-gold">{selectedItem.price}</span>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </section>
    );
}
