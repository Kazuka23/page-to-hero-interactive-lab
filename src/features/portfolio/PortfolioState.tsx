import { createContext, useContext, useState, type PropsWithChildren } from 'react';

export interface PortfolioDraft {
  purpose: string; audience: string; introduction: string; projects: string; sections: string; visual: string;
  folder: string; repository: string; publicUrl: string; updateSteps: string;
}
const initial: PortfolioDraft = { purpose: '', audience: '', introduction: '', projects: '', sections: '', visual: '', folder: '', repository: '', publicUrl: '', updateSteps: '' };
const PortfolioContext = createContext<{ draft: PortfolioDraft; update: (key: keyof PortfolioDraft, value: string) => void } | null>(null);

export function PortfolioProvider({ children }: PropsWithChildren) {
  const [draft, setDraft] = useState<PortfolioDraft>(initial);
  const update = (key: keyof PortfolioDraft, value: string) => setDraft(previous => ({ ...previous, [key]: value }));
  return <PortfolioContext.Provider value={{ draft, update }}>{children}</PortfolioContext.Provider>;
}
export function usePortfolio() { const value = useContext(PortfolioContext); if (!value) throw new Error('PortfolioProvider missing'); return value; }

