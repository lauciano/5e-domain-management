import { motion } from "framer-motion";
import { Kingdom } from "@/data/kingdom-data";
import { calculateStats } from "@/lib/kingdom-utils";
import { Crown, Coins, Swords, Users } from "lucide-react";

interface Props {
  kingdom: Kingdom;
  onClick: () => void;
}

export function KingdomCard({ kingdom, onClick }: Props) {
  const stats = calculateStats(kingdom);

  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="w-full text-left rounded-lg border border-border bg-card p-4 transition-colors hover:border-gold-dark glow-gold"
    >
      <h3 className="font-display text-lg font-bold text-gold">{kingdom.name}</h3>
      <p className="text-xs text-muted-foreground font-display mb-3">{kingdom.size} • {kingdom.buildings.reduce((s, b) => s + b.count, 0)} construções • {kingdom.council.length} conselheiros</p>
      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        <div className="flex flex-col items-center">
          <Crown className="h-3.5 w-3.5 text-gold mb-0.5" />
          <span className="text-gold font-bold">{stats.prosperity}</span>
        </div>
        <div className="flex flex-col items-center">
          <Coins className="h-3.5 w-3.5 text-gold-light mb-0.5" />
          <span className="text-gold-light font-bold">{stats.economy}</span>
        </div>
        <div className="flex flex-col items-center">
          <Swords className="h-3.5 w-3.5 text-accent-foreground mb-0.5" />
          <span className="font-bold">{stats.military}</span>
        </div>
        <div className="flex flex-col items-center">
          <Users className="h-3.5 w-3.5 text-foreground mb-0.5" />
          <span className="font-bold">{stats.influence}</span>
        </div>
      </div>
    </motion.button>
  );
}
