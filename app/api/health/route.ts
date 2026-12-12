import { NextResponse } from "next/server";
import { getLeadStore } from "@/lib/database/store";
import { emailConfigured } from "@/lib/email/notify";

export const dynamic = "force-dynamic";

/** Liveness and configuration summary. Reveals no secrets or connection details. */
export function GET() {
  const store = getLeadStore();
  return NextResponse.json(
    { status: "ok", time: new Date().toISOString(), leadStore: store?.name ?? "not-configured", email: emailConfigured() ? "configured" : "not-configured" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
