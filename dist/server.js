import app from "./app.js";
import express from "express";
import cors from "cors";
import morgan from "morgan";
<<<<<<< HEAD
import Development from "./config/development";
import resumeRouter from "./routes/resume.route";
import errorHandler from "./middlewares/errorHandler";
import adminRouter from "./routes/admin";
import elevenlabsRouter from "./routes/elevenlabs";
import authRouter from "./routes/authRouter";
import userRouter from "./routes/userRouter";
import interviewRouter from "./routes/interview.route";
app.use(cors());
=======
import Development from "./config/development.js";
import resumeRouter from "./routes/resume.route.js";
import errorHandler from "./middlewares/errorHandler.js";
import adminRouter from "./routes/admin.js";
import elevenlabsRouter from "./routes/elevenlabs.js";
import authRouter from "./routes/authRouter.js";
import userRouter from "./routes/userRouter.js";
app.use(cors({
    origin: ["https://www.prepmirrors.com", "http://localhost:3000"]
}));
>>>>>>> 91a449110afa235d65ab14842d8f98a7932e29c0
app.use((express.json()));
app.use(morgan("dev"));
app.get("/api/v1", (req, res) => { res.send("Welcome to PrepMirrors API version 1.0"); });
app.use("/api/v1/resumes", resumeRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/elevenlabs", elevenlabsRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1", userRouter);
app.use("/api/v1", interviewRouter);
const start = async () => {
    if (process.env.NODE_ENV === "development") {
        await new Development().db();
    }
};
start();
app.all("/{*any}", (req, res) => {
    res.status(404).json({ message: `${req.method} ${req.originalUrl} is not an endpoint on the server` });
});
app.use("/{any}", errorHandler);
//# sourceMappingURL=server.js.map