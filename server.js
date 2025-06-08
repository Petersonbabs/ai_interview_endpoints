import app from "./app.js";
import express from "express"
import cors from "cors"
import morgan from "morgan"

import resumeRouter from "./routes/resume.route.js"
import errorHandler from "./middlewares/errorHandler.js"

app.use(cors())
app.use(express.json())
app.use(morgan("dev"))

app.get("/api/v1", (req, res)=>{res.send("Welcome to PrepMirrors API version 1.0")})
app.use("/api/v1/resumes", resumeRouter)



app.all("/{*any}", (req, res)=>{
    res.status(404).json({message: `${req.method} ${req.originalUrl} is not an endpoint on the server`})
})

app.use("/{any}", errorHandler)