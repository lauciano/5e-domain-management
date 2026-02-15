import { motion } from "framer-motion";
import { Crown, Swords, Coins, Users } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number;
  icon: "prosperity" | "economy" | "military" | "influence";
}

const icons = {
  prosperity: Crown,
  economy: Coins,
  military: Swords,
  influence: Users,
};

const colors = {
  prosperity: "text-gold",
  economy: "text-gold-light",
  military: "text-accent-foreground",
  influence: "text-foreground",
};

export function StatCard({ label, value, icon }: StatCardProps) {
  const Icon = icons[icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-1 rounded-md border border-border bg-card p-3 min-w-[100px]"
    >
      <Icon className={`h-5 w-5 ${colors[icon]}`} />
      <span className="font-display text-xs tracking-wider text-muted-foreground uppercase">{label}</span>
      <span className={`font-display text-2xl font-bold ${colors[icon]}`}>{value}</span>
    </motion.div>
  );
}
