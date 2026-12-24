
import { NextResponse } from "next/server";
// Daily listing-refresh stub. Wire this to real, permitted listing sources
// (agent submissions, partner APIs, or sources whose terms allow it).
// It intentionally does NOT fake live scraping results.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    refreshedAt: new Date().toISOString(),
    status: "stub",
    message: "No live source connected yet. Connect agent submissions or a permitted listings API here; see README 'Daily refresh'.",
    cities: ["Abuja", "Lagos", "Kaduna", "Port Harcourt"],
  });
}
