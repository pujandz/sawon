import { me } from '@/content';

export const n2 = (n: number) => String(n).padStart(2, '0');
export const mailto = (subject: string) => `mailto:${me.email}?subject=${encodeURIComponent(subject)}`;
export const tel = `tel:${me.phone.replace(/[^+\d]/g, '')}`;
export const external = { target: '_blank', rel: 'noopener' } as const;
