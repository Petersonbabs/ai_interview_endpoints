import { Router } from "express";
import { authenticate, signup, loginHandler } from "../controllers/auth.Controller";
const authRouter = Router();
authRouter.post("/signup", signup);
authRouter.post("/authenticate", authenticate);
authRouter.post("/login", loginHandler);
export default authRouter;
//# sourceMappingURL=authRouter.js.map