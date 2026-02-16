import { useState, useEffect, useCallback } from "react";
import { Domain } from "@/data/domain-data";
import { toast } from "sonner";

const STORAGE_KEY = "dnd-domains";

// Helper to match backend kebab-case logic
function toKebabCase(s: string): string {
  s = s.toLowerCase();
  s = s.replace(/ /g, "-");
  return s.replace(/[^a-z0-9-]/g, "");
}

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  // For DELETE requests or empty responses
  if (res.status === 204 || res.headers.get("Content-Length") === "0") {
    return {} as T;
  }
  try {
    return await res.json();
  } catch {
    return {} as T;
  }
}

export function useDomains() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);

  // Load initial data
  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        // Try fetching from API
        const data = await apiFetch<Domain[]>("/api/domains");
        if (mounted) {
          setDomains(data || []);
          // Update cache
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data || []));
        }
      } catch (err) {
        console.error("Failed to load from API, falling back to cache:", err);
        // Fallback to local storage
        const cached = localStorage.getItem(STORAGE_KEY);
        if (mounted && cached) {
          try {
            setDomains(JSON.parse(cached));
          } catch {
            setDomains([]);
          }
        }
        toast.error("Offline mode: loaded from cache");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  // Sync to local storage whenever domains change (as backup/cache)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(domains));
  }, [domains]);

  const addDomain = useCallback(async (domain: Domain) => {
    // Optimistic update
    setDomains((prev) => [...prev, domain]);

    try {
      await apiFetch("/api/domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(domain),
      });
    } catch (err) {
      console.error("Failed to save domain:", err);
      toast.error("Failed to save to server");
      // Revert optimism if needed, but for now we keep local state and hope for sync later
      // A more robust solution would verify sync status
    }
  }, []);

  const updateDomain = useCallback(async (updated: Domain) => {
    // Optimistic update
    setDomains((prev) => prev.map((k) => (k.id === updated.id ? updated : k)));

    try {
      await apiFetch("/api/domains", {
        method: "POST", // Backend uses POST for create/update (overwrite)
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
    } catch (err) {
      console.error("Failed to update domain:", err);
      toast.error("Failed to update server");
    }
  }, []);

  const deleteDomain = useCallback(async (id: string, name: string) => { // Modified signature to accept name
    // Optimistic update
    setDomains((prev) => prev.filter((k) => k.id !== id));

    try {
      const filename = toKebabCase(name) + ".json";
      await apiFetch(`/api/domains/${filename}`, {
        method: "DELETE",
      });
      toast.success("Domain deleted (archived) on server");
    } catch (err) {
      console.error("Failed to delete domain:", err);
      toast.error("Failed to delete on server");
    }
  }, []);

  return { domains, loading, addDomain, updateDomain, deleteDomain };
}
