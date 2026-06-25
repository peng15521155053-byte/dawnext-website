import {
  Award,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Building2,
  GraduationCap,
  Handshake,
  Layers3,
  Laptop,
  LucideIcon,
  Presentation,
  School,
  ShieldCheck,
  Sparkles,
  UserRound,
  Workflow
} from "lucide-react";

export const iconMap = {
  badge: Award,
  book: BookOpen,
  brain: BrainCircuit,
  building: Building2,
  chart: BarChart3,
  graduation: GraduationCap,
  handshake: Handshake,
  laptop: Laptop,
  layers: Layers3,
  presentation: Presentation,
  school: School,
  shield: ShieldCheck,
  sparkles: Sparkles,
  user: UserRound,
  workflow: Workflow
} satisfies Record<string, LucideIcon>;

export type HomeIconName = keyof typeof iconMap;

export function HomeIcon({
  name,
  className
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name as HomeIconName] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}
