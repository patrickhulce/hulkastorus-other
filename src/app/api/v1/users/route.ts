import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { nanoid } from "nanoid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { email, password, firstName, lastName, inviteCode } = body;
    
    if (!email || !password || !firstName || !lastName || !inviteCode) {
      return NextResponse.json(
        { error: "Missing required fields: email, password, firstName, lastName, inviteCode" },
        { status: 400 }
      );
    }

    // Validate invite code (as per ARCHITECTURE.md)
    if (inviteCode !== "WELCOMETOTHEPARTYPAL") {
      return NextResponse.json(
        { error: "Invalid invite code" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user with transaction to ensure consistency
    const result = await prisma.$transaction(async (tx) => {
      // Create user
      const user = await tx.user.create({
        data: {
          id: nanoid(12),
          email,
          password: hashedPassword,
          firstName,
          lastName,
          inviteCode,
          isEmailVerified: false, // As per task: no email verification yet
        }
      });

      // Create default root directory for the user
      const rootDirectory = await tx.directory.create({
        data: {
          id: nanoid(12),
          userId: user.id,
          parentId: null,
          fullPath: "/",
          defaultExpirationPolicy: "INFINITE",
          defaultPermissions: "PRIVATE"
        }
      });

      // Create default API key for the user
      const defaultApiKey = await tx.apiKey.create({
        data: {
          id: nanoid(12),
          userId: user.id,
          label: "default-key",
          key: `hulk_${nanoid(32)}`, // Generate API key with prefix
          permissions: "ALL"
        }
      });

      return {
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          isEmailVerified: user.isEmailVerified,
          createdAt: user.createdAt
        },
        rootDirectory: {
          id: rootDirectory.id,
          fullPath: rootDirectory.fullPath
        },
        defaultApiKey: {
          id: defaultApiKey.id,
          label: defaultApiKey.label,
          key: defaultApiKey.key,
          permissions: defaultApiKey.permissions
        }
      };
    });

    return NextResponse.json(
      {
        message: "User created successfully",
        data: result
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Error creating user:", error);
    
    // Handle Prisma unique constraint violations
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
