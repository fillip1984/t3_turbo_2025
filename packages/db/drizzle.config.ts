import type { Config } from "drizzle-kit";

if (!process.env.DATABASE_URL) {
  throw new Error("Missing DATABASE_URL, please set it in your .env file");
}

if (!process.env.DATABASE_SCHEMA) {
  throw new Error("Missing DATABASE_SCHEMA, please set it in your .env file");
}

// const nonPoolingUrl = process.env.DATABASE_URL.replace(":6543", ":5432");

export default {
  schema: "./src/schema.ts",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL },
  schemaFilter: [process.env.DATABASE_SCHEMA],
} satisfies Config;
