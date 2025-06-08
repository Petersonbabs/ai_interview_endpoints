import express from "express"
import upload from "../middlewares/multer.js"
import { getUserResume, onboardNewUser, uploadResume } from "../controllers/resume.controller.js"
const router = express.Router()

// Route to upload a resume
router.route("/").post(upload.single("resume"), uploadResume)
router.route("/:userid").get( getUserResume).post(upload.single("resume"), onboardNewUser)
export default router