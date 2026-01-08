import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";
import { MapPin, Phone, Clock, Calendar } from "lucide-react";

export function Access() {
    return (
        <section id="access" className="py-24 md:py-40 bg-bg-primary relative">
            <div className="container mx-auto px-6">
                <SectionTitle title="店舗と地図" subtitle="Access" className="mb-16" />

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Info */}
                    <div className="lg:w-1/2 space-y-12">
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-brand-gold shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-serif-jp text-lg mb-2">住所</h4>
                                    <p className="text-text-secondary leading-relaxed">
                                        {SITE_CONFIG.address}<br />
                                        (東京メトロ千代田線 赤坂駅 徒歩5分)
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="text-brand-gold shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-serif-jp text-lg mb-2">営業時間</h4>
                                    <p className="text-text-secondary leading-relaxed">
                                        昼の部：{SITE_CONFIG.hours.lunch}<br />
                                        夜の部：{SITE_CONFIG.hours.dinner}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Calendar className="text-brand-gold shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-serif-jp text-lg mb-2">定休日</h4>
                                    <p className="text-text-secondary">
                                        {SITE_CONFIG.closed}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="text-brand-gold shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-serif-jp text-lg mb-2">電話番号</h4>
                                    <p className="text-2xl font-serif-en tracking-wider text-text-primary">
                                        {SITE_CONFIG.phone}
                                    </p>
                                    <p className="text-xs text-text-muted mt-1">※電話受付：10:00 - 22:00</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-border-light flex flex-col items-center lg:items-start">
                            <Button size="lg" fullWidth className="max-w-md bg-brand-gold text-white shadow-lg transform hover:-translate-y-1 transition-transform">
                                WEB予約する
                            </Button>
                            <p className="text-xs text-center lg:text-left text-text-muted mt-4 max-w-md w-full">
                                ※24時間受け付けております
                            </p>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="lg:w-1/2 h-[400px] lg:h-auto min-h-[400px] bg-gray-100 relative shadow-inner">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.7479754683745!2d139.75399999999998!3d35.6585805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDM5JzMwLjkiTiAxMznCsDQ1JzE0LjQiRQ!5e0!3m2!1sen!2sjp!4v1635732123456!5m2!1sen!2sjp"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%)' }} // Grayscale map for style
                            allowFullScreen
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
