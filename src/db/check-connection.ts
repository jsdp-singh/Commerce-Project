import "dotenv/config";
import { sql } from "drizzle-orm";
import { db, pool } from "./index.js";

async function checkDatabaseConnection() {
  try {
    const result = await db.execute(sql`
      SELECT
        1 AS connected,
        current_database() AS database_name,
        NOW() AS checked_at
    `);

    console.log("Database connection successful!");
    console.log(result);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

await checkDatabaseConnection();