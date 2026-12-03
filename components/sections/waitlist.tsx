"use client";

import { useRef, useState, type FormEvent } from "react";

import {
  CheckCircle2,
  Copy,
  LoaderCircle,
  ArrowRight,
  UserRound,
  Stethoscope,
  ShieldCheck,
  Clock3,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

import { cities, specialties } from "@/lib/site-data";

// =====================================================
// Types
// =====================================================

type Role = "patient" | "partner";

type Status = "idle" | "loading" | "success";

interface WaitlistResponse {
  ok?: boolean;
  passId?: string;
  error?: string;
}

interface WaitlistPayload {
  role: Role;
  name: string;
  phone: string;
  city: string;
  specialty: string;
  website: string;
}

// =====================================================
// Helpers
// =====================================================

function isValidIndianMobile(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");

  const mobile =
    digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;

  return /^[6-9]\d{9}$/.test(mobile);
}

// =====================================================
// Component
// =====================================================

export function Waitlist() {
  const [role, setRole] = useState<Role>("patient");
  const [status, setStatus] = useState<Status>("idle");

  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  // Prevent rapid duplicate submissions.
  const submittingRef = useRef(false);

  // ===================================================
  // Submit registration
  // ===================================================

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submittingRef.current || status === "loading") {
      return;
    }

    setError("");

    const form = e.currentTarget;
    const fd = new FormData(form);

    const payload: WaitlistPayload = {
      role,
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      city: String(fd.get("city") || ""),
      specialty: String(fd.get("specialty") || ""),
      website: String(fd.get("website") || "").trim(),
    };

    // -----------------------------------------------
    // Client-side validation
    // -----------------------------------------------

    if (payload.name.length < 2 || payload.name.length > 80) {
      setError("Please enter a valid full name.");
      return;
    }

    if (!isValidIndianMobile(payload.phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!cities.includes(payload.city as (typeof cities)[number])) {
      setError("Please select a valid city.");
      return;
    }

    if (!specialties.some((item) => item.title === payload.specialty)) {
      setError("Please select a valid physiotherapy category.");
      return;
    }

    // -----------------------------------------------
    // Start submission
    // -----------------------------------------------

    submittingRef.current = true;
    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      const body: WaitlistResponse | null = await response
        .json()
        .catch(() => null);

      if (!response.ok) {
        throw new Error(
          body?.error || "We could not submit your details. Please try again.",
        );
      }

      // ---------------------------------------------
      // Validate server response
      // ---------------------------------------------

      if (
        !body?.passId ||
        typeof body.passId !== "string" ||
        !body.passId.trim()
      ) {
        throw new Error(
          "Registration could not be confirmed. Please try again.",
        );
      }

      // ---------------------------------------------
      // Registration successful
      // ---------------------------------------------

      setPass(body.passId.trim());
      setCopied(false);
      setError("");
      setStatus("success");

      // Keep submission lock active until
      // the user chooses to register another person.
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );

      submittingRef.current = false;
      setStatus("idle");
    }
  }

  // ===================================================
  // Copy registration pass
  // ===================================================

  async function copyPass() {
    if (!pass) return;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(pass);

      setCopied(true);
      setError("");
    } catch {
      setCopied(false);

      setError(
        "Unable to copy automatically. Please select your pass ID manually.",
      );
    }
  }

  // ===================================================
  // Change registration role
  // ===================================================

  function changeRole(nextRole: Role) {
    if (role === nextRole || status === "loading") {
      return;
    }

    submittingRef.current = false;

    setRole(nextRole);
    setStatus("idle");

    setError("");
    setPass("");
    setCopied(false);
  }

  // ===================================================
  // Register another person
  // ===================================================

  function registerAnother() {
    submittingRef.current = false;

    setStatus("idle");
    setError("");
    setPass("");
    setCopied(false);

    setRole("patient");
  }

  // ===================================================
  // Render
  // ===================================================

  return (
    <section
      id="waitlist"
      className="waitlist-section"
      aria-labelledby="waitlist-main-title"
    >
      <div className="container">
        <div className="waitlist-shell">
          {/* =========================================
              LEFT: INTRODUCTION
          ========================================== */}

          <aside className="waitlist-aside">
            <div className="waitlist-aside-content">
              <div className="waitlist-kicker">
                <span className="waitlist-kicker-icon">
                  <Sparkles size={14} />
                </span>

                <span>EARLY ACCESS · PHYSIOCONNECT</span>
              </div>

              <h2 id="waitlist-main-title" className="waitlist-title">
                Better care.
                <br />
                <span>Closer to home.</span>
              </h2>

              <p className="waitlist-description">
                Be among the first to experience convenient, personalised
                physiotherapy at home. Your recovery journey starts here.
              </p>

              <div className="waitlist-benefits">
                <div className="waitlist-benefit">
                  <div className="waitlist-benefit-icon">
                    <Clock3 size={19} />
                  </div>

                  <div>
                    <h3>Priority access</h3>

                    <p>
                      Get early access to available morning and evening
                      appointments.
                    </p>
                  </div>
                </div>

                <div className="waitlist-benefit">
                  <div className="waitlist-benefit-icon">
                    <ShieldCheck size={19} />
                  </div>

                  <div>
                    <h3>Care you can trust</h3>

                    <p>
                      Connect with physiotherapists for personalised home care.
                    </p>
                  </div>
                </div>

                <div className="waitlist-benefit">
                  <div className="waitlist-benefit-icon">
                    <HeartHandshake size={19} />
                  </div>

                  <div>
                    <h3>Built around you</h3>

                    <p>
                      A convenient experience designed around your recovery and
                      schedule.
                    </p>
                  </div>
                </div>
              </div>

              <div className="waitlist-aside-footer">
                <span className="waitlist-live-dot" />
                <span>Launching across West Bengal</span>
              </div>
            </div>

            <div className="waitlist-decoration" aria-hidden="true">
              <div className="waitlist-decoration-circle waitlist-circle-one" />
              <div className="waitlist-decoration-circle waitlist-circle-two" />
            </div>
          </aside>

          {/* =========================================
              RIGHT: FORM / SUCCESS
          ========================================== */}

          <div className="waitlist-form-area">
            {status === "success" ? (
              /* =====================================
                 SUCCESS SCREEN
              ====================================== */

              <div
                className="waitlist-success"
                role="status"
                aria-live="polite"
              >
                <div className="success-icon-wrap">
                  <CheckCircle2 size={38} strokeWidth={1.8} />
                </div>

                <span className="success-eyebrow">REGISTRATION COMPLETE</span>

                <h3>
                  {role === "patient"
                    ? "You're on the list!"
                    : "Application received!"}
                </h3>

                <p className="success-description">
                  Thank you for being part of PhysioConnect. Keep your priority
                  pass ID safe for future reference.
                </p>

                <div className="success-pass-card">
                  <span>Your priority pass ID</span>

                  <div className="success-pass-value">
                    <strong>{pass}</strong>

                    <button
                      type="button"
                      onClick={copyPass}
                      aria-label="Copy priority pass ID"
                      className="success-copy-button"
                    >
                      {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                    </button>
                  </div>

                  <span className="success-copy-hint">
                    {copied
                      ? "Pass ID copied successfully"
                      : "Save this ID for your records"}
                  </span>

                  {error && (
                    <p className="waitlist-error" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="waitlist-another-button"
                  onClick={registerAnother}
                >
                  Register another person
                  <ArrowRight size={17} />
                </button>
              </div>
            ) : (
              /* =====================================
                 REGISTRATION FORM
              ====================================== */

              <>
                <div className="waitlist-form-top">
                  <span className="form-top-label">GET STARTED</span>

                  <h3>Join the waitlist</h3>

                  <p>
                    Tell us a little about yourself. It only takes a minute.
                  </p>
                </div>

                {/* ROLE SELECTOR */}

                <div
                  className="waitlist-role-tabs"
                  role="group"
                  aria-label="Choose your registration type"
                >
                  <button
                    type="button"
                    disabled={status === "loading"}
                    className={`waitlist-role-tab ${
                      role === "patient" ? "active" : ""
                    }`}
                    aria-pressed={role === "patient"}
                    onClick={() => changeRole("patient")}
                  >
                    <UserRound size={18} />

                    <span>
                      <strong>I&apos;m a patient</strong>
                      <small>I need physiotherapy</small>
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={status === "loading"}
                    className={`waitlist-role-tab ${
                      role === "partner" ? "active" : ""
                    }`}
                    aria-pressed={role === "partner"}
                    onClick={() => changeRole("partner")}
                  >
                    <Stethoscope size={18} />

                    <span>
                      <strong>I&apos;m a therapist</strong>
                      <small>I want to partner</small>
                    </span>
                  </button>
                </div>

                {/* REGISTRATION FORM */}

                <form
                  key={role}
                  className="waitlist-form"
                  onSubmit={submit}
                  aria-busy={status === "loading"}
                >
                  <input type="hidden" name="role" value={role} />

                  {/* FULL NAME */}

                  <div className="waitlist-field">
                    <label htmlFor="waitlist-name">Full name</label>

                    <input
                      id="waitlist-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      autoCapitalize="words"
                      placeholder="Enter your full name"
                      disabled={status === "loading"}
                    />
                  </div>

                  {/* PHONE + CITY */}

                  <div className="waitlist-form-row">
                    <div className="waitlist-field">
                      <label htmlFor="waitlist-phone">Phone / WhatsApp</label>

                      <input
                        id="waitlist-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        maxLength={16}
                        pattern="(?:\+?91[\s-]?)?[6-9](?:[\s-]?\d){9}"
                        title="Enter a valid Indian mobile number."
                        placeholder="+91 98765 43210"
                        disabled={status === "loading"}
                      />
                    </div>

                    <div className="waitlist-field">
                      <label htmlFor="waitlist-city">City</label>

                      <select
                        id="waitlist-city"
                        name="city"
                        defaultValue=""
                        required
                        disabled={status === "loading"}
                      >
                        <option value="" disabled>
                          Select your city
                        </option>

                        {cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* SPECIALTY / CARE CATEGORY */}

                  <div className="waitlist-field">
                    <label htmlFor="waitlist-specialty">
                      {role === "patient"
                        ? "Which care do you need?"
                        : "Your clinical specialisation"}
                    </label>

                    <select
                      id="waitlist-specialty"
                      name="specialty"
                      defaultValue=""
                      required
                      disabled={status === "loading"}
                    >
                      <option value="" disabled>
                        Select a care category
                      </option>

                      {specialties.map((specialty) => (
                        <option key={specialty.id} value={specialty.title}>
                          {specialty.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* HONEYPOT */}

                  <div className="honeypot" aria-hidden="true">
                    <label htmlFor="waitlist-website">Website</label>

                    <input
                      id="waitlist-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* ERROR */}

                  {error && (
                    <p
                      className="waitlist-error"
                      role="alert"
                      aria-live="assertive"
                    >
                      {error}
                    </p>
                  )}

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    className="waitlist-submit-button"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <LoaderCircle className="spin" size={19} />
                        Submitting your details...
                      </>
                    ) : (
                      <>
                        {role === "patient"
                          ? "Reserve my priority pass"
                          : "Apply as a partner"}

                        <ArrowRight size={19} />
                      </>
                    )}
                  </button>

                  {/* PRIVACY */}

                  <p className="waitlist-privacy">
                    <ShieldCheck size={15} />
                    Your information stays private. We only use it for
                    PhysioConnect updates.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
