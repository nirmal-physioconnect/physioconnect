"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Accessibility,
  Bone,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Dumbbell,
  HeartPulse,
  PersonStanding,
  ShieldCheck,
} from "lucide-react";

import { specialties } from "@/lib/site-data";

const icons = [
  Bone,
  HeartPulse,
  Brain,
  Activity,
  Accessibility,
  PersonStanding,
];

const sessionSteps = [
  {
    number: "01",
    duration: "10 MIN",
    title: "Initial assessment",
    description:
      "Vitals, range of motion, pain assessment and understanding your condition.",
    Icon: ClipboardCheck,
  },
  {
    number: "02",
    duration: "30 MIN",
    title: "Personalised therapy",
    description:
      "Hands-on treatment and guided exercises tailored to your recovery goals.",
    Icon: Dumbbell,
  },
  {
    number: "03",
    duration: "10 MIN",
    title: "Recovery guidance",
    description:
      "Home exercise guidance, progress notes and secure session PIN sign-off.",
    Icon: ShieldCheck,
  },
];

const planDetails = [
  {
    label: "1 VISIT",
    title: "Initial Assessment",
    description:
      "A focused first visit to understand your condition and care needs.",
    Icon: ClipboardCheck,
  },
  {
    label: "5 SESSIONS",
    title: "Focused Recovery",
    description: "Consistent treatment with a dedicated physiotherapist.",
    Icon: Activity,
    featured: true,
  },
  {
    label: "10 SESSIONS",
    title: "Complete Rehab",
    description:
      "A structured recovery journey with ongoing progress tracking.",
    Icon: HeartPulse,
  },
];

export function Specialties() {
  const [selected, setSelected] = useState(0);

  const item = specialties[selected];

  return (
    <section id="categories" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">PERSONALISED HOME CARE</span>

          <h2>
            Six specialties,{" "}
            <span className="gradient-text">one doorstep.</span>
          </h2>

          <p>
            Choose the specialty closest to your condition and explore what your
            personalised home physiotherapy journey can include.
          </p>
        </div>

        {/* Specialty selection */}
        <div className="specialty-grid">
          {specialties.map((specialty, index) => {
            const Icon = icons[index] ?? Activity;
            const isSelected = selected === index;

            return (
              <button
                type="button"
                key={specialty.id}
                onClick={() => setSelected(index)}
                aria-pressed={isSelected}
                aria-controls="care-plans"
                className={`specialty-card ${isSelected ? "selected" : ""}`}
              >
                <div className="specialty-image">
                  <Image
                    src={specialty.image}
                    alt={`${specialty.title} home physiotherapy`}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                    className="specialty-image-content"
                  />

                  <span className="image-chip">Home visit</span>
                </div>

                <span className="specialty-icon">
                  <Icon size={22} aria-hidden="true" />
                </span>

                <h3>{specialty.title}</h3>

                <p className="specialty-summary">{specialty.summary}</p>

                <p className="specialty-focus">{specialty.focus}</p>

                <span className="card-action">
                  {isSelected ? "Showing plans below" : "Explore care plans"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Premium care journey */}
        <div
          id="care-plans"
          className="care-panel premium-care-panel"
          aria-labelledby="care-panel-title"
        >
          <div className="premium-care-top">
            <div className="premium-care-heading">
              <span className="care-eyebrow">
                <span className="care-eyebrow-dot" />
                YOUR PERSONAL RECOVERY JOURNEY
              </span>

              <h3 id="care-panel-title" aria-live="polite">
                Care designed around{" "}
                <span className="care-title-accent">{item.title}</span>
              </h3>

              <p>{item.focus}</p>
            </div>

            <Link
              href="#waitlist"
              className="button button-coral premium-care-button"
            >
              Reserve priority care
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          {/* Session overview */}
          <div className="premium-session-header">
            <div>
              <span className="premium-section-label">
                THE SESSION EXPERIENCE
              </span>
              <h4>Your 50-minute care session</h4>
            </div>

            <span className="session-duration">
              <Clock3 size={15} aria-hidden="true" />
              45–60 MIN
            </span>
          </div>

          <div className="premium-session-timeline">
            {sessionSteps.map(
              ({ number, duration, title, description, Icon }) => (
                <article className="premium-session-step" key={number}>
                  <div className="session-step-visual">
                    <div className="session-step-icon">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="session-step-number">{number}</span>
                  </div>

                  <div className="session-step-content">
                    <span className="session-step-duration">{duration}</span>

                    <h5>{title}</h5>

                    <p>{description}</p>
                  </div>
                </article>
              ),
            )}
          </div>

          {/* Recovery plans */}
          <div className="premium-plans-header">
            <div>
              <span className="premium-section-label">
                FLEXIBLE CARE OPTIONS
              </span>
              <h4>Choose your recovery plan</h4>
              <p>
                Explore different levels of support based on your physiotherapy
                needs.
              </p>
            </div>
          </div>

          <div className="premium-plan-grid">
            {item.plans.map((description, index) => {
              const plan = planDetails[index] ?? planDetails[0];
              const PlanIcon = plan.Icon;

              return (
                <article
                  className={`premium-plan-card ${
                    plan.featured ? "premium-plan-featured" : ""
                  }`}
                  key={`${item.title}-${index}`}
                >
                  {plan.featured && (
                    <span className="premium-plan-popular">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      MOST CHOSEN
                    </span>
                  )}

                  <div className="premium-plan-icon">
                    <PlanIcon size={22} aria-hidden="true" />
                  </div>

                  <span className="premium-plan-label">{plan.label}</span>

                  <h5>{plan.title}</h5>

                  <p className="premium-plan-description">
                    {description || plan.description}
                  </p>

                  <div className="premium-plan-divider" />

                  <div className="premium-plan-benefit">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>
                      {index === 1
                        ? "Dedicated physiotherapist"
                        : "Personalised care"}
                    </span>
                  </div>

                  <div className="premium-plan-benefit">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Session PIN verification</span>
                  </div>

                  <div className="premium-plan-benefit">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Pay after completed visit</span>
                  </div>

                  <Link
                    href="#waitlist"
                    className="premium-plan-link"
                    aria-label={`Join priority waitlist for ${plan.title}`}
                  >
                    Get started
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="premium-care-footer">
            <div className="premium-footer-icon">
              <ShieldCheck size={19} aria-hidden="true" />
            </div>

            <p>
              <strong>Your comfort comes first.</strong>
              Every care plan is personalised to your condition and discussed
              with you by your physiotherapist.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
