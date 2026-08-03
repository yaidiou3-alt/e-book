import { svgProps, type IconProps } from "./Icon";

/** Corps — haltère minimaliste. */
export function BodyIcon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4 10.5v3" />
      <path d="M6.5 9v6" />
      <path d="M8.5 12h7" />
      <path d="M17.5 9v6" />
      <path d="M20 10.5v3" />
    </svg>
  );
}

/** Mental — boussole, symbole de direction et de contrôle. */
export function MindIcon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M14.3 9.7 12.9 13l-3.2 1.3 1.4-3.3 3.2-1.3Z" />
    </svg>
  );
}

/** Apparence — col de chemise, symbole de présentation. */
export function AppearanceIcon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M9 4 12 6.3 15 4l3.5 2.6-2 3-1.5-1v11H9v-11l-1.5 1-2-3L9 4Z" />
    </svg>
  );
}

/** Compétences — clé, symbole de savoir-faire à débloquer. */
export function SkillsIcon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="8" cy="15.5" r="3.3" />
      <path d="M10.4 13.1 18.5 5" />
      <path d="M15.3 8.2 17.8 10.7" />
      <path d="M17.1 6.4 19.6 8.9" />
    </svg>
  );
}

/** Plan d'action — liste d'étapes cochées. */
export function PlanIcon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m4.2 6.5 1.4 1.4L8.2 5" />
      <path d="M10.8 6.5h9" />
      <path d="m4.2 12.5 1.4 1.4 2.6-2.9" />
      <path d="M10.8 12.5h9" />
      <path d="m4.2 18.5 1.4 1.4 2.6-2.9" />
      <path d="M10.8 18.5h9" />
    </svg>
  );
}
