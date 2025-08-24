// // types/flutterwave-node-v3.d.ts
// declare module 'flutterwave-node-v3' {
//   export interface FlutterwaveConfig {
//     publicKey: string;
//     secretKey: string;
//     encryptionKey?: string;
//   }

//   export interface PaymentRequest {
//     tx_ref: string;
//     amount: number;
//     currency: string;
//     redirect_url?: string;
//     payment_options?: string;
//     customer: {
//       email: string;
//       phonenumber?: string;
//       name: string;
//     };
//     customizations?: {
//       title?: string;
//       description?: string;
//       logo?: string;
//     };
//   }

//   export interface PaymentResponse {
//     status: string;
//     message: string;
//     data: {
//       link: string;
//     };
//   }

//   export interface TransactionVerificationResponse {
//     status: string;
//     message: string;
//     data: any;
//   }

//   export interface TransferRequest {
//     account_bank: string;
//     account_number: string;
//     amount: number;
//     narration: string;
//     currency: string;
//     reference: string;
//   }

//   export interface TransferResponse {
//     status: string;
//     message: string;
//     data: any;
//   }

//   class Flutterwave {
//     constructor(config: FlutterwaveConfig);
//     Payment: {
//       initialize(payload: PaymentRequest): Promise<PaymentResponse>;
//     };
//     Transaction: {
//       verify(reference: string): Promise<TransactionVerificationResponse>;
//     };
//     Transfer: {
//       initiate(payload: TransferRequest): Promise<TransferResponse>;
//     };
//     // Add other methods as you use them
//   }

//   export = Flutterwave;
// }