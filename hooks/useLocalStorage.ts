import { useState, useEffect } from "react";

/**
 * Hook customizado para sincronizar estado com localStorage
 * @param key - Chave do localStorage
 * @param initialValue - Valor inicial se não houver nada salvo
 * @returns [value, setValue] - Tuple com valor e função de atualização
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Estado para armazenar nosso valor
  // Passa função inicial para useState para evitar leitura desnecessária do localStorage
  const [storedValue, setStoredValue] = useState<T>(() => {
    // Só acessa localStorage no cliente (não no SSR)
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      // Tenta buscar do localStorage
      const item = window.localStorage.getItem(key);
      // Parse do JSON ou retorna valor inicial
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // Se erro, retorna valor inicial
      console.error(`Error loading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Retorna uma versão wrapped do setter do useState que persiste no localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Permite que value seja uma função (como useState)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      // Salva no estado
      setStoredValue(valueToStore);

      // Salva no localStorage (só no cliente)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error saving localStorage key "${key}":`, error);
    }
  };

  // Sincroniza com mudanças de localStorage de outras abas
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error syncing localStorage key "${key}":`, error);
        }
      }
    };

    // Escuta mudanças de localStorage (de outras abas)
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key]);

  return [storedValue, setValue] as const;
}
