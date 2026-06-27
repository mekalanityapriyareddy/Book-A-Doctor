import background from "../assets/images/doc.jpg";

function Home() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        minHeight: "90vh",
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.45)",
        }}
      ></div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <h1
          style={{
            fontSize: "4.5rem",
            fontWeight: "bold",
            lineHeight: "1.2",
            color: "white",
            textShadow: "3px 3px 8px rgba(0,0,0,0.8)",
          }}
        >
          Welcome to
          <br />
          Book A Doctor
        </h1>

        <p
          style={{
            fontSize: "1.8rem",
            color: "white",
            marginTop: "30px",
            textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
          }}
        >
          Book appointments with trusted doctors quickly and easily.
        </p>
      </div>
    </div>
  );
}

export default Home;