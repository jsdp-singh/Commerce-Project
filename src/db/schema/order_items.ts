import { check, integer, pgTable, serial } from "drizzle-orm/pg-core";
import { orders } from "./order.js";
import { products } from "./product.js";
import { sql } from "drizzle-orm";

export const orderItems = pgTable("order_items", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").notNull().references(() => orders.id),
    productId: integer("product_id").notNull().references(() => products.id),
    quantity: integer("quantity").notNull(),
    unitPriceInPaise: integer("unit_price_in_paise").notNull(),
},(table) => [
        check(
            "unit_price_in_paise_non_negative",
            sql`${table.unitPriceInPaise} >=0 `
        ),
        check(
            "quantity_non_negative",
            sql`${table.quantity} >=0 `
        ),
    ]);
