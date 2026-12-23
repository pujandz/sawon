export const KINDS = [['SEO audit', 'AN SEO AUDIT'], ['Ongoing SEO', 'ONGOING SEO'], ['AEO', 'AEO FOR AI SEARCH'], ['Other', 'SOMETHING ELSE']] as const;
/** Shortest and longest value of each field. The server route and the Rust API use the same numbers. */
export const LIMITS = { name: [1, 120], contact: [3, 200], website: [0, 300], message: [0, 4000] } as const;
export type Brief = { kind: (typeof KINDS)[number][0]; name: string; contact: string; website: string; message: string; /** hidden trap for bots */ extra: string };
