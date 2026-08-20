import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const locations = [
  {
    name: "Chandaria School of Business",
    category: "School",
    slug: "chandaria-business",
  },
  {
    name: "School of Science and Technology",
    category: "School",
    slug: "science-technology",
  },
  {
    name: "School of Humanities and Social Sciences",
    category: "School",
    slug: "humanities-social-sciences",
  },
  {
    name: "School of Communication, Cinematic and Creative Arts",
    category: "School",
    slug: "communication-cinematic-creative-arts",
  },
  {
    name: "School of Pharmacy and Health Sciences",
    category: "School",
    slug: "pharmacy-health-sciences",
  },
  {
    name: "School of Graduate Studies",
    category: "School",
    slug: "graduate-studies",
  },
  {
    name: "Main Cafeteria",
    category: "Cafeteria",
    slug: "usiu-main-cafeteria",
  },
  {
    name: "Sironi",
    category: "Cafeteria",
    slug: "sironi",
  },
  {
    name: "Paul's Caffe",
    category: "Cafeteria",
    slug: "pauls-caffe",
  },
  {
    name: "Caffe Latta",
    category: "Cafeteria",
    slug: "caffe-latta",
  },
  {
    name: "Library",
    category: "Facility",
    slug: "library",
  },
  {
    name: "Auditorium",
    category: "Facility",
    slug: "auditorium",
  },
  {
    name: "Freida Brown",
    category: "Facility",
    slug: "freida-brown",
  },
  {
    name: "Athletic Facilities",
    category: "Facility",
    slug: "athletic-facilities",
  },
];

async function main() {
  for (const location of locations) {
    await prisma.location.upsert({
      where: {
        slug: location.slug,
      },
      update: location,
      create: location,
    });
  }

  console.log(`Seeded ${locations.length} locations.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });