import mongoose from "mongoose";
import { IAdmin } from "../types/admin.js";
declare const adminModel: mongoose.Model<IAdmin, {}, {}, {}, mongoose.Document<unknown, {}, IAdmin, {}, mongoose.DefaultSchemaOptions> & IAdmin & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<IAdmin, mongoose.Model<IAdmin, any, any, any, mongoose.Document<unknown, any, IAdmin, any, {}> & IAdmin & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IAdmin, mongoose.Document<unknown, {}, mongoose.FlatRecord<IAdmin>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<IAdmin> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export default adminModel;
//# sourceMappingURL=admin.model.d.ts.map