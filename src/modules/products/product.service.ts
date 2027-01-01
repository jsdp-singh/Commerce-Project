import { asc, eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { products } from "../../db/schema/product.js";

export async function getAllProducts(){
    const result = await db.select().from(products).where(eq(products.isActive,true)).orderBy(asc(products.id))
    return result
    
}