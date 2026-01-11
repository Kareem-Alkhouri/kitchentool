// app/api/bookings/route.ts
import { NextResponse } from "next/server";

type Booking = {
  id: string;
  resourceId: string;
  start: string;
  end: string;
  durationMinutes: number;
  userId: string;
};

//ligger bara i minnet (försvinner när servern startas om)
const BOOKINGS: Booking[] = [];

function hasOverlap(candidate: Booking) {
  const candidateStart = new Date(candidate.start).getTime();
  const candidateEnd = new Date(candidate.end).getTime();

  return BOOKINGS.some((b) => {
    if (b.resourceId !== candidate.resourceId) return false;
    const start = new Date(b.start).getTime();
    const end = new Date(b.end).getTime();
    return candidateStart < end && start < candidateEnd;
  });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const resourceId = searchParams.get("resourceId");
  const date = searchParams.get("date");
  const userId = searchParams.get("userId");

  // HÄMTA "MINA BOKNINGAR"
  if (userId) {
    const mine = BOOKINGS.filter((b) => b.userId === userId);
    return NextResponse.json({ bookings: mine });
  }

  // HÄMTA BOKNINGAR FÖR DAG + RESOURCE
  if (resourceId && date) {
    const dayStart = new Date(`${date}T00:00:00`).getTime();
    const dayEnd = new Date(`${date}T23:59:59`).getTime();

    const filtered = BOOKINGS.filter((b) => {
      if (b.resourceId !== resourceId) return false;
      const s = new Date(b.start).getTime();
      return s >= dayStart && s <= dayEnd;
    });

    return NextResponse.json({ bookings: filtered });
  }

  return NextResponse.json({ bookings: [] });
}

export async function POST(req: Request) {
  const body = await req.json();

  if (!body?.resourceId || !body?.start || !body?.end || !body?.userId) {
    return NextResponse.json({ error: "Missing booking details" }, { status: 400 });
  }

  const start = new Date(body.start);
  const end = new Date(body.end);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return NextResponse.json({ error: "Invalid date format" }, { status: 400 });
  }
  if (end <= start) {
    return NextResponse.json({ error: "End time must be after start time" }, { status: 400 });
  }

  const durationMinutes = body.durationMinutes ?? (end.getTime() - start.getTime()) / 60_000;

  const booking: Booking = {
    id: crypto.randomUUID(),
    resourceId: body.resourceId,
    start: start.toISOString(),
    end: end.toISOString(),
    durationMinutes,
    userId: body.userId,
  };

  if (hasOverlap(booking)) {
    return NextResponse.json(
      { error: "That time overlaps with an existing booking for this resource." },
      { status: 409 },
    );
  }

  BOOKINGS.push(booking);

  return NextResponse.json({ ok: true, booking });
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  let body: { userId?: string } | null = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }

  if (!id || !body?.userId) {
    return NextResponse.json({ error: "Missing booking id or user" }, { status: 400 });
  }

  const idx = BOOKINGS.findIndex((b) => b.id === id && b.userId === body?.userId);
  if (idx === -1) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  const [removed] = BOOKINGS.splice(idx, 1);
  return NextResponse.json({ ok: true, booking: removed });
}
