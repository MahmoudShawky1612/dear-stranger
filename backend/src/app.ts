import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./modules/auth/auth.routes.js";
import letterRouter from "./modules/letters/letter.routes.js";
import userRouter from "./modules/users/user.routes.js";
import notificationRouter from "./modules/notifications/notification.routes.js";
import agentRouter from "./modules/agents/agent.routes.js"; // adjust path if different

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS ?? "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // allow non-browser requests (curl, server-to-server) with no Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.get("/health", (_request, response) => {
  response.json({ ok: true });
});

app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/letters", letterRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/agents", agentRouter);

export default app;