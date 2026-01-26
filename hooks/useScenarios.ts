"use client";

import { useEffect, useState } from "react";
import type { Scenario } from "@/lib/types";
import { getScenarios } from "@/lib/data";

export function useScenarios() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    getScenarios()
      .then((data) => {
        if (isActive) {
          setScenarios(data);
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return { scenarios, loading };
}
