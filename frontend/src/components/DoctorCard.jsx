import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100">
        <div className="card-body">
          <h5>{doctor.name}</h5>

          <p>
            <strong>Specialization:</strong> {doctor.specialization}
          </p>

          <p>
            <strong>Experience:</strong> {doctor.experience} Years
          </p>

          <Link
            to={`/doctor/${doctor._id}`}
            className="btn btn-primary"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DoctorCard;