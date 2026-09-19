"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type CardProps = HTMLMotionProps<"div"> & {
  interactive?: boolean;
  glow?: boolean;
  inView?: boolean;
};

export function Card({
  className,
  interactive = false,
  glow = false,
  inView = false,
  children,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={inView ? { opacity: 0, y: 18 } : false}
      whileInView={inView ? { opacity: 1, y: 0 } : undefined}
      viewport={inView ? { once: true, margin: "-60px" } : undefined}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      whileHover={interactive ? { y: -4 } : undefined}
      className={cn(
        "glass edge-light relative overflow-hidden rounded-[28px] p-5",
        interactive && "cursor-pointer transition-shadow",
        glow && "glow-red",
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
