declare class AdminService {
    data: any;
    error: string[];
    constructor(data: any);
    createAdmin(): Promise<void>;
    loginAdmin(): Promise<{
        message: string;
        token: string;
    } | undefined>;
    requestPasswordReset(): Promise<void>;
    resetPassword(): Promise<void>;
    logout(): Promise<{}>;
    fetchAllSubscriptions(): Promise<{
        status: string;
        message: string;
        data: {
            link: string;
        };
    }>;
}
export default AdminService;
//# sourceMappingURL=admin.d.ts.map