import { updateUser } from "../controllers/user.controller.js";
import router from "../core/routerConfig.js";
import { authenticate } from "../utils/userAuth.js";
const userRouter = router;
userRouter.patch("/user/update-profile", authenticate, updateUser);
export default userRouter;
//# sourceMappingURL=userRouter.js.map