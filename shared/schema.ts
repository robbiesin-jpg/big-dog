import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const smsSubscriptions = pgTable("sms_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  phoneNumber: text("phone_number").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSmsSubscriptionSchema = createInsertSchema(smsSubscriptions).pick({
  phoneNumber: true,
});

export type InsertSmsSubscription = z.infer<typeof insertSmsSubscriptionSchema>;
export type SmsSubscription = typeof smsSubscriptions.$inferSelect;

export interface ElevationData {
  elevation: number;
  condition: 'Rain' | 'Mixed' | 'Snow' | 'Heavy Snow' | 'Blizzard';
  tempF: number;
  newSnowInches: number;
  baseDepthInches: number;
}

export interface RegionElevationData {
  region: 'North Lake' | 'South Lake';
  bands: ElevationData[];
}

export interface RouteData {
  id: string;
  name: string;
  highway: string;
  status: 'Open' | 'Chains Required' | 'Closed';
  description: string;
  driveTimeMins: number;
  lastUpdated: string;
  coordinates: [number, number];
  alert?: {
    type: 'warning' | 'info' | 'critical';
    message: string;
  };
}

export interface CameraData {
  id: string;
  name: string;
  location: string;
  imageUrl: string;
  videoUrl?: string;
  sourceUrl?: string;
  type: 'traffic' | 'summit';
  elevation?: number;
  lastUpdated: string;
  coordinates: [number, number];
}
