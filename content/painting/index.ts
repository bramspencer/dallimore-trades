import type { LandingContent } from "../types";
import { painting as geelong } from "./geelong";

/* Painting location pages. The key is the URL segment: /painting/<key>. */
export const paintingLocations: Record<string, LandingContent> = {
  geelong,
};
