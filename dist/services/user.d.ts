import { AuthProviders } from "../types";
declare class UserService {
    data: any;
    errors: string[] | undefined | any;
    constructor(data: any);
    private validateInput;
    createUser(): Promise<{
        success: boolean;
        errors: any;
        user?: undefined;
        token?: undefined;
    } | {
        user: import("mongoose").Document<unknown, {}, import("../types").IUser, {}> & import("../types").IUser & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        };
        token: string;
        success?: undefined;
        errors?: undefined;
    }>;
    login(data: {
        email: string;
        password: string;
        provider?: AuthProviders;
        providerToken?: string;
    }): Promise<{
        success: boolean;
        token: string;
        user: Omit<import("../types").IUser, "password"> & {
            _id: string;
            role: string;
        };
    }>;
    updateUser(): Promise<{
        success: boolean;
        errors: any;
        user?: undefined;
    } | {
        success: boolean;
        user: (import("mongoose").Document<unknown, {}, import("../types").IUser, {}> & import("../types").IUser & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | null;
        errors?: undefined;
    }>;
}
export default UserService;
//# sourceMappingURL=user.d.ts.map