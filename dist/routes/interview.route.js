import { createInterview, deleteInterview, generateFeedback, getInterviewById, getInterviewFeedback, getMyInterviews, updateInterview } from "../controllers/interview.controller";
import router from "../core/routerConfig";
import { isSubscriber } from "../middlewares/checkPlan";
import { authenticate } from "../utils/userAuth";
const interviewRouter = router;
interviewRouter.route("/interview")
    .post(authenticate, isSubscriber, createInterview)
    .get(authenticate, isSubscriber, getMyInterviews);
interviewRouter.route("/interview/:interviewId")
    .get(authenticate, isSubscriber, getInterviewById)
    .put(authenticate, isSubscriber, updateInterview)
    .delete(authenticate, isSubscriber, deleteInterview);
interviewRouter.route("/interview/:interviewId/feedback").post(generateFeedback)
    .get(getInterviewFeedback);
export default interviewRouter;
//# sourceMappingURL=interview.route.js.map