import { connect } from "mongoose";
import { MONGODB_URI } from "../core/config.js";
export default class Development {
    async db() {
        console.log("DB connecting...");
        try {
            const connection = await connect(MONGODB_URI);
            if (connection) {
                console.log("✅ DATABASE");
            }
        }
        catch (error) {
            console.log(error);
        }
    }
}
//# sourceMappingURL=development.js.map