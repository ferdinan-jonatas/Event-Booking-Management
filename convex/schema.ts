import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// @snippet start schema
export default defineSchema({
  events: defineTable({
    name: v.string(),
    date: v.string(),
    location: v.string(),
    description: v.string(),
  }).index("by_date", ["date"]),
});