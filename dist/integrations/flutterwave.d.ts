export declare const getAllSubcriptions: () => Promise<{
    status: string;
    message: string;
    data: {
        link: string;
    };
}>;
export declare const getSubscription: (email: string) => Promise<void>;
export declare const cancelSubscription: (id: string) => Promise<void>;
//# sourceMappingURL=flutterwave.d.ts.map