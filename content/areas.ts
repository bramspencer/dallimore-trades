/* Service areas. Each landing page variant is the Geelong page with only the
   place-name copy swapped, so every page mentions its own area and nothing else. */

export type Area = {
  /** Short adjective form: "Bellarine bathroom renovations", "Why Bellarine homeowners…" */
  label: string;
  /** Noun form: "the Bellarine" */
  noun: string;
  /** Possessive: "the Bellarine’s" */
  possessive: string;
  /** "right here on the Bellarine" */
  here: string;
  /** Whether stat lines can name the area (true only where the numbers were counted). */
  statsNamed: boolean;
};

export const AREAS = {
  geelong: { label: "Geelong", noun: "Geelong", possessive: "Geelong’s", here: "right here in Geelong", statsNamed: true },
  bellarine: { label: "Bellarine", noun: "the Bellarine", possessive: "the Bellarine’s", here: "right here on the Bellarine", statsNamed: false },
  "surf-coast": { label: "Surf Coast", noun: "the Surf Coast", possessive: "the Surf Coast’s", here: "right here on the Surf Coast", statsNamed: false },
} satisfies Record<string, Area>;

export type AreaKey = keyof typeof AREAS;

/** Deep copy so variants never mutate the base content object. */
export const clone = <T,>(o: T): T => structuredClone(o);
