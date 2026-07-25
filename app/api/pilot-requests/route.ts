import { NextResponse } from "next/server";

import { pilotRequestSchema, toPilotRequestRow } from "@/lib/atlas/pilot-request";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  const parsed = pilotRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Check the highlighted details and try again",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Pilot applications are temporarily unavailable" },
      { status: 503 },
    );
  }

  const { error } = await supabase
    .from("pilot_requests")
    .insert(toPilotRequestRow(parsed.data));

  if (error) {
    console.error("Atlas pilot request could not be stored", {
      code: error.code,
      message: error.message,
    });
    return NextResponse.json(
      { error: "We could not save your application. Please try again shortly." },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      accepted: true,
      message: "Your founding pilot application has been received.",
    },
    { status: 201 },
  );
}
