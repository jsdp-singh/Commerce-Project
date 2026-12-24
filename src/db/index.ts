import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

console.log(process.env.DATABASE_URL);

const connectionString = process.env.DATABASE_URL;

if(!connectionString){
    throw new Error("DATABASE_URL is missing. Check your .env file.")
}

export const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis : 30_000,
    connectionTimeoutMillis : 5_000,
});

pool.on("error",(error) => {
    console.log("Unexpected error on an idle PostgreSQL client:", error);
    
})

export const db = drizzle({ client:pool });