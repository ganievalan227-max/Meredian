import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../hooks";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "mask";
  as?: "div" | "h2" | "h3" | "p" | "span" | "li" | "article" | "figure" | "blockquote";
}

export default function Reveal({ children, className = "", delay = 0, variant = "up", as = "div" }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const style = { "--rd": `${delay}ms` } as CSSProperties;
  const Tag = as as "div";

  if (variant === "mask") {
    return (
      <Tag ref={ref as never} style={style} className={`reveal-mask ${inView ? "is-in" : ""} ${className}`}>
        <span>{children}</span>
      </Tag>
    );
  }
  return (
    <Tag ref={ref as never} style={style} className={`reveal ${inView ? "is-in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
