import { check, integer, pgEnum, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { customers } from "./customer.js";
import { sql } from "drizzle-orm";

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "processing",
  "completed",
  "cancelled",
  "failed",
]);

export const orders = pgTable("orders",{
    id : serial("id").primaryKey(),
    customerId : integer("customer_id").notNull().references(()=>customers.id),
    status :orderStatusEnum("status").notNull().default("pending"),
    totalAmountPaise : integer("total_amount_paise").notNull(),
    createdAt: timestamp("created_at",{ withTimezone : true, }).defaultNow().notNull(),

    updatedAt: timestamp("updated_at",{ withTimezone : true }).defaultNow().notNull()
},(table) => [
        check(
            "total_amount_paise_positive",
            sql`${table.totalAmountPaise} >0 `
        ),
    ])