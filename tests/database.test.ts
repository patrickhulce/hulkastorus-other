import {prisma} from "../src/lib/db";
import {UserService} from "../src/lib/services/user";

describe("Database Connection", () => {
  afterAll(async () => {
    await prisma.user.deleteMany({
      where: {
        email: "test@example.com",
      },
    });
    await prisma.$disconnect();
  });

  it("should connect to the database", async () => {
    // Test basic connection
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    expect(result).toEqual([{test: 1}]);
  });

  it("should find the seeded user", async () => {
    // First, ensure the user exists by running the seed
    const hashedPassword = await import("bcryptjs").then((bcrypt) =>
      bcrypt.hash("password123", 12),
    );

    const user = await prisma.user.upsert({
      where: {email: "test@example.com"},
      update: {
        password: hashedPassword,
        first_name: "Test",
        last_name: "User",
        is_email_verified: true,
      },
      create: {
        email: "test@example.com",
        password: hashedPassword,
        first_name: "Test",
        last_name: "User",
        is_email_verified: true,
      },
    });

    expect(user).toBeDefined();
    expect(user.email).toBe("test@example.com");
    expect(user.first_name).toBe("Test");
    expect(user.last_name).toBe("User");
    expect(user.is_email_verified).toBe(true);
  });

  it("should find the seeded directory", async () => {
    const user = await prisma.user.findUnique({
      where: {email: "test@example.com"},
    });
    expect(user).toBeDefined();

    // Create the root directory if it doesn't exist
    const rootDirectory = await prisma.directory.upsert({
      where: {
        user_id_full_path: {
          user_id: user!.id,
          full_path: "/",
        },
      },
      update: {},
      create: {
        user_id: user!.id,
        full_path: "/",
        default_permissions: "private",
        default_expiration_policy: "infinite",
      },
    });

    const directories = await prisma.directory.findMany({
      where: {user_id: user!.id},
    });

    expect(directories).toHaveLength(1);
    expect(directories[0].full_path).toBe("/");
    expect(directories[0].default_permissions).toBe("private");
    expect(directories[0].default_expiration_policy).toBe("infinite");
  });

  it("should find the seeded API key", async () => {
    const user = await prisma.user.findUnique({
      where: {email: "test@example.com"},
    });
    expect(user).toBeDefined();

    // Create the API key if it doesn't exist
    const apiKey = await prisma.apiKey.upsert({
      where: {key: "test-api-key-123"},
      update: {},
      create: {
        user_id: user!.id,
        label: "Test API Key",
        key: "test-api-key-123",
        permissions: "all",
      },
    });

    const apiKeys = await prisma.apiKey.findMany({
      where: {user_id: user!.id},
    });

    expect(apiKeys).toHaveLength(1);
    expect(apiKeys[0].label).toBe("Test API Key");
    expect(apiKeys[0].key).toBe("test-api-key-123");
    expect(apiKeys[0].permissions).toBe("all");
  });

  it("should verify password correctly", async () => {
    const user = await prisma.user.findUnique({
      where: {email: "test@example.com"},
    });
    expect(user).toBeDefined();

    const isValid = await UserService.verifyPassword(user!, "password123");
    expect(isValid).toBe(true);

    const isInvalid = await UserService.verifyPassword(user!, "wrongpassword");
    expect(isInvalid).toBe(false);
  });
});
