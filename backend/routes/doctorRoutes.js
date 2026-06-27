import express from "express";
import {
  addDoctor,
  getAllDoctors,
  getDoctorById,
  approveDoctor,
} from "../controllers/doctorController.js";

const router = express.Router();

// Add doctor (admin)
router.post("/add", addDoctor);

// Get all doctors
router.get("/", getAllDoctors);

// Get single doctor
router.get("/:id", getDoctorById);

// Approve doctor (admin)
router.put("/approve/:id", approveDoctor);

export default router;