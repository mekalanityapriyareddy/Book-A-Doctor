import { useEffect, useState } from "react";
import api from "../services/api";

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/appointments/patient", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const cancelAppointment = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/appointments/cancel/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Appointment cancelled");

      fetchAppointments();
    } catch (error) {
      console.error(error);
      alert("Unable to cancel appointment");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Appointments</h2>

      {appointments.length === 0 ? (
        <h5>No appointments found.</h5>
      ) : (
        <table className="table table-bordered table-striped">

          <thead className="table-dark">
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment._id}>
                <td>{appointment.doctorId?.name}</td>

                <td>{appointment.doctorId?.specialization}</td>

                <td>{appointment.date}</td>

                <td>{appointment.time}</td>

                <td>{appointment.status}</td>

                <td>
                  {appointment.status !== "cancelled" && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        cancelAppointment(appointment._id)
                      }
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}
    </div>
  );
}

export default PatientDashboard;