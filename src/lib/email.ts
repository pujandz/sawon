/** A new Gmail message in the browser. `subject` and `body` are already encoded. */
export const gmail = (to: string, subject = '', body = '') => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${subject && `&su=${subject}`}${body && `&body=${body}`}`;
/** Says whether the text reached the clipboard. */
export const copyText = (text: string) => navigator.clipboard?.writeText(text).then(() => true, () => false) ?? Promise.resolve(false);
