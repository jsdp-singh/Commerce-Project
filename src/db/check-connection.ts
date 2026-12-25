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
    // we use pool.end() inside the finally block to properly close the database connection pool. It ensures that all active database connections are released after the query execution, whether the connection is successful or an error occurs. This helps prevent unnecessary resource usage and allows the application to shut down cleanly
    await pool.end();
  }
}

await checkDatabaseConnection();