import type { LandingContent } from "../types";
import { geelong } from "./geelong";

/* Every location page. The key is the URL segment: /bathroom-renovations/<key>.
   To add a suburb: copy geelong.ts, change the copy and photos, and register it here. */
export const locations: Record<string, LandingContent> = {
  geelong,
};
