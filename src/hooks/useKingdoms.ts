import { useState, useEffect, useCallback } from "react";
import { Kingdom } from "@/data/kingdom-data";

const STORAGE_KEY = "dnd-kingdoms";

function loadKingdoms(): Kingdom[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function useKingdoms() {
  const [kingdoms, setKingdoms] = useState<Kingdom[]>(loadKingdoms);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(kingdoms));
  }, [kingdoms]);

  const addKingdom = useCallback((kingdom: Kingdom) => {
    setKingdoms((prev) => [...prev, kingdom]);
  }, []);

  const updateKingdom = useCallback((updated: Kingdom) => {
    setKingdoms((prev) => prev.map((k) => (k.id === updated.id ? updated : k)));
  }, []);

  const deleteKingdom = useCallback((id: string) => {
    setKingdoms((prev) => prev.filter((k) => k.id !== id));
  }, []);

  return { kingdoms, addKingdom, updateKingdom, deleteKingdom };
}
