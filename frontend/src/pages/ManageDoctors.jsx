import { useEffect, useState } from "react";
import api from "../services/api";

function ManageDoctors() {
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

      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to load doctors"
      );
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

      alert("Doctor approved successfully!");

      fetchDoctors();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Approval failed"
      );
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Manage Doctors</h2>

      {doctors.length === 0 ? (
        <h5 className="text-center">No doctors found.</h5>
      ) : (
        <table className="table table-bordered table-hover shadow">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Fee</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor._id}>
                <td>{doctor.name}</td>

                <td>{doctor.userId?.email}</td>

                <td>{doctor.specialization}</td>

                <td>{doctor.experience} Years</td>

                <td>₹{doctor.fee}</td>

                <td>
                  {doctor.isApproved ? (
                    <span className="badge bg-success">
                      Approved
                    </span>
                  ) : (
                    <span className="badge bg-warning text-dark">
                      Pending
                    </span>
                  )}
                </td>

                <td>
                  {!doctor.isApproved ? (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => approveDoctor(doctor._id)}
                    >
                      Approve
                    </button>
                  ) : (
                    <button
                      className="btn btn-secondary btn-sm"
                      disabled
                    >
                      Approved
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

export default ManageDoctors;