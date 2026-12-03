import { ShieldCheck, LockKeyhole, Activity, Wallet } from "lucide-react";
const items = [
  [ShieldCheck, "Licence and background checked"],
  [LockKeyhole, "PIN-confirmed home visits"],
  [Activity, "Progress tracked every session"],
  [Wallet, "Pay only after the visit"],
] as const;
export function TrustBar() {
  return (
    <section
      className="trust-strip"
      aria-label="Why families trust PhysioConnect"
    >
      <div className="container trust-grid">
        {items.map(([Icon, label]) => (
          <div className="trust-item" key={label}>
            <span>
              <Icon size={21} />
            </span>
            <b>{label}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
