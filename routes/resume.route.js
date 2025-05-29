import express from "express"
import upload from "../middlewares/multer.js"
import { getUserResume, uploadResume } from "../controllers/resume.controller.js"
const router = express.Router()

router.route("/").post(upload.single("resume"), uploadResume)
router.get("/:userid", getUserResume)
export default router