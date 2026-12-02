import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import { defineConfig } from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  skills: {
    agents: ["claude", "cursor", "agents", "devin"],
  },
  orm: defineConfig({
    contract: "prisma/contract.prisma",
    output: "prisma",
    db: {
      connection: process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"],
    },
  }),
});