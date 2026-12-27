"use client";
import { createContext, useContext, useState } from "react";
import { initialPlan, original, type Identity, type Plan } from "@/data/studio";

function useDraft() {
  const [brand, setBrand] = useState<Identity>(original);
  const [plan, setPlan] = useState<Plan>(initialPlan);
  return { brand, setBrand, plan, setPlan };
}
const Draft = createContext<ReturnType<typeof useDraft> | null>(null);
export function StudioState({ children }: { children: React.ReactNode }) {
  const draft = useDraft();
  return <Draft.Provider value={draft}>{children}</Draft.Provider>;
}
export function useStudio() {
  const draft = useContext(Draft);
  if (!draft) throw Error("StudioState is missing");
  return draft;
}
