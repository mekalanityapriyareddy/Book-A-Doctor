import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/doctors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDoctors(res.data);
    } catch (error) {
      console.error(error);
      alert("Unable to load doctors");
    }
  };

  const approveDoctor = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/admin/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Doctor Approved");

      fetchDoctors();
    } catch (error) {
      console.error(error);
      alert("Approval failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Manage Doctors</h2>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Specialization</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor._id}>
              <td>{doctor.name || doctor.userId?.name}</td>
              <td>{doctor.userId?.email}</td>
              <td>{doctor.specialization}</td>

              <td>
                {doctor.isApproved ? "Approved" : "Pending"}
              </td>

              <td>
                {!doctor.isApproved && (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => approveDoctor(doctor._id)}
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDoctors;