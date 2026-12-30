import { me } from '@/content';

export const n2 = (n: number) => String(n).padStart(2, '0');
export const mailto = (subject: string) => `mailto:${me.email}?subject=${encodeURIComponent(subject)}`;
export const tel = `tel:${me.phone.replace(/[^+\d]/g, '')}`;
/** A line may break after a dot, never before one. */
export const dots = (text: string) => text.replaceAll(' · ', '\u00a0· ');
export const external = { target: '_blank', rel: 'noopener' } as const;
