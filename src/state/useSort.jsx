
import { useState, useMemo } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");

  const sorted = useMemo(() => {
    if (!Array.isArray(items)) return null;

    return [...items].sort((a, b) => {
      if (key === "rating") {
        return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      }

      return (a.title || "").localeCompare(b.title || "");
    });
  }, [items, key]);

  return {
    sorted,
    key,
    choose: setKey,
  };
}
