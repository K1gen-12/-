import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="bg-bg-dark text-text-inverse py-16">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center md:items-start justify-between gap-12">

                {/* Logo & Address */}
                <div className="flex flex-col items-center md:items-start space-y-4">
                    <h2 className="text-2xl font-serif-jp">{SITE_CONFIG.name}</h2>
                    <div className="text-sm font-sans text-gray-400 space-y-1 text-center md:text-left">
                        <p>{SITE_CONFIG.address}</p>
                        <p className="font-serif-en tracking-widest">{SITE_CONFIG.phone}</p>
                    </div>
                </div>

                {/* Hours */}
                <div className="flex flex-col items-center md:items-start space-y-2">
                    <h3 className="text-sm font-bold text-gray-400 mb-2">営業時間</h3>
                    <div className="text-sm space-y-1 text-center md:text-left">
                        <p>昼の部：{SITE_CONFIG.hours.lunch}</p>
                        <p>夜の部：{SITE_CONFIG.hours.dinner}</p>
                        <p className="text-gray-500 mt-2">定休日：{SITE_CONFIG.closed}</p>
                    </div>
                </div>

                {/* Social / Links (Placeholder) */}
                <div className="flex gap-4">
                    <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors">
                        Instagram
                    </a>
                    <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors">
                        TableCheck
                    </a>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-600 font-serif-en">
                © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </div>
        </footer>
    );
}
