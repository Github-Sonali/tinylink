import { pgTable, serial, varchar, integer, timestamp } from "drizzle-orm/pg-core";

export const links = pgTable("links", {
  id: serial("id").primaryKey(),      
  code: varchar("code", { length: 10 }).notNull().unique(),    
  targetUrl: varchar("target_url", { length: 500 }).notNull(), 
  clicks: integer("clicks").default(0).notNull(),              
  lastClicked: timestamp("last_clicked", { mode: "string" }),  
  createdAt: timestamp("created_at", { mode: "string" })
    .defaultNow()
    .notNull()
});
