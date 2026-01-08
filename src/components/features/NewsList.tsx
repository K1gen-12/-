import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

const NEWS_ITEMS = [
    { id: "1", date: "2026.01.08", title: "新春の特別コースのご案内", category: "Seasonal" },
    { id: "2", date: "2025.12.20", title: "年末年始の営業について", category: "Info" },
    { id: "3", date: "2025.11.15", title: "冬の味覚、寒ブリ入荷いたしました", category: "Menu" },
];

export function NewsList({ className }: { className?: string }) {
    return (
        <div className={cn("bg-white/90 backdrop-blur-sm p-6 border border-border-light shadow-sm max-w-md w-full", className)}>
            <h3 className="font-serif-jp text-lg mb-4 text-text-primary border-b border-brand-gold pb-2 inline-block">
                季節のお知らせ
            </h3>
            <ul className="space-y-0">
                {NEWS_ITEMS.map((item) => (
                    <li key={item.id} className="border-b border-border-light last:border-0">
                        <a href="#" className="flex items-start py-3 group hover:bg-brand-gold/5 transition-colors px-2 -mx-2 rounded-sm">
                            <span className="font-serif-en text-sm text-text-muted mt-0.5 min-w-[90px]">
                                {item.date}
                            </span>
                            <span className="font-serif-jp text-sm text-text-primary group-hover:text-brand-gold transition-colors flex-1 leading-relaxed">
                                {item.title}
                            </span>
                            <ChevronRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity ml-2 mt-0.5" />
                        </a>
                    </li>
                ))}
            </ul>
            <div className="mt-4 text-right">
                <a href="#" className="text-xs font-serif-jp text-text-secondary hover:text-brand-gold border-b border-text-secondary hover:border-brand-gold transition-colors pb-0.5">
                    お知らせ一覧
                </a>
            </div>
        </div>
    );
}
