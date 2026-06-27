import { useEffect, useState } from "react";
import api from "../services/api";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/appointments/doctor", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Doctor Dashboard</h2>

      {appointments.length === 0 ? (
        <h4>No appointments.</h4>
      ) : (
        <table className="table table-bordered">

          <thead className="table-dark">
            <tr>
              <th>Patient</th>
              <th>Email</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment._id}>
                <td>{appointment.patientId?.name}</td>
                <td>{appointment.patientId?.email}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.status}</td>
              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}

export default DoctorDashboard;