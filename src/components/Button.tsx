import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

type SharedProps = {
  variant?: Variant;
  icon?: string;
  children: ReactNode;
  className?: string;
};

const BASE =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 font-medium transition duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-soft disabled:pointer-events-none disabled:opacity-60";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-ink-900 text-white",
  secondary: "border border-ink-100 bg-white/70 text-ink-900",
};

const ICON_VARIANTS: Record<Variant, string> = {
  primary: "text-neon-400",
  secondary: "text-lavender-600",
};

const Content = ({ variant, icon, children }: Required<Pick<SharedProps, "variant" | "icon">> & { children: ReactNode }) => (
  <>
    {children}
    <span aria-hidden className={`transition duration-300 ease-soft group-hover:translate-x-1 ${ICON_VARIANTS[variant]}`}>
      {icon}
    </span>
  </>
);

export const LinkButton = ({
  variant = "primary",
  icon = "→",
  children,
  className = "",
  ...rest
}: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
    <Content variant={variant} icon={icon}>
      {children}
    </Content>
  </a>
);

export const Button = ({
  variant = "primary",
  icon = "→",
  children,
  className = "",
  ...rest
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
    <Content variant={variant} icon={icon}>
      {children}
    </Content>
  </button>
);
