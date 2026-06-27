import express from "express";

import {
  getDashboard,
  getAllDoctors,
  approveDoctor,
  getAllPatients,
  getAllAppointments,
  getAllUsers,
} from "../controllers/adminController.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Dashboard
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  getDashboard
);

// All Users
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

// Doctors
router.get(
  "/doctors",
  protect,
  authorizeRoles("admin"),
  getAllDoctors
);

// Approve Doctor
router.put(
  "/approve/:id",
  protect,
  authorizeRoles("admin"),
  approveDoctor
);

// Patients
router.get(
  "/patients",
  protect,
  authorizeRoles("admin"),
  getAllPatients
);

// Appointments
router.get(
  "/appointments",
  protect,
  authorizeRoles("admin"),
  getAllAppointments
);

export default router;