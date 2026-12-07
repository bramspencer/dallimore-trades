/** True in `next dev`. Missing-photo placeholders show their builder labels only here,
 *  so a missing image never shows "Before photo"-style notes to real visitors. */
export const SHOW_PLACEHOLDER_LABELS = process.env.NODE_ENV === "development";
