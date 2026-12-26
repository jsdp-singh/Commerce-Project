import { sql } from "drizzle-orm";

import {
    pgTable,
    serial,
    varchar,
    text,
    integer,
    boolean,
    timestamp,
    check,
    numeric,
} from "drizzle-orm/pg-core";

export const products = pgTable(
    "products",
    {
        id: serial("id").primaryKey(),

        name: varchar("name", { length: 255 }).notNull(),

        sku: varchar("sku", { length: 64 }).unique().notNull(),

        description: text("description"),

        priceInPaise: integer("price_in_paise").notNull(),

        isActive: boolean("is_active").notNull().default(true),

        createdAt: timestamp("created_at").defaultNow,

        updatedAt: timestamp("updated_at").defaultNow()

    })