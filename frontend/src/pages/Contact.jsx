function Contact() {
  return (
    <div className="container mt-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">Contact Us</h1>
        <p className="lead">
          We'd love to hear from you. Feel free to reach out for any queries or support.
        </p>
      </div>

      <div className="row">

        {/* Contact Information */}
        <div className="col-md-6 mb-4">
          <div className="card shadow h-100">
            <div className="card-body">

              <h3 className="text-primary mb-4">
                Contact Information
              </h3>

              <p>
                <strong>📍 Address:</strong><br />
                Book A Doctor,<br />
                123 Healthcare Street,<br />
                Bangalore, Karnataka, India
              </p>

              <p>
                <strong>📞 Phone:</strong><br />
                +91 98765 43210
              </p>

              <p>
                <strong>📧 Email:</strong><br />
                support@bookadoctor.com
              </p>

              <p>
                <strong>🕒 Working Hours:</strong><br />
                Monday - Saturday<br />
                9:00 AM - 6:00 PM
              </p>

            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="col-md-6 mb-4">
          <div className="card shadow h-100">
            <div className="card-body">

              <h3 className="text-primary mb-4">
                Why Choose Us?
              </h3>

              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  ✔ Easy Online Appointment Booking
                </li>
                <li className="list-group-item">
                  ✔ Trusted & Verified Doctors
                </li>
                <li className="list-group-item">
                  ✔ Secure User Authentication
                </li>
                <li className="list-group-item">
                  ✔ Fast and User-Friendly Interface
                </li>
                <li className="list-group-item">
                  ✔ 24/7 Appointment Access
                </li>
              </ul>

            </div>
          </div>
        </div>

      </div>

      {/* Footer Message */}
      <div className="card shadow mt-4 p-4 text-center">
        <h4 className="text-primary">
          We Are Here to Help!
        </h4>

        <p className="text-muted mb-0">
          Thank you for choosing <strong>Book A Doctor</strong>. Our team is
          committed to providing a smooth and reliable healthcare appointment
          booking experience. We value your feedback and are always ready to
          assist you.
        </p>
      </div>

    </div>
  );
}

export default Contact;