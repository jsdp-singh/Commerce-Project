import { check, integer, pgEnum, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { orders } from "./order.js";
import { sql } from "drizzle-orm";
export const paymentAttemptStatusEnum = pgEnum(
  "payment_attempt_status",
  [
    "pending",
    "processing",
    "succeeded",
    "failed",
  ]
);

export const paymentAttempts = pgTable("payment_attempts", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").notNull().references(() => orders.id),
    amountInPaise: integer("amount_in_paise").notNull(),
    status: paymentAttemptStatusEnum("status",).default("pending").notNull(),
    createdAt: timestamp("created_at",{ withTimezone : true, }).defaultNow().notNull(),

    updatedAt: timestamp("updated_at",{ withTimezone : true }).defaultNow().notNull()
},(table) => [
        check(
            "amount_in_paise_positive",
            sql`${table.amountInPaise} >0 `
        ),
    ]);
