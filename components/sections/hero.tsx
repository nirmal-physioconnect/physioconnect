"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Check,
  ShieldCheck,
  LockKeyhole,
  Activity,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
const target = new Date("2027-03-03T00:00:00+05:30");
export function Hero() {
  const [left, setLeft] = useState({ d: "--", h: "--", m: "--", s: "--" });
  useEffect(() => {
    const update = () => {
      const ms = Math.max(0, target.getTime() - Date.now()),
        s = Math.floor(ms / 1000);
      setLeft({
        d: String(Math.floor(s / 86400)).padStart(2, "0"),
        h: String(Math.floor((s % 86400) / 3600)).padStart(2, "0"),
        m: String(Math.floor((s % 3600) / 60)).padStart(2, "0"),
        s: String(s % 60).padStart(2, "0"),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" />
            Launching across West Bengal
          </span>
          <h1>
            Clinical-grade physiotherapy,{" "}
            <span className="gradient-text">delivered to your doorstep.</span>
          </h1>
          <p className="hero-description">
            Recover at home with degree-verified, background-checked
            physiotherapists. Every visit is confirmed with a 4-digit PIN, your
            progress stays private, and you pay only after the session.
          </p>
          <div className="hero-buttons">
            <Link href="#waitlist" className="button button-coral">
              Join the priority waitlist
            </Link>
            <Link href="#categories" className="button button-soft">
              Explore specialties
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>45–60 min</strong>
              <span>One-on-one sessions</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Degree-verified</span>
            </div>
            <div>
              <strong>₹0</strong>
              <span>Advance payment</span>
            </div>
          </div>
        </div>
        <div className="launch-card">
          <div className="launch-card-top">
            <div className="launch-label">
              <span className="launch-live-dot" />
              OFFICIAL LAUNCH COUNTDOWN
            </div>

            <span className="launch-date">
              <strong>03</strong> MAR <strong>2027</strong>
            </span>
          </div>

          <div className="launch-heading">
            <h3>Something better is on its way.</h3>
            <p>Your recovery journey starts soon.</p>
          </div>

          <div
            className="countdown"
            role="timer"
            aria-live="off"
            aria-label={`${left.d} days, ${left.h} hours, ${left.m} minutes and ${left.s} seconds until launch`}
          >
            {[
              { value: left.d, label: "DAYS" },
              { value: left.h, label: "HOURS" },
              { value: left.m, label: "MINUTES" },
              { value: left.s, label: "SECONDS" },
            ].map(({ value, label }) => (
              <div className="countdown-unit" key={label}>
                <div className="countdown-number">
                  <b key={`${label}-${value}`}>{value}</b>
                </div>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="assurance-grid">
            {[
              {
                Icon: ShieldCheck,
                title: "BPT / MPT certified",
                desc: "Licence and background verified",
              },
              {
                Icon: LockKeyhole,
                title: "4-digit session PIN",
                desc: "Confirms who arrives at your door",
              },
              {
                Icon: Activity,
                title: "Private progress records",
                desc: "Range of motion and pain tracked",
              },
              {
                Icon: Wallet,
                title: "Pay after the visit",
                desc: "Cash after each completed session",
              },
            ].map(({ Icon, title, desc }) => (
              <div className="assurance" key={title}>
                <Icon size={19} aria-hidden="true" />
                <div>
                  <b>{title}</b>
                  <span>{desc}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="launch-note">
            <Check size={15} aria-hidden="true" />
            Thoughtful, one-to-one care in the comfort of home
          </p>
        </div>
      </div>
    </section>
  );
}
