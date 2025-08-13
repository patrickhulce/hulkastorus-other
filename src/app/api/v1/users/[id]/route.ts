import {NextRequest, NextResponse} from "next/server";

export async function GET(request: NextRequest, {params}: {params: Promise<{id: string}>}) {
  const {id} = await params;

  return NextResponse.json({
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
  });
}

export async function PUT(request: NextRequest, {params}: {params: Promise<{id: string}>}) {
  const {id} = await params;
  const body = await request.json();

  return NextResponse.json({
    id,
    ...body,
    updated: true,
  });
}

export async function DELETE(request: NextRequest, {params}: {params: Promise<{id: string}>}) {
  const {id} = await params;

  return NextResponse.json({
    id,
    deleted: true,
  });
}
