import { pgSchema, timestamp, uuid } from "drizzle-orm/pg-core";

// if (!process.env.DATABASE_SCHEMA) {
//   console.log({ msg: "Something is amiss", env });
//   throw new Error("Missing DATABASE_SCHEMA, please set it in your .env file");
// }

console.warn(
  "Using hardcoded schema name 't3_turbo_2025' for appSchema in db-utils.ts",
);
// export const appSchema = pgSchema(process.env.DATABASE_SCHEMA);
export const appSchema = pgSchema("t3_turbo_2025");

export const baseFields = {
  id: uuid().primaryKey().defaultRandom(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().$onUpdate(() => /* @__PURE__ */ new Date()),
};
