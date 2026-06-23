import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "solid" | "outline" | "ghost";
    className?: string;
    href?: string;
}

export default function Button({ children, variant = "solid", className, href }: ButtonProps) {
    const base = "inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-normal tracking-[0.05em] uppercase transition-all duration-300 cursor-pointer";

    const variants = {
        solid: "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#C4A030] hover:shadow-[0_0_24px_rgba(212,175,55,0.3)]",
        outline: "border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]",
        ghost: "border border-white/10 text-[#F5F5F5] hover:border-white/30 hover:bg-white/5",
    };

    if (href) {
        return (
            <a href={href} className={cn(base, variants[variant], className)}>
                {children}
            </a>
        );
    }

    return (
        <button className={cn(base, variants[variant], className)}>
            {children}
        </button>
    );
}
