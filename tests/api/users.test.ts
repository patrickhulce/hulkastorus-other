import {prisma} from "../../src/lib/db";
import bcrypt from "bcryptjs";

describe("User API Routes", () => {
  let testUserId: string;

  beforeAll(async () => {
    // Clean up any existing test users
    await prisma.user.deleteMany({
      where: {
        email: {
          in: ["test@example.com", "delete-test@example.com"],
        },
      },
    });
  });

  afterAll(async () => {
    // Clean up test user
    if (testUserId) {
      await prisma.user.deleteMany({
        where: {
          id: testUserId,
        },
      });
    }
  });

  describe("POST /api/v1/users", () => {
    it("should create a new user", async () => {
      const response = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "test@example.com",
          password: "testpassword",
          first_name: "Test",
          last_name: "User",
        }),
      });

      expect(response.status).toBe(201);
      const user = await response.json();

      expect(user).toHaveProperty("id");
      expect(user.email).toBe("test@example.com");
      expect(user.first_name).toBe("Test");
      expect(user.last_name).toBe("User");
      expect(user.is_email_verified).toBe(false);
      expect(user).not.toHaveProperty("password"); // Password should not be returned

      // Verify password is hashed in database
      const dbUser = await prisma.user.findUnique({
        where: {id: user.id},
      });
      expect(dbUser).toBeDefined();
      expect(dbUser?.password).not.toBe("testpassword"); // Should be hashed
      expect(dbUser?.password).toMatch(/^\$2[aby]\$\d{1,2}\$[./A-Za-z0-9]{53}$/); // bcrypt hash format
      expect(await bcrypt.compare("testpassword", dbUser!.password)).toBe(true); // Should verify correctly

      testUserId = user.id;
    });

    it("should return 400 when email is missing", async () => {
      const response = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password: "testpassword",
        }),
      });

      expect(response.status).toBe(400);
      const error = await response.json();
      expect(error.error).toContain("Email and password are required");
    });

    it("should return 400 when password is missing", async () => {
      const response = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "test2@example.com",
        }),
      });

      expect(response.status).toBe(400);
      const error = await response.json();
      expect(error.error).toContain("Email and password are required");
    });

    it("should return 409 when user with email already exists", async () => {
      const response = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "test@example.com",
          password: "testpassword",
        }),
      });

      expect(response.status).toBe(409);
      const error = await response.json();
      expect(error.error).toContain("User with this email already exists");
    });
  });

  describe("DELETE /api/v1/users/:id", () => {
    it("should delete an existing user", async () => {
      // First create a user to delete
      const createResponse = await fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "delete-test@example.com",
          password: "testpassword",
        }),
      });

      const user = await createResponse.json();
      const userId = user.id;

      // Now delete the user
      const deleteResponse = await fetch(`http://localhost:3000/api/v1/users/${userId}`, {
        method: "DELETE",
      });

      expect(deleteResponse.status).toBe(200);
      const result = await deleteResponse.json();
      expect(result.message).toBe("User deleted successfully");

      // Verify user is actually deleted
      const deletedUser = await prisma.user.findUnique({
        where: {id: userId},
      });
      expect(deletedUser).toBeNull();
    });

    it("should return 404 when user does not exist", async () => {
      const response = await fetch("http://localhost:3000/api/v1/users/nonexistent-id", {
        method: "DELETE",
      });

      expect(response.status).toBe(404);
      const error = await response.json();
      expect(error.error).toBe("User not found");
    });
  });
});
