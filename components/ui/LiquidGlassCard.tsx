import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface LiquidGlassCardProps {
    children: ReactNode;
    className?: string;
}

export default function LiquidGlassCard({ children, className }: LiquidGlassCardProps) {
    return (
        <div
            className={cn(
                "bg-[#121212]/40 backdrop-blur-md border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-xl overflow-hidden",
                className
            )}
        >
            {children}
        </div>
    );
}
