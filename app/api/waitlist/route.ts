import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { cities, specialties } from "@/lib/site-data";
import { supabaseAdmin } from "@/lib/supabase/admin";

// =====================================================
// Constants
// =====================================================

const SITE_CITIES = cities as readonly string[];

const SPECIALTY_NAMES: string[] = specialties.map((item) => item.title);

// =====================================================
// Validation schema
// =====================================================

const schema = z.object({
  role: z.enum(["patient", "partner"]),

  name: z.string().trim().min(2).max(80),

  phone: z.string().trim().min(10).max(16),

  city: z
    .string()
    .trim()
    .refine(
      (value) => SITE_CITIES.includes(value),
      "Please select a valid city.",
    ),

  specialty: z
    .string()
    .trim()
    .min(1, "Please select a specialty.")
    .max(100)
    .refine(
      (value) => SPECIALTY_NAMES.includes(value),
      "Please select a valid specialty.",
    ),

  website: z.string().max(500).optional().default(""),
});

// =====================================================
// POST /api/waitlist
// =====================================================

export async function POST(request: NextRequest) {
  try {
    // 1. Validate content type
    const contentType = request.headers
      .get("content-type")
      ?.split(";")[0]
      .trim()
      .toLowerCase();

    if (contentType !== "application/json") {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 415 },
      );
    }

    // 2. Parse request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 },
      );
    }

    // 3. Validate input
    const validation = schema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Please check your details and try again.",
          fields: validation.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = validation.data;

    // 4. Honeypot protection
    if (data.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 },
      );
    }

    // 5. Normalize Indian mobile number
    const digits = data.phone.replace(/\D/g, "");

    const ten =
      digits.length === 12 && digits.startsWith("91")
        ? digits.slice(2)
        : digits;

    if (!/^[6-9]\d{9}$/.test(ten)) {
      return NextResponse.json(
        {
          error: "Enter a valid 10-digit Indian mobile number.",
        },
        { status: 400 },
      );
    }

    // 6. Prepare database payload
    const registration = {
      role: data.role,
      name: data.name,
      phone: `+91${ten}`,
      city: data.city,

      // Save selected specialty for BOTH patients
      // and physiotherapist partners.
      specialty: data.specialty,
    };

    // 7. Insert into Supabase
    const { data: savedRegistration, error } = await supabaseAdmin
      .from("waitlist")
      .insert(registration)
      .select("pass_id")
      .single();

    // 8. Handle database errors
    if (error || !savedRegistration) {
      console.error("Waitlist database insertion failed:", error?.message);

      return NextResponse.json(
        {
          error: "We could not save your details. Please try again later.",
        },
        { status: 500 },
      );
    }

    // 9. Return success response
    return NextResponse.json(
      {
        ok: true,
        passId: savedRegistration.pass_id,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error(
      "Waitlist API error:",
      error instanceof Error ? error.message : "Unknown error",
    );

    return NextResponse.json(
      {
        error: "Unable to process your request right now.",
      },
      { status: 500 },
    );
  }
}
