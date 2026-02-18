import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const timetables = await db.timetable.findMany({
      orderBy: [
        { day: "asc" },
        { time: "asc" },
      ],
    });

    return NextResponse.json(timetables, { status: 200 });
  } catch (error) {
    console.error("Error fetching timetables:", error);
    return NextResponse.json(
      { error: "Failed to fetch timetables" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { day, time, subject, grade, venue } = body;

    if (!day || !time || !subject || !grade) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const timetable = await db.timetable.create({
      data: {
        day,
        time,
        subject,
        grade,
        venue: venue || null,
      },
    });

    return NextResponse.json(timetable, { status: 201 });
  } catch (error) {
    console.error("Error creating timetable:", error);
    return NextResponse.json(
      { error: "Failed to create timetable" },
      { status: 500 }
    );
  }
}
