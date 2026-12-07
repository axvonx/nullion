/** The answer bank's domains: a category's folder under bank/ (src/data/bank-format.ts checks each file's header). */
// everyday-computing: WIP (2026-11-29), no categories yet: computing as most players meet it (devices and ports, the
// web, everyday software, games, AI), so days can mix broad prompts with the deep ones (see SCHEDULE_WIP).
export const DOMAINS = ['os-systems', 'languages-tools', 'hardware-security-history', 'data-graphics-algorithms', 'everyday-computing'] as const;
export type Domain = (typeof DOMAINS)[number];

/**
 * What pooled runs (Endless) draw by (src/core/pool-draw.ts): a bank domain, except the history and people categories
 * filed under hardware-security-history, which draw as 'computing-history' (src/data/bank.ts, owner 2026-12-06).
 */
export type Topic = Domain | 'computing-history';
