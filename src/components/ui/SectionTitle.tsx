import { cn } from "@/lib/utils";

interface SectionTitleProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
    return (
        <div className={cn("flex flex-col items-center md:items-start select-none", className)}>
            {/* Mobile: Horizontal */}
            <h2 className={cn(
                "md:hidden text-2xl font-serif-jp text-text-primary mb-4 relative py-2 border-b border-brand-gold inline-block",
                "tracking-widest"
            )}>
                {title}
            </h2>

            {/* Desktop: Vertical */}
            <div className={cn(
                "hidden md:flex flex-row-reverse items-start gap-4",
                "text-vertical" // Utility defined in globals.css
            )}>
                <h2 className="text-3xl font-serif-jp text-text-primary tracking-[0.2em] leading-relaxed border-r border-brand-gold min-h-[120px] pr-6 mr-6">
                    {title}
                </h2>
                {subtitle && (
                    <span className="text-sm text-brand-gold tracking-wider font-serif-en rotate-180 md:rotate-0">
                        {subtitle}
                    </span>
                )}
            </div>
        </div>
    );
}
