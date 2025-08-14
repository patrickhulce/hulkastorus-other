import {describe, it, expect, beforeAll, afterAll} from "@jest/globals";
import {prisma} from "../src/lib/db";
import bcrypt from "bcryptjs";

describe("Authentication", () => {
  beforeAll(async () => {
    // Clean up any existing test data
    await prisma.user.deleteMany({
      where: {
        email: {
          in: ["test@example.com", "test2@example.com"],
        },
      },
    });
  });

  afterAll(async () => {
    // Clean up test data
    await prisma.user.deleteMany({
      where: {
        email: {
          in: ["test@example.com", "test2@example.com"],
        },
      },
    });
    await prisma.$disconnect();
  });

  describe("User Registration", () => {
    it("should create a new user with valid data", async () => {
      // Test user creation directly with Prisma
      const hashedPassword = await bcrypt.hash("password123", 12);
      const user = await prisma.user.create({
        data: {
          email: "test@example.com",
          password: hashedPassword,
          first_name: "Test",
          last_name: "User",
          invite_code: "WELCOMETOTHEPARTYPAL",
          is_email_verified: false,
        },
      });

      expect(user.email).toBe("test@example.com");
      expect(user.first_name).toBe("Test");
      expect(user.last_name).toBe("User");
      expect(user.password).toBe(hashedPassword);
    });

    it("should reject registration with duplicate email", async () => {
      // First, create a user
      const hashedPassword = await bcrypt.hash("password123", 12);
      await prisma.user.create({
        data: {
          email: "test2@example.com",
          password: hashedPassword,
          first_name: "Test",
          last_name: "User",
          invite_code: "WELCOMETOTHEPARTYPAL",
          is_email_verified: false,
        },
      });

      // Then try to create another user with the same email
      try {
        await prisma.user.create({
          data: {
            email: "test2@example.com",
            password: hashedPassword,
            first_name: "Test",
            last_name: "User",
            invite_code: "WELCOMETOTHEPARTYPAL",
            is_email_verified: false,
          },
        });
        // If we get here, the test should fail
        expect(true).toBe(false);
      } catch (error: any) {
        expect(error.message).toContain("Unique constraint");
      }
    });
  });

  describe("Password Hashing", () => {
    it("should hash passwords correctly", async () => {
      const password = "password123";
      const hashedPassword = await bcrypt.hash(password, 12);

      expect(hashedPassword).not.toBe(password);
      expect(hashedPassword).toHaveLength(60); // bcrypt hash length

      const isValid = await bcrypt.compare(password, hashedPassword);
      expect(isValid).toBe(true);
    });

    it("should verify passwords correctly", async () => {
      const password = "password123";
      const hashedPassword = await bcrypt.hash(password, 12);

      const isValid = await bcrypt.compare(password, hashedPassword);
      const isInvalid = await bcrypt.compare("wrongpassword", hashedPassword);

      expect(isValid).toBe(true);
      expect(isInvalid).toBe(false);
    });
  });
});
