import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {email, password, first_name, last_name, invite_code} = body;

    // Basic validation - just check required fields exist
    if (!email || !password) {
      return NextResponse.json({error: "Email and password are required"}, {status: 400});
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user with minimal validation
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        first_name: first_name || null,
        last_name: last_name || null,
        invite_code: invite_code || null,
        is_email_verified: false, // Default to false as per architecture
      },
    });

    // Return user data without password
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {password: _password, ...userWithoutPassword} = user;

    return NextResponse.json(userWithoutPassword, {status: 201});
  } catch (error) {
    console.error("Error creating user:", error);

    // Handle unique constraint violation
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return NextResponse.json({error: "User with this email already exists"}, {status: 409});
    }

    return NextResponse.json({error: "Internal server error"}, {status: 500});
  }
}
