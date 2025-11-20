import { SUBSCRIBER_ACTIONS, SUBSCRIPTION_PLANS, USER_ACTIONS } from "../constants/actions.js";
import userModel from "../models/user.model.js";
class SubscriptionService {
    data;
    errors;
    constructor(data) {
        this.data = data;
        this.errors = [];
    }
    validateInput(requiredFields) {
        requiredFields.forEach((field) => {
            if (!this.data[field] || this.data[field].toString().trim() === "") {
                this.errors?.push(`${field} is required`);
            }
        });
        return this.errors?.length === 0;
    }
    async subscribeUser() {
        const { email, plan } = this.data;
        if (!this.validateInput(['email', 'plan'])) {
            return;
        }
        try {
            const user = await userModel.findOne({ email });
            if (!user) {
                this.errors.push("User not found");
                return;
            }
            user.subscription = {
                isActive: true,
                plan,
                activatedAt: new Date(),
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                allowedActions: plan === SUBSCRIPTION_PLANS.PRO ?
                    [...Object.values(USER_ACTIONS), ...Object.values(SUBSCRIBER_ACTIONS)] :
                    [...Object.values(USER_ACTIONS)]
            };
            await user.save();
        }
        catch (error) {
            throw error;
        }
    }
}
export default SubscriptionService;
//# sourceMappingURL=subscription.js.map