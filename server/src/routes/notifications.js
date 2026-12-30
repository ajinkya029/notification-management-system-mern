import { Router } from "express";
import Notification from "../models/Notification.js";
import auth from "../middleware/auth.js";

const router = Router();
const TYPES = ["info", "success", "warning", "error"];

router.use(auth);

// List own notifications with optional filters + counters
router.get("/", async (req, res, next) => {
  try {
    const owner = req.user._id;
    const query = { user: owner };
    if (req.query.read === "true" || req.query.read === "false")
      query.read = req.query.read === "true";
    if (TYPES.includes(req.query.type)) query.type = req.query.type;

    const [items, total, unread] = await Promise.all([
      Notification.find(query).sort({ createdAt: -1 }).limit(100),
      Notification.countDocuments({ user: owner }),
      Notification.countDocuments({ user: owner, read: false }),
    ]);
    res.json({ items, total, unread });
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, message, type } = req.body;
    const notification = await Notification.create({
      user: req.user._id,
      title,
      message,
      type: TYPES.includes(type) ? type : "info",
    });
    res.status(201).json(notification);
  } catch (err) {
    next(err);
  }
});

router.patch("/read-all", async (req, res, next) => {
  try {
    const result = await Notification.updateMany(
      { user: req.user._id, read: false },
      { $set: { read: true, readAt: new Date() } },
    );
    res.json({ updated: result.modifiedCount });
  } catch (err) {
    next(err);
  }
});

router.patch("/:id/read", async (req, res, next) => {
  try {
    const n = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { read: true, readAt: new Date() } },
      { new: true },
    );
    if (!n) return res.status(404).json({ message: "Notification not found" });
    res.json(n);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const n = await Notification.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!n) return res.status(404).json({ message: "Notification not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;
