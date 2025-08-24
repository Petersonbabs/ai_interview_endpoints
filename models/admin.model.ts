import mongoose from "mongoose";
import { IAdmin } from "../types/admin.ts";

const adminSchema = new mongoose.Schema<IAdmin>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "admin" },

    // OTP fields
    resetOtp: { type: String },
    resetOtpExpiry: { type: Date },
  },
  { timestamps: true }
);

const adminModel = mongoose.model("Admin", adminSchema);
export default adminModel;
