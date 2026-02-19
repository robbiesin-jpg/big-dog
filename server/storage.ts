import { type SmsSubscription, type InsertSmsSubscription, smsSubscriptions } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  createSubscription(sub: InsertSmsSubscription): Promise<SmsSubscription>;
  getSubscriptionByPhone(phoneNumber: string): Promise<SmsSubscription | undefined>;
  getActiveSubscriptions(): Promise<SmsSubscription[]>;
  deactivateSubscription(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createSubscription(sub: InsertSmsSubscription): Promise<SmsSubscription> {
    const [result] = await db.insert(smsSubscriptions).values(sub).returning();
    return result;
  }

  async getSubscriptionByPhone(phoneNumber: string): Promise<SmsSubscription | undefined> {
    const [result] = await db.select().from(smsSubscriptions).where(eq(smsSubscriptions.phoneNumber, phoneNumber));
    return result;
  }

  async getActiveSubscriptions(): Promise<SmsSubscription[]> {
    return db.select().from(smsSubscriptions).where(eq(smsSubscriptions.active, true));
  }

  async deactivateSubscription(id: string): Promise<void> {
    await db.update(smsSubscriptions).set({ active: false }).where(eq(smsSubscriptions.id, id));
  }
}

export const storage = new DatabaseStorage();
