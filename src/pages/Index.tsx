import { useState } from "react";
import { motion } from "framer-motion";
import { useKingdoms } from "@/hooks/useKingdoms";
import { CreateKingdomDialog } from "@/components/CreateKingdomDialog";
import { KingdomCard } from "@/components/KingdomCard";
import { KingdomDetail } from "@/components/KingdomDetail";
import heroBg from "@/assets/hero-bg.jpg";
import { Crown } from "lucide-react";

const Index = () => {
  const { kingdoms, addKingdom, updateKingdom, deleteKingdom } = useKingdoms();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedKingdom = kingdoms.find((k) => k.id === selectedId);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      {!selectedKingdom && (
        <div className="relative h-48 sm:h-64 overflow-hidden flex items-center justify-center">
          <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Crown className="h-8 w-8 text-gold" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-gold text-shadow-gold">
              Gestão de Reinos
            </h1>
            <p className="text-muted-foreground mt-1 font-body text-sm sm:text-base">
              D&D 5E Homebrew — Módulo de Reinos para Jogadores
            </p>
          </motion.div>
        </div>
      )}

      {/* Content */}
      <div className="container max-w-3xl py-6 px-4">
        {selectedKingdom ? (
          <KingdomDetail
            kingdom={selectedKingdom}
            onUpdate={updateKingdom}
            onDelete={(id) => {
              deleteKingdom(id);
              setSelectedId(null);
            }}
            onBack={() => setSelectedId(null)}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-foreground">Seus Reinos</h2>
              <CreateKingdomDialog onAdd={addKingdom} />
            </div>
            {kingdoms.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 border border-dashed border-border rounded-lg"
              >
                <Crown className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground font-display">Nenhum reino fundado ainda.</p>
                <p className="text-sm text-muted-foreground mt-1">Clique em "Fundar Reino" para começar.</p>
              </motion.div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {kingdoms.map((k) => (
                  <KingdomCard key={k.id} kingdom={k} onClick={() => setSelectedId(k.id)} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
