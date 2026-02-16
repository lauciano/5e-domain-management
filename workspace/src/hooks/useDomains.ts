import { useState, useEffect, useCallback } from "react";
import { Domain } from "@/data/domain-data";

const STORAGE_KEY = "dnd-domains";

function loadDomains(): Domain[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function useDomains() {
  const [domains, setDomains] = useState<Domain[]>(loadDomains);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(domains));
  }, [domains]);

  const addDomain = useCallback((domain: Domain) => {
    setDomains((prev) => [...prev, domain]);
  }, []);

  const updateDomain = useCallback((updated: Domain) => {
    setDomains((prev) => prev.map((k) => (k.id === updated.id ? updated : k)));
  }, []);

  const deleteDomain = useCallback((id: string) => {
    setDomains((prev) => prev.filter((k) => k.id !== id));
  }, []);

  return { domains, addDomain, updateDomain, deleteDomain };
}
