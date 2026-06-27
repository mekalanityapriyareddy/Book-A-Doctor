import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

// ======================================
// GET DOCTOR DASHBOARD
// ======================================
export const getDoctorDashboard = async (req, res) => {
  try {
    // Find doctor profile from logged-in user
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found",
      });
    }

    // Get doctor's appointments
    const appointments = await Appointment.find({
      doctorId: doctor._id,
    })
      .populate("patientId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      doctor: {
        id: doctor._id,
        name: doctor.name,
        specialization: doctor.specialization,
        experience: doctor.experience,
        fee: doctor.fee,
        isApproved: doctor.isApproved,
      },
      totalAppointments: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// ======================================
// CONFIRM APPOINTMENT
// ======================================
export const confirmAppointment = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found",
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    // Check ownership
    if (appointment.doctorId.toString() !== doctor._id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to modify this appointment",
      });
    }

    appointment.status = "confirmed";

    await appointment.save();

    res.status(200).json({
      message: "Appointment confirmed successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// ======================================
// CANCEL APPOINTMENT
// ======================================
export const doctorCancelAppointment = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found",
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    // Check ownership
    if (appointment.doctorId.toString() !== doctor._id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to modify this appointment",
      });
    }

    appointment.status = "cancelled";

    await appointment.save();

    res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// ======================================
// COMPLETE APPOINTMENT
// ======================================
export const completeAppointment = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user.id,
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found",
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    // Check ownership
    if (appointment.doctorId.toString() !== doctor._id.toString()) {
      return res.status(403).json({
        message: "You are not authorized to modify this appointment",
      });
    }

    appointment.status = "completed";

    await appointment.save();

    res.status(200).json({
      message: "Appointment completed successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};