import mongoose from "mongoose";
declare const blackListTokenModel: mongoose.Model<{
    token: string;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    token: string;
}, {}, mongoose.DefaultSchemaOptions> & {
    token: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    token: string;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    token: string;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    token: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export default blackListTokenModel;
//# sourceMappingURL=blackListedToken.d.ts.map