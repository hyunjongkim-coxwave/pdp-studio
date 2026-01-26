"use client";

import { useEffect, useState } from "react";
import type { Component } from "@/lib/types";
import { getComponents } from "@/lib/data";

export function useComponents() {
  const [components, setComponents] = useState<Component[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    getComponents()
      .then((data) => {
        if (isActive) {
          setComponents(data);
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

  return { components, loading };
}
