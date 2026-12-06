import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaults } from "../lib/cms";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@dvmsoft.in").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "DvmsoftAdmin1!";
  const name = process.env.ADMIN_NAME ?? "Dvmsoft Admin";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { name, passwordHash },
    create: { email, name, passwordHash },
  });

  const content = defaults();
  const entries = Object.entries(content) as [string, unknown][];
  for (const [key, value] of entries) {
    const existing = await prisma.setting.findUnique({ where: { key } });
    if (existing) continue;
    await prisma.setting.create({ data: { key, value: JSON.stringify(value) } });
  }

  console.log(`Admin ready: ${email}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
