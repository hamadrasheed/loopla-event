export { runtime, dynamic } from "./config";
import { NextResponse } from "next/server";
import { getEvents, createEvent } from "@/src/server/services/events.service";
import { SortQuerySchema } from "@/src/schemas/events.schema";

function errorResponse(message: string, status = 500, details?: unknown) {
  return NextResponse.json(
    { error: message, details },
    { status }
  );
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const parsed = SortQuerySchema.safeParse({
      sort: url.searchParams.get("sort") || undefined,
    });
    const sortBy = parsed.success ? parsed.data.sort : "title";

    const events = await getEvents(sortBy);
    return NextResponse.json(events);
  } catch (err) {
    console.error("GET /events failed:", err);
    return errorResponse("Failed to fetch events", 500);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const result = await createEvent(body);

    if (!result.ok) {
      const { fieldErrors, formErrors } = result.error;
      return errorResponse("Validation failed", 400, { fieldErrors, formErrors });
    }

    return NextResponse.json(result.value, { status: 201 });
  } catch (err) {
    console.error("POST /events failed:", err);
    return errorResponse("Failed to create event", 500);
  }
}
