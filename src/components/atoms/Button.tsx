import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'inverse';

const base =
  'inline-flex items-center justify-center gap-2 rounded-button px-5 py-3 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'border border-brand-600 text-brand-700 hover:bg-brand-50',
  inverse: 'bg-white text-brand-900 hover:bg-brand-50',
};

interface CommonProps {
  variant?: Variant;
  children: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
}

interface ActionProps extends CommonProps {
  href?: undefined;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function Button(props: LinkProps | ActionProps) {
  const className = `${base} ${variants[props.variant ?? 'primary']}`;
  if (props.href !== undefined) {
    return (
      <a className={className} href={props.href}>
        {props.children}
      </a>
    );
  }
  return (
    <button className={className} type={props.type ?? 'button'} disabled={props.disabled ?? false}>
      {props.children}
    </button>
  );
}
