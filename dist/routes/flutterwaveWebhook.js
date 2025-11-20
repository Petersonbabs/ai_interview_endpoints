// routes/flutterwaveWebhook.ts
import express from 'express';
import crypto from 'crypto';
import UserSchema from '../models/user.model.js';
const router = express.Router();
router.post('/webhook', express.json(), async (req, res) => {
    const hash = crypto.createHmac('sha256', process.env.FLW_SECRET_KEY)
        .update(JSON.stringify(req.body))
        .digest('hex');
    if (req.headers['verif-hash'] !== hash) {
        return res.status(401).send('Unauthorized');
    }
    const payload = req.body;
    // Confirm event
    if (payload.event === 'charge.completed') {
        const email = payload.data.customer.email;
        const amount = Number(payload.data.amount);
        // Match plan by amount
        // const plan =  SUBSCRIPTION_PLANS.PRO 
        // Update user plan
        const user = await UserSchema.findOne({ email });
        if (user) {
            // user.subscription = {
            //   plan: "PRO",
            //   activatedAt: new Date(),
            //   expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            // };
            await user.save();
        }
    }
    res.sendStatus(200);
});
export default router;
//# sourceMappingURL=flutterwaveWebhook.js.map