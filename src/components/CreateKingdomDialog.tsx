import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Kingdom, KINGDOM_SIZES } from "@/data/kingdom-data";
import { Plus } from "lucide-react";

interface Props {
  onAdd: (kingdom: Kingdom) => void;
}

export function CreateKingdomDialog({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [sizeIdx, setSizeIdx] = useState("0");

  const handleCreate = () => {
    if (!name.trim()) return;
    const size = KINGDOM_SIZES[Number(sizeIdx)];
    const kingdom: Kingdom = {
      id: crypto.randomUUID(),
      name: name.trim(),
      size: size.label,
      baseProsperity: size.prosperity,
      baseEconomy: size.prosperity, // EP starts equal to prosperity
      baseMilitary: 0,
      storedEP: size.prosperity,
      buildings: [],
      council: [],
      monthLog: [],
    };
    onAdd(kingdom);
    setName("");
    setSizeIdx("0");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 font-display">
          <Plus className="h-4 w-4" /> Fundar Reino
        </Button>
      </DialogTrigger>
      <DialogContent className="border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-display text-gold text-xl">Fundar Novo Reino</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <label className="text-sm font-display text-muted-foreground">Nome do Reino</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Reino de Eldoria"
              className="mt-1 bg-secondary border-border"
            />
          </div>
          <div>
            <label className="text-sm font-display text-muted-foreground">Tamanho Inicial</label>
            <Select value={sizeIdx} onValueChange={setSizeIdx}>
              <SelectTrigger className="mt-1 bg-secondary border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {KINGDOM_SIZES.map((s, i) => (
                  <SelectItem key={i} value={String(i)}>
                    {s.label} (Prosperidade: {s.prosperity})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button onClick={handleCreate} className="w-full font-display" disabled={!name.trim()}>
              Fundar Reino
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
