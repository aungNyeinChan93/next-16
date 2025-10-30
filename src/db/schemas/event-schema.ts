import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";


export const eventTable = pgTable('events', {
    id: uuid().primaryKey().defaultRandom(),
    title: text().notNull(),
    description: text().notNull(),
    location: text().notNull(),
    image: text().notNull(),

    created_at: timestamp().defaultNow().notNull(),
    updated_at: timestamp().defaultNow().notNull().$onUpdate(() => new Date()),
})