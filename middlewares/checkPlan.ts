export const checkPlan = (allowedPlan=[])=>{
    return (req, res, next)=>{
        const user = req.user
        if(!user || !allowedPlan.includes(user.subscription.plan)){
            return res.status(403).json({message: " Upgrade your plan to access this feature."})
        }
        next()
    }
}