import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

/**
 * Attributs communs à toutes les icônes maison : trait fin, coins arrondis,
 * couleur héritée du texte. Centralisé ici pour que chaque icône reste une
 * simple liste de <path>.
 */
export function svgProps(props: IconProps): IconProps {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}
