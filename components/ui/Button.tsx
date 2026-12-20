"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { motion } from "framer-motion";
import { buttonHover, buttonTap } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "accent" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onAnimationStart" | "onDragStart" | "onDragEnd" | "onDrag" | "onClick"
  > {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2 text-xs",
  md: "min-h-11 px-5 py-2.5 text-xs",
  lg: "min-h-12 px-6 py-3 text-[13px]",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink-primary text-bg-surface-card border-border-crisp hover:bg-[#262626]",
  secondary:
    "bg-bg-surface-card text-ink-primary border-border-crisp hover:bg-bg-chrome-bar",
  outline:
    "bg-bg-surface-card text-ink-primary border-border-crisp hover:bg-bg-chrome-bar",
  ghost:
    "bg-bg-surface-card text-ink-primary border-border-crisp hover:bg-bg-chrome-bar",
  accent:
    "bg-folder-yellow text-ink-primary border-border-crisp hover:bg-[#E5B625]",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  href,
  target,
  rel,
  disabled,
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  const allClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-[6px] border-[1.5px] font-mono font-bold uppercase tracking-[0.06em] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp disabled:pointer-events-none disabled:opacity-50",
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
        className={allClasses}
        whileHover={buttonHover}
        whileTap={buttonTap}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
      className={allClasses}
      whileHover={disabled ? undefined : buttonHover}
      whileTap={disabled ? undefined : buttonTap}
      {...props}
    >
      {children}
    </motion.button>
  );
}
