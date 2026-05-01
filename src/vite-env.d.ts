/// <reference types="vite/client" />

import type { ElectronApi } from "./lib/types";

declare global {
  interface Window {
    electronApi: ElectronApi;
  }
}
