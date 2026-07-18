import * as Lucide from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function LucideIcon({ name, className, size = 24 }: LucideIconProps) {
  // Safe dynamic lookup in lucide-react exports
  const IconComponent = (Lucide as any)[name];
  if (!IconComponent) {
    // Fallback to Code if the specified icon is not found
    return <Lucide.Code className={className} size={size} />;
  }
  return <IconComponent className={className} size={size} />;
}
