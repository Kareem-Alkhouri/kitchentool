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

// ⚠️ ligger bara i minnet (försvinner när servern startas om)
let BOOKINGS: Booking[] = [];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const resourceId = searchParams.get("resourceId");
  const date = searchParams.get("date");
  const userId = searchParams.get("userId");

  // ✅ HÄMTA "MINA BOKNINGAR"
  if (userId) {
    const mine = BOOKINGS.filter((b) => b.userId === userId);
    return NextResponse.json({ bookings: mine });
  }

  // ✅ HÄMTA BOKNINGAR FÖR DAG + RESOURCE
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

  const booking: Booking = {
    id: crypto.randomUUID(),
    resourceId: body.resourceId,
    start: body.start,
    end: body.end,
    durationMinutes: body.durationMinutes,
    userId: body.userId,
  };

  BOOKINGS.push(booking);

  return NextResponse.json({ ok: true, booking });
}
