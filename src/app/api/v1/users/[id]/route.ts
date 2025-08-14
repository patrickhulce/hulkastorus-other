import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/db";

export async function DELETE(request: NextRequest, {params}: {params: Promise<{id: string}>}) {
  try {
    const {id} = await params;

    // Basic validation - check if id exists
    if (!id) {
      return NextResponse.json({error: "User ID is required"}, {status: 400});
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: {id},
    });

    if (!existingUser) {
      return NextResponse.json({error: "User not found"}, {status: 404});
    }

    // Delete user (this will cascade delete related records due to onDelete: Cascade)
    await prisma.user.delete({
      where: {id},
    });

    return NextResponse.json({message: "User deleted successfully"}, {status: 200});
  } catch (error) {
    console.error("Error deleting user:", error);

    return NextResponse.json({error: "Internal server error"}, {status: 500});
  }
}
