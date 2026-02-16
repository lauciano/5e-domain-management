import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Domain, BUILDINGS, BuildingDef, COUNCIL_ROLES, CouncilMember, RANDOM_EVENTS } from "@/data/domain-data";
import { calculateStats } from "@/lib/domain-utils";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Plus, Minus, Dices, ChevronLeft, UserPlus, Hammer, ScrollText } from "lucide-react";

interface Props {
  domain: Domain;
  onUpdate: (k: Domain) => void;
  onDelete: (id: string, name: string) => void;
  onBack: () => void;
}

export function DomainDetail({ domain, onUpdate, onDelete, onBack }: Props) {
  const stats = calculateStats(domain);
  const [eventResult, setEventResult] = useState<string | null>(null);
  const [councilDialog, setCouncilDialog] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", species: "", role: COUNCIL_ROLES[0].id as string, modifier: "0" });

  const addBuilding = (def: BuildingDef) => {
    if (domain.storedEP < def.cost) return;
    const existing = domain.buildings.find((b) => b.buildingId === def.id);
    if (def.limit && existing && existing.count >= def.limit) return;

    const buildings = existing
      ? domain.buildings.map((b) => (b.buildingId === def.id ? { ...b, count: b.count + 1 } : b))
      : [...domain.buildings, { buildingId: def.id, count: 1 }];

    onUpdate({ ...domain, buildings, storedEP: domain.storedEP - def.cost });
  };

  const removeBuilding = (buildingId: string) => {
    const def = BUILDINGS.find((b) => b.id === buildingId);
    if (!def) return;
    const buildings = domain.buildings
      .map((b) => (b.buildingId === buildingId ? { ...b, count: b.count - 1 } : b))
      .filter((b) => b.count > 0);
    onUpdate({ ...domain, buildings, storedEP: domain.storedEP + def.cost });
  };

  const getBuildingCount = (id: string) => domain.buildings.find((b) => b.buildingId === id)?.count ?? 0;

  const rollEvent = () => {
    const roll = Math.floor(Math.random() * 101);
    const event = RANDOM_EVENTS.find((e) => {
      const [lo, hi] = e.range.split("-").map(Number);
      return hi !== undefined ? roll >= lo && roll <= hi : roll === lo;
    });
    if (event) {
      setEventResult(`🎲 ${roll} — ${event.event} (Prosperidade: ${event.prosperity > 0 ? "+" : ""}${event.prosperity}, Economia: ${event.economy > 0 ? "+" : ""}${event.economy}, Militar: ${event.military > 0 ? "+" : ""}${event.military})`);
      onUpdate({
        ...domain,
        baseProsperity: domain.baseProsperity + event.prosperity,
        baseEconomy: domain.baseEconomy + event.economy,
        baseMilitary: domain.baseMilitary + event.military,
        monthLog: [...domain.monthLog, `${event.event} (${event.prosperity}, ${event.economy}, ${event.military})`],
      });
    }
  };

  const addCouncilMember = () => {
    if (!newMember.name.trim()) return;
    const role = COUNCIL_ROLES.find((r) => r.id === newMember.role)!;
    const member: CouncilMember = {
      id: crypto.randomUUID(),
      name: newMember.name.trim(),
      species: newMember.species.trim(),
      role: role.id,
      abilityModifier: Number(newMember.modifier),
    };
    onUpdate({ ...domain, council: [...domain.council, member] });
    setNewMember({ name: "", species: "", role: COUNCIL_ROLES[0].id, modifier: "0" });
    setCouncilDialog(false);
  };

  const removeCouncilMember = (memberId: string) => {
    onUpdate({
      ...domain,
      council: domain.council.map((c) => (c.id === memberId ? { ...c, deletedAt: new Date().toISOString() } : c)),
    });
  };

  const adjustEP = (amount: number) => {
    onUpdate({ ...domain, storedEP: Math.max(0, domain.storedEP + amount) });
  };

  const categories: { key: string; label: string; buildings: BuildingDef[] }[] = [
    { key: "basic", label: "Básicas", buildings: BUILDINGS.filter((b) => b.category === "basic") },
    { key: "advanced", label: "Avançadas", buildings: BUILDINGS.filter((b) => b.category === "advanced") },
    { key: "specialty", label: "Especiais", buildings: BUILDINGS.filter((b) => b.category === "specialty") },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors font-display text-sm">
          <ChevronLeft className="h-4 w-4" /> Voltar
        </button>
        <Button variant="destructive" size="sm" className="gap-1 font-display" onClick={() => onDelete(domain.id, domain.name)}>
          <Trash2 className="h-3 w-3" /> Deletar Domínio
        </Button>
      </div>

      <div>
        <h1 className="font-display text-3xl font-bold text-gold text-shadow-gold">{domain.name}</h1>
        <p className="text-muted-foreground font-display text-sm mt-1">{domain.size}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Prosperidade" value={stats.prosperity} icon="prosperity" />
        <StatCard label="Economia" value={stats.economy} icon="economy" />
        <StatCard label="Militar" value={stats.military} icon="military" />
        <StatCard label="Influência" value={stats.influence} icon="influence" />
      </div>

      {/* EP */}
      <div className="flex items-center gap-3 rounded-md border border-border bg-card p-3">
        <span className="font-display text-sm text-muted-foreground">EP Armazenado:</span>
        <span className="font-display text-xl font-bold text-gold">{domain.storedEP}</span>
        <div className="ml-auto flex gap-1">
          <Button variant="outline" size="sm" onClick={() => adjustEP(-1)}><Minus className="h-3 w-3" /></Button>
          <Button variant="outline" size="sm" onClick={() => adjustEP(1)}><Plus className="h-3 w-3" /></Button>
          <Button variant="outline" size="sm" onClick={() => adjustEP(stats.economy)}>
            +{stats.economy} (Mês)
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="buildings" className="w-full">
        <TabsList className="w-full bg-secondary border border-border">
          <TabsTrigger value="buildings" className="font-display gap-1 flex-1"><Hammer className="h-3 w-3" /> Construções</TabsTrigger>
          <TabsTrigger value="council" className="font-display gap-1 flex-1"><UserPlus className="h-3 w-3" /> Conselho</TabsTrigger>
          <TabsTrigger value="events" className="font-display gap-1 flex-1"><ScrollText className="h-3 w-3" /> Eventos</TabsTrigger>
        </TabsList>

        {/* Buildings */}
        <TabsContent value="buildings" className="space-y-4 mt-4">
          {categories.map((cat) => (
            <div key={cat.key}>
              <h3 className="font-display text-lg text-gold mb-2">{cat.label}</h3>
              <div className="grid gap-2">
                {cat.buildings.map((def) => {
                  const count = getBuildingCount(def.id);
                  const canBuild = domain.storedEP >= def.cost && !(def.limit && count >= def.limit);
                  return (
                    <div key={def.id} className="flex items-center gap-3 rounded border border-border bg-secondary/50 p-2 text-sm">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-semibold">{def.name}</span>
                          {count > 0 && <span className="text-xs bg-primary/20 text-gold px-1.5 py-0.5 rounded font-display">×{count}</span>}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{def.description}</p>
                        <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                          <span className="text-gold">{def.cost} EP</span>
                          {def.prosperity !== 0 && <span>P:{def.prosperity > 0 ? "+" : ""}{def.prosperity}</span>}
                          {def.economy !== 0 && <span>E:{def.economy > 0 ? "+" : ""}{def.economy}</span>}
                          {def.military !== 0 && <span>M:{def.military > 0 ? "+" : ""}{def.military}</span>}
                          {def.requirement && <span className="text-accent">Req: {def.requirement}</span>}
                        </div>
                      </div>
                      <div className="flex gap-1 shrink-0">
                        {count > 0 && (
                          <Button variant="outline" size="sm" onClick={() => removeBuilding(def.id)}>
                            <Minus className="h-3 w-3" />
                          </Button>
                        )}
                        <Button size="sm" onClick={() => addBuilding(def)} disabled={!canBuild}>
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </TabsContent>

        {/* Council */}
        <TabsContent value="council" className="space-y-4 mt-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-lg text-gold">Membros do Conselho</h3>
            <Dialog open={councilDialog} onOpenChange={setCouncilDialog}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1 font-display"><UserPlus className="h-3 w-3" /> Adicionar</Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="font-display text-gold">Novo Membro do Conselho</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input placeholder="Nome" value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} className="bg-secondary border-border" />
                  <Input placeholder="Espécie (ex: Meio-Elfo)" value={newMember.species} onChange={(e) => setNewMember({ ...newMember, species: e.target.value })} className="bg-secondary border-border" />
                  <Select value={newMember.role} onValueChange={(v) => setNewMember({ ...newMember, role: v })}>
                    <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {COUNCIL_ROLES.map((r) => (
                        <SelectItem key={r.id} value={r.id}>{r.name} ({r.ability})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div>
                    <label className="text-xs font-display text-muted-foreground">Modificador de Habilidade</label>
                    <Input type="number" value={newMember.modifier} onChange={(e) => setNewMember({ ...newMember, modifier: e.target.value })} className="bg-secondary border-border mt-1" />
                  </div>
                  <Button onClick={addCouncilMember} className="w-full font-display" disabled={!newMember.name.trim()}>Adicionar ao Conselho</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="grid gap-2">
            <AnimatePresence>
              {domain.council.filter((c) => !c.deletedAt).map((member) => {
                const role = COUNCIL_ROLES.find((r) => r.id === member.role);
                return (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center gap-3 rounded border border-border bg-secondary/50 p-3"
                  >
                    <div className="flex-1">
                      <div className="font-display font-semibold">{member.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {member.species} — {role?.name} — Mod: {member.abilityModifier >= 0 ? "+" : ""}{member.abilityModifier}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{role?.description}</div>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => removeCouncilMember(member.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {domain.council.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-6">Nenhum membro no conselho ainda.</p>
            )}
          </div>
        </TabsContent>

        {/* Events */}
        <TabsContent value="events" className="space-y-4 mt-4">
          <div className="flex items-center gap-3">
            <Button onClick={rollEvent} className="gap-2 font-display">
              <Dices className="h-4 w-4" /> Rolar Evento Aleatório
            </Button>
          </div>
          {eventResult && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded border border-gold-dark bg-secondary p-3 text-sm"
            >
              {eventResult}
            </motion.div>
          )}
          <div>
            <h4 className="font-display text-sm text-muted-foreground mb-2">Registro Mensal</h4>
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {domain.monthLog.length === 0 && <p className="text-xs text-muted-foreground">Sem registros.</p>}
              {domain.monthLog.map((log, i) => (
                <div key={i} className="text-xs text-muted-foreground border-l-2 border-border pl-2">{log}</div>
              ))}
            </div>
          </div>

          {/* Event Table */}
          <div>
            <h4 className="font-display text-sm text-gold mb-2">Tabela de Eventos (1d100)</h4>
            <div className="max-h-60 overflow-y-auto rounded border border-border">
              <table className="w-full text-xs">
                <thead className="bg-secondary sticky top-0">
                  <tr>
                    <th className="p-1.5 text-left font-display text-muted-foreground">Dado</th>
                    <th className="p-1.5 text-left font-display text-muted-foreground">Evento</th>
                    <th className="p-1.5 text-center font-display text-muted-foreground">P</th>
                    <th className="p-1.5 text-center font-display text-muted-foreground">E</th>
                    <th className="p-1.5 text-center font-display text-muted-foreground">M</th>
                  </tr>
                </thead>
                <tbody>
                  {RANDOM_EVENTS.map((e, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="p-1.5 text-gold">{e.range}</td>
                      <td className="p-1.5">{e.event}</td>
                      <td className="p-1.5 text-center">{e.prosperity > 0 ? "+" : ""}{e.prosperity}</td>
                      <td className="p-1.5 text-center">{e.economy > 0 ? "+" : ""}{e.economy}</td>
                      <td className="p-1.5 text-center">{e.military > 0 ? "+" : ""}{e.military}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
