import userModel from "../models/user.model";

class SubscriptionService {
    data: any;
    errors: string[];
    constructor(data: any) {
        this.data = data;
        this.errors = [];
    }

    private validateInput(requiredFields: string[]) {
        requiredFields.forEach((field) => {
            if (!this.data[field] || this.data[field].toString().trim() === "") {
                this.errors?.push(`${field} is required`);
            }
        });
        return this.errors?.length === 0;
    }

    async subscribeUser() {
        const { email, plan } = this.data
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
                plan,
                activatedAt: new Date(),
                expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            };
            await user.save();
        } catch (error) {
            throw error;
        }

    }

}

export default SubscriptionService;
