"use client";

import { useEffect, useState } from "react";

import {
  HeartHandshake,
  MapPin,
  Sparkles,
  CalendarDays,
  Stethoscope,
  UserRound,
} from "lucide-react";

// @ts-expect-error CSS imports are handled by the framework bundler.
import "@/components/ui/early-joiners.css";


// =====================================================
// Types
// =====================================================

type JoinerRole = "patient" | "partner";

interface Joiner {
  role: JoinerRole;
  name: string;
  city: string;
  specialty: string | null;
  created_at: string;
}

interface ApiResponse {
  members?: Joiner[];
  error?: string;
}

// =====================================================
// Helpers
// =====================================================

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "?";

  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function formatJoinDate(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
  }).format(parsed);
}

// =====================================================
// Joiner Card
// =====================================================

function JoinerCard({ member }: { member: Joiner }) {
  const isPartner = member.role === "partner";

  return (
    <article className="joiner-card">
      <div className="joiner-card-glow" />

      <div className="joiner-card-top">
        <div className="joiner-avatar">
          <span>{getInitials(member.name)}</span>
          <span className="joiner-avatar-status" />
        </div>

        <div className="joiner-role">
          {isPartner ? (
            <>
              <Stethoscope size={12} />
              Therapist
            </>
          ) : (
            <>
              <UserRound size={12} />
              Patient
            </>
          )}
        </div>
      </div>

      <div className="joiner-information">
        <h3>{member.name}</h3>

        <div className="joiner-location">
          <MapPin size={14} />
          <span>{member.city}</span>
        </div>

        {member.specialty && (
          <div className="joiner-specialty">{member.specialty}</div>
        )}
      </div>

      <div className="joiner-card-footer">
        <div className="joiner-footer-label">
          <HeartHandshake size={15} />
          <span>Early access member</span>
        </div>

        <div className="joiner-date">
          <CalendarDays size={13} />
          <span>{formatJoinDate(member.created_at)}</span>
        </div>
      </div>
    </article>
  );
}

// =====================================================
// Main Component
// =====================================================

export function EarlyJoiners() {
  const [members, setMembers] = useState<Joiner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMembers() {
      try {
        const response = await fetch("/api/waitlist/highlights", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load early joiners.");
        }

        const result: ApiResponse = await response.json();

        setMembers(result.members ?? []);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Early joiners loading error:", error);
        setMembers([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadMembers();

    return () => controller.abort();
  }, []);

  // Hide section if there are no approved registrations.
  if (!loading && members.length === 0) {
    return null;
  }

  return (
    <section
      className="early-joiners-section"
      aria-label="PhysioConnect early access members"
    >
      <div className="container">
        {/* SECTION HEADER */}

        <div className="early-joiners-header">
          <div className="early-joiners-heading">
            <span className="early-joiners-eyebrow">
              <Sparkles size={14} />
              OUR GROWING COMMUNITY
            </span>

            <h2>
              Meet our <span>early joiners.</span>
            </h2>

            <p>
              People taking the first step towards a more convenient
              physiotherapy experience.
            </p>
          </div>

          <div className="early-joiners-live">
            <span className="early-live-dot" />
            <span>Early access community</span>
          </div>
        </div>

        {/* CAROUSEL */}

        <div className="early-joiners-viewport">
          {loading ? (
            <div className="early-joiners-loading">
              {Array.from({ length: 3 }).map((_, index) => (
                <div className="joiner-skeleton" key={index} />
              ))}
            </div>
          ) : (
            <div className="early-joiners-track">
              {/* Original cards */}

              <div className="early-joiners-group">
                {members.map((member, index) => (
                  <JoinerCard
                    key={`${member.name}-${member.created_at}-${index}`}
                    member={member}
                  />
                ))}
              </div>

              {/* Duplicate cards for seamless scrolling */}

              <div className="early-joiners-group" aria-hidden="true">
                {members.map((member, index) => (
                  <JoinerCard
                    key={`duplicate-${member.name}-${member.created_at}-${index}`}
                    member={member}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="early-joiners-bottom">
          <HeartHandshake size={16} />
          <span>Every journey begins with one small step.</span>
        </p>
      </div>
    </section>
  );
}
