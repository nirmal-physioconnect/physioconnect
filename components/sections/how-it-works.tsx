import Link from "next/link";
import { CalendarCheck, ShieldCheck, Activity, Check } from "lucide-react";
const steps = [
  {
    icon: CalendarCheck,
    title: "Choose your care",
    desc: "Pick a specialty and a Single, 5-Day or 10-Day plan that fits your recovery.",
    points: [
      "Six specialties to choose from",
      "Flexible morning and evening slots",
      "Same physio for multi-day plans",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Verify your session",
    desc: "Share your secure 4-digit PIN to confirm your physiotherapist at the door.",
    points: [
      "Unique PIN for every visit",
      "Confirms who is arriving",
      "Starts and closes the session",
    ],
  },
  {
    icon: Activity,
    title: "Recover and pay after",
    desc: "Track your progress with your therapist and pay only once the visit is done.",
    points: [
      "Range of motion and pain tracked",
      "Home exercise plan after each visit",
      "Cash payment after the session",
    ],
  },
];
export function HowItWorks() {
  return (
    <section id="how-it-works" className="how-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">SIMPLE. SAFE. PERSONAL.</span>
          <h2>How PhysioConnect works</h2>
          <p>
            From choosing your care to completing a session, each step is built
            to be simple and safe.
          </p>
        </div>
        <div className="steps-grid">
          {steps.map((s, i) => (
            <article className={`step-card step-${i + 1}`} key={s.title}>
              <div className="step-icon">
                {(() => {
                  const Icon = s.icon;
                  return <Icon size={30} />;
                })()}
                <span>{i + 1}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>
                    <Check size={16} />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="how-cta">
          <p>Care at home, a PIN you control, and payment after the visit.</p>
          <Link href="#waitlist" className="button button-coral">
            Join the waitlist
          </Link>
        </div>
      </div>
    </section>
  );
}
