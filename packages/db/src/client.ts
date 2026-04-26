import { PrismaClient } from "@prisma/client";

declare global {
  // Reuse the client during local hot reload to avoid connection churn.
  var __openfitPrisma__: PrismaClient | undefined;
}

export const prisma =
  globalThis.__openfitPrisma__ ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"]
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__openfitPrisma__ = prisma;
}

