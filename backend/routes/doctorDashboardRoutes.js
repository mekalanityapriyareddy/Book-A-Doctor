import express from "express";

import {
  getDoctorDashboard,
  confirmAppointment,
  doctorCancelAppointment,
  completeAppointment,
} from "../controllers/doctorDashboardController.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Doctor Dashboard
router.get(
  "/dashboard",
  protect,
  authorizeRoles("doctor"),
  getDoctorDashboard
);

// Confirm Appointment
router.put(
  "/confirm/:id",
  protect,
  authorizeRoles("doctor"),
  confirmAppointment
);

// Cancel Appointment
router.put(
  "/cancel/:id",
  protect,
  authorizeRoles("doctor"),
  doctorCancelAppointment
);

// Complete Appointment
router.put(
  "/complete/:id",
  protect,
  authorizeRoles("doctor"),
  completeAppointment
);

export default router;