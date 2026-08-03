import type { ElementType, ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer";
}

/** Largeur de lecture cohérente sur l'ensemble du site. */
export function Container({
  children,
  className = "",
  as = "div",
}: ContainerProps) {
  const Tag = as as ElementType;
  return (
    <Tag
      className={`mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </Tag>
  );
}
