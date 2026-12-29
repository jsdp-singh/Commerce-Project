import { check, integer, pgTable, serial, timestamp } from "drizzle-orm/pg-core";
import { products } from "./product.js";
import { sql } from "drizzle-orm";

export const inventory = pgTable("inventory",{
    id : serial("id").primaryKey(),
    productId : integer("product_id").unique().notNull().references(() => products.id),
    onHandQuantity : integer("on_hand_quantity").default(0).notNull(),
    reservedQuantity : integer("reserved_quantity").default(0).notNull(),
    createdAt: timestamp("created_at",{ withTimezone : true, }).defaultNow().notNull(),

    updatedAt: timestamp("updated_at",{ withTimezone : true }).defaultNow().notNull()
}, (table) => [
    check(
        "reserved_quantity_is_not_bigger_than_on_hand_quantity",sql`${table.reservedQuantity} <= ${table.onHandQuantity}`
    ),
    check("on_hand_quantity_non_negative",sql`${table.onHandQuantity} >= 0`),
    check("reserved_quantity_non_negative",sql`${table.reservedQuantity} >= 0`),
]
)