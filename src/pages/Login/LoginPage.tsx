import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {

    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {

      navigate("/home");

    } else {

      setError("Invalid email or password");

    }

  };

  return (
    <div
      className="container-fluid vh-100"
      style={{
        background:
          "linear-gradient(135deg, #0f172a, #111827, #1e293b)",
      }}
    >

      <div className="row h-100">

        {/* LEFT SIDE */}
        <div className="col-md-7 d-none d-md-flex flex-column justify-content-center px-5 text-white position-relative overflow-hidden">

          {/* Glow */}
          <div
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              background: "rgba(37,99,235,0.15)",
              borderRadius: "50%",
              top: "-100px",
              left: "-100px",
              filter: "blur(40px)",
            }}
          />

          <div
            style={{
              position: "absolute",
              width: "300px",
              height: "300px",
              background: "rgba(59,130,246,0.1)",
              borderRadius: "50%",
              bottom: "-100px",
              right: "100px",
              filter: "blur(40px)",
            }}
          />

          <div className="position-relative">

            <span
              className="px-3 py-2 rounded-pill"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#bfdbfe",
                display: "inline-block",
                marginBottom: "25px",
                fontSize: "14px",
              }}
            >
              REAL-TIME WHITEBOARD PLATFORM
            </span>

            <h1
              className="fw-bold"
              style={{
                fontSize: "4.2rem",
                lineHeight: "1.1",
              }}
            >
              Draw.
              <br />
              Collaborate.
              <br />
              Create.
            </h1>

            <p
              className="mt-4"
              style={{
                color: "#cbd5e1",
                fontSize: "1.1rem",
                maxWidth: "550px",
                lineHeight: "1.8",
              }}
            >
              A premium collaborative whiteboard platform
              for brainstorming, sketching and real-time teamwork.
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-5 d-flex justify-content-center align-items-center">

          <div
            className="bg-white p-5 shadow-lg"
            style={{
              width: "420px",
              borderRadius: "30px",
            }}
          >

            {/* HEADER */}
            <div className="text-center mb-4">

              <h2
                className="fw-bold"
                style={{
                  color: "#0f172a",
                }}
              >
                Welcome Back 👋
              </h2>

              <p
                style={{
                  color: "#64748b",
                }}
              >
                Login to continue collaboration
              </p>

            </div>

            {/* Demo Credentials */}
            <div
              className="p-3 mb-4"
              style={{
                background: "#eff6ff",
                borderRadius: "14px",
                border: "1px solid #bfdbfe",
              }}
            >

              <small
                className="fw-bold"
                style={{
                  color: "#1e40af",
                }}
              >
                Demo Credentials
              </small>

              <p
                className="mb-1 mt-2"
                style={{
                  fontSize: "14px",
                }}
              >
                Email: admin@gmail.com
              </p>

              <p
                className="mb-0"
                style={{
                  fontSize: "14px",
                }}
              >
                Password: admin123
              </p>

            </div>

            {/* Email */}
            <div className="mb-4">

              <label className="form-label fw-semibold">
                Email Address
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  height: "55px",
                  borderRadius: "14px",
                  background: "#f8fafc",
                }}
              />

            </div>

            {/* Password */}
            <div className="mb-3">

              <label className="form-label fw-semibold">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  height: "55px",
                  borderRadius: "14px",
                  background: "#f8fafc",
                }}
              />

            </div>

            {/* Error */}
            {
              error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )
            }

            {/* Login Button */}
            <button
              className="btn w-100 fw-bold"
              style={{
                height: "55px",
                borderRadius: "14px",
                background: "#2563eb",
                color: "white",
                border: "none",
              }}
              onClick={handleLogin}
            >
              Login
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;