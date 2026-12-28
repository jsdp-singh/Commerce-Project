import { check, integer, pgEnum, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { inventory } from "./inventory.js";
import { orderItems } from "./order_items.js";
import { sql } from "drizzle-orm";
export const reservationStatusEnum = pgEnum(
  "reservation_status",
  [
    "pending",
    "confirmed",
    "released",
    "expired",
    "fulfilled",
  ]
);

export const inventoryReservations = pgTable("inventory_reservations", {
    id: serial("id").primaryKey(),
    inventoryId: integer("inventory_id").notNull().references(() => inventory.id),
    orderItemId: integer("order_item_id").notNull().references(() => orderItems.id),
    quantity: integer("quantity").notNull(),
    status: reservationStatusEnum("status",).default("pending").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
},
(table) => [
        check(
            "quantity_non_negative",
            sql`${table.quantity} >=0 `
        ),
    ]);
