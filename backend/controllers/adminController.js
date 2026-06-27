import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

// ======================================
// ADMIN DASHBOARD
// ======================================
export const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "patient",
    });

    const totalDoctors = await Doctor.countDocuments();

    const approvedDoctors = await Doctor.countDocuments({
      isApproved: true,
    });

    const pendingDoctors = await Doctor.countDocuments({
      isApproved: false,
    });

    const totalAppointments = await Appointment.countDocuments();

    res.status(200).json({
      totalUsers,
      totalDoctors,
      approvedDoctors,
      pendingDoctors,
      totalAppointments,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// ======================================
// GET ALL USERS
// ======================================
export const getAllUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.status(200).json(users);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

// ======================================
// GET ALL DOCTORS
// ======================================
export const getAllDoctors = async (req, res) => {
  try {

    const doctors = await Doctor.find().populate(
      "userId",
      "name email role"
    );

    res.status(200).json(doctors);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

// ======================================
// APPROVE DOCTOR
// ======================================
export const approveDoctor = async (req, res) => {
  try {

    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    doctor.isApproved = true;

    await doctor.save();

    res.status(200).json({
      message: "Doctor approved successfully",
      doctor,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

// ======================================
// GET ALL PATIENTS
// ======================================
export const getAllPatients = async (req, res) => {
  try {

    const patients = await User.find({
      role: "patient",
    }).select("-password");

    res.status(200).json(patients);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

// ======================================
// GET ALL APPOINTMENTS
// ======================================
export const getAllAppointments = async (req, res) => {
  try {

    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId", "name specialization");

    res.status(200).json(appointments);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};