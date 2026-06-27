function About() {
  return (
    <div className="container mt-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">About Book A Doctor</h1>
        <p className="lead">
          Making healthcare accessible, convenient, and efficient for everyone.
        </p>
      </div>

      <div className="card shadow p-4 mb-4">
        <h3 className="text-primary">Our Mission</h3>
        <p style={{ textAlign: "justify" }}>
          Book A Doctor is an online healthcare appointment management system
          designed to simplify the process of booking medical appointments.
          Patients can easily search for qualified doctors, book appointments,
          and manage their healthcare schedule from anywhere.
        </p>

        <p style={{ textAlign: "justify" }}>
          The platform also enables doctors to efficiently manage appointments
          while administrators monitor the overall system and approve doctor
          registrations.
        </p>
      </div>

      <div className="row">

        <div className="col-md-4 mb-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h4 className="text-success">👨‍⚕️ For Patients</h4>
              <ul>
                <li>Browse available doctors</li>
                <li>View doctor profiles</li>
                <li>Book appointments online</li>
                <li>Cancel appointments</li>
                <li>Track appointment status</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h4 className="text-info">🩺 For Doctors</h4>
              <ul>
                <li>Manage appointment requests</li>
                <li>View patient details</li>
                <li>Confirm appointments</li>
                <li>Cancel appointments</li>
                <li>Access personal dashboard</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h4 className="text-danger">⚙️ For Admin</h4>
              <ul>
                <li>Approve doctor registrations</li>
                <li>Manage doctors</li>
                <li>View patients</li>
                <li>Monitor appointments</li>
                <li>View system statistics</li>
              </ul>
            </div>
          </div>
        </div>

      </div>

      <div className="card shadow p-4 mt-3">
        <h3 className="text-primary">Key Features</h3>

        <div className="row mt-3">

          <div className="col-md-6">
            <ul>
              <li>✔ Secure Login & Registration</li>
              <li>✔ Role-Based Authentication</li>
              <li>✔ Doctor Search & Listing</li>
              <li>✔ Online Appointment Booking</li>
            </ul>
          </div>

          <div className="col-md-6">
            <ul>
              <li>✔ Appointment Management</li>
              <li>✔ Doctor Approval System</li>
              <li>✔ Responsive User Interface</li>
              <li>✔ MongoDB Database Integration</li>
            </ul>
          </div>

        </div>
      </div>

      <div className="text-center mt-5 mb-4">
        <h4 className="fw-bold text-primary">
          Book A Doctor
        </h4>

        <p className="text-muted">
          "Connecting patients with trusted healthcare professionals through
          a simple, secure, and reliable appointment booking platform."
        </p>
      </div>

    </div>
  );
}

export default About;