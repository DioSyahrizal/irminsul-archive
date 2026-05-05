import type { ElementType } from '../../types/character';

type BadgeProps = {
  children: string;
  tone?: 'default' | 'gold' | 'green' | 'blue' | 'danger';
  element?: ElementType;
};

export function Badge({ children, tone = 'default', element }: BadgeProps) {
  const elementClass = element ? `element-${element.toLowerCase()}` : '';

  return <span className={`badge badge-${tone} ${elementClass}`}>{children}</span>;
}
