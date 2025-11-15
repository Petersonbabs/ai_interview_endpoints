declare function throwError(message: string | any, code?: number): NativeError;
declare const handleCastErrorExceptionForInvalidObjectId: () => NativeError;
declare const isCastError: (error?: string) => boolean;
export { throwError, isCastError, handleCastErrorExceptionForInvalidObjectId };
//# sourceMappingURL=handleErrors.d.ts.map