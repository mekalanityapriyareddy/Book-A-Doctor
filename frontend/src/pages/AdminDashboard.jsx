import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDashboard(res.data);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to load dashboard"
      );
    }
  };

  if (!dashboard) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Admin Dashboard</h2>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Patients</h5>
              <h2>{dashboard.totalUsers}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Doctors</h5>
              <h2>{dashboard.totalDoctors}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Appointments</h5>
              <h2>{dashboard.totalAppointments}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Approved Doctors</h5>
              <h2>{dashboard.approvedDoctors}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Pending Doctors</h5>
              <h2>{dashboard.pendingDoctors}</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="mt-4 text-center">
        <Link
          to="/admin/doctors"
          className="btn btn-primary me-3"
        >
          Manage Doctors
        </Link>

        <Link
          to="/admin/appointments"
          className="btn btn-success"
        >
          View Appointments
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;