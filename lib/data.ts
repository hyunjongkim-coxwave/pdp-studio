import type { Scenario, Component, Market, Region } from "@/lib/types";

// 시나리오 데이터 로드
export async function getScenarios(): Promise<Scenario[]> {
  const res = await fetch("/data/scenarios.json");
  const data = await res.json();
  return data.scenarios;
}

// 컴포넌트 마스터 데이터 로드
export async function getComponents(): Promise<Component[]> {
  const res = await fetch("/data/components.json");
  const data = await res.json();
  return data.components;
}

// 마켓 데이터 로드
export async function getMarkets(): Promise<{ regions: Region[]; markets: Market[] }> {
  const res = await fetch("/data/markets.json");
  return res.json();
}
