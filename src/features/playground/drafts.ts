export type Draft = { html: string; css: string };
const drafts = new Map<string, Draft>();
export const getDraft = (id: string) => drafts.get(id);
export const setDraft = (id: string, draft: Draft) => drafts.set(id, draft);
export const clearDraftsForTest = () => drafts.clear();
