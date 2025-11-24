import { createInterview, deleteInterview, generateFeedback, getInterviewById, getInterviewFeedback, getMyInterviews, updateInterview } from "../controllers/interview.controller.js";
import router from "../core/routerConfig.js";
import { isSubscriber } from "../middlewares/checkPlan.js";
import { authenticate } from "../utils/userAuth.js";
const interviewRouter = router

interviewRouter.route(
    "/interview"
)
    .post(authenticate, isSubscriber, createInterview)
    .get(authenticate, isSubscriber, getMyInterviews)

interviewRouter.route(
    "/interview/:interviewId"
)
    .get(authenticate, isSubscriber, getInterviewById)
    .put(authenticate, isSubscriber, updateInterview)
    .delete(authenticate, isSubscriber, deleteInterview)

interviewRouter.route(
    "/interview/:interviewId/feedback"
).post(generateFeedback)
    .get(getInterviewFeedback)

export default interviewRouter