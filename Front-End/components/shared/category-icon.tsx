import {
  Armchair,
  Blocks,
  Book,
  Car,
  ChefHat,
  Footprints,
  Gamepad2,
  Headphones,
  Lamp,
  Laptop,
  Mountain,
  Shirt,
  Smartphone,
  Sofa,
  Sparkles,
  Watch,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const icons: Record<string, ComponentType<LucideProps>> = {
  headphones: Headphones,
  laptop: Laptop,
  smartphone: Smartphone,
  shirt: Shirt,
  footprints: Footprints,
  watch: Watch,
  lamp: Lamp,
  sofa: Sofa,
  sparkles: Sparkles,
  mountain: Mountain,
  gamepad: Gamepad2,
  book: Book,
  blocks: Blocks,
  "chef-hat": ChefHat,
  car: Car,
};

export function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name] ?? Armchair;
  return <Icon aria-hidden {...props} />;
}
