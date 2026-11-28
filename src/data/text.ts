// Shared placeholder helper. Any text written as soon('...') renders as a soft
// "Coming soon" note. Replace the whole soon(...) with a plain string when ready.
export type Text = string | { placeholder: true; text: string };
export const soon = (text = 'More detail on this is on the way.'): Text => ({ placeholder: true, text });
