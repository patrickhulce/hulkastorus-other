import {PrismaClient} from "../src/generated/prisma";
import {hash} from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create a test user
  const hashedPassword = await hash("password123", 12);

  const user = await prisma.user.upsert({
    where: {email: "test@example.com"},
    update: {},
    create: {
      email: "test@example.com",
      password: hashedPassword,
      first_name: "Test",
      last_name: "User",
      is_email_verified: true,
    },
  });

  // Create a root directory for the user
  const rootDirectory = await prisma.directory.upsert({
    where: {
      user_id_full_path: {
        user_id: user.id,
        full_path: "/",
      },
    },
    update: {},
    create: {
      user_id: user.id,
      full_path: "/",
      default_permissions: "private",
      default_expiration_policy: "infinite",
    },
  });

  // Create a test API key
  const apiKey = await prisma.apiKey.upsert({
    where: {key: "test-api-key-123"},
    update: {},
    create: {
      user_id: user.id,
      label: "Test API Key",
      key: "test-api-key-123",
      permissions: "all",
    },
  });

  console.log("✅ Database seeded successfully!");
  console.log(`👤 Created user: ${user.email}`);
  console.log(`📁 Created root directory: ${rootDirectory.full_path}`);
  console.log(`🔑 Created API key: ${apiKey.label}`);
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
