import { sql } from "drizzle-orm";
import { check, integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const customers = pgTable("customers",{
    id : serial("id").primaryKey(),
    name : varchar("name",{length : 255}).notNull(),
    email : varchar("email",{ length : 255}).unique().notNull(),
    createdAt : timestamp("created_at",{withTimezone : true}).defaultNow().notNull(),
    activeOrders : integer("active_orders").default(0),
},(table) => [
        check(
            "active_orders_non_negative",
            sql`${table.activeOrders} >=0 `
        ),
    ]
)