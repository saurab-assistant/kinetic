import type { Store } from "./types";
import { kinetic } from "../data/stores/kinetic";
export const stores: Store[] = [kinetic];
export const getStore = (slug: string) => stores.find((s) => s.slug === slug);
