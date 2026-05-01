import type { ElectronApi } from "./types";

export const electronApi: ElectronApi | null =
  typeof window !== "undefined" && "electronApi" in window ? window.electronApi : null;
