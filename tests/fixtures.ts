import { PRESETS } from "../src/content";
import type { Sheet } from "../src/types";
export const sample = (): Sheet => structuredClone(PRESETS[0].sheet);
