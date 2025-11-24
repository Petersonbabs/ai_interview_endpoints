import express from "express";
import dotenv from "dotenv";
// import Development from "./config/development.js"
dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
    // await new Development.db()
    console.log("App is running..");
});
export default app;
