import { sql } from "drizzle-orm";
import { check, integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const customers = pgTable("customers",{
    id : serial("id").primaryKey(),
    name : varchar("name",{length : 255}).notNull(),
    email : varchar("email",{ length : 255}).unique().notNull(),
    createdAt : timestamp("created_at",{withTimezone : true}).defaultNow().notNull(),

    updatedAt: timestamp("updated_at",{ withTimezone : true }).defaultNow().notNull()
}
)