import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { treatments } from "../src/data/treatments";

const db = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  await db.user.upsert({ where: { email }, update: { passwordHash: await hash(password, 12), role: "admin" }, create: { email, passwordHash: await hash(password, 12), role: "admin" } });
  const defaults = { phone: "+91-888 1843 961", email: "info@drbhartibansalneuroclinic.com", whatsapp: "918881843961", address: "Opposite Dr Kamlesh Tandon Nursing Home, 1/177-A, Bagh Farzana Rd, Hariparwat, Delhi Gate, Agra" };
  await Promise.all(Object.entries(defaults).map(([key, value]) => db.siteSetting.upsert({ where: { key }, update: {}, create: { key, value } })));
  await Promise.all(treatments.map((treatment, displayOrder) => db.treatment.upsert({
    where: { slug: treatment.slug },
    update: {},
    create: {
      slug: treatment.slug,
      title: treatment.title,
      hindi: treatment.hindi,
      shortDesc: treatment.shortDesc,
      fullDesc: treatment.fullDesc,
      imageUrl: treatment.img,
      symptoms: treatment.symptoms ?? [],
      whenToSee: treatment.whenToSee,
      displayOrder,
      isActive: true,
    },
  })));
}

main().finally(() => db.$disconnect());
