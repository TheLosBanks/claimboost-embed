import { PARTNERS } from "@/lib/partners";

export default function Home() {
  const host = process.env.NEXT_PUBLIC_EMBED_HOST || "https://claimboost-embed.vercel.app";
  const partners = Object.values(PARTNERS);

  return (
    <main style={{ fontFamily: "Inter, system-ui, sans-serif", maxWidth: 1000, margin: "0 auto", padding: "48px 24px", color: "#111" }}>
      <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#7c5cff" }}>ClaimBoost · White-Label Embed</p>
      <h1 style={{ fontSize: 40, fontWeight: 800, marginTop: 8, lineHeight: 1.05 }}>The embeddable Claim Maximizer</h1>
      <p style={{ fontSize: 17, color: "#444", marginTop: 14, maxWidth: 680 }}>
        Restoration partners drop one line of code into their site. A homeowner fills out the co-branded
        claim intake, ClaimBoost builds the appeal packet, and the partner gets the lead. Each packet is
        counted for billing ($199/mo + $30/packet + $500 setup).
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 40 }}>Integration (one line)</h2>
      <pre style={{ background: "#0e131b", color: "#d7e0ea", padding: 16, borderRadius: 10, overflowX: "auto", fontSize: 13, marginTop: 12 }}>
{`<iframe
  src="${host}/embed/<partner-key>"
  style="width:100%;border:0;min-height:620px"
  title="Maximize Your Claim"
></iframe>`}
      </pre>

      <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 40 }}>Live partner previews</h2>
      <div style={{ display: "grid", gap: 28, gridTemplateColumns: "1fr 1fr", marginTop: 16 }}>
        {partners.map((p) => (
          <div key={p.key}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>{p.name} <span style={{ color: "#999", fontWeight: 400 }}>· key: {p.key}</span></div>
            <iframe
              src={`/embed/${p.key}`}
              style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 12, minHeight: 640, background: p.theme === "dark" ? "#0c1014" : "#f6f7f9" }}
              title={`${p.name} embed`}
            />
          </div>
        ))}
      </div>

      <p style={{ fontSize: 13, color: "#888", marginTop: 40 }}>
        MVP scaffold. Partner registry is config in <code>lib/partners.ts</code>. Production adds a partners
        table, the submissions/packet-billing store, origin enforcement, and the live ClaimBoost engine call.
        Spec: BanksVault 05_Strategy/ClaimBoost-embed-backend-spec.md.
      </p>
    </main>
  );
}
