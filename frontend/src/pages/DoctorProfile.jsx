import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function DoctorProfile() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetchDoctor();
  }, []);

  const fetchDoctor = async () => {
    try {
      const res = await api.get(`/doctors/${id}`);
      setDoctor(res.data);
    } catch (error) {
      console.error("Error fetching doctor:", error);
    }
  };

  const bookAppointment = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      if (!date || !time) {
        alert("Please select both date and time.");
        return;
      }

      const res = await api.post(
        "/appointments/book",
        {
          doctorId: doctor._id,
          date,
          time,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

      setDate("");
      setTime("");
    } catch (error) {
      console.error("Booking Error:", error);

      if (error.response) {
        console.log("Response:", error.response.data);

        alert(
          error.response.data.message ||
            error.response.data.error ||
            "Booking failed."
        );
      } else {
        alert("Server not responding.");
      }
    }
  };

  if (!doctor) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h2>{doctor.name}</h2>

        <hr />

        <p>
          <strong>Specialization:</strong> {doctor.specialization}
        </p>

        <p>
          <strong>Experience:</strong> {doctor.experience} Years
        </p>

        <p>
          <strong>Consultation Fee:</strong> ₹{doctor.fee}
        </p>

        <hr />

        <div className="mb-3">
          <label className="form-label">
            Appointment Date
          </label>

          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Appointment Time
          </label>

          <input
            type="time"
            className="form-control"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary"
          onClick={bookAppointment}
        >
          Confirm Appointment
        </button>

      </div>
    </div>
  );
}

export default DoctorProfile;