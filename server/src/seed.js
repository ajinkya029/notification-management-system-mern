import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Notification from "./models/Notification.js";

const TEMPLATES = [
  {
    type: "success",
    title: "Payment received",
    message: "Your invoice #1042 was paid successfully.",
  },
  {
    type: "info",
    title: "New feature available",
    message: "Scheduled reminders are now live in settings.",
  },
  {
    type: "warning",
    title: "Storage almost full",
    message: "You have used 90% of your storage quota.",
  },
  {
    type: "error",
    title: "Sync failed",
    message: "Last sync with the calendar service did not complete.",
  },
  {
    type: "info",
    title: "Weekly summary",
    message: "You completed 14 tasks this week. Nice work!",
  },
  {
    type: "success",
    title: "Profile verified",
    message: "Your email address has been verified.",
  },
  {
    type: "warning",
    title: "Password expiring",
    message: "Your password expires in 7 days. Consider updating it.",
  },
  {
    type: "info",
    title: "Team invitation",
    message: "Sam invited you to join the Design team.",
  },
];

const DEMO_USERS = [
  { name: "Admin User", email: "admin@example.com", role: "admin" },
  { name: "Jane Doe", email: "jane@example.com", role: "user" },
];

async function seed() {
  await connectDB();
  await Promise.all([User.deleteMany({}), Notification.deleteMany({})]);

  for (const u of DEMO_USERS) {
    const user = await User.create({ ...u, password: "password123" });
    const items = TEMPLATES.map((t, i) => {
      const read = i % 3 === 0;
      return {
        ...t,
        user: user._id,
        read,
        readAt: read ? new Date() : null,
        createdAt: new Date(Date.now() - i * 3600 * 1000 * 5),
        updatedAt: new Date(),
      };
    });
    await Notification.insertMany(items, { timestamps: false });
    console.log(`Seeded ${user.email} with ${items.length} notifications`);
  }

  console.log(
    "\nDone. Login with admin@example.com or jane@example.com / password123",
  );
  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.error("Seed failed:", err);
  await mongoose.disconnect();
  process.exit(1);
});
