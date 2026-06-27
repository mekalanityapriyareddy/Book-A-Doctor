import Doctor from "../models/Doctor.js";

// =========================
// ADD DOCTOR (ADMIN ONLY)
// =========================
export const addDoctor = async (req, res) => {
  try {
    const { userId, name, specialization, experience, fee } = req.body;

    const doctor = await Doctor.create({
      userId,
      name,
      specialization,
      experience,
      fee,
    });

    res.status(201).json({
      message: "Doctor added successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =========================
// GET ALL DOCTORS (PUBLIC)
// =========================
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =========================
// GET SINGLE DOCTOR
// =========================
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =========================
// APPROVE DOCTOR (ADMIN)
// =========================
export const approveDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    doctor.isApproved = true;
    await doctor.save();

    res.json({
      message: "Doctor approved successfully",
      doctor,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};