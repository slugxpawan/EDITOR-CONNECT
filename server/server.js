require("dotenv").config();
const { initSocket } = require("./socket/socket");

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./configs/db");
const cors = require("cors");

const app = express();

// Create HTTP Server
const server = http.createServer(app);

// Create Socket.IO Server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

initSocket(io);

connectDB();

app.use(cors());
app.use(express.json());

const applicationRoutes = require("./routes/applicationRoutes");
const dashboardRoutes = require("./routes/dashboardRoute");
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const savedJobRoutes = require("./routes/savedJobRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

app.use("/dashboard", dashboardRoutes);
app.use("/applications", applicationRoutes);
app.use("/api/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/upload", uploadRoutes);
app.use("/saved-jobs", savedJobRoutes);
app.use("/notifications", notificationRoutes);

// Socket Connection
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(userId);

    console.log(`User ${userId} joined room`);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

