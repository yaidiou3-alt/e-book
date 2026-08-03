import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

const PDF_PATH = path.join(process.cwd(), "private", "life-maxing.pdf");
const DOWNLOAD_FILENAME = "Life-Maxing.pdf";

/**
 * Sert le PDF uniquement après vérification, côté serveur, qu'une session
 * Stripe payée correspond bien au `session_id` fourni. Le fichier vit dans
 * `private/` (hors de `public/`) : il n'est donc jamais accessible sans
 * passer par cette vérification.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.json({ error: "missing_session_id" }, { status: 400 });
  }

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json(
        { error: "payment_not_completed" },
        { status: 403 },
      );
    }
  } catch (error) {
    console.error("[api/download] unable to verify session", error);
    return NextResponse.json({ error: "invalid_session" }, { status: 403 });
  }

  try {
    const file = await readFile(PDF_PATH);
    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${DOWNLOAD_FILENAME}"`,
        "Content-Length": file.byteLength.toString(),
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("[api/download] pdf file missing or unreadable", error);
    return NextResponse.json({ error: "file_unavailable" }, { status: 500 });
  }
}
