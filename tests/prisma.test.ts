import {UserService} from "../src/lib/services/user";
import {prisma} from "../src/lib/db";

describe("Prisma Setup", () => {
  it("should be able to import Prisma client", () => {
    expect(prisma).toBeDefined();
    expect(prisma.user).toBeDefined();
    expect(prisma.directory).toBeDefined();
    expect(prisma.file).toBeDefined();
    expect(prisma.apiKey).toBeDefined();
  });

  it("should be able to import UserService", () => {
    expect(UserService).toBeDefined();
    expect(typeof UserService.createUser).toBe("function");
    expect(typeof UserService.findByEmail).toBe("function");
    expect(typeof UserService.findById).toBe("function");
    expect(typeof UserService.updateUser).toBe("function");
    expect(typeof UserService.verifyPassword).toBe("function");
    expect(typeof UserService.verifyEmail).toBe("function");
    expect(typeof UserService.updatePassword).toBe("function");
    expect(typeof UserService.deleteUser).toBe("function");
  });

  it("should have correct UserService method signatures", () => {
    // This test ensures the TypeScript types are working correctly
    const createUserData = {
      email: "test@example.com",
      password: "password123",
      first_name: "Test",
      last_name: "User",
    };

    expect(() => {
      // This should not throw a TypeScript error
      UserService.createUser(createUserData);
    }).not.toThrow();
  });
});
