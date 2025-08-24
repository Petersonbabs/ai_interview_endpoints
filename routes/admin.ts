import { requestPasswordResetHandler, createAdminHandler, loginAdminHandler, resetPasswordHandler, logoutAdmin, getSubsHandler } from "../controllers/admin.controller.ts";
import { isAdmin } from "../middlewares/auth.ts"
import router from "../core/routerConfig.ts";
const adminRouter = router;

adminRouter.post("/create", createAdminHandler)
adminRouter.post("/login", loginAdminHandler)
adminRouter.post("/request-password-reset", requestPasswordResetHandler)
adminRouter.post("/reset-password", resetPasswordHandler)
adminRouter.post("/logout", isAdmin, logoutAdmin)
adminRouter.get("/fetch-subscriptions", isAdmin, getSubsHandler)

export default adminRouter;