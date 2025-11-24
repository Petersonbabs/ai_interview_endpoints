import app from "./app.js";
import express from "express"
import cors from "cors"
import morgan from "morgan"
import Development from "./config/development.js";

import errorHandler from "./middlewares/errorHandler.js"
import adminRouter from "./routes/admin.js"
import elevenlabsRouter from "./routes/elevenlabs.js"
import authRouter from "./routes/authRouter.js"
import userRouter from "./routes/userRouter.js"
import interviewRouter from "./routes/interview.route.js";

app.use(cors({
    origin: ["https://www.prepmirrors.com", "http://localhost:3000"]
}))
app.use(express.json())
app.use(morgan("dev"))

app.get("/api/v1", (req, res) => { res.send("Welcome to PrepMirrors API version 1.0") })
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/elevenlabs", elevenlabsRouter)
app.use("/api/v1/auth", authRouter)
app.use("/api/v1", userRouter)
app.use("/api/v1", interviewRouter)

import transporter from "./integrations/nodemailer.js"



const start = async () => {
    if (process.env.NODE_ENV === "development") {
        await new Development().db();
    }
};
start();


app.all("/{*any}", (req, res) => {
    res.status(404).json({ message: `${req.method} ${req.originalUrl} is not an endpoint on the server` })
})

app.use("/{any}", errorHandler)