"use server";

import {prisma} from "../db";
import bcrypt from "bcryptjs";
import {revalidatePath} from "next/cache";

export async function registerAction(formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;
  const inviteCode = formData.get("inviteCode") as string;

  // Validation
  if (!email || !password || !firstName || !lastName || !inviteCode) {
    return {error: "All fields are required"};
  }

  if (password !== confirmPassword) {
    return {error: "Passwords do not match"};
  }

  if (password.length < 8) {
    return {error: "Password must be at least 8 characters long"};
  }

  // Check invite code (hardcoded as per architecture)
  if (inviteCode !== "WELCOMETOTHEPARTYPAL") {
    return {error: "Invalid invite code"};
  }

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: {email},
    });

    if (existingUser) {
      return {error: "User with this email already exists"};
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        first_name: firstName,
        last_name: lastName,
        invite_code: inviteCode,
        is_email_verified: false,
      },
    });

    // Create default directory for the user
    await prisma.directory.create({
      data: {
        user_id: user.id,
        full_path: "/",
        default_expiration_policy: "infinite",
        default_permissions: "private",
      },
    });

    // Create default API key
    const apiKey = `hk_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    await prisma.apiKey.create({
      data: {
        user_id: user.id,
        label: "default-cli",
        key: apiKey,
        permissions: "all",
      },
    });

    revalidatePath("/");
    return {success: "Account created successfully! Please log in."};
  } catch (error) {
    console.error("Registration error:", error);
    return {error: "An error occurred during registration"};
  }
}
