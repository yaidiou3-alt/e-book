import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "lg" | "md" | "sm";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & {
    href: string;
    /**
     * Force un <a> natif même pour une URL commençant par "/". Indispensable
     * pour les liens de téléchargement de fichier (ex. /api/download) : la
     * navigation client de Next.js casserait le téléchargement.
     */
    nativeLink?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-ink shadow-[0_1px_0_0_rgba(255,255,255,0.35)_inset] hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/25 active:translate-y-0 active:shadow-none",
  secondary:
    "border border-border-strong text-ink hover:border-accent/50 hover:bg-bg-elevated hover:-translate-y-0.5 active:translate-y-0",
  ghost: "text-ink-muted hover:text-ink",
};

const sizeClasses: Record<Size, string> = {
  lg: "h-14 px-8 text-base md:h-[3.75rem] md:px-10 md:text-lg",
  md: "h-12 px-6 text-sm md:text-base",
  sm: "h-10 px-5 text-sm",
};

/**
 * Bouton polymorphe : rendu en <Link> pour une route interne, en <a> pour un
 * lien externe ou une ancre (#section), en <button> sinon.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "lg",
    className = "",
    children,
    ...rest
  } = props;

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, nativeLink, ...anchorRest } = rest as Omit<
      ButtonAsLink,
      keyof BaseProps
    > & { href: string; nativeLink?: boolean };

    if (href.startsWith("/") && !nativeLink) {
      return (
        <Link href={href} className={classes} {...anchorRest}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
