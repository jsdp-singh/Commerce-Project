import "dotenv/config"
import { pool, db } from "./index.js"
import { products } from "./schema/product.js"

try {
    const productInsertion = await db.insert(products).values([
        {
            name: "Mechanical Keyboard",
            sku: "PROD-001",
            description: "Mechanical keyboard with RGB lighting",
            priceInPaise: 249900,
            isActive: true,
        },
        {
            name : "Wireless Mouse",
            sku: "PROD-002",
            priceInPaise: 99900,
        },
        {
            name : "USB-C Hub",
            sku: "PROD-003",
            priceInPaise: 179900,
        },
        {
            name : "Monitor Stand",
            sku: "PROD-004",
            priceInPaise: 149900,
        },
        {
            name : "Laptop Sleeve",
            sku: "PROD-005",
            priceInPaise: 79900,
        },
    ]).returning().onConflictDoNothing()

    console.log("Products Inserted : ",productInsertion);
    
} catch (error) {
    console.log("Error While performing seeding, error : ",error);
    process.exitCode = 1
    
}
finally {
    await pool.end()
}