import {
  Activity,
  Baby,
  Bone,
  Brain,
  BrainCircuit,
  HeartPulse,
  Ribbon,
  Scale,
  ShieldPlus,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

type TopicKey = keyof Dictionary["nutrition"]["topics"];

/**
 * One icon per nutrition topic, from one library (Lucide), so the home page,
 * the menus and later topic pages show the same mark for the same topic.
 * Stroke weight is set once for every Lucide icon in globals.css.
 */
export const TOPIC_ICONS: Record<TopicKey, LucideIcon> = {
  osteoarthritis: Bone,
  atherosclerosis: HeartPulse,
  adhd: BrainCircuit,
  cancer: Ribbon,
  fitVital: Activity,
  weightLoss: Scale,
  immune: ShieldPlus,
  happiness: Sparkles,
  infant: Baby,
  dementia: Brain,
  vitaminD: Sun,
};
