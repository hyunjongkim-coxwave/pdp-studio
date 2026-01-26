"use client";

import { useEffect, useState } from "react";
import type { Market, Region } from "@/lib/types";
import { getMarkets } from "@/lib/data";

export function useMarkets() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    getMarkets()
      .then((data) => {
        if (!isActive) {
          return;
        }
        setMarkets(data.markets);
        setRegions(data.regions);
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

  return { markets, regions, loading };
}
