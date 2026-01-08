"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setIsOpen(false);
        const element = document.querySelector(href);
        if (element) {
            window.scrollTo({
                top: element.getBoundingClientRect().top + window.scrollY - 80, // Offset for header
                behavior: "smooth",
            });
        }
    };

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
                    scrolled
                        ? "bg-bg-primary/95 backdrop-blur-md shadow-sm py-2 h-20"
                        : "bg-transparent py-4 h-24"
                )}
            >
                <div className="container mx-auto px-4 h-full flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="z-50 relative group">
                        <h1 className={cn(
                            "font-serif-jp font-bold text-text-primary transition-all duration-300",
                            scrolled ? "text-2xl" : "text-3xl"
                        )}>
                            {SITE_CONFIG.name}
                        </h1>
                        {!scrolled && (
                            <span className="block text-xs font-serif-jp text-text-secondary mt-1 tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                                {SITE_CONFIG.description}
                            </span>
                        )}
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {NAV_ITEMS.map((item) => (
                            <button
                                key={item.label}
                                onClick={() => handleNavClick(item.href)}
                                className="text-text-primary hover:text-brand-gold font-serif-jp tracking-widest text-sm transition-colors py-2 relative group"
                            >
                                {item.label}
                                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
                            </button>
                        ))}
                        <Button
                            variant="primary"
                            onClick={() => handleNavClick("#access")}
                            className="ml-4"
                        >
                            ご予約
                        </Button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden z-50 p-2 text-text-primary"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
                    </button>
                </div>
            </header>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed inset-0 z-30 bg-bg-primary md:hidden flex flex-col items-center justify-center gap-8"
                    >
                        <div className="flex flex-col gap-6 items-center w-full px-8">
                            {NAV_ITEMS.map((item, i) => (
                                <motion.button
                                    key={item.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                    onClick={() => handleNavClick(item.href)}
                                    className="font-serif-jp text-2xl text-text-primary tracking-widest w-full text-center py-4 border-b border-border-light"
                                >
                                    {item.label}
                                </motion.button>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="mt-8 w-full"
                            >
                                <Button fullWidth onClick={() => handleNavClick("#access")}>
                                    ご予約
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
