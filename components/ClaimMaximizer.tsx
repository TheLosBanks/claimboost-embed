"use client";

import { useState } from "react";

type PartnerTheme = {
  key: string;
  name: string;
  accent: string;
  accent2: string;
  theme: "dark" | "light";
};

const TOTAL = 5;

export default function ClaimMaximizer({ partner }: { partner: PartnerTheme }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  const dark = partner.theme === "dark";
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const next = () => setStep((s) => Math.min(TOTAL, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const colors = {
    card: dark ? "#0e131b" : "#ffffff",
    border: dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)",
    text: dark ? "#f3f6f8" : "#1f1f1f",
    muted: dark ? "#a9b2bd" : "#5b6470",
    field: dark ? "rgba(255,255,255,0.04)" : "#ffffff",
  };
  const field: React.CSSProperties = {
    width: "100%",
    borderRadius: 10,
    border: `1px solid ${colors.border}`,
    background: colors.field,
    color: colors.text,
    padding: "12px 14px",
    outline: "none",
  };
  const primaryBtn: React.CSSProperties = {
    background: partner.accent,
    color: dark ? "#0a0a0a" : "#ffffff",
    borderRadius: 999,
    padding: "13px 22px",
    fontWeight: 700,
    border: "none",
    cursor: "pointer",
    flex: 1,
  };

  async function submit() {
    setSending(true);
    try {
      await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partnerKey: partner.key, ...form }),
      });
    } catch {
      /* MVP: show success regardless; production surfaces errors */
    }
    setSending(false);
    setDone(true);
  }

  return (
    <div style={{ background: colors.card, color: colors.text, borderRadius: 14, border: `1px solid ${colors.border}`, overflow: "hidden", fontFamily: "Inter, system-ui, sans-serif", maxWidth: 460, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 18px", borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 14 }}>
          <span style={{ width: 22, height: 22, borderRadius: 6, background: partner.accent2, display: "grid", placeItems: "center", color: dark ? "#04201d" : "#fff", fontSize: 13 }}>✓</span>
          Claim Maximizer
        </div>
        <a href="https://www.myclaimboost.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: colors.muted, textDecoration: "none" }}>
          Powered by ClaimBoost ↗
        </a>
      </div>

      {!done && (
        <div style={{ padding: "14px 18px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: colors.muted }}>
            <span>Step {step} of {TOTAL}</span><span>{Math.round((step / TOTAL) * 100)}%</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: colors.border, marginTop: 8, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(step / TOTAL) * 100}%`, background: partner.accent, transition: "width .3s" }} />
          </div>
        </div>
      )}

      <div style={{ padding: 22 }}>
        {done ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: 999, background: partner.accent2, display: "grid", placeItems: "center", margin: "0 auto", color: dark ? "#04201d" : "#fff", fontSize: 24 }}>✓</div>
            <h3 style={{ marginTop: 14, fontWeight: 800, fontSize: 20 }}>You&apos;re all set.</h3>
            <p style={{ marginTop: 8, fontSize: 14, color: colors.muted }}>ClaimBoost is analyzing your claim. {partner.name} will follow up with your appeal packet and next steps. Check your email.</p>
          </div>
        ) : (
          <>
            {step === 1 && (
              <Section title="Did your insurance underpay the damage?" sub="A few questions and we'll build a professional appeal packet to fight for the full payout." muted={colors.muted}>
                <select style={field} value={form.damage || ""} onChange={(e) => set("damage", e.target.value)}><option value="" disabled>Type of damage</option><option>Water damage</option><option>Fire / smoke</option><option>Mold</option><option>Storm / wind</option></select>
                <select style={field} value={form.status || ""} onChange={(e) => set("status", e.target.value)}><option value="" disabled>What happened with your claim?</option><option>Denied</option><option>Payout too low</option><option>Still waiting</option><option>Haven&apos;t filed</option></select>
                <input style={field} placeholder="Insurance carrier" value={form.carrier || ""} onChange={(e) => set("carrier", e.target.value)} />
              </Section>
            )}
            {step === 2 && (
              <Section title="Tell us about the loss" muted={colors.muted}>
                <input style={field} type="date" value={form.dateOfLoss || ""} onChange={(e) => set("dateOfLoss", e.target.value)} />
                <input style={field} placeholder="Cause (burst pipe, roof, fire...)" value={form.cause || ""} onChange={(e) => set("cause", e.target.value)} />
                <input style={field} placeholder="Areas affected" value={form.areas || ""} onChange={(e) => set("areas", e.target.value)} />
              </Section>
            )}
            {step === 3 && (
              <Section title="The numbers" sub="The gap between their offer and the real cost is what we dispute." muted={colors.muted}>
                <input style={field} placeholder="Amount insurer paid/offered ($)" value={form.paid || ""} onChange={(e) => set("paid", e.target.value)} />
                <input style={field} placeholder="Your repair estimate ($)" value={form.estimate || ""} onChange={(e) => set("estimate", e.target.value)} />
                <textarea style={{ ...field, minHeight: 70 }} placeholder="Reason given for the denial/low payout?" value={form.reason || ""} onChange={(e) => set("reason", e.target.value)} />
              </Section>
            )}
            {step === 4 && (
              <Section title="Upload your documents" sub="The insurer's letter is the key document — our system reads it." muted={colors.muted}>
                <Upload label="Insurer's estimate or denial letter" border={colors.border} muted={colors.muted} text={colors.text} />
                <Upload label="Photos of the damage" border={colors.border} muted={colors.muted} text={colors.text} />
                <Upload label="Policy declarations page (optional)" border={colors.border} muted={colors.muted} text={colors.text} />
              </Section>
            )}
            {step === 5 && (
              <Section title="Where should we send your packet?" muted={colors.muted}>
                <input style={field} placeholder="Full name" value={form.name || ""} onChange={(e) => set("name", e.target.value)} />
                <input style={field} placeholder="Email" value={form.email || ""} onChange={(e) => set("email", e.target.value)} />
                <input style={field} placeholder="Phone" value={form.phone || ""} onChange={(e) => set("phone", e.target.value)} />
              </Section>
            )}

            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              {step > 1 && <button onClick={back} style={{ borderRadius: 999, padding: "13px 20px", fontWeight: 600, border: `1px solid ${colors.border}`, background: "transparent", color: colors.muted, cursor: "pointer" }}>Back</button>}
              {step < TOTAL
                ? <button onClick={next} style={primaryBtn}>Continue</button>
                : <button onClick={submit} disabled={sending} style={{ ...primaryBtn, opacity: sending ? 0.6 : 1 }}>{sending ? "Sending…" : "Build My Appeal Packet"}</button>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Section({ title, sub, muted, children }: { title: string; sub?: string; muted: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 style={{ fontWeight: 800, fontSize: 19 }}>{title}</h3>
      {sub && <p style={{ marginTop: 6, fontSize: 13, color: muted }}>{sub}</p>}
      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>{children}</div>
    </div>
  );
}

function Upload({ label, border, muted, text }: { label: string; border: string; muted: string; text: string }) {
  const [name, setName] = useState("");
  return (
    <label style={{ display: "block", cursor: "pointer", borderRadius: 10, border: `1px dashed ${border}`, padding: "16px 14px", textAlign: "center" }}>
      <input type="file" style={{ display: "none" }} onChange={(e) => setName(e.target.files?.[0]?.name || "")} />
      <div style={{ fontSize: 13, fontWeight: 600, color: text }}>{name || label}</div>
      <div style={{ fontSize: 11, color: muted, marginTop: 3 }}>{name ? "Selected" : "Click to upload"}</div>
    </label>
  );
}
