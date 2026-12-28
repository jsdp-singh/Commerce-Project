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

        // Why withTimezone? Because the application could eventually be accessed from India, the US, Europe or anywhere else. We want to represent the same actual moment consistently.

        // PostgreSQL normalizes TIMESTAMPTZ values internally to UTC and displays them according to the database session's timezone. It does not retain the original timezone identifier supplied with the value
        createdAt: timestamp("created_at",{ withTimezone : true, }).defaultNow().notNull(),

        updatedAt: timestamp("updated_at",{ withTimezone : true }).defaultNow().notNull()

    },
    (table) => [
        check(
            "product_price_non_negative",
            sql`${table.priceInPaise} >=0 `
        ),
    ]
)