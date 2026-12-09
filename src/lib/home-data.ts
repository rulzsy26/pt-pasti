import { clients as dummyClients, stats as dummyStats } from "@/data/dummy/team";

export interface Stat { value: string; label: string }
export interface ClientLogo { name: string; sector?: string; logo?: string } // logo: path di /public, setelah ada izin klien

export const stats: Stat[] = dummyStats;
export const clients: ClientLogo[] = dummyClients;
