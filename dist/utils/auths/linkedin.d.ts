interface LinkedInProfile {
    email?: string;
    firstName?: string;
    lastName?: string;
    picture?: string;
}
export declare function verifyLinkedInToken(code: string): Promise<LinkedInProfile>;
export {};
//# sourceMappingURL=linkedin.d.ts.map