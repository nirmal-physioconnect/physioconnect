
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="container legal-content">
        <Link href="/" className="legal-back">
          <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          <span>Back to PhysioConnect</span>
        </Link>

        <span className="section-kicker">YOUR PRIVACY</span>

        <h1>Privacy policy</h1>

        <p>
          This starter privacy notice is a placeholder and must be reviewed and
          completed by PhysioConnect before launch.
        </p>

        <h2>Information you submit</h2>
        <p>
          If you join the waitlist, we collect the name, phone number, city,
          role and care interest you submit. The information is sent to the
          waitlist service configured by PhysioConnect.
        </p>

        <h2>Cookies and local storage</h2>
        <p>
          Essential preferences support the website and theme. Optional
          analytics or marketing technologies should only be activated after
          you provide the relevant consent. This starter does not load
          third-party analytics or advertising scripts.
        </p>

        <h2>Your choices</h2>
        <p>
          You can change optional cookie preferences using the cookie settings
          control on the website. Add a verified contact email and applicable
          data-subject request process here before publishing.
        </p>

        <h2>Contact</h2>
        <p>
          <a href="mailto:nirmalphysioconnect@gmail.com">
            nirmalphysioconnect@gmail.com
          </a>
        </p>
      </div>
    </main>
  );
}
