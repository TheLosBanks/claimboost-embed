import { getPartner } from "@/lib/partners";
import ClaimMaximizer from "@/components/ClaimMaximizer";

// The embeddable widget page. A partner drops this into their site via:
//   <iframe src="https://<host>/embed/<key>" style="width:100%;border:0;min-height:560px"></iframe>
// Rendered standalone (no chrome) so it sits cleanly inside the iframe.

export default async function EmbedPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const partner = getPartner(key);

  if (!partner) {
    return (
      <main style={{ fontFamily: "Inter, system-ui, sans-serif", padding: 24, color: "#555" }}>
        Unknown or inactive partner key.
      </main>
    );
  }

  return (
    <main style={{ padding: 12, background: "transparent" }}>
      <ClaimMaximizer
        partner={{ key: partner.key, name: partner.name, accent: partner.accent, accent2: partner.accent2, theme: partner.theme }}
      />
    </main>
  );
}

export const dynamic = "force-dynamic";
