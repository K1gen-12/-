import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline";
    size?: "default" | "lg";
    fullWidth?: boolean;
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "default", fullWidth = false, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";

        return (
            <Comp
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    // Base Typography
                    "font-serif-jp tracking-[0.15em] text-base",

                    // Variants
                    variant === "primary" && "bg-brand-gold text-white hover:bg-opacity-90 shadow-sm border border-transparent",
                    variant === "outline" && "bg-transparent border border-text-primary text-text-primary hover:bg-text-primary hover:text-white",

                    // Sizes
                    size === "default" && "h-12 px-8 py-3",
                    size === "lg" && "h-14 px-10 py-4 text-lg",

                    // Width
                    fullWidth && "w-full",

                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
