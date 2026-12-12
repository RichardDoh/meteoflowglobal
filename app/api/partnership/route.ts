import { handleSubmission } from "@/lib/forms/handleSubmission";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return handleSubmission("partnership", request);
}
