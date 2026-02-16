export const DOMAIN_SIZES = [
  { label: "Vila Abandonada", prosperity: 0 },
  { label: "Vila Pequena", prosperity: 2 },
  { label: "Vila Média", prosperity: 4 },
  { label: "Cidade Pequena", prosperity: 6 },
  { label: "Cidade Média", prosperity: 9 },
  { label: "Cidade Grande", prosperity: 12 },
  { label: "Reino Pequeno", prosperity: 16 },
  { label: "Reino Médio", prosperity: 20 },
  { label: "Reino Grande", prosperity: 25 },
  { label: "Reino Massivo", prosperity: 30 },
  { label: "Metrópole", prosperity: 50 },
] as const;

export type BuildingCategory = "basic" | "advanced" | "specialty";

export interface BuildingDef {
  id: string;
  name: string;
  cost: number;
  prosperity: number;
  economy: number;
  military: number;
  category: BuildingCategory;
  limit?: number;
  requirement?: string;
  description: string;
}

export const BUILDINGS: BuildingDef[] = [
  // Basic
  { id: "tavern", name: "Taverna & Estalagem", cost: 4, prosperity: 1, economy: 1, military: 0, category: "basic", limit: 3, description: "Um lugar para viajantes descansarem. Limite: 1 por cada 10 de Prosperidade (máx 3)." },
  { id: "store", name: "Loja Padrão", cost: 2, prosperity: 0, economy: 1, military: 0, category: "basic", description: "Lojas gerais, ferreiros, curtidores, flecheiros, alfaiates e boticários." },
  { id: "barracks", name: "Quartel", cost: 3, prosperity: 0, economy: -1, military: 1, category: "basic", limit: 1, description: "Um lugar para soldados descansarem e treinarem." },
  { id: "housing", name: "Habitação Residencial", cost: 2, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Moradias para os residentes do domínio." },
  { id: "farmland", name: "Terras Agrícolas", cost: 4, prosperity: 0, economy: 1, military: 0, category: "basic", description: "Fazendas para gerar renda e produzir alimentos." },
  { id: "marketplace", name: "Mercado", cost: 6, prosperity: 0, economy: 1, military: 0, category: "basic", limit: 1, description: "Mercado para agricultores e comerciantes. +2 Economia se possuir Terras Agrícolas." },
  { id: "jail", name: "Prisão", cost: 4, prosperity: 1, economy: -1, military: 0, category: "basic", limit: 1, description: "Abriga criminosos que aguardam sentença." },
  { id: "church", name: "Igreja", cost: 3, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Lugar de cura e adoração. Permite construir Catedral." },
  { id: "monument", name: "Monumento", cost: 2, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Um monumento a um herói, divindade ou governante." },
  { id: "training_yard", name: "Campo de Treino", cost: 3, prosperity: 0, economy: 0, military: 1, category: "basic", description: "Lugar para treinar tropas nas artes da guerra." },
  { id: "garrison", name: "Guarnição", cost: 4, prosperity: 0, economy: -1, military: 1, category: "basic", description: "Estação para tropas nas muralhas." },
  { id: "grainery", name: "Celeiro", cost: 2, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Armazena grãos e alimentos secos." },
  { id: "stables", name: "Estábulos", cost: 3, prosperity: 1, economy: -1, military: 1, category: "basic", description: "Criar, reproduzir e armazenar montarias." },
  { id: "brothel", name: "Bordel", cost: 4, prosperity: -1, economy: 2, military: 0, category: "basic", description: "Uma casa de prazeres." },
  { id: "park", name: "Parque", cost: 2, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Espaço natural para descanso." },
  { id: "watchtower", name: "Torre de Vigia", cost: 5, prosperity: 0, economy: -1, military: 1, category: "basic", description: "Posto avançado militar que vigia a terra." },
  { id: "town_hall", name: "Prefeitura", cost: 8, prosperity: 2, economy: 0, military: 0, category: "basic", description: "Permite ao conselho trabalhar com os moradores." },
  { id: "graveyard", name: "Cemitério", cost: 3, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Lugar sagrado para lembrar os mortos." },
  { id: "library", name: "Biblioteca", cost: 4, prosperity: 1, economy: 0, military: 0, category: "basic", description: "Desbloqueia Loja Mágica e Academia." },
  { id: "academy", name: "Academia", cost: 6, prosperity: 2, economy: 0, military: 0, category: "basic", description: "Educação e aprendizado. Com Loja Mágica permite Torre de Mago." },
  // Advanced (require 10 Prosperity)
  { id: "theatre", name: "Teatro", cost: 10, prosperity: 2, economy: -1, military: 0, category: "advanced", requirement: "10 Prosperidade", description: "Bardos tocam concertos e peças épicas." },
  { id: "arena", name: "Arena", cost: 10, prosperity: -1, economy: 2, military: 0, category: "advanced", requirement: "10 Prosperidade", description: "Prisioneiros lutam por liberdade. Espectadores apostam." },
  { id: "magic_shop", name: "Loja Mágica", cost: 8, prosperity: 0, economy: 2, military: 0, category: "advanced", requirement: "Biblioteca", description: "Vende itens mágicos curiosos." },
  { id: "bank", name: "Banco", cost: 8, prosperity: 0, economy: 2, military: 0, category: "advanced", requirement: "10 Prosperidade", description: "Armazena armas, armaduras, itens mágicos e ouro." },
  { id: "vault", name: "Cofre", cost: 12, prosperity: 0, economy: 0, military: 0, category: "advanced", requirement: "Banco", description: "Armazenamento seguro sem custo para o grupo." },
  { id: "mage_tower", name: "Torre de Mago", cost: 14, prosperity: 1, economy: 1, military: 1, category: "advanced", requirement: "Academia + Loja Mágica", description: "Desbloqueia Diretor. Magos de batalha e Círculos de Teleporte." },
  { id: "teleportation_hall", name: "Salão de Teleporte", cost: 14, prosperity: 0, economy: 3, military: 0, category: "advanced", requirement: "Torre de Mago", description: "Pedra de teleporte permanente. +7 EP por destino adicional." },
  { id: "guild_hall", name: "Guilda", cost: 14, prosperity: 0, economy: 1, military: 1, category: "advanced", description: "Contrate aventureiros. Desbloqueia Líder de Guilda." },
  { id: "cathedral", name: "Catedral", cost: 14, prosperity: 2, economy: 0, military: 1, category: "advanced", requirement: "Igreja", description: "Desbloqueia Alto Sacerdote. Sacerdotes e paladinos." },
  // Specialty
  { id: "mine", name: "Mina", cost: 6, prosperity: 0, economy: 2, military: 1, category: "specialty", description: "Metais preciosos e minérios. Requer montanha próxima." },
  { id: "lumbermill", name: "Serraria", cost: 6, prosperity: 0, economy: 2, military: 1, category: "specialty", description: "Madeira para fortificações. Requer floresta." },
  { id: "dock", name: "Doca", cost: 6, prosperity: 0, economy: 2, military: 1, category: "specialty", description: "Comércio e viagem marítima. Requer rio ou mar." },
  { id: "arcane_wellspring", name: "Fonte Arcana", cost: 6, prosperity: 2, economy: 0, military: 1, category: "specialty", description: "Anomalias arcanas próximas ao domínio." },
];

export const COUNCIL_ROLES = [
  { id: "steward", name: "Mordomo", ability: "Inteligência", description: "Supervisiona o conselho e o tesouro. Aplica modificador de INT." },
  { id: "diplomat", name: "Diplomata", ability: "Carisma", description: "Reuniões diplomáticas e acordos comerciais. Aplica modificador de CAR." },
  { id: "architect", name: "Arquiteto", ability: "Sabedoria", description: "Supervisiona construção. Aplica modificador de SAB." },
  { id: "general", name: "General", ability: "Força", description: "Comanda exércitos e treina tropas. Aplica modificador de FOR." },
  { id: "warden", name: "Guardião", ability: "Constituição", description: "Defesa e paz interna. Aplica modificador de CON." },
  { id: "spymaster", name: "Mestre Espião", ability: "Destreza", description: "Coleta informações e espionagem. Aplica modificador de DES." },
  { id: "headmaster", name: "Diretor", ability: "Inteligência", description: "Mestre do Arcano. Requer Torre de Mago.", },
  { id: "guild_leader", name: "Líder de Guilda", ability: "Carisma", description: "Supervisiona guildas. Requer Guilda.", },
  { id: "high_priest", name: "Alto Sacerdote", ability: "Sabedoria", description: "Cura e divindade. Requer Catedral.", },
] as const;

export interface RandomEvent {
  range: string;
  event: string;
  prosperity: number;
  economy: number;
  military: number;
}

export const RANDOM_EVENTS: RandomEvent[] = [
  { range: "0-9", event: "Nada interessante acontece.", prosperity: 0, economy: 0, military: 0 },
  { range: "10-14", event: "Bênção Natural — As colheitas tiveram um excelente rendimento!", prosperity: 1, economy: 1, military: 0 },
  { range: "15-19", event: "Fome — A maioria das colheitas murchou.", prosperity: -1, economy: -1, military: 0 },
  { range: "20-24", event: "Mercador Mágico — Um mercador exótico traz itens interessantes!", prosperity: 0, economy: 2, military: 0 },
  { range: "25-29", event: "Caravana Desaparecida! — Múltiplas remessas nunca chegaram!", prosperity: 0, economy: -2, military: 0 },
  { range: "30-34", event: "Festival! — Celebre uma pessoa, lugar ou coisa!", prosperity: 2, economy: -1, military: 0 },
  { range: "35-39", event: "Produtos Contaminados", prosperity: -2, economy: -1, military: 0 },
  { range: "40-44", event: "Uma Celebridade está passando pela cidade", prosperity: 1, economy: 1, military: 0 },
  { range: "45-49", event: "Atividade de Monstros", prosperity: -1, economy: -1, military: 0 },
  { range: "50-54", event: "Nobres organizam um banquete!", prosperity: 2, economy: 1, military: 0 },
  { range: "55-59", event: "Uma grande caçada ocorre!", prosperity: 1, economy: 1, military: 1 },
  { range: "60-64", event: "Vistani passam vendendo mercadorias e prevendo fortunas", prosperity: -1, economy: 2, military: 0 },
  { range: "65-69", event: "Um mestre espadachim oferece treinar soldados", prosperity: 0, economy: -1, military: 2 },
  { range: "70-74", event: "Seu domínio foi escolhido para sediar um grande torneio!", prosperity: 1, economy: -2, military: 1 },
  { range: "75-79", event: "Desastre natural ataca!", prosperity: -1, economy: -2, military: 0 },
  { range: "80-84", event: "Um lorde em uma cidade próxima foi assassinado!", prosperity: -2, economy: -1, military: 0 },
  { range: "85-89", event: "Novos vassalos se juntam ao domínio", prosperity: 1, economy: 1, military: 1 },
  { range: "90-94", event: "Um monstro poderoso ataca", prosperity: -2, economy: -2, military: -2 },
  { range: "95-99", event: "Uma chuva de meteoros será vista este mês!", prosperity: 2, economy: 0, military: 0 },
  { range: "100", event: "Bênção Divina", prosperity: 4, economy: 4, military: 4 },
];

export interface CouncilMember {
  id: string;
  name: string;
  species: string;
  role: string;
  abilityModifier: number;
  personality?: string;
  ideal?: string;
  bond?: string;
  flaw?: string;
  deletedAt?: string; // For soft delete
}

export interface DomainBuilding {
  buildingId: string;
  count: number;
}

export interface Domain {
  id: string;
  name: string;
  size: string;
  baseProsperity: number;
  baseEconomy: number;
  baseMilitary: number;
  storedEP: number;
  buildings: DomainBuilding[];
  council: CouncilMember[];
  monthLog: string[];
}
