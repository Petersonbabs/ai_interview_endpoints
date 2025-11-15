import mongoose from "mongoose";
const tokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true
    }
});
const blackListTokenModel = mongoose.model("blacklistedtokens", tokenSchema);
export default blackListTokenModel;
//# sourceMappingURL=blackListedToken.js.map