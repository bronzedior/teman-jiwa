import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function HyperText({ children, className }: { children: string; className?: string }) {
    const [text, setText] = useState(children);
    const [animating, setAnimating] = useState(true);

    useEffect(() => {
        if (!animating) return;

        const start = performance.now();
        let frame: number;
        function animate(now: number) {
            const progress = Math.min((now - start) / 800, 1);
            setText(children.split("").map((letter, i) =>
                letter === " " || i <= progress * children.length
                    ? letter
                    : alphabet[Math.floor(Math.random() * alphabet.length)]
            ).join(""));
            if (progress < 1) frame = requestAnimationFrame(animate);
            else setAnimating(false);
        }

        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [children, animating]);

    return (
        <div className={cn("overflow-hidden py-2 font-mono text-4xl font-bold", className)}
            onMouseEnter={() => setAnimating(true)}>
            {text.toUpperCase()}
        </div>
    );
}
