declare class SubscriptionService {
    data: any;
    errors: string[];
    constructor(data: any);
    private validateInput;
    subscribeUser(): Promise<void>;
}
export default SubscriptionService;
//# sourceMappingURL=subscription.d.ts.map