// Partner registry for the ClaimBoost white-label embed.
//
// MVP: partners live here as config (seed new ones by hand). Production moves this
// to a `partners` Postgres table + a self-serve onboarding flow (see the spec at
// BanksVault 05_Strategy/ClaimBoost-embed-backend-spec.md). Each partner drops a
// one-line <iframe src="https://<embed-host>/embed/<key>"> into their site.

export type Partner = {
  key: string;
  name: string;
  accent: string; // primary brand color for the widget
  accent2: string; // secondary
  ink: string; // card text color base ("dark" cards) — kept simple here
  theme: "dark" | "light";
  allowedDomain: string; // origin allow-list for /api/submit (anti-abuse; key is public)
  plan: { monthly: number; perPacket: number; setup: number; minMonths: number };
  active: boolean;
};

export const PARTNERS: Record<string, Partner> = {
  dryright: {
    key: "dryright",
    name: "Dry Right",
    accent: "#f2447b",
    accent2: "#f9a23c",
    ink: "#0c1014",
    theme: "dark",
    allowedDomain: "dryrightflood.com",
    plan: { monthly: 199, perPacket: 30, setup: 500, minMonths: 3 },
    active: true,
  },
  "hammers-and-halos": {
    key: "hammers-and-halos",
    name: "Hammers & Halos",
    accent: "#c9a86a",
    accent2: "#24364b",
    ink: "#1f1f1f",
    theme: "light",
    allowedDomain: "hammersandhalos.com",
    plan: { monthly: 199, perPacket: 30, setup: 500, minMonths: 3 },
    active: true,
  },
};

export function getPartner(key: string): Partner | null {
  const p = PARTNERS[key?.toLowerCase?.() || ""];
  return p && p.active ? p : null;
}
