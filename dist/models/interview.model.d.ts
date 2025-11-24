import { Document, Types } from "mongoose";
import { IInterview } from "../types/interview";
declare const InterviewModel: import("mongoose").Model<IInterview, {}, {}, {}, Document<unknown, {}, IInterview, {}, {}> & IInterview & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default InterviewModel;
//# sourceMappingURL=interview.model.d.ts.map