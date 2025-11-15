import { updateUser } from "../controllers/user.controller";
import router from "../core/routerConfig";
import { authenticate } from "../utils/userAuth";
const userRouter = router;
userRouter.patch("/user/update-profile", authenticate, updateUser);
export default userRouter;
//# sourceMappingURL=userRouter.js.map