import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const sessions = await prisma.session.findMany();
  console.log("Connected ✅");
  console.log(sessions);
}

main()
  .catch((e) => {
    console.error("Connection Failed ❌");
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });