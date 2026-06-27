import express from "express";

import {
  getDashboard,
  getAllDoctors,
  approveDoctor,
  getAllPatients,
  getAllAppointments,
} from "../controllers/adminController.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// ================================
// ADMIN DASHBOARD
// ================================
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  getDashboard
);

// ================================
// ALL DOCTORS
// ================================
router.get(
  "/doctors",
  protect,
  authorizeRoles("admin"),
  getAllDoctors
);

// ================================
// APPROVE DOCTOR
// ================================
router.put(
  "/approve/:id",
  protect,
  authorizeRoles("admin"),
  approveDoctor
);

// ================================
// ALL PATIENTS
// ================================
router.get(
  "/patients",
  protect,
  authorizeRoles("admin"),
  getAllPatients
);

// ================================
// ALL APPOINTMENTS
// ================================
router.get(
  "/appointments",
  protect,
  authorizeRoles("admin"),
  getAllAppointments
);

export default router;