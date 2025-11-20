import { IUser } from "../types/index.js";
import { Model } from "mongoose";
export interface IUserModel extends Model<IUser> {
    findByCredentials(loginId: string, password?: string, provider?: "google" | "linkedin", providerToken?: string): Promise<Omit<IUser, "password"> & {
        _id: string;
        role: string;
    }>;
}
declare const _default: IUserModel;
export default _default;
//# sourceMappingURL=user.model.d.ts.map