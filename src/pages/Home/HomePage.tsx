import { useNavigate } from "react-router-dom";
import { useState } from "react";

function HomePage() {

  const navigate = useNavigate();

  // SESSION INPUT
  const [sessionId, setSessionId] =
    useState("");

  // CREATE RANDOM SESSION
  const createSession = () => {

    const randomId =
      "whiteboard-" +
      Math.floor(
        Math.random() * 10000
      );

    navigate(
      `/session/${randomId}`
    );

  };

  // JOIN EXISTING SESSION
  const joinSession = () => {

    if (!sessionId.trim()) {
      alert("Please enter session ID");
      return;
    }

    navigate(
      `/session/${sessionId}`
    );

  };

  return (

    <div
      className="container-fluid vh-100 p-0"
      style={{
        background: "#f1f5f9",
      }}
    >

      <div className="row h-100">

        {/* SIDEBAR */}
        <div
          className="col-md-2 d-none d-md-flex flex-column p-3"
          style={{
            background: "#0f172a",
            color: "white",
          }}
        >

          <h3 className="fw-bold mb-4">
            Whiteboard
          </h3>

          <button
            className="btn text-start mb-3"
            style={{
              background: "#2563eb",
              color: "white",
              borderRadius: "12px",
              height: "45px",
            }}
          >
            Dashboard
          </button>

          <button
            className="btn text-start mb-3 text-white"
            style={{
              background: "transparent",
              borderRadius: "12px",
              height: "45px",
            }}
          >
            Recent Sessions
          </button>

          <button
            className="btn text-start mb-3 text-white"
            style={{
              background: "transparent",
              borderRadius: "12px",
              height: "45px",
            }}
          >
            Shared Boards
          </button>

          <div className="mt-auto">

            <button
              className="btn btn-outline-light w-100"
              style={{
                borderRadius: "12px",
              }}
            >
              Logout
            </button>

          </div>

        </div>

        {/* MAIN CONTENT */}
        <div className="col-md-10">

          {/* TOP NAVBAR */}
          <div
            className="d-flex justify-content-between align-items-center px-4 py-3 bg-white shadow-sm"
          >

            <div>

              <h4
                className="fw-bold m-0"
                style={{
                  color: "#0f172a",
                }}
              >
                Dashboard
              </h4>

              <small
                style={{
                  color: "#64748b",
                }}
              >
                Welcome back, Vaishnavi 👋
              </small>

            </div>

            <div
              className="px-3 py-2 bg-light"
              style={{
                borderRadius: "12px",
                fontSize: "14px",
              }}
            >
              🔔 Notifications
            </div>

          </div>

          {/* PAGE CONTENT */}
          <div className="p-4">

            {/* HERO SECTION */}
            <div
              className="p-4 text-white mb-4"
              style={{
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg, #2563eb, #1e40af)",
              }}
            >

              <div className="row align-items-center">

                <div className="col-md-8">

                  <h1
                    className="fw-bold"
                    style={{
                      fontSize: "2.7rem",
                      lineHeight: "1.2",
                    }}
                  >
                    Collaborate
                    <br />
                    Without Limits 🚀
                  </h1>

                  <p
                    className="mt-3"
                    style={{
                      fontSize: "1rem",
                      maxWidth: "550px",
                      color: "#dbeafe",
                      lineHeight: "1.7",
                    }}
                  >
                    Create real-time whiteboard sessions,
                    brainstorm visually and collaborate
                    seamlessly with your team.
                  </p>

                </div>

              </div>

            </div>

            {/* SESSION CARDS */}
            <div className="row">

              {/* DESIGN MEETING */}
              <div className="col-md-4 mb-4">

                <div
                  className="bg-white p-4 shadow-sm h-100"
                  style={{
                    borderRadius: "18px",
                  }}
                >

                  <h5 className="fw-bold">
                    Design Meeting
                  </h5>

                  <p
                    className="text-muted mt-2"
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    UI brainstorming session
                    for product redesign.
                  </p>

                  <button
                    className="btn btn-primary mt-3"
                    style={{
                      borderRadius: "10px",
                    }}
                    onClick={() =>
                      navigate(
                        "/session/design-meeting"
                      )
                    }
                  >
                    Join Session
                  </button>

                </div>

              </div>

              {/* TEAM PLANNING */}
              <div className="col-md-4 mb-4">

                <div
                  className="bg-white p-4 shadow-sm h-100"
                  style={{
                    borderRadius: "18px",
                  }}
                >

                  <h5 className="fw-bold">
                    Team Planning
                  </h5>

                  <p
                    className="text-muted mt-2"
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    Sprint planning and
                    collaboration workspace.
                  </p>

                  <button
                    className="btn btn-dark mt-3"
                    style={{
                      borderRadius: "10px",
                    }}
                    onClick={() =>
                      navigate(
                        "/session/team-planning"
                      )
                    }
                  >
                    Open Board
                  </button>

                </div>

              </div>

              {/* CREATE NEW */}
              <div className="col-md-4 mb-4">

                <div
                  className="bg-white p-4 shadow-sm h-100"
                  style={{
                    borderRadius: "18px",
                  }}
                >

                  <h5 className="fw-bold">
                    Create New
                  </h5>

                  <p
                    className="text-muted mt-2"
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    Start a fresh collaborative
                    whiteboard session.
                  </p>

                  <button
                    className="btn btn-success mt-3"
                    style={{
                      borderRadius: "10px",
                    }}
                    onClick={createSession}
                  >
                    + New Session
                  </button>

                </div>

              </div>

              {/* JOIN EXISTING */}
              <div className="col-md-4 mb-4">

                <div
                  className="bg-white p-4 shadow-sm h-100"
                  style={{
                    borderRadius: "18px",
                  }}
                >

                  <h5 className="fw-bold">
                    Join Existing Session
                  </h5>

                  <p
                    className="text-muted mt-2"
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    Enter a session ID shared
                    by your team.
                  </p>

                  <input
                    type="text"
                    className="form-control mt-3 mb-3"
                    placeholder="Enter session ID"
                    value={sessionId}
                    onChange={(e) =>
                      setSessionId(
                        e.target.value
                      )
                    }
                    style={{
                      height: "45px",
                      borderRadius: "10px",
                    }}
                  />

                  <button
                    className="btn btn-primary w-100"
                    style={{
                      borderRadius: "10px",
                      height: "45px",
                    }}
                    onClick={joinSession}
                  >
                    Join Session
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default HomePage;