import {NextRequest, NextResponse} from "next/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");

  // Mock user data
  const users = Array.from({length: limit}, (_, i) => ({
    id: (page - 1) * limit + i + 1,
    name: `User ${(page - 1) * limit + i + 1}`,
    email: `user${(page - 1) * limit + i + 1}@example.com`,
  }));

  return NextResponse.json({
    users,
    pagination: {
      page,
      limit,
      total: 100, // Mock total
    },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  return NextResponse.json(
    {
      id: Date.now(),
      ...body,
      created: true,
    },
    {status: 201},
  );
}
