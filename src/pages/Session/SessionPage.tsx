import {
  useEffect,
  useRef,
  useState
} from "react";

import {
  useParams
} from "react-router-dom";

function SessionPage() {

  const { id } = useParams();

  // CANVAS
  const canvasRef =
    useRef<HTMLCanvasElement | null>(
      null
    );

  const contextRef =
    useRef<CanvasRenderingContext2D | null>(
      null
    );

  // DRAW STATES
  const [isDrawing, setIsDrawing] =
    useState(false);

  const [brushColor, setBrushColor] =
    useState("#000000");

  const [brushSize, setBrushSize] =
    useState(5);

  // CHAT
  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([
      {
        user: "Alex",
        text:
          "Welcome to the collaborative board 🚀",
      },
    ]);

  // UNDO / REDO
  const [history, setHistory] =
    useState<string[]>([]);

  const [redoStack, setRedoStack] =
    useState<string[]>([]);

  // ACTIVE USERS
  const activeUsers = [
    {
      name: "Vaishnavi",
      status: "Online",
    },
    {
      name: "Alex",
      status: "Drawing",
    },
    {
      name: "Sophia",
      status: "Viewing",
    },
  ];

  // LIVE CURSOR
  const [cursorPosition, setCursorPosition] =
    useState({
      x: 250,
      y: 200,
    });

  const [showCursor, setShowCursor] =
    useState(false);

  // INIT CANVAS
  useEffect(() => {

    const canvas =
      canvasRef.current;

    if (!canvas) return;

    canvas.width = 750;
    canvas.height = 500;

    const context =
      canvas.getContext("2d");

    if (!context) return;

    context.lineCap = "round";

    context.strokeStyle =
      brushColor;

    context.lineWidth =
      brushSize;

    contextRef.current =
      context;

    // INITIAL EMPTY STATE
    const initialState =
      canvas.toDataURL();

    setHistory([initialState]);

  }, []);

  // UPDATE BRUSH
  useEffect(() => {

    if (contextRef.current) {

      contextRef.current.strokeStyle =
        brushColor;

      contextRef.current.lineWidth =
        brushSize;

    }

  }, [brushColor, brushSize]);

  // START DRAWING
  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement>
  ) => {

    const {
      offsetX,
      offsetY
    } = e.nativeEvent;

    contextRef.current?.beginPath();

    contextRef.current?.moveTo(
      offsetX,
      offsetY
    );

    setIsDrawing(true);

  };

  // DRAW
  const draw = (
    e: React.MouseEvent<HTMLCanvasElement>
  ) => {

    if (!isDrawing) return;

    const {
      offsetX,
      offsetY
    } = e.nativeEvent;

    contextRef.current?.lineTo(
      offsetX,
      offsetY
    );

    contextRef.current?.stroke();

  };

  // STOP DRAWING
  const stopDrawing = () => {

    contextRef.current?.closePath();

    setIsDrawing(false);

    const canvas =
      canvasRef.current;

    if (!canvas) return;

    const snapshot =
      canvas.toDataURL();

    setHistory((prev) => [
      ...prev,
      snapshot,
    ]);

    setRedoStack([]);

  };

  // CURSOR MOVE
  const handleMouseMove = (
    e: React.MouseEvent<HTMLCanvasElement>
  ) => {

    const rect =
      e.currentTarget.getBoundingClientRect();

    setCursorPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    setShowCursor(true);

  };

  // CLEAR
  const clearCanvas = () => {

    const canvas =
      canvasRef.current;

    const context =
      contextRef.current;

    if (!canvas || !context)
      return;

    context.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    const blank =
      canvas.toDataURL();

    setHistory([blank]);

    setRedoStack([]);

  };

  // UNDO
  const undo = () => {

    const canvas =
      canvasRef.current;

    const context =
      contextRef.current;

    if (
      !canvas ||
      history.length < 2
    )
      return;

    const newHistory =
      [...history];

    const last =
      newHistory.pop();

    if (last) {

      setRedoStack((prev) => [
        last,
        ...prev,
      ]);

    }

    const previousState =
      newHistory[
        newHistory.length - 1
      ];

    const img = new Image();

    img.src = previousState;

    img.onload = () => {

      context?.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      context?.drawImage(
        img,
        0,
        0
      );

    };

    setHistory(newHistory);

  };

  // REDO
  const redo = () => {

    const canvas =
      canvasRef.current;

    const context =
      contextRef.current;

    if (
      !canvas ||
      redoStack.length === 0
    )
      return;

    const next =
      redoStack[0];

    const img = new Image();

    img.src = next;

    img.onload = () => {

      context?.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      context?.drawImage(
        img,
        0,
        0
      );

    };

    setHistory((prev) => [
      ...prev,
      next,
    ]);

    setRedoStack((prev) =>
      prev.slice(1)
    );

  };

  // SAVE IMAGE
  const saveAsImage = () => {

    const canvas =
      canvasRef.current;

    if (!canvas) return;

    const link =
      document.createElement("a");

    link.download =
      "whiteboard.png";

    link.href =
      canvas.toDataURL();

    link.click();

  };

  // COPY LINK
  const copySessionLink = () => {

    navigator.clipboard.writeText(
      window.location.href
    );

    alert(
      "Session link copied!"
    );

  };

  // SEND MESSAGE
  const sendMessage = () => {

    if (!message.trim())
      return;

    const userMessage =
      message;

    setMessages((prev) => [
      ...prev,
      {
        user: "You",
        text: userMessage,
      },
    ]);

    setMessage("");

    setTimeout(() => {

      const replies = [
        "Awesome idea 👍",
        "Looks amazing 🚀",
        "Nice drawing ✨",
        "Let's improve this section 🎨",
        "Great collaboration 🔥",
      ];

      let randomReply =
        replies[
          Math.floor(
            Math.random() *
              replies.length
          )
        ];

      if (
        userMessage
          .toLowerCase()
          .includes("hi")
      ) {

        randomReply =
          "Hey 👋 Ready to collaborate?";

      }

      if (
        userMessage
          .toLowerCase()
          .includes("design")
      ) {

        randomReply =
          "The design looks modern 🚀";

      }

      if (
        userMessage
          .toLowerCase()
          .includes("hello")
      ) {

        randomReply =
          "Hello ✨ Let's brainstorm!";

      }

      setMessages((prev) => [
        ...prev,
        {
          user: "Alex",
          text: randomReply,
        },
      ]);

    }, 1000);

  };

  return (

    <div
      className="container-fluid p-0"
      style={{
        background: "#f1f5f9",
        minHeight: "100vh",
      }}
    >

      {/* TOP BAR */}
      <div className="d-flex justify-content-between align-items-center px-4 py-3 bg-white shadow-sm">

        <div>

          <h4 className="fw-bold m-0">
            Whiteboard Session
          </h4>

          <small className="text-muted">
            Session ID:
            <span className="fw-bold ms-1">
              {id}
            </span>
          </small>

        </div>

        <div className="d-flex gap-2 flex-wrap">

          <button
            className="btn btn-primary"
            onClick={
              copySessionLink
            }
          >
            Copy Link
          </button>

          <button
            className="btn btn-secondary"
            onClick={undo}
          >
            Undo
          </button>

          <button
            className="btn btn-dark"
            onClick={redo}
          >
            Redo
          </button>

          <button
            className="btn btn-success"
            onClick={
              saveAsImage
            }
          >
            Save Image
          </button>

          <button
            className="btn btn-danger"
            onClick={
              clearCanvas
            }
          >
            Clear
          </button>

        </div>

      </div>

      <div className="row g-0">

        {/* TOOLS */}
        <div className="col-md-2 bg-white border-end p-3">

          <h5 className="fw-bold mb-4">
            Tools
          </h5>

          {/* BRUSH COLOR */}
          <label className="fw-semibold">
            Brush Color
          </label>

          <input
            type="color"
            className="form-control form-control-color mb-4"
            value={brushColor}
            onChange={(e) =>
              setBrushColor(
                e.target.value
              )
            }
          />

          {/* BRUSH SIZE */}
          <label className="fw-semibold">
            Brush Size
          </label>

          <input
            type="range"
            min="1"
            max="20"
            value={brushSize}
            onChange={(e) =>
              setBrushSize(
                Number(
                  e.target.value
                )
              )
            }
            className="form-range"
          />

          <div className="fw-bold mt-2">
            {brushSize}px
          </div>

          {/* ACTIVE USERS */}
          <div className="mt-5">

            <h5 className="fw-bold mb-3">
              Active Users
            </h5>

            {activeUsers.map(
              (user, index) => (

                <div
                  key={index}
                  className="bg-light rounded p-2 mb-2 d-flex justify-content-between align-items-center"
                >

                  <div className="d-flex align-items-center gap-2">

                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius:
                          "50%",

                        background:
                          user.status ===
                          "Online"
                            ? "#22c55e"
                            : user.status ===
                              "Drawing"
                            ? "#2563eb"
                            : "#f59e0b",
                      }}
                    />

                    <span className="fw-semibold">
                      {user.name}
                    </span>

                  </div>

                  <small className="text-muted">
                    {user.status}
                  </small>

                </div>

              )
            )}

          </div>

        </div>

        {/* CANVAS */}
        <div className="col-md-7 d-flex justify-content-center align-items-center py-4">

          <div
            className="bg-white shadow p-2"
            style={{
              borderRadius: "18px",
              position: "relative",
            }}
          >

            <canvas
              ref={canvasRef}
              style={{
                border:
                  "2px solid #e2e8f0",

                borderRadius:
                  "12px",

                cursor:
                  "crosshair",
              }}
              onMouseDown={
                startDrawing
              }
              onMouseMove={(e) => {
                draw(e);
                handleMouseMove(e);
              }}
              onMouseUp={
                stopDrawing
              }
              onMouseLeave={
                stopDrawing
              }
            />

            {/* LIVE COLLABORATOR CURSOR */}
            {showCursor && (

              <div
                style={{
                  position:
                    "absolute",

                  left:
                    cursorPosition.x +
                    20,

                  top:
                    cursorPosition.y +
                    20,

                  pointerEvents:
                    "none",

                  transition:
                    "all 0.1s linear",
                }}
              >

                <div
                  style={{
                    width: "14px",
                    height: "14px",
                    background:
                      "#2563eb",

                    borderRadius:
                      "50%",

                    border:
                      "3px solid white",

                    boxShadow:
                      "0 0 10px rgba(37,99,235,0.5)",
                  }}
                />

                <div
                  style={{
                    background:
                      "#2563eb",

                    color: "white",

                    fontSize:
                      "12px",

                    padding:
                      "4px 10px",

                    borderRadius:
                      "10px",

                    marginTop:
                      "6px",

                    fontWeight:
                      "600",
                  }}
                >
                  Alex is drawing...
                </div>

              </div>

            )}

          </div>

        </div>

        {/* CHAT */}
        <div className="col-md-3 bg-white border-start d-flex flex-column">

          <div className="p-3 border-bottom">

            <h5 className="fw-bold">
              Live Chat
            </h5>

          </div>

          {/* CHAT MESSAGES */}
          <div
            className="flex-grow-1 p-3"
            style={{
              overflowY: "auto",
              maxHeight: "70vh",
            }}
          >

            {messages.map(
              (m, i) => (

                <div
                  key={i}
                  className="mb-3"
                >

                  <small className="fw-bold">
                    {m.user}
                  </small>

                  <div className="bg-light p-2 rounded mt-1">
                    {m.text}
                  </div>

                </div>

              )
            )}

          </div>

          {/* CHAT INPUT */}
          <div className="p-3 border-top">

            <input
              type="text"
              className="form-control mb-2"
              placeholder="Type message..."
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
            />

            <button
              className="btn btn-primary w-100"
              onClick={
                sendMessage
              }
            >
              Send
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default SessionPage;