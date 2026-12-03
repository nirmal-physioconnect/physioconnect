import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from("waitlist")
      .select("role, name, city, specialty, created_at")
      .eq("is_public", true)
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) {
      console.error("Waitlist highlights error:", error.message);

      return NextResponse.json(
        { error: "Unable to load early joiners." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { members: data ?? [] },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, max-age=60, stale-while-revalidate=120",
        },
      },
    );
  } catch (error) {
    console.error("Highlights API error:", error);

    return NextResponse.json(
      { error: "Unable to load early joiners." },
      { status: 500 },
    );
  }
}
