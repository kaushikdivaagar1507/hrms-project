import express from "express";
import Employee from "../models/Employee.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

export default router;